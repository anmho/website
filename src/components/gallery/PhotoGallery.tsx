'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from 'react-icons/fi';
import type { GalleryPhoto } from '@/lib/galleryPhotos';
import PhotoPrint from './PhotoPrint';
import styles from './gallery.module.css';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
});
const shortDateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', timeZone: 'UTC',
});

function dateLabel(date: string | null, short = false) {
  return date ? (short ? shortDateFormat : dateFormat).format(new Date(date + 'T12:00:00Z')) : 'Undated';
}

function groupByDate(photos: GalleryPhoto[]) {
  const groups = new Map<string, GalleryPhoto[]>();
  for (const photo of photos) {
    const key = photo.takenOn ?? 'undated';
    const group = groups.get(key) ?? [];
    group.push(photo);
    groups.set(key, group);
  }
  return Array.from(groups.entries()).sort(([a], [b]) => {
    if (a === 'undated') return 1;
    if (b === 'undated') return -1;
    return b.localeCompare(a);
  });
}

const iconButton = 'inline-flex size-11 items-center justify-center rounded-full border border-black/15 transition-colors hover:bg-black/5 disabled:opacity-35 disabled:hover:bg-transparent dark:border-white/20 dark:hover:bg-white/10';

function PhotoRail({
  photos,
  label,
  onOpen,
}: {
  photos: GalleryPhoto[];
  label: string;
  onOpen: (photo: GalleryPhoto) => void;
}) {
  const rail = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  function syncPosition() {
    const list = rail.current;
    if (!list) return;
    const start = list.getBoundingClientRect().left;
    let nearest = 0;
    let distance = Infinity;
    Array.from(list.children).forEach((item, index) => {
      const offset = Math.abs(item.getBoundingClientRect().left - start);
      if (offset < distance) {
        nearest = index;
        distance = offset;
      }
    });
    setActive(nearest);
  }

  function scrollTo(index: number) {
    const list = rail.current;
    const target = list?.children[index];
    if (!list || !target) return;
    const first = list.firstElementChild;
    if (!first) return;
    list.scrollTo({ left: target.getBoundingClientRect().left - first.getBoundingClientRect().left });
  }

  return (
    <>
      <ol className={styles.rail} ref={rail} onScroll={syncPosition} aria-label={'Photos from ' + label}>
        {photos.map((photo) => (
          <li key={photo.id} className={styles.railItem}>
            <button type="button" className={styles.printButton} onClick={() => onOpen(photo)} aria-label={'Enlarge ' + photo.title}>
              <PhotoPrint photo={photo} sizes="(min-width: 1024px) 672px, 78vw" />
              <span className="mt-3 block text-sm">{photo.title}</span>
            </button>
          </li>
        ))}
      </ol>
      {photos.length > 1 && (
        <div className={styles.controls + ' mt-2 flex items-center gap-2'}>
          <button type="button" className={iconButton} onClick={() => scrollTo(active - 1)} disabled={active === 0} aria-label={'Previous photo from ' + label}>
            <FiArrowLeft aria-hidden="true" />
          </button>
          <button type="button" className={iconButton} onClick={() => scrollTo(active + 1)} disabled={active === photos.length - 1} aria-label={'Next photo from ' + label}>
            <FiArrowRight aria-hidden="true" />
          </button>
          <span className="ml-2 text-xs tabular-nums text-gray-600 dark:text-gray-400">{active + 1} / {photos.length}</span>
        </div>
      )}
    </>
  );
}

