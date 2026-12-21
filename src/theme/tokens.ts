// Brand tokens. A near-white canvas framed by hairlines, near-black ink for
// type and for every button, and one ultramarine accent kept for small marks:
// the "a" logo, links, the active nav line and the step numbers.
export const color = {
  ink: '#0E0E0E',
  slate: '#3D3D3A',
  muted: '#62625E', // 5.9:1 on ivory, 6.1:1 on paper, 5.4:1 on ivoryDeep
  ivory: '#FAFAF9', // page canvas
  ivoryDeep: '#EFEFEC', // sunk cards, image trays
  paper: '#FFFFFF',
  rule: 'rgba(14, 14, 14, 0.1)',
  ruleStrong: 'rgba(14, 14, 14, 0.24)',

  accent: '#2B3AF7', // 6.0:1 against ivory, as text or as a fill
  accentHover: '#1F2CD6',
  inkHover: '#2B2B29', // buttons on hover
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

// Two faces: Geist Light for headings, quiet and precise when set large, and
// Inter for everything you read, buttons and labels included.
export const font = {
  display: 'Geist, ui-sans-serif, system-ui, sans-serif',
  body: 'Inter, ui-sans-serif, system-ui, sans-serif',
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

// Corner sizes: cards, the small tiles inside them, and buttons.
export const radius = {
  card: { xs: '20px', md: '24px' },
  tile: '12px',
  button: '10px',
} as const

// The framed column: hairlines down both sides of the content on a computer,
// and across the page between sections.
export const frame = {
  side: { xs: 'none', md: `1px solid rgba(14, 14, 14, 0.1)` },
} as const

export const ease = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
} as const

// Hover motion only on devices that can actually hover.
export const canHover = '@media (hover: hover) and (pointer: fine)'
export const reducedMotion = '@media (prefers-reduced-motion: reduce)'
