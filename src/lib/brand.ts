// Softened versions of a client's brand color for their project card.

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

// Hue (0-360) and saturation (0-1) of a #rrggbb color.
function hueSat(hex: string) {
  const [r, g, b] = rgb(hex).map((c) => c / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  const l = (max + min) / 2
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  let h = 0
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
  }
  return { h: Math.round((h * 60 + 360) % 360), s }
}

// The color see-through, for lines, tags and glows.
export function withAlpha(hex: string, alpha: number) {
  return `rgba(${rgb(hex).join(', ')}, ${alpha})`
}

// A project card's background: near black with a hint of the brand's hue,
// the brand color itself glowing up from behind the phone, and a softer glow
// in the top right, above the laptop. The screens are the
// brightest thing on the card. Built from the hue, so every client keeps
// their color without five bright cards in a row.
export function mesh(hex: string) {
  const { h, s } = hueSat(hex)
  // Only a hint of the hue in the dark base: more turns orange into brown.
  const sat = Math.round(Math.min(s, 0.45) * 100)
  return [
    `radial-gradient(55% 85% at 50% 108%, ${withAlpha(hex, 0.85)}, transparent 72%)`,
    `radial-gradient(50% 55% at 92% -5%, ${withAlpha(hex, 0.5)}, transparent 72%)`,
    `linear-gradient(160deg, hsl(${h}, ${sat}%, 12%) 0%, hsl(${h}, ${sat}%, 6%) 100%)`,
  ].join(', ')
}

// Text and details on that dark background.
export const onDark = {
  fg: '#FFFFFF',
  soft: 'rgba(255, 255, 255, 0.78)',
  tag: 'rgba(255, 255, 255, 0.1)',
  line: 'rgba(255, 255, 255, 0.07)',
  edge: 'rgba(255, 255, 255, 0.14)',
}
