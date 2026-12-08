// Design-system breakdown for every style: sizing, spacing, structure and color.
// Values are measured from src/skins/<id>.css on top of src/styles/demo-base.css,
// whose defaults are listed in BASE_DEFAULTS. Keep the two in step when editing a skin.
//
// Shape: { sizing, spacing, structure, color }
//   sizing / spacing / structure: { values: [label, value][], why, bend }
//   color: { notes: { bg?, surface?, text?, muted?, accent? }, why, bend }
//   (color swatches and contrast ratios are computed from the skin tokens)
//
// Plain text only: no "|" characters, since these strings also go into Markdown tables.

const area = (values, why, bend) => ({ values, why, bend });
const color = (notes, why, bend) => ({ notes, why, bend });

/** What every skin starts from (demo-base.css). */
export const BASE_DEFAULTS = [
  ['Frame padding', '28px'],
  ['Grid gap', '18px'],
  ['Card padding', '20px'],
  ['Card title', '19px / 700'],
  ['Body text', '14px / 1.5'],
  ['Button', '14px, 10 × 18px padding'],
];

export const AREAS = [
  { id: 'sizing', label: 'Sizing', blurb: 'Type scale, control sizes and radii' },
  { id: 'spacing', label: 'Spacing', blurb: 'Padding, gaps and rhythm' },
  { id: 'structure', label: 'Structure', blurb: 'Grid, layering and containers' },
  { id: 'color', label: 'Color', blurb: 'Palette roles and contrast' },
];

/** Styles that teach each area most clearly (used on the Learn page). */
export const FUNDAMENTALS = {
  sizing: ['swiss', 'editorial', 'pixel'],
  spacing: ['japandi', 'bento', 'isometric-3d'],
  structure: ['bento', 'windows-95', 'art-deco'],
  color: ['flat', 'bauhaus', 'material'],
};

