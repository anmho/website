export type Recipe = {
  id: string;
  slot: string;
  name: string;
  simulation: string;
  recipeFile: string;
  source?: { label: string; href: string };
  settings: Record<string, string>;
  palette: string;
  character: string;
  tags: string[];
  spectrums: Record<string, number>;
};

// Recipe settings transcribed from Andrew's X100VI camera backup dated 2026-12-13.
// Numeric spectrum positions are subjective editorial placements, not measured output.
export const recipes: Recipe[] = [
  {
    id: 'provia-rich', slot: 'C1', name: 'Provia Rich', simulation: 'Provia / Standard', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/provia-rich.json',
    source: { label: "Reggie’s Portra · inspiration", href: 'https://fujixweekly.com/2025/12/03/reggies-portra-in-x-trans-v-cameras/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Provia / Standard', 'Dynamic Range': 'Auto', 'White Balance': 'Auto · R +2 / B −4', 'Highlight': '−1', 'Shadow': '−1', 'Color': '+2', 'Noise Reduction': '−4', 'Sharpness': '−2', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Strong', 'Color Chrome FX Blue': 'Weak', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'On', 'Color Space': 'sRGB' },
    palette: 'Full greens, lively reds, and warm familiar color; the Auto WB bias leans gently warm.', character: 'Rich environmental color with eased tonal edges and a quiet film-like surface.', tags: ['everyday', 'cars', 'travel'],
    spectrums: { natural: 28, analog: 48, warmth: 60, saturation: 73, contrast: 40, cinematic: 34, dreamy: 26, people: 53 },
  },
  {
    id: 'fujicolor-100-industrial', slot: 'C2', name: 'Fujicolor 100 Industrial', simulation: 'Reala Ace', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/fujicolor-100-industrial.json',
    source: { label: 'FUJI X WEEKLY recipe', href: 'https://fujixweekly.com/2024/04/05/fujicolor-100-industrial-fujifilm-x100vi-x-trans-v-film-simulation-recipe/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Reala Ace', 'Dynamic Range': 'DR400', 'White Balance': '3100K · R +8 / B −8 (fixed)', 'Highlight': '+0.5', 'Shadow': '+1.5', 'Color': '−1', 'Noise Reduction': '−4', 'Sharpness': '−1', 'Clarity': '0 (modified from original recipe)', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Weak', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    palette: 'Restrained color, steady shadow weight, and tungsten-balanced warmth that can shift with the light.', character: 'Quiet, observational color-negative nostalgia with a fixed white balance.', tags: ['streets', 'vintage', 'overcast'],
    spectrums: { natural: 48, analog: 86, warmth: 79, saturation: 37, contrast: 69, cinematic: 49, dreamy: 33, people: 45 },
  },
  {
    id: 'reggies-portra', slot: 'C3', name: "Reggie's Portra", simulation: 'Classic Chrome', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/reggies-portra.json',
    source: { label: 'FUJI X WEEKLY · Reggie’s Portra', href: 'https://fujixweekly.com/2025/12/03/reggies-portra-in-x-trans-v-cameras/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Classic Chrome', 'Dynamic Range': 'Auto', 'White Balance': 'Auto · R 0 / B 0', 'Highlight': '0', 'Shadow': '0', 'Color': '+2', 'Noise Reduction': '−4', 'Sharpness': '−2', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Strong', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    palette: 'Muted blues and greens with a modest warmth in skin and earth tones.', character: 'An editorial, low-chroma base with deep color handling and firmer shadow separation.', tags: ['editorial', 'streets', 'cars'],
    spectrums: { natural: 41, analog: 73, warmth: 53, saturation: 39, contrast: 72, cinematic: 65, dreamy: 38, people: 48 },
  },
  {
    id: 'eddys-point-and-shoot', slot: 'C4', name: "Eddy's Point & Shoot", simulation: 'Classic Negative', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/eddys-point-and-shoot.json',
    source: { label: 'Eddy Maynard · original recipe settings', href: 'https://www.youtube.com/@EddyMaynard' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Classic Negative', 'Dynamic Range': 'DR200', 'White Balance': 'Auto · R 0 / B 0', 'Highlight': '+1', 'Shadow': '0', 'Color': '+3', 'Noise Reduction': '−4', 'Sharpness': '−4', 'Clarity': '0', 'Grain Effect': 'Strong · Large', 'Color Chrome Effect': 'Off', 'Color Chrome FX Blue': 'Weak', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    palette: 'Punchy consumer-film color with lively contrast and pronounced grain.', character: 'Loose, immediate snapshot energy; the camera backup uses neutral Auto WB.', tags: ['nightlife', 'flash', 'snapshots'],
    spectrums: { natural: 15, analog: 88, warmth: 50, saturation: 79, contrast: 73, cinematic: 41, dreamy: 17, people: 61 },
  },
  {
    id: 'summer-chrome', slot: 'C5', name: 'Summer Chrome', simulation: 'Eterna / Cinema', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/summer-chrome.json',
    source: { label: 'Osan Bilgi · original Summer Chrome', href: 'https://www.osan-bilgi.com/summer-chrome' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Eterna / Cinema', 'Dynamic Range': 'DR100', 'White Balance': 'Auto · R +5 / B −6', 'Highlight': '−2', 'Shadow': '−2', 'Color': '+4', 'Noise Reduction': '−4', 'Sharpness': '−4', 'Clarity': '0', 'Grain Effect': 'Strong · Large', 'Color Chrome Effect': 'Off', 'Color Chrome FX Blue': 'Strong', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    palette: 'Golden warmth, saturated color, faded tones, and weighty grain; skin can turn yellow or orange.', character: 'Dreaminess through a deliberate warm color cast and softened detail.', tags: ['golden-hour', 'landscapes', 'summer'],
    spectrums: { natural: 12, analog: 82, warmth: 95, saturation: 89, contrast: 31, cinematic: 72, dreamy: 83, people: 25 },
  },
  {
    id: 'eterna-ethereal', slot: 'C6', name: 'Eterna Ethereal', simulation: 'Eterna / Cinema', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/eterna-ethereal.json',
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Eterna / Cinema', 'Dynamic Range': 'DR200', 'White Balance': 'Auto · R 0 / B 0', 'Highlight': '−1', 'Shadow': '−1', 'Color': '+1', 'Noise Reduction': '−4', 'Sharpness': '−1', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Weak', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'On', 'Color Space': 'sRGB' },
    palette: 'Subdued, balanced color; neutral Auto WB avoids forcing warmth into soft light.', character: 'A low-contrast cinematic base, with delicate highlights and atmosphere from light itself.', tags: ['cinematic', 'overcast', 'flowers'],
    spectrums: { natural: 62, analog: 52, warmth: 48, saturation: 29, contrast: 20, cinematic: 91, dreamy: 89, people: 58 },
  },
  {
    id: 'natural-ambience', slot: 'C7', name: 'Natural Ambience', simulation: 'Astia / Soft', recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/natural-ambience.json',
    source: { label: 'Original recipe page', href: 'https://film.recipes/2023/04/07/natural-ambience-a-pure-tones-film-recipe/' },
    settings: { 'Image Quality': 'Fine + RAW', 'Image Size': 'Large · 3:2', 'Film Simulation': 'Astia / Soft', 'Dynamic Range': 'DR200', 'White Balance': 'Auto Ambience Priority · R +1 / B −2', 'Highlight': '0', 'Shadow': '+1', 'Color': '+1', 'Noise Reduction': '−4', 'Sharpness': '−1', 'Clarity': '0', 'Grain Effect': 'Weak · Small', 'Color Chrome Effect': 'Weak', 'Color Chrome FX Blue': 'Off', 'Smooth Skin Effect': 'Off', 'Lens Modulation Optimizer': 'Not specified', 'Color Space': 'Not specified' },
    palette: 'Gentle, flattering color with enough lift for skin, fabric, and quiet surroundings.', character: 'A subject-first look that leaves the scene recognizable and the preset unobtrusive.', tags: ['portraits', 'dates', 'lifestyle'],
    spectrums: { natural: 82, analog: 43, warmth: 57, saturation: 55, contrast: 46, cinematic: 42, dreamy: 41, people: 91 },
  },
];

export const axes = [
  { id: 'natural', label: 'Natural ↔ edited', left: 'Natural', right: 'Heavily edited' },
  { id: 'analog', label: 'Digital ↔ analog', left: 'Digital', right: 'Vintage analog' },
  { id: 'warmth', label: 'Cool ↔ warm', left: 'Cool', right: 'Warm' },
  { id: 'saturation', label: 'Muted ↔ saturated', left: 'Muted', right: 'Saturated' },
  { id: 'contrast', label: 'Soft ↔ contrasty', left: 'Soft', right: 'High contrast' },
  { id: 'cinematic', label: 'Conventional ↔ cinematic', left: 'Conventional', right: 'Cinematic' },
  { id: 'dreamy', label: 'Grounded ↔ ethereal', left: 'Grounded', right: 'Dreamy' },
  { id: 'people', label: 'Landscapes ↔ people', left: 'Landscapes', right: 'People' },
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

export const quickGuide = [
  ['Everyday life', 'Provia Rich', 'Natural Ambience'], ['Selfies', 'Natural Ambience', 'Provia Rich'], ['Portraits', 'Natural Ambience', 'Eterna Ethereal'], ['Dates', 'Natural Ambience', 'Eterna Ethereal'], ['Cars', 'Provia Rich', "Reggie's Portra"], ['Automotive editorials', "Reggie's Portra", 'Provia Rich'], ['City streets', 'Fujicolor 100 Industrial', "Reggie's Portra"], ['Architecture', "Reggie's Portra", 'Provia Rich'], ['Natural landscapes', 'Provia Rich', 'Fujicolor 100 Industrial'], ['Artistic landscapes', 'Summer Chrome', 'Eterna Ethereal'], ['Golden hour', 'Summer Chrome', 'Provia Rich'], ['Overcast weather', 'Eterna Ethereal', 'Fujicolor 100 Industrial'], ['Nightlife', "Eddy's Point & Shoot", 'Provia Rich'], ['Direct flash', "Eddy's Point & Shoot", 'Provia Rich'], ['Vintage Japanese photography', 'Fujicolor 100 Industrial', "Eddy's Point & Shoot"], ['Beabadoobee mood', 'Fujicolor 100 Industrial', "Eddy's Point & Shoot"], ['Laufey mood', 'Eterna Ethereal', 'Natural Ambience'], ['Ethereal photography', 'Eterna Ethereal', 'Summer Chrome'], ['Cinematic realism', 'Eterna Ethereal', 'Provia Rich'],
];
