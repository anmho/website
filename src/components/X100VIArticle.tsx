import { comparisonFrames, recipes } from '@/lib/x100viRecipes';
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

  return (
    <div className="space-y-10 text-gray-700 dark:text-gray-300">
      <p className="leading-relaxed">
        I keep Provia Rich on C1 for daily shooting, Natural Ambience on C2 for
        portraits, and CineStill 800T on C7 for available light at night.
        All seven slots use Fine + RAW, Large 3:2, and Clarity 0.
      </p>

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
      </section>

      <section id="camera-setup" className="scroll-mt-24">
        <h2 className="mb-3 text-2xl font-medium text-gray-900 dark:text-gray-100">In the field</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          <li><strong>Diffusion.</strong> I use Black Mist for highlight bloom and shoot at Clarity 0. For softer JPEGs, try the published Clarity values during RAW conversion, −4 for Summer Chrome or −5 for CineStill 800T.</li>
          <li><strong>Cars and water.</strong> Rotate a polarizer to cut reflections, then check shutter speed. The filter costs light.</li>
          <li><strong>Exposure.</strong> Aperture sets depth of field and how much light enters. Shutter speed sets motion blur. Use ISO to make up the exposure after choosing those two. Stabilization helps steady the camera, but moving subjects still need a fast shutter.</li>
          <li><strong>Dynamic range.</strong> DR200 starts at ISO 250 and DR400 at ISO 500. The exposure ranges above are starting points. Adjust them for the light, subject movement, and highlights.</li>
        </ul>
      </section>

      {photographedScenes.length > 0 && <X100VIPhotoComparison scenes={photographedScenes} />}

      <p className="text-sm text-gray-600 dark:text-gray-400">
        <a className="underline underline-offset-4" href="https://github.com/anmho/x100vi-recipes">All seven recipe files</a>
        <span aria-hidden="true"> · </span>
        <a className="underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/menu_shooting/image_quality_setting/">Fujifilm image quality menu</a>
        <span aria-hidden="true"> · </span>
        <a className="underline underline-offset-4" href="https://fujifilm-dsc.com/en/manual/x100vi/taking_photo/flash/">Fujifilm flash guide</a>
      </p>
    </div>
  );
}