export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const hasWater = photos.some((photo) => photo.water);
  const hasLand = photos.some((photo) => !photo.water);
  const featured = photos.find((photo) => photo.water) ?? photos[0];
  const [filter, setFilter] = useState<'all' | 'water'>('all');
  const groups = useMemo(() => groupByDate(filter === 'water' ? photos.filter((photo) => photo.water) : photos), [filter, photos]);
  const visible = useMemo(() => groups.flatMap(([, group]) => group), [groups]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const activeIndex = visible.findIndex((photo) => photo.id === activeId);
  const activePhoto = visible[activeIndex];
  const viewerOpen = Boolean(activePhoto);

  useEffect(() => {
    if (!viewerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [viewerOpen]);

  function openPhoto(photo: GalleryPhoto) {
    setActiveId(photo.id);
    dialog.current?.showModal();
  }

  function step(direction: number) {
    const next = visible[activeIndex + direction];
    if (next) setActiveId(next.id);
  }

  if (!featured) return null;

  return (
    <div className="[--gallery-line:#00000020] dark:[--gallery-line:#ffffff30]">
      <figure className={styles.enter + ' mx-auto mb-16 max-w-4xl'}>
        <button type="button" className={styles.printButton} onClick={() => openPhoto(featured)} aria-label={'Enlarge ' + featured.title}>
          <PhotoPrint photo={featured} sizes="(min-width: 1024px) 896px, 92vw" priority />
        </button>
        <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm">
          <span>{featured.title}</span>
          {featured.takenOn && <time className="text-gray-600 dark:text-gray-400" dateTime={featured.takenOn}>{dateLabel(featured.takenOn)}</time>}
        </figcaption>
      </figure>

      <div id="gallery-timeline" className="mb-7 flex scroll-mt-28 flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-black/10 pb-3 dark:border-white/15">
        <h2 className="text-2xl font-medium">Timeline</h2>
        {hasWater && hasLand && (
          <div aria-label="Filter photos" role="group" className={styles.controls + ' flex gap-1'}>
            {([['all', 'All photos'], ['water', 'Water']] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={'min-h-11 border-b-2 px-3 text-sm ' + (filter === value ? 'border-current font-medium' : 'border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white')}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {groups.length > 1 && (
        <nav aria-label="Jump to date" className="mb-8 flex flex-wrap gap-x-5 gap-y-2">
          {groups.map(([date, group]) => (
            <a className={styles.timelineLink + ' block py-2 text-sm underline decoration-black/25 underline-offset-4 dark:decoration-white/40'} key={date} href={'#photos-' + date}>
              {dateLabel(group[0].takenOn, true)}
            </a>
          ))}
        </nav>
      )}

      <div className={styles.timeline + ' ' + styles.enter + ' space-y-12'} key={filter}>
        {groups.map(([date, group]) => {
          const label = dateLabel(group[0].takenOn);
          return (
            <section id={'photos-' + date} key={date} className={styles.timelineEntry} aria-labelledby={'date-' + date}>
              <h3 id={'date-' + date} className="mb-3 text-lg font-medium">
                {date === 'undated' ? label : <time dateTime={date}>{label}</time>}
              </h3>
              <PhotoRail photos={group} label={label} onOpen={openPhoto} />
            </section>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className={styles.viewer + ' m-auto w-[min(96vw,68rem)] max-w-none bg-transparent p-2 text-white'}
        onClose={() => setActiveId(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }}
      >
        <div className="mb-2 flex justify-end">
          <button type="button" aria-label="Close photo viewer" onClick={() => dialog.current?.close()} className="inline-flex size-11 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800">
            <FiX size={22} aria-hidden="true" />
          </button>
        </div>
        {activePhoto && (
          <>
            <PhotoPrint photo={activePhoto} sizes="(min-width: 1200px) 1050px, 96vw" />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-black/75 px-3 text-sm">
              <p aria-live="polite">{activePhoto.title} <span className="ml-2 text-gray-300">{activeIndex + 1} / {visible.length}</span></p>
              <div className="flex items-center gap-1">
                <a href={activePhoto.src} target="_blank" rel="noreferrer" aria-label="Open full-size photo in a new tab" className="inline-flex size-11 items-center justify-center">
                  <FiMaximize2 aria-hidden="true" />
                </a>
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)} disabled={activeIndex <= 0} className="inline-flex size-11 items-center justify-center disabled:opacity-30">
                  <FiArrowLeft aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next photo" onClick={() => step(1)} disabled={activeIndex >= visible.length - 1} className="inline-flex size-11 items-center justify-center disabled:opacity-30">
                  <FiArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
