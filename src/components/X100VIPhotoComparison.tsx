'use client';

import { useState } from 'react';
import Image from 'next/image';
import { recipes, type ComparisonImage, type ComparisonSceneData } from '@/lib/x100viRecipes';

export default function X100VIPhotoComparison({ scenes }: { scenes: ComparisonSceneData[] }) {
  const [sceneId, setSceneId] = useState(scenes[0].id);
  const scene = scenes.find((frame) => frame.id === sceneId) ?? scenes[0];

  return (
    <section id="comparison" className="scroll-mt-24">
      <h2 className="mb-3 text-2xl font-medium text-gray-900 dark:text-gray-100">Photo comparisons</h2>
      {scenes.length > 1 && (
        <label className="mb-4 block text-sm">
          Scene
          <select
            className="ml-2 border border-gray-300 bg-transparent px-2 py-1 dark:border-gray-700"
            value={scene.id}
            onChange={(event) => setSceneId(event.target.value)}
          >
            {scenes.map((frame) => <option key={frame.id} value={frame.id}>{frame.scene}</option>)}
          </select>
        </label>
      )}
      <ScenePhotos key={scene.id} scene={scene} />
    </section>
  );
}

function ScenePhotos({ scene }: { scene: ComparisonSceneData }) {
  const [visible, setVisible] = useState(() => scene.files.map((_, index) => index));
  const [reveal, setReveal] = useState(50);
  const photos = visible.map((index) => scene.files[index]);

  function togglePhoto(index: number) {
    setVisible((current) => {
      if (!current.includes(index)) return [...current, index].sort((a, b) => a - b);
      if (current.length === 1) return current;
      return current.filter((item) => item !== index);
    });
  }

  return (
    <>
      {scene.files.length > 1 && (
        <fieldset className="mb-4">
          <legend className="text-sm font-medium">Photos to show</legend>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {scene.files.map((file, index) => (
              <label key={file.src} className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={visible.includes(index)}
                  disabled={visible.length === 1 && visible.includes(index)}
                  onChange={() => togglePhoto(index)}
                />
                {photoLabel(file)}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {photos.length === 2 && (
        <div className="mb-4">
          <div className="relative aspect-[3/2]" aria-hidden="true">
            <PhotoImage file={photos[1]} />
            <div className="absolute inset-0" style={{ clipPath: 'inset(0 ' + (100 - reveal) + '% 0 0)' }}>
              <PhotoImage file={photos[0]} />
            </div>
          </div>
          <label className="mt-2 flex items-center gap-3 text-sm">
            Compare photos
            <input
              type="range"
              className="flex-1"
              min={0}
              max={100}
              value={reveal}
              aria-valuetext={reveal + '% ' + photoLabel(photos[0]) + ', ' + (100 - reveal) + '% ' + photoLabel(photos[1])}
              onChange={(event) => setReveal(Number(event.target.value))}
            />
          </label>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {photos.map((file) => (
          <figure key={file.src} className="m-0">
            <a href={file.src} className="relative block aspect-[3/2]" aria-label={'Open full size: ' + file.alt}>
              <PhotoImage file={file} />
            </a>
            <figcaption className="mt-2 text-sm">
              <strong>{photoLabel(file)}</strong>
              {file.caption && <p>{file.caption}</p>}
              {file.cameraSettings && <p>{file.cameraSettings}</p>}
              {file.exif && <p>{Object.entries(file.exif).map(([label, value]) => label + ' ' + value).join(' · ')}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
      {scene.observation && <p className="mt-4">{scene.observation}</p>}
    </>
  );
}

function photoLabel(file: ComparisonImage) {
  const recipeId = file.recipeId.replace(/^stock-/, '');
  const recipe = recipes.find((item) => item.id === recipeId);
  if (file.kind === 'stock') return (recipe?.simulation ?? recipeId) + ' (stock)';
  return recipe?.name ?? recipeId;
}

function PhotoImage({ file }: { file: ComparisonImage }) {
  return (
    <Image
      src={file.src}
      alt={file.alt}
      fill
      sizes="(max-width: 640px) 100vw, 48rem"
      className="object-contain"
      unoptimized
    />
  );
}
