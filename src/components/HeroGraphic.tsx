import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import { useId } from 'react'
import { reducedMotion } from '../theme/tokens'

// The colorful graphic beside the hero text: thin orbit lines turned around
// one center, shading from the brand blue through violet and pink to amber,
// over a soft glow of the same colors. It turns very slowly (not at all with
// reduced motion) and is decoration only, so screen readers skip it.
const ORBITS = 30
const colors = ['#2B3AF7', '#7B5CFF', '#E86BD3', '#FF8A80', '#FFC266']

export function HeroGraphic({ sx }: { sx?: SxProps<Theme> }) {
  // Each copy needs its own gradient id: the hero has two (one per screen
  // size), and a shared id would point the visible one at the hidden one.
  const gradient = `orbit-${useId().replace(/:/g, '')}`
  return (
    <Box aria-hidden className="hero-graphic" sx={[{ position: 'relative', aspectRatio: '1 / 1', pointerEvents: 'none' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {/* The glow: a blurred wheel of the same colors behind the lines. */}
      <Box
        sx={{
          position: 'absolute',
          inset: '14%',
          borderRadius: '50%',
          background: `conic-gradient(from 200deg, ${colors.join(', ')}, ${colors[0]})`,
          filter: 'blur(64px)',
          opacity: 0.32,
        }}
      />
      <Box
        component="svg"
        viewBox="-300 -300 600 600"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
          animation: 'orbit-turn 120s linear infinite',
          [reducedMotion]: { animation: 'none' },
        }}
      >
        <defs>
          <linearGradient id={gradient} x1="-260" y1="-260" x2="260" y2="260" gradientUnits="userSpaceOnUse">
            {colors.map((c, i) => (
              <stop key={c} offset={i / (colors.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${gradient})`} strokeWidth={1.25} vectorEffect="non-scaling-stroke">
          {Array.from({ length: ORBITS }, (_, i) => {
            // Each orbit is a little rounder than the last, so the lines
            // fan out into a ring rather than crossing at one point.
            const t = i / (ORBITS - 1)
            return (
              <ellipse
                key={i}
                rx={270}
                ry={70 + 120 * Math.sin(t * Math.PI)}
                transform={`rotate(${(i * 180) / ORBITS})`}
                opacity={0.55 + 0.45 * Math.sin(t * Math.PI)}
              />
            )
          })}
        </g>
      </Box>
    </Box>
  )
}
