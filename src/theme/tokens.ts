// Brand tokens. Three colors carry the brand: a warm ivory canvas, near-black
// ink for type, and one ultramarine accent. The accent is for actions (buttons,
// links), the "a" mark, a few words in the hero and the footer. No gradients,
// no tints: one flat blue, used sparingly, so it always means "look here".
export const color = {
  ink: '#0E0E0E',
  slate: '#3D3D3A',
  muted: '#62625E', // 5.4:1 on ivory, 6.1:1 on paper, 4.9:1 on ivoryDeep
  ivory: '#F1F0EC', // page canvas
  ivoryDeep: '#E6E5E0', // sunk cards, image trays
  paper: '#FFFFFF',
  rule: 'rgba(14, 14, 14, 0.12)',
  ruleStrong: 'rgba(14, 14, 14, 0.24)',

  accent: '#2B3AF7', // 6.0:1 against ivory, as text or as a fill
  accentHover: '#1F2CD6',
  onAccent: '#F1F0EC', // 6.0:1 on accent
  onAccentMuted: 'rgba(241, 240, 236, 0.86)', // 5.2:1 on accent

  // Labels set over screenshots (the before/after tags).
  onInk: '#F1F0EC',
  onInkRule: 'rgba(241, 240, 236, 0.14)',

  // Only for the "to confirm" marker on draft case study values.
  brass: '#C6A477',

  // Footer only: labels and the big scrolling line on the blue (4.8:1).
  lilac: '#C9CCFF',
} as const

// One family for everything: Satoshi, a clean geometric sans that reads well
// at body sizes and looks confident large. Loaded weights: 400, 500, 700
// (Satoshi has no 600). A second face would only add noise.
const satoshi = 'Satoshi, ui-sans-serif, system-ui, sans-serif'
export const font = {
  display: satoshi,
  body: satoshi,
} as const

// Layout rhythm: one set of numbers for the whole site, in theme spacing units
// (1 = 4px). Every grid uses the same 12 columns and the same gutter, so the
// edges of cards in one section line up with the columns in the next.
export const space = {
  gutter: { xs: 4, md: 6 }, // 16 / 24px between columns and side-by-side cards
  card: { xs: 6, md: 8 }, // 24 / 32px inside every card
  section: { xs: 20, md: 30 }, // 80 / 120px above and below every section
  afterHeader: { xs: 10, md: 16 }, // 40 / 64px from a section heading to its content
} as const

// The one grid: 12 columns with the shared gutter. Spread it into sx and
// place children with gridColumn, so every section lines up with the others.
export const grid12 = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(12, minmax(0, 1fr))' },
  columnGap: space.gutter,
} as const

// Two corner sizes only: cards, and the small tiles inside them.
export const radius = {
  card: { xs: '20px', md: '24px' },
  tile: '12px',
} as const

export const ease = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
} as const

// Hover motion only on devices that can actually hover.
export const canHover = '@media (hover: hover) and (pointer: fine)'
export const reducedMotion = '@media (prefers-reduced-motion: reduce)'
