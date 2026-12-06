import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import { availability } from '../content/site'
import { color, reducedMotion } from '../theme/tokens'

// "Open to part-time roles · Remote", with a green dot. The first thing a
// recruiter checks is whether you're available, so it sits above the headline,
// in the contact section and in the footer. It's a status, not a button.
export function AvailabilityBadge({ tone = 'light', sx }: { tone?: 'light' | 'accent'; sx?: SxProps<Theme> }) {
  if (!availability.open) return null
  const onAccent = tone === 'accent'
  return (
    <Box
      component="p"
      sx={[
        {
          m: 0,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 2.5,
          py: 1.5,
          pl: 3,
          pr: 4,
          borderRadius: '999px',
          bgcolor: onAccent ? 'rgba(241, 240, 236, 0.12)' : color.paper,
          boxShadow: onAccent ? 'inset 0 0 0 1px rgba(241, 240, 236, 0.22)' : `inset 0 0 0 1px ${color.rule}`,
          color: onAccent ? color.onAccent : color.ink,
          fontSize: '0.875rem',
          lineHeight: '20px',
          fontWeight: 500,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Dot light={onAccent} />
      <span>
        {availability.badge}
        <Box component="span" sx={{ color: onAccent ? color.onAccentMuted : color.muted, fontWeight: 400 }}>
          {' '}· {availability.where}
        </Box>
      </span>
    </Box>
  )
}

export function Dot({ light = false }: { light?: boolean }) {
  const green = light ? '#6CE9A6' : '#12B76A'
  return (
    <Box component="span" aria-hidden sx={{ position: 'relative', width: 8, height: 8, flexShrink: 0 }}>
      <Box
        component="span"
        sx={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          bgcolor: green,
          animation: 'ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite',
          [reducedMotion]: { animation: 'none', opacity: 0 },
        }}
      />
      <Box component="span" sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: green }} />
    </Box>
  )
}
