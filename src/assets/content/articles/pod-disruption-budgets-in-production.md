# PodDisruptionBudgets in Production: The Drain That Wouldn’t Finish

At 01:42 on a Tuesday, the payments platform team began replacing a Kubernetes node that had started reporting disk pressure. The maintenance was routine: cordon the node, drain its workloads, let the cluster autoscaler replace it, and move on before the next traffic peak.

The drain stopped after its first payment API pod. The second eviction received HTTP 429. The node stayed cordoned, a replacement node sat underutilized, and the on-call engineer had to decide whether the budget was protecting customers or trapping the maintenance operation.

That distinction is the point of a PodDisruptionBudget (PDB). A PDB is a coordination contract for voluntary pod evictions. It is not a replica manager, a health check, or an all-cause availability guarantee. Good PDB design starts with the application's failure model and the operator's maintenance path, then sets a budget that makes both explicit.

## Reconstructing the incident

The service had six payment API replicas, spread across three zones. Its PDB required at least five healthy replicas. All six were Ready when the drain began. The first eviction was admitted, but the replacement pod failed its readiness probe after a recent dependency configuration change. The service now had five Ready replicas and one replacement that was Running but not Ready.

The Eviction API admitted the first request. As that pod terminated, five healthy replicas remained; its replacement had not passed readiness, so the budget was exhausted. A second eviction would leave only four healthy replicas, below `minAvailable: 5`, and the API rejected it with HTTP 429. The drain retried, correctly, because it could not know whether a replacement would become healthy in a few seconds or never.

The PDB did not create the unhealthy pod or make the five healthy replicas unhealthy. It surfaced that the service had no spare availability for another voluntary disruption while already degraded. The repair was not to disable every budget. The team first checked request volume, error rate, readiness failures, pod placement, and the PDB's live status; then it chose whether to restore application health or proceed with a bounded risk.

> **Staff-level reading:** `disruptionsAllowed` is a current admission decision derived from observed health and desired replicas. It is not a promise that the cluster will retain that many healthy pods under every failure, and it can change as controllers and health signals converge.

## What Kubernetes is deciding

When a node drain uses the Eviction API, the API server checks the matching PDB before admitting the pod's graceful termination. If the proposed eviction would cross the budget, the request is rejected with HTTP 429 and the client may retry later. Once admitted, the pod terminates; its controller creates a replacement, and scheduling plus readiness determine when capacity returns.

The PDB controller tracks the selected pods and publishes status such as `currentHealthy`, `desiredHealthy`, `expectedPods`, and `disruptionsAllowed`. Status can lag the live system briefly. During an incident, compare that status with actual Ready pods, endpoint health, and workload replica counts before making a maintenance decision.

![Flow diagram of a voluntary node drain: the API server checks a PodDisruptionBudget, rejects over-budget evictions with HTTP 429 for retry, or admits one and starts graceful termination while the controller and scheduler restore capacity.](/images/articles/pod-disruption-budgets/pdb-eviction-flow.svg)

PDB scope is deliberately narrow:

- It controls voluntary evictions that honor the Eviction API, including a normal `kubectl drain`.
- It does not stop involuntary disruptions such as a node or zone failure. Those failures still count against the budget's observed availability.
- It does not constrain a Deployment or StatefulSet's own rolling update. Those unavailable pods still count in PDB status, which can leave no allowance for a concurrent node drain; configure rollout behavior with the workload's update strategy as well.
- A direct pod or workload deletion can bypass the budget. Cluster automation should use eviction when it intends to respect application availability.

This boundary is useful in a multi-team cluster: the application team declares how much voluntary disruption it can tolerate; the platform team uses the eviction path and treats a blocked drain as a signal to investigate or negotiate a safer window.

## Choose the number from the failure model

For six replicas, `minAvailable: 5` permits one healthy replica to be voluntarily unavailable when all six are healthy. `maxUnavailable: 1` expresses the same steady-state allowance for a workload with a single managing controller; Kubernetes requires all selected pods to have the same managing controller when you use this field. Prefer one field, not both. An integer communicates a concrete failure allowance; percentages are convenient across variable replica counts but can round up, so model small replica sets before standardizing on them. Percentage values are resolved against the workload's desired replica count, not only the pods that happen to be Ready.

For example, a five-replica service with `maxUnavailable: "30%"` can allow two unavailable replicas because Kubernetes rounds the percentage up. That may be more risk than the author intended. A setting of `minAvailable: 100%` or `maxUnavailable: 0` allows no voluntary eviction, which can leave a node drain waiting indefinitely while selected pods remain healthy.

Before writing YAML, answer four questions:

1. **What is the real serving quorum or capacity floor?** Include dependency limits, not only replica count. Five Ready pods may still be insufficient if a downstream database can support only four concurrent clients.
2. **What failure is the budget meant to absorb?** If losing one node can remove two replicas, a one-pod budget serializes maintenance but does not itself guarantee zone resilience. Placement and capacity have to support replacement pods.
3. **How quickly can the controller restore a healthy replica?** Image pulls, topology constraints, quotas, and slow startup can turn a brief eviction into a long period at the floor.
4. **Which operations must make progress?** Planned node upgrades, autoscaler consolidation, and repair windows need an eviction policy that balances application health against operator recovery.

