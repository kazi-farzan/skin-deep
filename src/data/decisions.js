// Case-study notes: what a designer would write after studying each style.
// choices: [area, decision, why]

const d = (goal, choices, tradeoffs, takeaway) => ({ goal, choices, tradeoffs, takeaway });

export const DECISIONS = {
  swiss: d(
    'Communicate clearly and objectively, letting structure replace decoration.',
    [
      ['Layout', 'Strict column grid with a heavy top rule', 'The grid is the identity, and rules show where sections start'],
      ['Type', 'One grotesque family; hierarchy through size and weight only', 'Fewer variables make hierarchy obvious at a glance'],
      ['Color', 'Black, gray and a single red accent', 'One accent always points to the most important thing'],
      ['Depth', 'No shadows or radii at all', 'Flat planes keep attention on type and alignment'],
      ['Interaction', 'Underline inputs and outlined secondary buttons', 'Controls stay quiet so the content stays the hero'],
    ],
    ['Underline-only inputs are easy to miss in forms', 'Feels cold if the content itself is weak'],
    'Limit your variables: when only size and weight change, hierarchy is impossible to miss.'
  ),
  skeuomorphism: d(
    'Teach brand-new touchscreen users what is tappable by imitating familiar objects.',
    [
      ['Material', 'Wood desk background and linen cards', 'Real materials say "this is an object you can handle"'],
      ['Depth', 'Glossy gradients and drop shadows on every control', 'Raised buttons look pressable without instructions'],
      ['Type', 'Serif headings with an embossed text-shadow', 'Letterpress text makes labels feel printed onto the surface'],
      ['Color', 'Natural browns with a saturated green call to action', 'Green stands out from the earthy texture as "go"'],
      ['Interaction', 'Pressed state inverts the gradient and adds an inset shadow', 'Mirrors a physical button being pushed in'],
    ],
    ['Heavy textures distract from content and date quickly', 'Every new component needs custom art'],
    'Affordance comes from metaphor. You can keep the cue (raised = pressable) without the leather.'
  ),
  flat: d(
    'Strip interfaces down for speed, scalability and a digital-native look.',
    [
      ['Color', 'Bright, saturated palette in solid blocks', 'Color does the work that shadows and textures used to do'],
      ['Depth', 'No shadows, gradients or textures', 'Renders fast and scales to any screen'],
      ['Shape', 'Small 4px radius and simple rectangles', 'Neutral shapes let color carry the personality'],
      ['Type', 'Clean sans-serif with heavy heading weights', 'Bold weight makes up for the missing depth cues'],
      ['Interaction', 'Hover darkens the fill; nothing moves', 'Simple feedback that keeps the no-depth rule'],
    ],
    ['Buttons and labels can look alike, so users miss what is clickable', 'Popular flat palettes fail contrast with white text'],
    'If you remove depth, add another clear signal for what is interactive.'
  ),
  material: d(
    'Give a huge ecosystem one consistent, documented system for depth and feedback.',
    [
      ['Depth', 'Fixed elevation levels with layered shadows', 'Height shows what sits on top and what matters more'],
      ['Color', 'One primary and one secondary color', 'A small, predictable palette is easy to theme'],
      ['Type', 'Roboto with uppercase buttons (Material 2)', 'Uppercase separates actions from content text'],
      ['Shape', '4px radius on cards and buttons', 'Slightly soft corners feel friendly but systematic'],
      ['Interaction', 'Shadows grow on hover; filled inputs with a bottom line', 'Feedback that matches the paper metaphor'],
    ],
    ['Out of the box, every product looks like Google', 'Following the spec can replace thinking about your users'],
    'A depth system with fixed elevation levels beats one-off shadows on every component.'
  ),
  glassmorphism: d(
    'Create layered, airy interfaces where context stays visible behind panels.',
    [
      ['Material', 'Semi-transparent white panels with backdrop blur', 'Blur keeps context visible but calm enough for text'],
      ['Color', 'Vivid gradient shapes behind the glass', 'Glass only reads as glass when there is color behind it'],
      ['Border', '1px light border on every panel', 'The bright edge separates panels from a busy background'],
      ['Type', 'White text at medium weights', 'Works on dark-to-bright backgrounds, with care'],
      ['Fallback', 'Solid fill under prefers-reduced-transparency', 'A legible option for people who need it'],
    ],
    ['Contrast changes with whatever sits behind the panel', 'backdrop-filter is expensive on low-end devices'],
    'Design the opaque version first, then add the glass.'
  ),
  neumorphism: d(
    'Bring tactile softness back to flat UI without real-world textures.',
    [
      ['Color', 'Surface and background are the same color', 'Elements look molded out of one material'],
      ['Depth', 'Light shadow top-left, dark shadow bottom-right', 'Two shadows fake one light source and extrusion'],
      ['Shape', 'Large radii everywhere', 'Soft corners suit the molded-plastic idea'],
      ['Interaction', 'Pressed state switches to inset shadows', 'The control looks pushed into the surface'],
      ['Accent', 'Color only on text and the progress fill', 'Keeps the monochrome mood while marking what matters'],
    ],
    ['Boundaries rely on faint shadows many people cannot see', 'Pressed and unpressed states can look almost identical'],
    'Never rely on shadow alone to show where a control is or what state it is in.'
  ),
  neubrutalism: d(
    'Stand out from polished corporate SaaS while staying usable and friendly.',
    [
      ['Border', '3px solid black outline on everything', 'Unmistakable edges make every element easy to find'],
      ['Depth', 'Offset shadows with no blur', 'Printed-looking depth that still reads as raised'],
      ['Color', 'A different saturated pastel per card', 'Color separates sections and adds energy'],
      ['Type', 'Chunky grotesque with uppercase headings', 'Matches the loud, confident tone'],
      ['Interaction', 'Buttons lift on hover and slam down on click', 'Exaggerated motion makes feedback physical and fun'],
    ],
    ['Heavy outlines get noisy in dense UIs', 'Hard to make feel premium'],
    'Strong borders and hard shadows give excellent affordance. Personality can come from them, not ornament.'
  ),
  claymorphism: d(
    'Make interfaces feel soft, friendly and toy-like, matching 3D illustration trends.',
    [
      ['Depth', 'Outer shadow plus an inner highlight and inner shadow', 'Three shadows make the surface look inflated'],
      ['Color', 'A different pastel fill per card', "Avoids neumorphism's same-color problem"],
      ['Shape', 'Very large 32px radii', 'Puffy corners support the clay idea'],
      ['Type', 'Rounded, heavy sans (Nunito 900)', 'Round letters echo the rounded shapes'],
      ['Interaction', 'Buttons grow on hover and squish on press', 'Bouncy motion suits a playful material'],
    ],
    ['Pastel-on-pastel text easily fails contrast', 'Can look childish for serious products'],
    'Combine inner and outer shadows to describe a volume, not just a lift.'
  ),
  bento: d(
    'Show many features at once, with importance signaled by tile size.',
    [
      ['Layout', 'Four-column grid with named areas; hero tile spans 2×2', 'Size equals importance, visible before reading'],
      ['Shape', 'Large, uniform 26px radius', 'Matching corners unify tiles of different sizes'],
      ['Color', 'Light tiles plus one dark and one blue tile', 'Contrasting tiles create rhythm and pull the eye'],
      ['Depth', 'No shadows, only background contrast', 'The grid itself provides structure'],
      ['Responsive', 'Container query collapses to two columns', 'Tiles reflow without a new design'],
    ],
    ['Reading order can differ from visual order', 'Each tile needs one strong idea or the grid feels random'],
    'Grid template areas let you draw hierarchy as a map, then redraw it per breakpoint.'
  ),
  aurora: d(
    'Make minimal, technical products feel premium and alive without illustration.',
    [
      ['Color', 'Near-black base with large blurred color fields', 'Glowing light adds energy while the UI stays minimal'],
      ['Motion', 'Slow drift animation on the glows', 'Subtle movement suggests a living product'],
      ['Depth', 'Hairline borders and translucent cards', 'Light edges define panels on dark backgrounds'],
      ['Type', 'Tight, bold sans with gradient numbers', 'Gradient text ties key data to the glow'],
      ['Accent', 'Gradient buttons with a colored glow', 'The main action is the brightest thing on screen'],
    ],
    ['Gray secondary text on black often fails contrast', 'Large blurs and animation cost performance and battery'],
    'On dark UIs the brightest element wins attention, so make it your primary action.'
  ),
  y2k: d(
    'Capture millennium-era optimism about technology: shiny, futuristic, fun.',
    [
      ['Color', 'Pastel pink-to-blue sky gradient', 'A dreamy, optimistic backdrop typical of the era'],
      ['Gloss', 'Buttons with a hard highlight split at 50%', 'The sharp gloss line reads instantly as candy plastic'],
      ['Type', 'Wide techy display font and chrome gradient text', 'Signals futurism the way early-2000s graphics did'],
      ['Shape', 'Pill buttons and rounded cards with white outlines', 'Bubbly shapes match the gloss'],
      ['Decoration', 'Four-point sparkles made with clip-path', 'Cheap, scalable ornaments with no images'],
    ],
    ['Gradient text reduces legibility', 'Tied to youth culture and can feel unserious'],
    'A hard color stop at 50% is the whole trick behind glossy buttons.'
  ),
  'frutiger-aero': d(
    'Present technology as clean, natural and optimistic.',
    [
      ['Backdrop', 'Blue sky over a green grass horizon', 'Nature imagery softens technology'],
      ['Gloss', 'Aqua buttons with a bright top half and darker bottom half', 'The glossy signature of the Vista era'],
      ['Material', 'Light translucent panels', 'Airy and clean, like glass against the sky'],
      ['Decoration', 'Bubbles from radial gradients', 'Water and air motifs suggest freshness'],
      ['Progress', 'Green glossy bar', 'A direct echo of Windows progress bars'],
    ],
    ['Can feel dated outside a nostalgic context', 'White text on gloss needs shadows to stay legible'],
    'Gloss is two gradients stacked: a light top half over a saturated bottom half.'
  ),
  vaporwave: d(
    'Express ironic nostalgia for 80s and 90s consumer tech and mall culture.',
    [
      ['Color', 'Purple-to-pink sky with cyan and yellow neon', 'The signature sunset palette of the genre'],
      ['Background', 'Striped sun via CSS mask, plus a perspective grid floor', 'Rebuilds the iconic scene with no images'],
      ['Type', 'Pixel font for UI, Monoton for display, Japanese as ornament', 'Mixes old computer type with aesthetic decoration'],
      ['Depth', 'Offset neon shadows with square corners', 'Retro-graphic depth, not realism'],
      ['Interaction', 'Buttons shift up-left as the shadow grows', 'Arcade-like feedback'],
    ],
    ['Neon on neon is hard to read', 'Decorative Japanese text can feel like a costume if used carelessly'],
    'CSS masks plus perspective transforms can rebuild whole illustrated scenes.'
  ),
  pixel: d(
    'Use the limits of 8-bit hardware as a deliberate, playful style.',
    [
      ['Palette', 'Fixed 16-color PICO-8 palette', 'Constraints create instant coherence'],
      ['Border', 'Four hard box-shadows instead of a border', 'Creates stepped pixel corners that border cannot'],
      ['Type', 'Bitmap-style font at small sizes', 'The defining texture of the style'],
      ['Shape', 'No border-radius anywhere', 'Curves would break the pixel-grid illusion'],
      ['Interaction', 'Inset shadow flips on press', 'Mimics 8-bit button sprites'],
    ],
    ['Pixel fonts are tiring to read at length', 'Hard to make feel professional'],
    'A fixed palette is a design system: fewer choices, more consistency.'
  ),
  terminal: d(
    'Signal power, transparency and developer culture through the command line.',
    [
      ['Color', 'Phosphor green on black, one hue in two shades', 'Monochrome mimics CRT hardware'],
      ['Type', 'Monospace for everything', 'Aligns like code and reads as technical'],
      ['Content', 'Prompts, brackets and box labels via ::before and ::after', 'Adds CLI flavor without changing the markup'],
      ['Texture', 'Scanline overlay and text glow', 'Recreates the CRT screen'],
      ['Interaction', 'Filled primary, outlined secondary', 'Echoes terminal selection highlighting'],
    ],
    ['Glow and scanlines reduce sharpness', 'Can exclude non-technical audiences'],
    'Pseudo-elements can add a whole voice (prompts, brackets) without touching HTML.'
  ),
  memphis: d(
    'Break the rules of good taste with energy, color and playful geometry.',
    [
      ['Pattern', 'Dot-grid background', 'Adds texture and a printed, poster-like feel'],
      ['Color', 'Clashing pink, yellow, teal and purple', 'The deliberate clash is the point'],
      ['Decoration', 'Triangle, circle and zigzag confetti', 'Signature Memphis shapes from clip-path and SVG'],
      ['Depth', 'A different colored offset shadow per card', 'Shadows become another color layer, not realism'],
      ['Type', 'Heavy sans with wavy underlines and tilted badges', 'Playful imperfections everywhere'],
    ],
    ['Busy patterns compete with content', 'Hard to scale beyond a campaign or landing page'],
    'Controlled chaos needs one rule. Here, every card keeps a black outline to hold it together.'
  ),
  'hand-drawn': d(
    'Make the interface feel personal, informal and unfinished on purpose.',
    [
      ['Shape', 'Uneven border-radius values on every box', 'Fakes a hand-drawn wobble in pure CSS'],
      ['Type', 'Marker font for headings, handwriting for body', 'Feels like notes in a sketchbook'],
      ['Background', 'Lined notebook paper', 'Sets the scene immediately'],
      ['Color', 'Ink black with highlighter yellow and pink', 'Mimics pens and markers'],
      ['Interaction', 'Slight rotation on hover', 'Adds imperfection and life'],
    ],
    ['Handwriting fonts slow reading', 'Can look like a wireframe instead of a finished product'],
    'Eight-value border-radius is one of the cheapest ways to add personality.'
  ),
  'paper-collage': d(
    'Bring tactile, human craft to the screen, like a scrapbook or zine.',
    [
      ['Material', 'Kraft background, paper cards, tape and pins', 'Familiar craft objects make it feel handmade'],
      ['Layout', 'Small rotations and overlaps', 'Imperfection signals human hands'],
      ['Shape', 'Torn-edge clip-path and ribbon badges', 'Paper edges without images'],
      ['Type', 'Typewriter display with a serif body', 'Evokes typed labels and printed text'],
      ['Depth', 'Soft paper shadows that lift each scrap', 'Shows layering like a real collage'],
    ],
    ['Rotated text is harder to read', 'Precise alignment is lost by design'],
    'Keep rotations under 2° on anything people need to read.'
  ),
  'isometric-3d': d(
    'Add depth and playfulness without realistic rendering.',
    [
      ['Depth', 'Stacked 2px shadows for a solid extrusion', 'Reads as a thick block, not a floating card'],
      ['Lighting', 'Three-tone cube faces via conic-gradient', 'One consistent light direction sells the 3D'],
      ['Interaction', 'Buttons drop into their shadow on press', 'Chunky, satisfying physical feedback'],
      ['Color', 'Indigo and orange on cool lavender', 'Strong, friendly contrast for illustration-led brands'],
      ['Shape', 'Medium radii and blocky forms', 'Friendly but still solid'],
    ],
    ['Extra visual weight on every element', 'Thick shadows need spare space in the layout'],
    'Depth looks real when every element shares one light direction.'
  ),
  editorial: d(
    'Organize lots of content through typography and structure, not decoration.',
    [
      ['Type', 'Serif headlines, all-caps kickers, serif body', 'Centuries of print convention make text easy to scan'],
      ['Layout', 'Double rule under the masthead and column rules', 'Divides content like a newspaper page'],
      ['Color', 'Black on off-white with one red accent for kickers', 'The accent labels sections without shouting'],
      ['Depth', 'No shadows or radii', 'Paper is flat, so type creates the hierarchy'],
      ['Interaction', 'All-caps sans buttons, distinct from body text', 'Actions look different from reading text'],
    ],
    ['Can feel static for app-like products', 'Needs strong writing to work'],
    'A kicker (a small label above a headline) adds context and hierarchy in one move.'
  ),
  bauhaus: d(
    'Reduce design to essential geometry and color so form follows function.',
    [
      ['Color', 'Primary red, yellow and blue blocks with black', 'Each card is identified by color instantly'],
      ['Shape', 'Circle, square and triangle; round avatar and switch', 'Basic shapes are the vocabulary of the style'],
      ['Type', 'Geometric sans with uppercase headings', 'Mirrors the geometric construction'],
      ['Border', 'Thick 3px black lines', 'Lines divide space like a Bauhaus poster'],
      ['Depth', 'No shadows', 'Pure flat planes of color'],
    ],
    ['White on yellow fails contrast', 'Strong primaries can overwhelm content'],
    'Three colors and three shapes are enough for a recognizable identity.'
  ),
  'art-deco': d(
    'Express luxury, glamour and machine-age elegance.',
    [
      ['Color', 'Black base with metallic gold', 'The classic pairing of luxury'],
      ['Pattern', 'Sunburst from repeating-conic-gradient', 'A signature Deco motif drawn entirely in CSS'],
      ['Border', 'Double frames using an inset outline', 'Frames within frames feel ornate and architectural'],
      ['Type', 'Thin geometric display type with wide tracking', 'Tall, elegant letters define the period'],
      ['Interaction', 'Gold gradient primary, gold outline secondary', 'A metal-like sheen marks the main action'],
    ],
    ['Thin type at small sizes is hard to read', 'Can feel like a costume if overused'],
    'Wide letter-spacing on uppercase text is a fast way to signal elegance.'
  ),
  'brutalist-web': d(
    'Reject templates and polish, and show the raw web honestly.',
    [
      ['Type', 'Browser-default Times New Roman and Courier', 'Default fonts announce "no designer touched this", on purpose'],
      ['Color', 'Black, white, default link blue and a yellow highlight', "Uses the web's own default palette"],
      ['Links', 'Underlined blue, with visited purple', 'Default link states are honest and highly usable'],
      ['Border', '1px black borders, no radius', 'Visible structure, nothing hidden'],
      ['Controls', 'Near-default buttons and inputs', 'Real form controls stay familiar and accessible'],
    ],
    ['Can look broken to general audiences', 'Hard to build trust or warmth'],
    'Browser defaults are a surprisingly accessible baseline, so know what you are overriding.'
  ),
  'windows-95': d(
    'Make every control look like what it does, using one consistent light source.',
    [
      ['Depth', 'Four inset shadows: light top-left, dark bottom-right', 'A top-left light source makes edges look raised'],
      ['Interaction', 'Pressed buttons swap to a sunken bevel', 'The control looks physically pushed in'],
      ['Windows', 'Navy title bars with a close box on every card', 'Each card becomes an app window via ::before and ::after'],
      ['Color', 'Gray surfaces on a teal desktop', 'The iconic Windows 95 default palette'],
      ['Inputs', 'Sunken white fields and a checkbox-style toggle', 'Sunken means type here; raised means click me'],
    ],
    ['Small targets do not work on touch screens', 'Looks dated outside nostalgic contexts'],
    'Raised = clickable, sunken = input. One light direction makes that obvious.'
  ),
  cyberpunk: d(
    'Create a high-tech, rebellious HUD look for games and tech brands.',
    [
      ['Shape', 'Clipped corners with clip-path polygons', 'Angled cuts read as industrial and futuristic'],
      ['Color', 'Near-black with neon yellow, cyan and hot pink', 'High-energy contrast from neon city scenes'],
      ['Type', 'Wide techy display, uppercase, with glitch shadows', 'Feels like a heads-up display'],
      ['Texture', 'Faint grid background and neon scan bars', 'A digital, screen-based atmosphere'],
      ['Accent', 'Yellow call-to-action block', 'The brightest element becomes the obvious action'],
    ],
    ['clip-path also cuts off borders and shadows at the corners', 'Glitch effects hurt legibility'],
    'clip-path changes a silhouette but also clips its borders and shadows, so plan for it.'
  ),
  japandi: d(
    'Feel calm, warm and premium through restraint.',
    [
      ['Color', 'Warm off-whites with moss and taupe accents', 'Natural tones lower visual energy'],
      ['Space', 'Large padding and gaps', 'Whitespace is the main design element'],
      ['Type', 'Light serif display with wide-tracked small labels', 'Quiet, elegant hierarchy'],
      ['Depth', 'No shadows, hairline borders only', 'Keeps every surface calm'],
      ['Interaction', 'Thin progress line and muted buttons', 'Nothing competes for attention'],
    ],
    ['Muted text colors drift below contrast minimums', 'Too quiet for products that need urgency'],
    'Restraint is a decision: every element you leave out makes the rest louder.'
  ),
  'liquid-glass': d(
    'Make controls feel like a light, physical layer floating over content.',
    [
      ['Material', 'Very low-opacity glass with blur, saturation and brightness', 'Clearer than frosted glass, so content stays visible'],
      ['Light', 'Specular inner highlights and a diagonal sheen', 'Simulates light catching a curved glass edge'],
      ['Shape', 'Capsule buttons and a floating capsule nav', 'Pill shapes feel like liquid droplets'],
      ['Background', 'Busy colored shapes behind the panels', 'Refraction only reads when there is detail behind'],
      ['Fallback', 'Opaque panels under reduced transparency', 'A legibility rescue for people who need it'],
    ],
    ['Legibility depends on whatever content is behind', 'Heavy GPU effects on the web'],
    'Test translucent UI over real content, never only over a pretty gradient.'
  ),
  organic: d(
    'Add warmth and texture to digital surfaces without imitating real objects.',
    [
      ['Texture', 'SVG feTurbulence noise over the background', 'Grain breaks digital flatness like printed paper'],
      ['Shape', 'Blob border-radius on cards, avatar and decorations', 'Irregular shapes feel natural and handmade'],
      ['Color', 'Terracotta, sand and sage', 'Earthy tones evoke food and nature'],
      ['Depth', 'Large, very soft shadows', 'Diffuse light feels natural, not technical'],
      ['Type', 'Soft serif display with a humanist sans body', 'Warm without being whimsical'],
    ],
    ['Grain lowers clarity if it sits over text', 'Earthy mid-tones fail as text colors'],
    "A tiny SVG noise texture can change a whole palette's mood."
  ),
};