export const SYSTEM = {
  // ── Classic eras ───────────────────────────────────────────
  swiss: {
    sizing: area(
      [['Big number', '72px / 800, −0.06em'], ['Card title', '30px / 800, 0.95 line-height'], ['Labels', '13px / 700, no caps']],
      'Hierarchy comes from big jumps in size. The big number is 2.4× the title, and the title is about 2× the body. Tight negative tracking keeps large grotesque type dense, like metal type set close.',
      'On narrow screens, scale the display size down but keep the ratios. The ratio carries the hierarchy, not the pixel value.'
    ),
    spacing: area(
      [['Grid gap', '0, rules divide instead'], ['Card padding', '20px 24px 24px 0 (flush left)'], ['Rules', '6px top rule, 1px column rules']],
      'Taking out the gutter and the left padding snaps every line of text to the grid edge. Rules do the separating, so the remaining space can stay asymmetric.',
      'If you give cards a background, bring the gutter back. Flush-left only works on bare paper.'
    ),
    structure: area(
      [['Grid', 'Unequal 1.35fr / 1fr columns'], ['Alignment', 'Flush left, ragged right'], ['Containers', 'None: transparent cards on the page']],
      'Unequal columns create the asymmetric tension that defines the style. With no card boxes, the grid lines are the structure.',
      'For dense data, keep the grid and add a single surface level rather than more rules.'
    ),
    color: color(
      { bg: 'Off-white #f2f2f2 cuts the glare of pure white', text: 'Near-black for maximum contrast; even "muted" text stays #111', accent: 'Signal red, used once per view' },
      'With a near-monochrome base, the one red element always reads as "look here". Gray text would compete with that, so the style uses size instead of gray.',
      'Swap the red for any saturated hue, but keep to one. A second accent breaks the system.'
    ),
  },
  skeuomorphism: {
    sizing: area(
      [['Card title', '19px Georgia with a 1px emboss'], ['Progress', '14px tall, inset groove'], ['Avatar', '42px with a 2px white ring']],
      'Controls are chunky and thumb-sized so they read as physical hardware. The serif emboss only works at medium sizes; at small sizes it smudges.',
      'Make touch targets at least 44px on mobile, larger than the specimen. Real objects are bigger than pixels.'
    ),
    spacing: area(
      [['Card padding', '20px, clearing a stitch line set 7px in'], ['Grid gap', '18px of wood showing between cards'], ['Button', '10 × 18px inside a 1px bevel']],
      'The stitched border sits 7px inside the card, so the content padding has to clear it. The gap lets the desk show through, like objects laid on a table.',
      'Shrink the texture before you shrink the spacing. Cramped skeuomorphism looks cluttered quickly.'
    ),
    structure: area(
      [['Layers', 'Wood desk → linen card → glossy control'], ['Grid', 'Base two-column layout'], ['Containers', 'Each card is a separate object with its own shadow']],
      'Hierarchy is physical: whatever sits on top is nearer and more important. Three materials map to three levels of importance.',
      'Use real-world metaphors only where they explain the interaction, such as knobs and switches, not as page wallpaper.'
    ),
    color: color(
      { bg: 'Dark wood brown, the "desk"', surface: 'Cream linen, so content sits on a light material', accent: 'Green "go" button against earthy tones' },
      'Colors come from materials, not from a brand palette. Saturated green is the only hue that does not exist in the room, so it stands out as the action.',
      'Check text on textures. Measure contrast against the darkest part of the pattern, not the average.'
    ),
  },
  flat: {
    sizing: area(
      [['Card title', '19px / 900 Lato'], ['Big number', '34px / 700'], ['Radius', '4px, 2–3px on small parts']],
      'Weight 900 makes up for the missing depth cues: headings stand out through sheer weight. Small, consistent radii keep shapes neutral so color carries the personality.',
      'Pick one radius per size class and never mix them. Flat design depends on consistency.'
    ),
    spacing: area(
      [['Nav', 'Full-bleed bar, 16px vertical padding'], ['Grid gap', '18px base'], ['Card padding', '20px base']],
      'Even spacing makes the color blocks read as a tidy mosaic. The full-bleed nav breaks out of the frame padding to anchor the top of the page.',
      'With no shadows to separate things, space is your only divider between blocks of the same color. Never let two same-color blocks touch.'
    ),
    structure: area(
      [['Regions', 'Solid color blocks: white, green, blue'], ['Nav', 'Dark top bar using negative margins'], ['Grid', 'Base 1.35fr / 1fr']],
      'Without shadows, a change in background color is the only way to group content. Each card gets its own color block.',
      'Give interactive elements a second signal, such as weight, an icon or an underline, because a colored block alone does not say "clickable".'
    ),
    color: color(
      { bg: 'Cloud gray #ecf0f1 so white cards still separate', text: 'Midnight blue #2c3e50 instead of black: softer, still strong', accent: 'Alizarin red for the primary action' },
      'The classic Flat UI palette gives each hue a job: red acts, green measures, blue promotes, yellow highlights. Color does the work shadows used to do.',
      'Darken any hue before putting white text on it. Many bright flat colors fail AA with white.'
    ),
  },
  material: {
    sizing: area(
      [['Buttons', '13px / 500, uppercase, 0.09em tracking'], ['Big number', '34px / 400'], ['Controls', 'Progress 4px; switch 36 × 14 with a 20px thumb']],
      'Material 2 uses only weights 400 and 500. Uppercase buttons get extra tracking so they stay legible at small sizes. The thumb is bigger than the track so it reads as an object on top.',
      'Follow the type scale but tune it for your brand fonts. Roboto metrics do not carry over to every typeface.'
    ),
    spacing: area(
      [['App bar', 'Full bleed, 16px padding'], ['Input', '14px top / 10px bottom, leaving room for a label'], ['Grid', '18px gap; real M2 uses an 8dp grid (8/16/24)']],
      'Material spacing works on an 8dp grid so components line up across apps. Filled inputs carry extra top padding for the floating label.',
      'Keep the 8-point rhythm even when you change the components. It is what makes a Material app feel "right".'
    ),
    structure: area(
      [['Elevation', 'Cards 1dp, buttons 2dp, app bar 4dp, stat card 6dp'], ['Surfaces', 'White paper on #fafafa'], ['Grid', 'Base two-column layout']],
      'Elevation is a ranking: higher surfaces are more important or temporary. Using a fixed set of shadow levels makes depth predictable.',
      'Use three or four elevation levels at most. Every extra level makes the ranking harder to read.'
    ),
    color: color(
      { bg: 'Near-white #fafafa background', text: 'Black at 87% opacity; muted text at 60%', accent: 'Primary purple #6200ee, with teal #03dac6 as secondary' },
      'Text colors are black at different opacities, so they adapt to any surface tint. A primary color and a secondary color are enough to theme a whole product.',
      'Swap the primary for your brand, but check it against both white and the 12% tints used for hover and selected states.'
    ),
  },

  // ── Modern trends ──────────────────────────────────────────
  glassmorphism: {
    sizing: area(
      [['Radius', '22px panels, 14px controls'], ['Card title', '19px / 600 Inter'], ['Background shapes', '160–340px gradient circles']],
      'Large radii make the panels feel like smooth glass. The background shapes are bigger than the cards, so each panel sits over at least two colors and the blur has something to show.',
      'Make the shapes bigger, not more numerous. Many small shapes make the blur look like noise.'
    ),
    spacing: area(
      [['Grid gap', '18px; the background shows through'], ['Card padding', '20px base'], ['Edge', '1px light border, 30% white']],
      'The gaps matter as much as the panels: they show the unblurred background and that contrast makes the frosting visible.',
      'If the gaps get too small, the panels merge into one frosted sheet and the effect is lost.'
    ),
    structure: area(
      [['Layers', 'Color shapes → frosted panels → solid controls'], ['Blur', 'blur(20px) saturate(160%)'], ['Fallback', 'Solid #2c2163 under reduced transparency']],
      'Three layers with a clear job each: the background adds mood, the glass groups content and the opaque white button stays readable whatever sits behind it.',
      'Build the solid fallback first, then add the glass on top as an enhancement.'
    ),
    color: color(
      { bg: 'Deep indigo, so the bright shapes glow', surface: 'White at 12%; its real color depends on what is behind it', accent: 'Solid white button with indigo text' },
      'The palette sits mostly behind the glass. The interface layer itself is white at different opacities, which keeps it neutral over any background.',
      'Measure contrast over the brightest shape a panel can sit on, not only the dark background.'
    ),
  },
  neumorphism: {
    sizing: area(
      [['Radius', '24px cards, 16px buttons'], ['Progress', '14px groove with 3px padding'], ['Card title', '19px / 800 Nunito']],
      'Large radii suit the molded-plastic idea, and the shadows need rounded corners to fall off smoothly. The progress fill sits inside a padded groove so it looks set into the surface.',
      'Make controls larger than usual. With such faint edges, size is one of the few cues left.'
    ),
    spacing: area(
      [['Shadow reach', '9px offset + 18px blur on each side'], ['Grid gap', '18px: the minimum before shadows collide'], ['Card padding', '20px base']],
      'Each card throws a light and a dark shadow about 27px out. The gap has to absorb both or neighbouring cards smudge together.',
      'Raise the gap to 24–32px in real layouts so the shadows have room.'
    ),
    structure: area(
      [['Surface', 'One color for page, cards and controls'], ['Raised', 'Actions and cards are extruded'], ['Recessed', 'Inputs, tracks and pressed buttons are inset']],
      'Structure comes from height alone: raised means you can press it, recessed means you can fill it. There are no borders or fills to lean on.',
      'Add a border or a fill wherever the state matters (focus, selection, errors). Shadow alone is not enough.'
    ),
    color: color(
      { bg: 'Cool gray #e4e9f0, also used as the surface', text: 'Slate #3d4a5c, softer than black', accent: 'Periwinkle #5b7cfa, used as text and fill, never as a surface' },
      'Using a single surface color is what makes everything look molded from one material. Color only appears where meaning needs it.',
      'Avoid pure white or black backgrounds. The light and dark shadows both need room either side of the base color.'
    ),
  },
  neubrutalism: {
    sizing: area(
      [['Border', '3px black on everything'], ['Shadow offset', '6px cards, 4px buttons, 3px logo'], ['Progress', '18px tall with a 3px border']],
      'The 3px border is the base unit: shadows are multiples of it and controls are tall enough to hold it. Smaller elements get smaller offsets so the depth reads proportionally.',
      'Keep shadow offsets in proportion to element size. A 6px shadow on a small badge looks clumsy.'
    ),
    spacing: area(
      [['Grid gap', '18px, of which 6px is shadow'], ['Logo', 'Boxed with 2 × 10px padding'], ['Press', 'Buttons move 4px, exactly the shadow size']],
      'Offset shadows take up real space, so the visible gap is smaller than the CSS gap. The press animation moves the button by its shadow size so it lands flat.',
      'Count the shadow as part of the element when you space things. Plan gaps of at least twice the offset.'
    ),
    structure: area(
      [['Blocks', 'A different pastel per card'], ['Edges', 'Uniform black outlines'], ['Type', 'Uppercase titles in Space Grotesk']],
      'Every region is outlined and filled, so the structure is impossible to miss. Different fills tell sections apart without headers.',
      'Use the loudest fill for the one card that matters most. Not every card needs a color.'
    ),
    color: color(
      { bg: 'Warm cream #fff4d6 rather than white', text: 'Pure black, matching the borders', accent: 'Hot pink with black text, not white' },
      'Black text on saturated pastels gives very high contrast, which is why the style can be loud and still accessible.',
      'Keep the pastels light enough for black text. Mid-tone fills fall back below AA.'
    ),
  },
  bento: {
    sizing: area(
      [['Radius', '26px tiles, 999px buttons, 12px inputs'], ['Card title', '22px / 800, −0.03em'], ['Big number', '40px / 800, −0.04em']],
      'Tile size shows importance, and type scales with the tile. Large radii make the tiles read as soft physical blocks in a box.',
      'Scale the radius down on small tiles. The same 26px radius on a small tile turns it into a pill.'
    ),
    spacing: area(
      [['Grid gap', '12px'], ['Card padding', '24px'], ['Ratio', 'Padding is 2× the gap']],
      'A tight gap with generous padding makes the grid read as one object with compartments, like a bento box, not separate cards.',
      'Keep the gap smaller than the padding. Reverse the ratio and the tiles drift apart.'
    ),
    structure: area(
      [['Grid', "4 columns: 'a a b b' / 'a a c d'"], ['Hero', 'Tile A spans a 2 × 2 block'], ['Collapse', '2 columns under 640px']],
      'Grid template areas show the hierarchy directly: the biggest area is the most important story. Small tiles hold supporting stats.',
      'Design the mobile order first. The span pattern should collapse into a sensible reading order.'
    ),
    color: color(
      { bg: 'Light gray #f5f5f7 so white tiles lift', text: 'Near-black #1d1d1f', accent: 'Blue #0071e3, also used as a whole tile' },
      'Most tiles are white, so one dark tile and one blue tile become instant focal points. Color marks emphasis, not decoration.',
      'Use at most two inverted tiles per grid. More than that and none of them stands out.'
    ),
  },
  editorial: {
    sizing: area(
      [['Masthead', '32px italic / 800'], ['Titles', '26px, lead story 32px, 1.05 line-height'], ['Kickers', '10px Inter caps, 0.16em']],
      'This uses a classic magazine scale: a big serif headline, a body of reading size, and tiny tracked sans-serif kickers. The contrast between the extremes creates the hierarchy.',
      'Keep kickers at 10–11px only if they are uppercase and tracked. Any smaller and they become unreadable.'
    ),
    spacing: area(
      [['Gutter', '0 between rows, 28px between columns'], ['Card padding', '16px top, 20px bottom, 0 sides'], ['Nav', '12px above a 4px double rule']],
      'Columns are separated by a gutter and a rule, and rows by rules alone. Text aligns to the column edge with no inner padding, like print.',
      'In long articles, set body rhythm to the line-height. Margins in multiples of the leading keep columns aligned.'
    ),
    structure: area(
      [['Columns', 'Rules between columns, as in a newspaper'], ['Weights', '1px row rules, 3px over the banner, a double rule under the masthead'], ['Mixing', 'Serif for reading, sans for metadata']],
      'Different rule weights signal different levels of separation. Serif and sans split the content: serif for reading, sans for navigation.',
      'Three rule weights is the limit. Beyond that the rules become decoration.'
    ),
    color: color(
      { bg: 'Paper #fbfaf7, warmer than white', text: 'Ink #1a1a1a', accent: 'Ink black buttons, with red #b3261e reserved for kickers and hover' },
      'This is a print palette: ink on paper plus one spot color. Red marks sections and states, never large areas.',
      'Change the spot color per section if you need to, but never use two on one page.'
    ),
  },

  // ── Retro & niche ──────────────────────────────────────────
  bauhaus: {
    sizing: area(
      [['Big number', '56px / 700, −0.03em'], ['Logo', '24px uppercase, 0.08em'], ['Shapes', '44px circle, 34px square']],
      'Type and geometric shapes are sized as equals. The circle and square are part of the composition, not icons.',
      'Size the shapes in relation to the type cap height so they sit in the same visual system.'
    ),
    spacing: area(
      [['Border', '3px on cards, buttons and progress'], ['Grid gap', '18px base'], ['Card padding', '20px base']],
      'Thick borders use up some of the padding visually, so the base spacing feels tighter and more constructed.',
      'Increase padding slightly when borders get heavier, or content will crowd the frame.'
    ),
    structure: area(
      [['Geometry', 'Circle, square and rectangle as anchors'], ['Radius', '0 everywhere except the circle'], ['Labels', 'Uppercase, tracked sans']],
      'Primary shapes structure the page the way columns do in Swiss design. Every element is a basic geometric form.',
      'Give each shape a job (marker, divider or button), otherwise it is just decoration.'
    ),
    color: color(
      { bg: 'Unbleached cream #f0ebe0', text: 'Black #111', accent: 'Primary red, with yellow #f4c430 and blue #1d4e89' },
      'Primary colors are used as structure: each one marks a different kind of element, like a legend.',
      'Use black text on the yellow. Primary yellow fails contrast with white.'
    ),
  },
  'brutalist-web': {
    sizing: area(
      [['Body', '16px browser default'], ['Big number', '72px / 400'], ['Button', '16px with 4 × 12px padding']],
      'Raw web brutalism keeps browser defaults: 16px text, regular weights, nearly default controls. The occasional huge number is the only deliberate choice.',
      'Keep the 16px base. It is the most legible thing about the style.'
    ),
    spacing: area(
      [['Grid gap', '0, cards share borders'], ['Borders', '1px black everywhere'], ['Controls', 'Minimal padding, near browser defaults']],
      'Little or no spacing makes the page look like a raw document with tables. Borders separate content, not whitespace.',
      'Add spacing only where people read. Cramped forms are a usability problem, not just a stylistic one.'
    ),
    structure: area(
      [['Flow', 'Document order, no visual tricks'], ['Fonts', 'Times for content, Courier for metadata'], ['Links', 'Underlined titles']],
      'It is structured like a hypertext document. Each element looks like what it is: underlined links, boxed inputs.',
      'Keep real HTML semantics. Brutalism is about honest markup as much as how it looks.'
    ),
    color: color(
      { bg: 'Pure white', text: 'Pure black, even for "muted" text', accent: 'Black buttons, with yellow #ffff00 as a highlighter' },
      'The palette uses defaults: black, white and one highlighter. That gives the highest possible contrast.',
      'If you add a color, use it the way the browser would (blue for links, purple for visited).'
    ),
  },
  'windows-95': {
    sizing: area(
      [['UI text', '13px Tahoma'], ['Card title', '15px'], ['Controls', '6 × 18px buttons, 16px checkboxes']],
      'Small, dense system type made sense on 640 × 480 screens. Every control follows the same compact sizes.',
      'On modern screens, scale everything up together rather than enlarging only the text.'
    ),
    spacing: area(
      [['Window padding', '38px top for the title bar, 16px sides'], ['Bevel', '2px of layered inset shadows'], ['Grid gap', '18px of teal desktop']],
      'The extra top padding makes room for the window title bar. Bevels add 2px on each side, so the content area is set inside them.',
      'Keep bevel spacing exact. Being off by 1px breaks the illusion of light.'
    ),
    structure: area(
      [['Windows', 'Each card is a window with a title bar'], ['Light', 'Top-left light: white top and left edges, gray bottom and right'], ['Raised and sunken', 'Buttons raised, inputs and progress sunken']],
      'Every element follows one light source: raised things are lit at the top-left, sunken things are lit at the bottom-right.',
      'Use one rule for depth and apply it everywhere. That consistency is why this UI was learnable.'
    ),
    color: color(
      { bg: 'Teal desktop #008080', surface: 'Silver #c0c0c0 window chrome', accent: 'Navy #000080 for title bars and selection' },
      'The system palette is gray chrome with one navy selection color. The teal desktop clearly separates windows from the background.',
      'Keep the navy for focus and selection only. That was its single meaning in the original OS.'
    ),
  },
  terminal: {
    sizing: area(
      [['One font', 'JetBrains Mono everywhere'], ['Card title', '16px / 600'], ['Progress', '14px with 2px padding inside a 1px border']],
      'In monospace, widths are character counts, so the layout aligns like a text grid. Titles change weight more than size.',
      'Keep the size steps small. In monospace, big jumps break the character grid.'
    ),
    spacing: area(
      [['Prefixes', '"> ", "# ", "[ ]" made with ::before and ::after'], ['Borders', '1px phosphor lines'], ['Grid gap', '18px base']],
      'Prefix characters create indentation, so spacing comes from characters as well as CSS.',
      'Use ch units for indents so spacing follows the character grid.'
    ),
    structure: area(
      [['Headers', 'Box-drawing labels such as "┌─ stats"'], ['Containers', 'Bordered panes, like tmux'], ['Content', 'Generated with CSS content, so it stays out of the markup']],
      'Each card is labelled the way a terminal pane would be. Because prefixes are generated by CSS, the HTML stays clean and screen readers skip them.',
      'Never put meaningful text in ::before content, because some screen readers will not announce it.'
    ),
    color: color(
      { bg: 'Green-black #0a0f0a, a phosphor CRT', text: 'Phosphor green #33ff66', accent: 'The same green, used as inverse video for buttons' },
      'It is a one-hue palette: bright green for content, dim green for secondary text, and inverse video for actions.',
      'If you need status colors, keep them to the terminal ANSI set (red, yellow, cyan) for authenticity.'
    ),
  },
  japandi: {
    sizing: area(
      [['Card title', '22px / 400 Fraunces'], ['Big number', '44px / 300'], ['Labels', '11px / 500, 0.18em tracking'], ['Progress', '2px hairline']],
      'Light weights and large sizes give calm hierarchy: things get bigger, not bolder. The thin progress line matches the hairline borders.',
      'Do not go below weight 300 for body text, and check the 11px labels at 1× pixel density.'
    ),
    spacing: area(
      [['Grid gap', '28px (base 18px)'], ['Card padding', '28px (base 20px)'], ['Nav margin', '30px below'], ['Inner gap', '14px']],
      'Every space is about 1.5× the base. Whitespace is the main design element, so the content takes up less of each card.',
      'Keep spacing generous on mobile too. Reduce the number of items, not the space between them.'
    ),
    structure: area(
      [['Edges', '1px warm hairlines, no shadows'], ['Radius', '6px cards, 4px buttons'], ['Density', 'Few elements per card']],
      'Hairline borders and no shadows keep every surface on one quiet plane. The structure is almost invisible, so the content stands out.',
      'Group with space before you reach for a border.'
    ),
    color: color(
      { bg: 'Warm linen #f4f0e8', text: 'Charcoal #2e2b26, warm not black', accent: 'Moss green #5c6b4e, with clay #c8b6a0' },
      'Natural, low-saturation tones lower the energy. Every color looks like a material: linen, wood, clay, moss.',
      'Muted palettes push muted text toward gray. Keep secondary text at least as dark as #5f584e.'
    ),
  },
  'hand-drawn': {
    sizing: area(
      [['Card title', '30px Caveat / 700, line-height 1'], ['Body and labels', '15–17px Patrick Hand'], ['Border', '2px pencil line']],
      'Handwriting fonts have small x-heights, so everything is 2–3px larger than the base to stay readable.',
      'Use handwriting for display text and a clear hand font for body text. Never set long paragraphs in a script.'
    ),
    spacing: area(
      [['Shadow', '3px × 4px soft offset'], ['Grid gap', '18px base'], ['Badges', 'Dashed outline, 12–18px uneven radii']],
      'Spacing stays standard so the irregular shapes still feel organised. Wobbly edges need even gaps to keep things in order.',
      'Keep the grid strict when the edges are loose. Both at once looks messy.'
    ),
    structure: area(
      [['Radius', '255px 15px 225px 15px / 15px 225px 15px 255px'], ['Edges', 'Wobbly borders on cards and buttons'], ['Badges', 'Dashed, like a sketch']],
      'Elliptical radii with very different values make each box look hand-drawn while it is still a rectangle underneath.',
      'Vary the radius pattern between components so they do not look stamped from one template.'
    ),
    color: color(
      { bg: 'Paper #fdfbf7', text: 'Pencil #2b2b2b', accent: 'Highlighter yellow #fff176 with dark text' },
      'Paper, pencil and highlighter: the accent is something you mark with, not a fill you read white text on.',
      'Highlighter colors only pass contrast with dark text. Never put white on them.'
    ),
  },
  claymorphism: {
    sizing: area(
      [['Radius', '32px cards, 20px buttons'], ['Switch', '48 × 28 with a 22px thumb'], ['Weight', '900 titles, 800 buttons']],
      'Everything is oversized and soft, like clay toys. Heavy weights match the chunky shapes.',
      'Scale the radius with element size: about 30% of height for buttons, a fixed 32px for cards.'
    ),
    spacing: area(
      [['Shadow reach', '14px offset + 28px blur'], ['Buttons', '12 × 22px padding'], ['Badges', '6 × 12px padding']],
      'The outer shadow reaches well into the 18px gap, which makes cards look like they float on the page. Padding is generous so content does not touch the inner highlight.',
      'Use 24px or more gaps in real layouts, or the shadows pile up.'
    ),
    structure: area(
      [['Volume', 'Outer shadow plus two inner shadows'], ['Tints', 'Each card has its own pastel tint'], ['Grid', 'Base two-column layout']],
      'Volume comes from combining a drop shadow with an inner highlight and an inner shadow. Tints, not borders, tell the cards apart.',
      'Use the full clay effect on two or three focal elements, not on every control.'
    ),
    color: color(
      { bg: 'Lavender #f3e8ff', text: 'Plum #3b2a5a, tinted to match', accent: 'Candy pink #ff7a9c; the big number uses orange #e86a1f' },
      'Pastel surfaces with saturated accents look like toy plastic. Shadow colors are tinted purple so they match the palette instead of graying it.',
      'White text on candy pink fails AA. Darken the pink, or use plum text on it, for anything people must read.'
    ),
  },
  'liquid-glass': {
    sizing: area(
      [['Radius', '30px panels, 999px capsules'], ['Progress', '8px'], ['Card title', '19px / 600, −0.02em']],
      'Capsules and large radii look like drops of liquid. Medium weights stay readable over changing backgrounds.',
      'Avoid thin weights on glass, because they disappear over busy content.'
    ),
    spacing: area(
      [['Nav capsule', '10 × 20px padding'], ['Input', '16px left padding inside a capsule'], ['Grid gap', '18px base']],
      'Capsules need extra horizontal padding so text clears the curved ends.',
      'Add horizontal padding equal to about half the height on any capsule shape.'
    ),
    structure: area(
      [['Layers', 'Busy content → clear glass → controls'], ['Nav', 'Floating capsule, separate from the page'], ['Light', 'Highlights on the top and bottom edges']],
      'The nav floats as its own glass layer, so the controls feel separate from the content. Edge highlights show the material.',
      'Keep glass for controls and navigation. Content cards are easier to read when they are solid.'
    ),
    color: color(
      { bg: 'Bright pink with colored shapes behind', text: 'Near-black #14121a, because the glass is bright', accent: 'System blue #0a6ee0' },
      'Clear glass picks up the color behind it, so the interface itself is near-black text plus one system blue.',
      'Test text over the darkest shape the glass can sit on, such as the navy bar.'
    ),
  },
  aurora: {
    sizing: area(
      [['Radius', '18px panels, 12px buttons'], ['Progress', '6px'], ['Logo', '800 weight, −0.03em']],
      'Medium radii and tight display tracking give a modern product feel. Thin bars stay quiet against the glow.',
      'Keep UI details small and crisp. The background is already loud.'
    ),
    spacing: area(
      [['Background shapes', '300–380px blurred blobs'], ['Grid gap', '18px base'], ['Card padding', '20px base']],
      'The blobs are larger than the cards so the glow spreads behind several panels at once and joins them up.',
      'Place the blobs relative to the layout, not at random, so the glow sits behind the main content.'
    ),
    structure: area(
      [['Layers', 'Dark base → animated blobs → 4% white panels'], ['Blur', '14px backdrop blur on cards'], ['Edges', '1px border at 10% white']],
      'Panels are barely there: a hint of fill and a faint edge. The light behind them gives the depth.',
      'Turn off the animation for reduced motion. The layout still works with static blobs.'
    ),
    color: color(
      { bg: 'Near-black #05060f', text: 'Cool white #f2f3ff', accent: 'Violet #8b7bff, with cyan and green in the glow' },
      'A dark base makes the glowing colors look like emitted light. The accent is taken from the same gradient family so it feels lit by it.',
      'White on the violet accent is below AA for small text. Use it for large buttons, or darken the violet. Blurred light also shifts the background, so recheck muted text over the glow.'
    ),
  },

  // ── Craft-based ────────────────────────────────────────────
  memphis: {
    sizing: area(
      [['Border', '3px black'], ['Shadow', '8px offset in many colors'], ['Big number', '40px / 800']],
      'Heavy borders and big, deep shadows make each element read as a cut-out shape.',
      'Keep text sizes conventional. Let shape and color be the chaos, not the type.'
    ),
    spacing: area(
      [['Grid gap', '18px, partly used by the 8px shadows'], ['Rotation', 'Logo −3°, badges ±3–4°'], ['Title', 'Wavy pink underline, 6px offset']],
      'Rotated elements need slack around them so their corners do not collide. Shadows already eat into the gap, and the offset underline needs room below each title.',
      'Rotate small items only. Rotating a whole card breaks reading lines.'
    ),
    structure: area(
      [['Shapes', 'Square cards against pill buttons'], ['Shadows', 'A different shadow color on each card'], ['Pattern', 'Triangle, circle and zigzag floating behind the cards']],
      'Contrast between shapes (square and round) and colors creates controlled chaos. The grid underneath stays regular.',
      'Keep one invisible order, such as a regular grid, so the chaos stays readable.'
    ),
    color: color(
      { bg: 'Warm white #fff8ef', text: 'Black #1b1b1b', accent: 'Purple #845ec2, with teal, pink and yellow' },
      'Four saturated hues of similar brightness clash on purpose but share one energy level.',
      'Assign each hue a role (accent, shadow, banner) so the palette repeats in a pattern.'
    ),
  },
  'art-deco': {
    sizing: area(
      [['Card title', '21px / 400, uppercase, 0.16em'], ['Big number', '48px / 400'], ['Logo', '22px, 0.4em tracking']],
      'Wide tracking and light weights make the type feel elegant and architectural. Size, not weight, sets the hierarchy.',
      'Wide tracking needs short words. Keep tracked caps to labels and titles.'
    ),
    spacing: area(
      [['Grid gap', '26px'], ['Grid padding', '5px, room for the double frame'], ['Card padding', '24px']],
      'A 4px dark ring and a 1px gold ring sit outside each card, so the grid needs padding and a wider gap to keep the frames apart.',
      'Count decorative frames as part of the box. Space them as if they were borders.'
    ),
    structure: area(
      [['Symmetry', 'Centred cards; the banner is left-aligned'], ['Frames', 'Double gold border made with box-shadow'], ['Ornament', 'A diamond before the logo']],
      'Central symmetry gives the formal, monumental feel. The one left-aligned banner breaks it on purpose for the call to action.',
      'Centre short content only. Long paragraphs should stay left-aligned.'
    ),
    color: color(
      { bg: 'Black #0e0e0e', text: 'Ivory #f3e7c9, not white', accent: 'Gold #d4af37 with black text' },
      'Black, ivory and gold: a luxury palette where gold marks every important line, title and action.',
      'Use gold for lines and large text. Thin gold body text on black is harder to read than it looks.'
    ),
  },
  cyberpunk: {
    sizing: area(
      [['Card title', '17px / 700 uppercase, 0.06em'], ['Buttons', '12px Orbitron, 0.1em'], ['Body', '16px / 500 Rajdhani']],
      'Rajdhani is condensed, so body text goes up to 16px. Orbitron is wide, so buttons go down to 12px.',
      'Match sizes to each font\'s width, not to a fixed scale, when mixing condensed and wide faces.'
    ),
    spacing: area(
      [['Corner cut', '20px on cards, 10px on buttons'], ['Buttons', '11 × 20px padding'], ['Grid gap', '18px base']],
      'clip-path removes the corners, so content needs to stay clear of them. The cut size is roughly equal to the padding.',
      'Keep cut corners smaller than the padding, or the text gets clipped.'
    ),
    structure: area(
      [['Shape', 'Cut corners using clip-path polygons'], ['Inversion', 'Banner as a solid yellow block'], ['Edges', '1px cyan lines']],
      'Angled corners give an industrial, heads-up-display look. One inverted block marks the main action.',
      'clip-path also clips focus outlines, so use an inset outline on clipped controls.'
    ),
    color: color(
      { bg: 'Blue-black #0b0b12', text: 'Ice white #e8f7ff', accent: 'Yellow #fcee0a, with cyan #00f0ff and magenta #ff2a6d' },
      'Three neon hues have fixed jobs: yellow acts, cyan outlines, magenta labels. The dark base makes them all glow.',
      'Magenta clears AA on the dark base, but only just. Keep it for short uppercase labels, not paragraphs.'
    ),
  },
  'paper-collage': {
    sizing: area(
      [['Radius', '2px, the corners of cut paper'], ['Type', 'Special Elite for labels and buttons, Georgia for body'], ['Shadow', '10px drop with −8px spread']],
      'The typewriter face is only used at small sizes for labels. Body text stays in a readable serif.',
      'Typewriter fonts are lighter than they look, so make them 1–2px larger than a normal sans.'
    ),
    spacing: area(
      [['Rotations', '−1.2°, 0.9°, 0.4° on cards; ±1° on buttons'], ['Grid gap', '18px; leave room for the rotated corners'], ['Card padding', '20px base']],
      'Rotations push the corners out by a few pixels, so the gap has to absorb them or the scraps overlap.',
      'Keep rotations under 2°, and never rotate inputs.'
    ),
    structure: area(
      [['Layers', 'Kraft board → paper scraps → tape and pins'], ['Hover', 'Buttons straighten to 0°'], ['Banner', 'Dark card as a contrasting scrap']],
      'It is structured like a pinboard: each card is a separate scrap with its own angle and shadow.',
      'Reserve rotation for containers. Text inside should stay level with the page.'
    ),
    color: color(
      { bg: 'Kraft #d9c7a4', surface: 'Off-white paper #fbf7ee', accent: 'Rust #c8553d' },
      'Craft materials (kraft, paper, ink and rust) make the palette feel physical and warm.',
      'Kraft is a mid-tone, so never put text straight on it. Always use a paper scrap behind text.'
    ),
  },
  'isometric-3d': {
    sizing: area(
      [['Radius', '14px cards, 12px buttons'], ['Extrusion', '4 stacked 2px steps = 8px of depth'], ['Button base', '6px solid ledge']],
      'Depth is built in exact 2px steps, so the extrusion looks like a solid block instead of a blur.',
      'Keep the extrusion depth consistent across components. Mixed depths break the isometric illusion.'
    ),
    spacing: area(
      [['Grid gap', '26px'], ['Grid margin', '8px on the right'], ['Buttons', '6px bottom margin for the ledge']],
      'The 8px extrusion and the soft shadow reach out to the bottom-right, so the gap is widened and the grid gets a right margin to stop clipping.',
      'Add the extrusion depth to the gap and to the container edge on the side the light pushes toward.'
    ),
    structure: area(
      [['Light', 'One direction: extrusions go bottom-right'], ['Faces', 'Three tones: top, side and shadow'], ['Press', 'Buttons sink onto their ledge']],
      'A single light direction keeps every block consistent, so the whole page feels like one 3D scene.',
      'Show pressed and selected states with more than depth, such as a color or icon change.'
    ),
    color: color(
      { bg: 'Pale lavender #eef1ff', text: 'Navy #1e2050', accent: 'Indigo #5b5bf7, with #c5c9f2 for the extruded side faces' },
      'The side faces are a mid-tint of the accent, so the extrusion reads as the same object in shadow.',
      'Darken the side-face color for dark themes. A light side on a dark background looks inverted.'
    ),
  },
  pixel: {
    sizing: area(
      [['Type scale', '8 / 9 / 10 / 12 / 14 / 22px'], ['Line-height', '1.6–1.9'], ['Border', '4px box-shadow pixels']],
      'Press Start 2P is very wide, so sizes are small. Tall line-heights (up to 1.9) stop the blocky glyphs from crowding each other between lines.',
      'The font is drawn on an 8px grid, so 8, 16 and 24px render sharpest. In-between sizes are readable but can look slightly soft.'
    ),
    spacing: area(
      [['Grid gap', '24px'], ['Grid padding', '4px for the outer pixel border'], ['Badges', '6 × 8px padding']],
      'Spacing follows a 4px pixel grid. The padding makes room for the borders, which are drawn outside the box by box-shadow.',
      'Keep every spacing value a multiple of the pixel size.'
    ),
    structure: area(
      [['Borders', 'box-shadow on four sides, with square corners'], ['Drop shadow', '8px at 45% black'], ['Radius', '0, notched by the shadow trick']],
      'Four box-shadows with no blur make a stepped frame with notched corners, like 8-bit sprites.',
      'Keep it to one style of frame. Different pixel borders compete.'
    ),
    color: color(
      { bg: 'Navy #1d2b53', surface: 'Cream #fff1e8', accent: 'Red #ff004d; green #008751 and yellow #ffec27 support it' },
      'This is a 16-color fixed palette (PICO-8 style). The limit is part of the style: every color is from a set list.',
      'Choose text pairs from the palette by contrast, not by hue. Several palette pairs fail AA.'
    ),
  },
  y2k: {
    sizing: area(
      [['Radius', '20px panels, 999px buttons'], ['Card title', '17px Orbitron / 900, 0.02em'], ['Logo', 'Italic 900 with glow']],
      'Wide Orbitron is set smaller than the base title. Very bold weights and glossy pills give the chrome look.',
      'Keep Orbitron to short titles. It is tiring to read in sentences.'
    ),
    spacing: area(
      [['Edge', '2px white border plus a 2px blue ring'], ['Grid gap', '18px base'], ['Card padding', '20px base']],
      'A double edge (white inside, blue outside) adds about 4px to each card, so the panels look like glossy plastic bezels.',
      'Treat rings and borders as part of the spacing. Keep gaps at least 4× the ring width.'
    ),
    structure: area(
      [['Panels', 'Gradient glossy surfaces'], ['Buttons', 'Glossy pills with highlights'], ['Titles', 'Chrome gradient clipped to the text']],
      'Every surface has a gradient to look shiny. Pills against panels gives the bubbly, early-2000s feel.',
      'Keep gradients subtle on content panels. Save strong gloss for buttons.'
    ),
    color: color(
      { bg: 'Ice blue #d8ecff', text: 'Deep blue #1a1a6e', accent: 'Hot pink #ff3fb4' },
      'Cool, icy blues with one hot pink accent looks futuristic and playful. Text stays deep blue, never black.',
      'White text on hot pink only passes for large, bold text. Darken the pink for small labels.'
    ),
  },
  'frutiger-aero': {
    sizing: area(
      [['Radius', '14px panels, 999px buttons'], ['Text', 'Base sizes in Nunito Sans'], ['Logo', '700 with a soft drop shadow']],
      'Friendly, rounded type at normal sizes. The style is about atmosphere, not dramatic scale.',
      'Keep the base scale. Gloss and sky imagery carry the identity.'
    ),
    spacing: area(
      [['Grid gap', '18px; the sky shows through'], ['Card padding', '20px base'], ['Highlight', '1px white inner top edge']],
      'Standard spacing lets the background show between glossy panels, like windows looking out at the sky.',
      'Leave room for the background. Aero needs sky, water or grass to be visible.'
    ),
    structure: area(
      [['Panels', 'Glossy gradient with a 6px backdrop blur'], ['Light', 'Top inner highlight on every surface'], ['Buttons', 'Glossy aqua pills with a darker border']],
      'Every surface has a bright top edge, which suggests overhead light and wet, glossy material.',
      'Give glossy buttons a solid border so they keep their edge when the gloss fades.'
    ),
    color: color(
      { bg: 'Sky blue #5ec8ff', text: 'Deep sea blue #0b3b5c', accent: 'Aqua #22a6f0' },
      'It is all blues and aquas, from sky to water. Dark blue text keeps it readable on bright surfaces.',
      'Aqua with white text fails AA. Even the darker #0a7cc4 border blue is only just under 4.5:1, so use bold or large button text.'
    ),
  },
  vaporwave: {
    sizing: area(
      [['Body and nav', '18px VT323'], ['Titles and buttons', '26px and 20px'], ['Labels', '16px, 0.3em tracking']],
      'VT323 is a small bitmap face, so every size is 25–40% above the base to be readable.',
      'Raise pixel and bitmap fonts by size, not weight. They often have only one weight.'
    ),
    spacing: area(
      [['Shadow', '6px cyan offset'], ['Buttons', '6 × 18px padding'], ['Grid gap', '18px base']],
      'Tight padding with big type looks like old system screens. Offset shadows take up some of the gap.',
      'Keep the button padding tight vertically. The font\'s line box is already tall.'
    ),
    structure: area(
      [['Shapes', 'Hard-edged boxes, 0 radius'], ['Depth', 'Hard offset shadows in neon'], ['Backdrop', 'Perspective grid made with CSS transforms']],
      'Flat neon boxes float over a 3D grid horizon. The contrast between flat UI and a deep background is the style.',
      'Keep the perspective grid behind the content and dim it near text.'
    ),
    color: color(
      { bg: 'Purple-black #1a0033', text: 'Pink-white #ffe9ff', accent: 'Cyan #01cdfe, with pink #ff71ce and yellow #fffb96' },
      'The neon trio of cyan, pink and yellow on a dark purple base comes from 80s and 90s sunset graphics.',
      'Neon colors only work on the dark base. On a light background, cyan and yellow fail contrast badly.'
    ),
  },
  organic: {
    sizing: area(
      [['Radius', '28px cards, 999px buttons'], ['Big number', '42px / 500 Fraunces'], ['Logo', '22px italic / 600']],
      'Soft serifs at medium weights and very rounded shapes keep everything warm and approachable.',
      'Blob radii work at card size. On small elements, use a plain pill instead.'
    ),
    spacing: area(
      [['Card padding', '24px'], ['Banner', 'Pill with 18px padding, 32px on the left'], ['Buttons', '11 × 22px padding']],
      'Generous padding gives the soft shapes room to breathe. The pill banner gets extra left padding to clear its curve.',
      'Match padding to the radius. Big curves need more inset.'
    ),
    structure: area(
      [['Shapes', 'Blob radii and a pill banner'], ['Depth', 'Large soft shadow with a −22px spread'], ['Texture', 'SVG noise grain on the background']],
      'Blob shapes and grain make surfaces feel handmade. The negative spread keeps shadows under the card, like soft daylight.',
      'Keep the grain behind content, never over text.'
    ),
    color: color(
      { bg: 'Sand #f6efe6', text: 'Earth brown-black #2d2a26', accent: 'Terracotta #b9553f, with a sage #8cb369 banner' },
      'Earth pigments (terracotta, sand and sage) suggest food and nature. Dark text is used on the sage banner because sage is a mid-tone.',
      'Earthy mid-tones fail as text colors. Use them as fills behind dark text.'
    ),
  },
};

export const getSystem = (id) => SYSTEM[id] || null;