An illustrative baseline for a single Deployment with six replicas might be:

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: payments-api
  namespace: payments
spec:
  maxUnavailable: 1
  unhealthyPodEvictionPolicy: AlwaysAllow
  selector:
    matchLabels:
      app.kubernetes.io/name: payments-api
```

This is not a universal recommendation. The default `IfHealthyBudget` policy lets a running but not Ready pod be evicted only when the application's healthy replica count meets its target; during an outage, that can keep a wedged pod in place and block maintenance. `AlwaysAllow` treats a running but not Ready pod as already disrupted for eviction, so the unhealthy pod does not consume additional allowance and cannot indefinitely block node maintenance. Healthy pods remain subject to the budget. The field is stable in Kubernetes 1.31 and later. The tradeoff is that an unhealthy replica may not get additional time to recover on its current node. Confirm the failure policy against the service's recovery behavior, and validate selectors against the workload's actual pod labels. In `policy/v1`, an empty selector matches every pod in the namespace, so never use `{}` as a placeholder.

![Budget state diagram for six replicas with maxUnavailable set to one: one eviction changes disruptionsAllowed from 1 to 0 while the replacement is Pending; a second healthy eviction receives HTTP 429 until the replacement is Ready and the budget reopens.](/images/articles/pod-disruption-budgets/pdb-budget-state.svg)

## Separate admission safety from rollout safety

The same service needs two controls because two controllers make different decisions. The PDB is consulted when an external actor asks to evict a pod. The Deployment controller uses `maxSurge` and `maxUnavailable` during its own rollout. A safe maintenance budget cannot rescue a rollout with an unsafe strategy, and a cautious rollout strategy cannot make a node drain honor a PDB that selects the wrong pods.

Also spread replicas across zones and nodes with topology spread constraints or anti-affinity where the service's availability target requires it. A PDB limits how much an eviction actor may voluntarily remove; it does not influence where pods land, provision replacement capacity, or keep a failed zone alive.

## A practical node-drain runbook

When a drain stalls, start with evidence:

```bash
kubectl get pdb -n payments
kubectl describe pdb payments-api -n payments
kubectl get pods -n payments -l app.kubernetes.io/name=payments-api -o wide
kubectl get deploy payments-api -n payments -o wide
```

Read `currentHealthy`, `desiredHealthy`, `disruptionsAllowed`, and `expectedPods` together. `expectedPods` comes from the desired scale of the managing workload; `currentHealthy` is based on the Ready condition, so readiness probe behavior is part of the maintenance contract. Check EndpointSlices, application error rates, and whether replacement pods can schedule in the remaining zones. Verify that exactly the intended workload is selected and that no pod matches multiple PDBs; overlapping PDB selectors cause eviction requests for that pod to fail with an error.

Then pick an action with an owner and a rollback condition:

- If the application is genuinely degraded, pause maintenance and restore health or capacity first.
- If a non-Ready pod is wedged and cannot recover, consider an explicitly configured unhealthy-pod eviction policy, with application owners aware of the recovery tradeoff.
- If maintenance is urgent, evaluate the customer impact of a controlled exception and use the platform's documented break-glass process. Record the specific pod, expected outage window, and stop condition.
- If the drain is blocked because replacements cannot schedule, fix capacity, quota, topology, or resource requests. Loosening the budget does not solve a placement failure.

Avoid parallel drains that collectively consume more disruption allowance than the service has. Let the replacement become Ready, verify traffic has shifted, and only then continue. Alert on sustained zero `disruptionsAllowed` during planned maintenance windows, but pair that signal with health and maintenance context so normal serialization does not become noise.

## The design review checklist

A staff-level PDB review should be able to explain, in one pass:

- the minimum safe serving capacity and why it is safe;
- the exact pods selected, with no accidental overlap;
- the allowed disruption at both the steady-state and degraded-state replica counts;
- the separate Deployment or StatefulSet rollout strategy;
- the placement and spare-capacity plan for replacement pods;
- unhealthy-pod eviction behavior and its operational tradeoff;
- who can authorize a break-glass eviction, and how the decision is observed;
- how dashboards and runbooks distinguish a protective block from a stuck workload.

A PDB is useful when its refusal is intelligible. In this incident, the 429 was the system saying: “one voluntary removal has already consumed the service's allowance, and I cannot verify another is safe.” The engineer's job is to pair that signal with application health and recovery capacity, then choose a maintenance action that preserves the availability contract customers actually depend on.

## References

- [Kubernetes: Disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/)
- [Kubernetes: Specifying a Disruption Budget](https://kubernetes.io/docs/tasks/run-application/configure-pdb/)
- [Kubernetes: API-initiated Eviction](https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/)
- [Kubernetes API: PodDisruptionBudget v1](https://kubernetes.io/docs/reference/kubernetes-api/policy/pod-disruption-budget-v1/)
