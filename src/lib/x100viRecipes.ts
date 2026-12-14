export type Recipe = {
  id: string;
  slot: string;
  name: string;
  simulation: string;
  recipeFile: string;
  source?: { label: string; href: string };
  settings: Record<string, string>;
  use: string;
  exposure: string;
};

// Settings transcribed from anmho/x100vi-recipes (81eb5c7).
export const recipes: Recipe[] = [
  {
    id: 'provia-rich',
    slot: 'C1',
    name: 'Provia Rich',
    simulation: 'Provia / Standard',
    recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/provia-rich.json',
    source: { label: 'Reggie’s Portra (inspiration)', href: 'https://reggiebphotography.com/blog/the-most-versatile-fujifilm-x-trans-iv-film-simulation-recipe-reggies-portra' },
    settings: {
      'Image Size': 'Large · 3:2',
      'Image Quality': 'Fine + RAW',
      'Film Simulation': 'Provia / Standard',
      'Grain Effect': 'Weak · Small',
      'Color Chrome Effect': 'Strong',
      'Color Chrome FX Blue': 'Weak',
      'White Balance': 'Auto · R +2 / B −4',
      'Dynamic Range': 'Auto',
      'Smooth Skin Effect': 'Off',
      'D Range Priority': 'Off',
      'Lens Modulation Optimizer': 'On',
      'Color Space': 'sRGB',
      'Highlight': '−1',
      'Shadow': '−1',
      'Color': '+2',
      'Sharpness': '−2',
      'Noise Reduction': '−4',
      'Clarity': '0',
    },
    use: 'My default for cars, travel, and everyday photos. Color +2 gives Provia fuller color, with highlights and shadows at −1 for softer contrast.',
    exposure: 'For food or buildings, start at f/4–5.6, 1/125 s, and Auto ISO 125–3200. Try 1/60 s for still subjects or 1/500–1/1000 s for moving cars. Allow ISO 6400 indoors if needed.',
  },
  {
    id: 'fujicolor-100-industrial',
    slot: 'C2',
    name: 'Fujicolor 100 Industrial',
    simulation: 'Reala Ace',
    recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/fujicolor-100-industrial.json',
    source: { label: 'Fujicolor 100 Industrial on Fuji X Weekly', href: 'https://fujixweekly.com/2024/04/05/fujicolor-100-industrial-fujifilm-x100vi-x-trans-v-film-simulation-recipe/' },
    settings: {
      'Image Size': 'Large · 3:2',
      'Image Quality': 'Fine + RAW',
      'Film Simulation': 'Reala Ace',
      'Grain Effect': 'Weak · Small',
      'Color Chrome Effect': 'Weak',
      'Color Chrome FX Blue': 'Off',
      'White Balance': '3100 K · R +8 / B −8',
      'Dynamic Range': 'DR400',
      'Highlight': '+0.5',
      'Shadow': '+1.5',
      'Color': '−1',
      'Sharpness': '−1',
      'Noise Reduction': '−4',
      'Clarity': '0',
    },
    use: 'For quiet streets, train stations, and countryside. Reala Ace, Color −1, and Shadow +1.5 give it muted color and darker shadows. Check skin tones in daylight or mixed light with the fixed 3100 K white balance.',
    exposure: 'Try f/4–5.6 for depth and Auto ISO 500–6400. Start at 1/250 s on the street, 1/500 s or faster for trains, or 1/60–1/125 s for still architecture.',
  },
  {
    id: 'reggies-portra',
    slot: 'C3',
    name: "Reggie's Portra",
    simulation: 'Classic Chrome',
    recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/reggies-portra.json',
    source: {
      label: 'Reggie Ballesteros’s recipe and examples',
      href: 'https://reggiebphotography.com/blog/the-most-versatile-fujifilm-x-trans-iv-film-simulation-recipe-reggies-portra',
    },
    settings: {
      'Image Size': 'Large · 3:2',
      'Image Quality': 'Fine + RAW',
      'Film Simulation': 'Classic Chrome',
      'Grain Effect': 'Weak · Small',
      'Color Chrome Effect': 'Strong',
      'Color Chrome FX Blue': 'Off',
      'Smooth Skin Effect': 'Off',
      'White Balance': 'Auto · R 0 / B 0',
      'Dynamic Range': 'Auto',
      'D Range Priority': 'Off',
      'Highlight': '0',
      'Shadow': '0',
      'Color': '+2',
      'Sharpness': '−2',
      'Noise Reduction': '−4',
      'Clarity': '0',
    },
    use: 'My pick for an editorial look on streets, cars, or architecture. Classic Chrome gives it more muted color than Provia Rich. This saved version uses unshifted Auto white balance.',
    exposure: 'Start at f/4 and 1/125–1/250 s for streets and cars. For still architecture, try f/8 and check the shutter speed. Start with Auto ISO 125–3200.',
  },
  {
    id: 'eddys-point-and-shoot',
    slot: 'C4',
    name: 'Eddy\'s Point & Shoot',
    simulation: 'Classic Negative',
    recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/eddys-point-and-shoot.json',
    source: { label: 'Eddy Maynard’s recipe', href: 'https://www.youtube.com/watch?v=yvpPy6mt01c' },
    settings: {
      'Image Size': 'Large · 3:2',
      'Image Quality': 'Fine + RAW',
      'Film Simulation': 'Classic Negative',
      'Grain Effect': 'Strong · Large',
      'Color Chrome Effect': 'Off',
      'Color Chrome FX Blue': 'Weak',
      'White Balance': 'Auto · R 0 / B 0',
      'Dynamic Range': 'DR200',
      'Smooth Skin Effect': 'Off',
      'D Range Priority': 'Off',
      'Highlight': '+1',
      'Shadow': '0',
      'Color': '+3',
      'Sharpness': '−4',
      'Noise Reduction': '−4',
      'Clarity': '0',
    },
    use: 'For direct flash, parties, and quick snapshots. Classic Negative, Strong/Large grain, and Sharpness −4 give it a disposable-camera look.',
    exposure: 'Start at f/2.8–4 for group depth, 1/125–1/250 s with the mechanical shutter, and Auto ISO 250–1600. Adjust flash compensation for distance and how much room light you want.',
  },
  {
    id: 'summer-chrome',
    slot: 'C5',
    name: 'Summer Chrome',
    simulation: 'Classic Chrome',
    recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/summer-chrome.json',
    source: { label: 'Summer Chrome by Osan Bilgi', href: 'https://www.osan-bilgi.com/summer-chrome' },
    settings: {
      'Image Size': 'Large · 3:2',
      'Image Quality': 'Fine + RAW',
      'Film Simulation': 'Classic Chrome',
      'Grain Effect': 'Strong · Large',
      'Color Chrome Effect': 'Off',
      'Color Chrome FX Blue': 'Strong',
      'White Balance': 'Auto · R +5 / B −6',
      'Dynamic Range': 'DR100',
      'Smooth Skin Effect': 'Off',
      'D Range Priority': 'Off',
      'Highlight': '−2',
      'Shadow': '−2',
      'Color': '+4',
      'Sharpness': '−4',
      'Noise Reduction': '−4',
      'Clarity': '0',
    },
    use: 'For beaches and golden-hour landscapes. Classic Chrome, the R +5 / B −6 white balance shift, and Color +4 give it a strong golden cast. Highlights and shadows at −2 keep contrast soft.',
    exposure: 'In daylight, try f/4–5.6, 1/250–1/500 s, and ISO 125–800. At golden hour, try f/2.8–4, 1/125–1/250 s, and Auto ISO 125–1600. Speed up if the highlights are clipping.',
  },
  {
    id: 'eterna-ethereal',
    slot: 'C6',
    name: 'Eterna Ethereal',
    simulation: 'Eterna / Cinema',
    recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/eterna-ethereal.json',
    settings: {
      'Image Size': 'Large · 3:2',
      'Image Quality': 'Fine + RAW',
      'Film Simulation': 'Eterna / Cinema',
      'Grain Effect': 'Weak · Small',
      'Color Chrome Effect': 'Weak',
      'Color Chrome FX Blue': 'Off',
      'White Balance': 'Auto · R 0 / B 0',
      'Dynamic Range': 'DR200',
      'Smooth Skin Effect': 'Off',
      'D Range Priority': 'Off',
      'Lens Modulation Optimizer': 'On',
      'Color Space': 'sRGB',
      'Highlight': '−1',
      'Shadow': '−1',
      'Color': '+1',
      'Sharpness': '−1',
      'Noise Reduction': '−4',
      'Clarity': '0',
    },
    use: 'For fog, overcast landscapes, and window light. Eterna and tone settings of −1 soften contrast, and unshifted Auto white balance keeps the color restrained.',
    exposure: 'Try f/4–5.6 for landscape depth and Auto ISO 250–3200. Start at 1/60–1/125 s for still scenes or 1/250 s for movement. Use a tripod for longer exposures.',
  },
  {
    id: 'natural-ambience',
    slot: 'C7',
    name: 'Natural Ambience',
    simulation: 'Astia / Soft',
    recipeFile: 'https://github.com/anmho/x100vi-recipes/blob/main/natural-ambience.json',
    source: { label: 'Natural Ambience on Film Recipes', href: 'https://film.recipes/2023/04/07/natural-ambience-a-pure-tones-film-recipe/' },
    settings: {
      'Image Size': 'Large · 3:2',
      'Image Quality': 'Fine + RAW',
      'Film Simulation': 'Astia / Soft',
      'Grain Effect': 'Weak · Small',
      'Color Chrome Effect': 'Weak',
      'Color Chrome FX Blue': 'Off',
      'White Balance': 'Auto Ambience Priority · R +1 / B −2',
      'Dynamic Range': 'DR200',
      'D Range Priority': 'Off',
      'Highlight': '0',
      'Shadow': '+1',
      'Color': '+1',
      'Sharpness': '−1',
      'Noise Reduction': '−4',
      'Clarity': '0',
    },
    use: 'My first choice for portraits and indoor candids. Astia and Color +1 keep color gentle, and Ambience Priority retains some warmth indoors.',
    exposure: 'Try f/2–2.8 for softer backgrounds and Auto ISO 250–6400. Start at 1/125 s for seated portraits or 1/250 s for people in motion.',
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
