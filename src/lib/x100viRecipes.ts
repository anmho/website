export type Recipe = {
  id: string;
  slot: string;
  name: string;
  simulation: string;
  recipeFile: string;
  source?: { label: string; href: string };
  settings: Record<string, string>;
  use: string;
};

// Settings follow the saved profiles in anmho/x100vi-recipes.
export const recipes: Recipe[] = [
  {
    id: 'provia-rich', slot: 'C1', name: 'Provia Rich', simulation: 'Provia / Standard', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/provia-rich.json',
    source: { label: "Reggie’s Portra (inspiration)", href: 'https://fujixweekly.com/2025/12/03/reggies-portra-in-x-trans-v-cameras/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Provia / Standard', 'Dynamic Range': 'Auto', 'White Balance': 'Auto · R +2 / B −4', 'Highlight': '−1', 'Shadow': '−1', 'Color': '+2', 'Noise Reduction': '−4', 'Sharpness': '−2', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Strong', 'Color Chrome FX Blue': 'Weak', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'On', 'Color Space': 'sRGB' },
    use: 'My default for travel, cars, and everyday photos. Color +2 gives Provia fuller color, while highlights and shadows at −1 keep contrast softer. I got here by starting with Reggie’s Portra and switching the base to Provia.',
  },
  {
    id: 'fujicolor-100-industrial', slot: 'C2', name: 'Fujicolor 100 Industrial', simulation: 'Reala Ace', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/fujicolor-100-industrial.json',
    source: { label: 'FUJI X WEEKLY recipe', href: 'https://fujixweekly.com/2024/04/05/fujicolor-100-industrial-fujifilm-x100vi-x-trans-v-film-simulation-recipe/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Reala Ace', 'Dynamic Range': 'DR400', 'White Balance': '3100K · R +8 / B −8 (fixed)', 'Highlight': '+0.5', 'Shadow': '+1.5', 'Color': '−1', 'Noise Reduction': '−4', 'Sharpness': '−1', 'Clarity': '0 (modified from original recipe)', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Weak', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    use: 'For quiet streets or tungsten light. Reala Ace, Color −1, and Shadow +1.5 give it muted color and darker shadows. The fixed 3100 K white balance can give skin a cast in daylight or mixed light. I switch to Reggie’s Portra when the light keeps changing.',
  },
  {
    id: 'reggies-portra', slot: 'C3', name: "Reggie's Portra", simulation: 'Classic Chrome', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/reggies-portra.json',
    source: { label: 'Reggie’s Portra on Fuji X Weekly', href: 'https://fujixweekly.com/2025/12/03/reggies-portra-in-x-trans-v-cameras/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Classic Chrome', 'Dynamic Range': 'Auto', 'White Balance': 'Auto · R 0 / B 0', 'Highlight': '0', 'Shadow': '0', 'Color': '+2', 'Noise Reduction': '−4', 'Sharpness': '−2', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Strong', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    use: 'My pick for architecture and cars when I want muted color and firmer shadows. It shares Provia Rich’s grain, Color +2, and sharpness. Classic Chrome and the tone controls at zero make the biggest difference.',
  },
  {
    id: 'eddys-point-and-shoot', slot: 'C4', name: "Eddy's Point & Shoot", simulation: 'Classic Negative', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/eddys-point-and-shoot.json',
    source: { label: 'Eddy Maynard', href: 'https://www.youtube.com/@EddyMaynard' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Classic Negative', 'Dynamic Range': 'DR200', 'White Balance': 'Auto · R 0 / B 0', 'Highlight': '+1', 'Shadow': '0', 'Color': '+3', 'Noise Reduction': '−4', 'Sharpness': '−4', 'Clarity': '0', 'Grain Effect': 'Strong · Large', 'Color Chrome Effect': 'Off', 'Color Chrome FX Blue': 'Weak', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    use: 'For direct flash, parties, and quick snapshots. Strong/Large grain and Sharpness −4 give it the roughest texture of the seven. My slot uses Auto white balance with no shift.',
  },
  {
    id: 'summer-chrome', slot: 'C5', name: 'Summer Chrome', simulation: 'Eterna / Cinema', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/summer-chrome.json',
    source: { label: 'Summer Chrome by Osan Bilgi', href: 'https://www.osan-bilgi.com/summer-chrome' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Eterna / Cinema', 'Dynamic Range': 'DR100', 'White Balance': 'Auto · R +5 / B −6', 'Highlight': '−2', 'Shadow': '−2', 'Color': '+4', 'Noise Reduction': '−4', 'Sharpness': '−4', 'Clarity': '0', 'Grain Effect': 'Strong · Large', 'Color Chrome Effect': 'Off', 'Color Chrome FX Blue': 'Strong', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    use: 'For golden-hour landscapes. The warm white balance shift, Color +4, and tone settings of −2 give it saturated color and soft contrast. It can turn skin orange. My version uses Eterna. Osan Bilgi’s original uses Classic Chrome.',
  },
  {
    id: 'eterna-ethereal', slot: 'C6', name: 'Eterna Ethereal', simulation: 'Eterna / Cinema', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/eterna-ethereal.json',
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Eterna / Cinema', 'Dynamic Range': 'DR200', 'White Balance': 'Auto · R 0 / B 0', 'Highlight': '−1', 'Shadow': '−1', 'Color': '+1', 'Noise Reduction': '−4', 'Sharpness': '−1', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Weak', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'On', 'Color Space': 'sRGB' },
    use: 'For overcast days, flowers by a window, or streets lit by storefronts. Eterna and tone settings of −1 soften contrast. Auto white balance with no shift keeps it subtler than Summer Chrome.',
  },
  {
    id: 'natural-ambience', slot: 'C7', name: 'Natural Ambience', simulation: 'Astia / Soft', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/natural-ambience.json',
    source: { label: 'Natural Ambience on Film Recipes', href: 'https://film.recipes/2023/04/07/natural-ambience-a-pure-tones-film-recipe/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Astia / Soft', 'Dynamic Range': 'DR200', 'White Balance': 'Auto Ambience Priority · R +1 / B −2', 'Highlight': '0', 'Shadow': '+1', 'Color': '+1', 'Noise Reduction': '−4', 'Sharpness': '−1', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Weak', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    use: 'My first choice for portraits and indoor candids. Astia and Color +1 keep color gentle. Ambience Priority retains some warmth indoors. I switch to Provia Rich when the surroundings matter as much as the person.',
  },
];

export const comparisonScenes = [
  'Daylight portrait', 'Indoor portrait', 'Selfie', 'Group photograph', 'Direct-flash nightlife', 'Nighttime city', 'Automotive daylight', 'Automotive nighttime', 'Urban architecture', 'Green landscape', 'Coastal landscape', 'Golden hour', 'Overcast countryside', 'Backlit ethereal subject',
];

export type ComparisonImage = {
  recipeId: string;
  kind: 'recipe' | 'stock';
  src: string;
  alt: string;
  caption?: string;
  cameraSettings?: string;
  exif?: Record<string, string>;
};

export type ComparisonSceneData = {
  id: string;
  scene: string;
  files: ComparisonImage[];
  observation?: string;
  status: 'pending' | 'shot' | 'reviewed';
};

// Add captured photographs here. Use recipeId `stock-provia-rich` (or another
// simulation label) and kind `stock` for a stock-simulation reference frame.
export const comparisonFrames: ComparisonSceneData[] = comparisonScenes.map((scene) => ({
  id: scene.toLowerCase().replaceAll(' ', '-'), scene, files: [], status: 'pending',
}));
