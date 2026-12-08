// Difficulty level and the core lesson each style teaches.
// Beginner styles teach fundamentals: hierarchy, type, grid, color, borders.
// Intermediate styles teach depth, light, translucency, texture and cultural reference.

export const LEARNING = {
  // Beginner
  flat: { level: 'beginner', teaches: 'Hierarchy from color and size alone, with no depth' },
  swiss: { level: 'beginner', teaches: 'Grids, type scale and asymmetry' },
  editorial: { level: 'beginner', teaches: 'Typography: serifs, kickers, rules and rhythm' },
  bauhaus: { level: 'beginner', teaches: 'Shape and primary color as structure' },
  'brutalist-web': { level: 'beginner', teaches: 'What browser defaults give you for free' },
  material: { level: 'beginner', teaches: 'Elevation systems and consistent shadows' },
  bento: { level: 'beginner', teaches: 'CSS Grid areas and importance shown by size' },
  neubrutalism: { level: 'beginner', teaches: 'Hard shadows, borders and press states' },
  'windows-95': { level: 'beginner', teaches: 'Light-source logic with layered inset shadows' },
  terminal: { level: 'beginner', teaches: 'Monospace layout and pseudo-element content' },
  japandi: { level: 'beginner', teaches: 'Whitespace, restraint and warm neutrals' },
  'hand-drawn': { level: 'beginner', teaches: 'Irregular border-radius and personality through type' },

  // Intermediate
  skeuomorphism: { level: 'intermediate', teaches: 'Gradients, texture and affordance through realism' },
  neumorphism: { level: 'intermediate', teaches: 'Dual shadows, and why low contrast fails' },
  claymorphism: { level: 'intermediate', teaches: 'Combining inner and outer shadows into volume' },
  glassmorphism: { level: 'intermediate', teaches: 'backdrop-filter, transparency and fallbacks' },
  'liquid-glass': { level: 'intermediate', teaches: 'Specular highlights and the legibility limits of clear glass' },
  aurora: { level: 'intermediate', teaches: 'Blurred gradient layers, motion and dark-mode contrast' },
  organic: { level: 'intermediate', teaches: 'SVG noise, blob shapes and texture' },
  'isometric-3d': { level: 'intermediate', teaches: 'Stacked shadows and conic-gradient lighting' },
  pixel: { level: 'intermediate', teaches: 'Box-shadow borders and fixed palettes' },
  y2k: { level: 'intermediate', teaches: 'Glossy gradients and gradient-clipped text' },
  'frutiger-aero': { level: 'intermediate', teaches: 'Gloss highlights and layered backgrounds' },
  vaporwave: { level: 'intermediate', teaches: 'CSS masks and 3D perspective transforms' },
  memphis: { level: 'intermediate', teaches: 'Patterns, clip-path shapes and controlled chaos' },
  'art-deco': { level: 'intermediate', teaches: 'Symmetry, ornament and repeating-conic-gradient' },
  cyberpunk: { level: 'intermediate', teaches: 'clip-path cut corners and glitch effects' },
  'paper-collage': { level: 'intermediate', teaches: 'Rotation, layering and torn-edge clip-paths' },
};

// Recommended study order for the Learn page.
export const TRACKS = [
  {
    id: 'beginner',
    title: 'Beginner track',
    blurb:
      'Fundamentals first. These styles change one or two variables at a time (type, grid, color, borders), so you can see cause and effect clearly. Study them in order.',
    ids: ['flat', 'swiss', 'editorial', 'bauhaus', 'brutalist-web', 'material', 'bento', 'neubrutalism', 'windows-95', 'terminal', 'japandi', 'hand-drawn'],
  },
  {
    id: 'intermediate',
    title: 'Intermediate track',
    blurb:
      'Depth, light, material and culture. These styles layer several techniques and carry real accessibility trade-offs, which makes them good case-study material.',
    ids: ['skeuomorphism', 'neumorphism', 'claymorphism', 'glassmorphism', 'liquid-glass', 'aurora', 'organic', 'isometric-3d', 'pixel', 'y2k', 'frutiger-aero', 'vaporwave', 'memphis', 'art-deco', 'cyberpunk', 'paper-collage'],
  },
];

export const LEVELS = [
  { id: 'all', label: 'Any level' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
];
