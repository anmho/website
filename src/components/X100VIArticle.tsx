import Link from 'next/link';
import { comparisonFrames, recipes } from '@/lib/x100viRecipes';
import { fieldGuidePhotoIds, galleryPhotos } from '@/lib/galleryPhotos';
import PhotoPrint from './gallery/PhotoPrint';
import X100VIPhotoComparison from './X100VIPhotoComparison';

const menuOrder = [
  'Image Size', 'Image Quality', 'Film Simulation', 'Grain Effect',
  'Color Chrome Effect', 'Color Chrome FX Blue', 'Smooth Skin Effect',
  'White Balance', 'Dynamic Range', 'D Range Priority', 'Highlight', 'Shadow', 'Color',
  'Sharpness', 'Noise Reduction', 'Clarity', 'Lens Modulation Optimizer',
  'Color Space',
];

export default function X100VIArticle() {
  const photographedScenes = comparisonFrames.filter((frame) => frame.files.length > 0);
  const examples = fieldGuidePhotoIds.flatMap((id) => {
    const photo = galleryPhotos.find((item) => item.id === id);
    return photo ? [photo] : [];
  });

  return (
    <div className="space-y-10 text-gray-700 dark:text-gray-300">
      <p className="leading-relaxed">
        I leave shutter speed and ISO on A, start at f/4, and pick the recipe for the
        scene. Provia Rich on C1 is my everyday preset, Reggie’s Portra on C3 is
        my editorial preset, and Natural Ambience on C7 is my portrait preset.
      </p>

      {examples.length > 0 && (
        <section id="photographs" className="scroll-mt-24">
          <h2 className="mb-4 text-2xl font-medium text-gray-900 dark:text-gray-100">From the coast</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {examples.map((photo) => (
              <figure className="m-0" key={photo.id}>
                <Link href={'/gallery#photos-' + (photo.takenOn ?? 'undated')} className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                  <PhotoPrint photo={photo} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" />
                </Link>
                <figcaption className="mt-3 text-sm">{photo.title}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-sm"><Link href="/gallery" className="underline underline-offset-4">See the full gallery</Link></p>
        </section>
      )}

      <section id="everyday-setup" className="scroll-mt-24">
        <h2 className="mb-3 text-2xl font-medium text-gray-900 dark:text-gray-100">Everyday setup</h2>
        <p className="leading-relaxed">
          Set the lens ring to f/4 with the shutter dial on A for aperture priority.
          Keep the ISO dial on A, exposure compensation at 0, and focus on S.
          I use the mechanical shutter and single shot, with flash and ND off by default.
        </p>
        <p className="mt-2 leading-relaxed">
          I use FINE + RAW, a Large 3:2 sRGB JPEG, and Clarity 0, with a Black Mist
          filter attached. In Image Quality Setting, set RAW Recording to Lossless
          Compressed on the camera.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          <li><strong>Portraits.</strong> Natural Ambience at f/2. Leave shutter and ISO on A.</li>
          <li><strong>Parties.</strong> Eddy’s Point &amp; Shoot at f/2.8 and 1/125 s, with Auto ISO and TTL flash around −0.3 EV.</li>
          <li><strong>Landscapes.</strong> Provia Rich at f/8 with shutter and ISO on A. Try Summer Chrome in golden light or Fujicolor 100 Industrial for muted color.</li>
        </ul>
        <details className="mt-3 text-sm leading-relaxed">
          <summary className="w-fit cursor-pointer font-medium text-gray-900 dark:text-gray-100">Controls and shooting modes</summary>
          <p className="mt-2">
            With the usual dial settings, putting both aperture and shutter on A
            gives Program mode. Set just the aperture for aperture priority, just
            the shutter for shutter priority, or both for Manual. Lift and turn
            the ISO dial to change sensitivity. Use the separate compensation dial
            to brighten or darken the metered exposure.
          </p>
          <p className="mt-2">
            Try f/2 for background separation, f/5.6 for groups, and f/8 when
            the surroundings matter. Use 1/250 s for moving people, 1/500 s or
            faster for action, and 1/15–1/30 s for deliberate blur.
            <a className="ml-1 underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/taking_photo/shooting_mode/">Fujifilm’s shooting modes</a>
          </p>
          <p className="mt-2">
            Use Q to reach the recipe selector and the joystick to move the focus
            point. I use the electronic viewfinder to check exposure and white
            balance before taking the shot.
            <a className="ml-1 underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/about_this_camera/parts/">Fujifilm’s camera controls</a>
          </p>
        </details>
      </section>

      <section id="loadout" className="scroll-mt-24">
        <h2 className="mb-4 text-2xl font-medium text-gray-900 dark:text-gray-100">The seven recipes</h2>

        {recipes.map((recipe) => (
          <section
            key={recipe.id}
            id={recipe.id}
            className="scroll-mt-24 border-t border-gray-200 py-4 dark:border-gray-800"
          >
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              {recipe.slot} {recipe.name}
            </h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{recipe.simulation}</p>
            <p className="mt-2 leading-relaxed">{recipe.use}</p>
            <p className="mt-2 text-sm leading-relaxed">
              <strong className="font-medium text-gray-900 dark:text-gray-100">Starting exposure.</strong>{' '}
              {recipe.exposure}
            </p>

            <details className="mt-2 text-sm">
              <summary className="w-fit cursor-pointer font-medium text-gray-900 dark:text-gray-100">
                Camera settings <span className="sr-only">for {recipe.name}</span>
              </summary>
              <dl className="mt-3 divide-y divide-gray-200 dark:divide-gray-800">
                {menuOrder.filter((label) => label in recipe.settings).map((label) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-3 py-1.5">
                    <dt className="text-gray-600 dark:text-gray-400">{label}</dt>
                    <dd>{recipe.settings[label]}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3">
                <a href={recipe.recipeFile} className="underline underline-offset-4">Recipe JSON</a>
                {recipe.source && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <a href={recipe.source.href} className="underline underline-offset-4">{recipe.source.label}</a>
                  </>
                )}
              </p>
            </details>
          </section>
        ))}
        <details className="mt-3 text-sm leading-relaxed">
          <summary className="w-fit cursor-pointer font-medium text-gray-900 dark:text-gray-100">When I switch recipes</summary>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>Provia Rich for the whole scene, Natural Ambience when a person is the focus.</li>
            <li>Fujicolor 100 Industrial for muted color and a fixed white balance. Reggie’s Portra for a composed editorial look under changing light. Eddy’s for quick, grainy flash snapshots.</li>
            <li>Summer Chrome for golden warmth. Eterna Ethereal for soft contrast and subdued color. For portraits, I start with Natural Ambience and switch to Eterna when I want the light to set the mood.</li>
          </ul>
        </details>
      </section>

      <section id="camera-setup" className="scroll-mt-24">
        <h2 className="mb-3 text-2xl font-medium text-gray-900 dark:text-gray-100">Auto ISO</h2>
        <p className="leading-relaxed">Set these under Shooting Setting → ISO Auto Setting. Use AUTO1 for most shots.</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          <li><strong>AUTO1 · Everyday.</strong> ISO 125–3200, with a 1/125 s shutter target.</li>
          <li><strong>AUTO2 · Low light.</strong> ISO 125–6400, with a 1/60 s target for still subjects.</li>
          <li><strong>AUTO3 · Action.</strong> ISO 125–6400, with a 1/250 s target for movement.</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          At the ISO ceiling, the camera can drop below the shutter target. Set the
          shutter speed yourself when motion matters. DR200 starts at ISO 250 and
          DR400 at ISO 500. <a className="underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/taking_photo/iso/">Fujifilm’s Auto ISO guide</a>
        </p>
      </section>

      <section id="flash-and-filters" className="scroll-mt-24">
        <h2 className="mb-3 text-2xl font-medium text-gray-900 dark:text-gray-100">Flash and filters</h2>
        <p className="leading-relaxed">
          For direct flash, use the mechanical shutter. In Flash Function Setting,
          start with TTL Standard, first-curtain sync, and flash compensation at
          −0.7 EV. Try −1 EV for softer fill or 0 EV for a direct snapshot look.
          The top exposure compensation dial is separate from the flash adjustment.
          <a className="ml-1 underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/taking_photo/flash/">Fujifilm’s flash guide</a>
        </p>
        <p className="mt-2 leading-relaxed">
          At the same aperture and ISO, 1/60 s keeps more room light than 1/125 s.
          Try 1/250 s for dancing if the ambient light is causing blur. For motion
          trails, try 1/15 s with Eddy’s Point &amp; Shoot.
        </p>
        <h3 id="hood-and-filters" className="mt-6 scroll-mt-24 text-lg font-medium text-gray-900 dark:text-gray-100">My hood and filters</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li><strong>Freewell lens hood.</strong> I use it to cut stray light. I take it off if it casts a shadow with the built-in flash.</li>
          <li><strong>Circular polarizer (CPL).</strong> I rotate it to cut glare on water or car paint, then check the shutter speed.</li>
          <li><strong>Black Mist diffusion filter.</strong> I use it to soften highlights and add glow around bright lights. For a softer Summer Chrome JPEG, try Clarity −4 during in-camera RAW conversion.</li>
          <li><strong>Built-in ND.</strong> Use the four-stop filter to shoot at f/2 or slow the shutter in bright light. Leave it off at night. <a className="underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/menu_shooting/shooting_setting/">Fujifilm’s shooting menu</a></li>
        </ul>
      </section>

      <section id="quick-fixes" className="scroll-mt-24">
        <h2 className="mb-3 text-2xl font-medium text-gray-900 dark:text-gray-100">Quick fixes</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          <li><strong>Blurred faces.</strong> Try 1/250 s. Stabilization helps with camera shake, while shutter speed controls subject blur.</li>
          <li><strong>Orange skin.</strong> Switch from Summer Chrome to Natural Ambience or adjust white balance when developing the RAW.</li>
          <li><strong>Dark frame or harsh flash.</strong> Use the top dial for overall exposure and the flash menu for flash brightness. If the flash looks fine but the room is dark, slow the shutter to let in more room light.</li>
          <li><strong>Pause after each shot.</strong> Check that Clarity is at 0. If the slowdown starts during a burst, let the buffer clear.</li>
        </ul>
      </section>

      {photographedScenes.length > 0 && <X100VIPhotoComparison scenes={photographedScenes} />}

      <p className="text-sm text-gray-600 dark:text-gray-400">
        <a className="underline underline-offset-4" href="https://github.com/anmho/x100vi-recipes">All seven recipe files</a>
        <span aria-hidden="true"> · </span>
        <a className="underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/menu_shooting/image_quality_setting/">Fujifilm image quality menu</a>
        <span aria-hidden="true"> · </span>
        <a className="underline underline-offset-4" href="https://github.com/anmho/x100vi-recipes/blob/main/cinestill-800t.json">Archived CineStill 800T recipe</a>
      </p>
    </div>
  );
}
