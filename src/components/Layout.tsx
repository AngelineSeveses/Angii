import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { SxProps, Theme } from '@mui/material/styles'
import type { ReactNode } from 'react'
import { color, grid12, space } from '../theme/tokens'

export type Surface = 'ivory' | 'paper' | 'accent'

const surface: Record<Surface, { bg: string; fg: string; muted: string; rule: string }> = {
  ivory: { bg: color.ivory, fg: color.ink, muted: color.muted, rule: color.rule },
  paper: { bg: color.paper, fg: color.ink, muted: color.muted, rule: color.rule },
  accent: { bg: color.accent, fg: color.onAccent, muted: color.onAccentMuted, rule: 'rgba(241, 240, 236, 0.22)' },
}

// The content column: at most 1240px wide, with 16 / 24 / 40px side margins,
// so a 1440px screen gets 100px of air on each side. Every left edge on the
// site sits on this column.
export function Wrap({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <Box sx={[{ width: '100%', maxWidth: 1320, mx: 'auto', px: { xs: 4, sm: 6, lg: 10 } }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </Box>
  )
}

type SectionProps = {
  id?: string
  labelledBy?: string
  tone?: Surface
  children: ReactNode
  sx?: SxProps<Theme>
}

export function Section({ id, labelledBy, tone = 'ivory', children, sx }: SectionProps) {
  const s = surface[tone]
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={labelledBy}
      data-surface={tone}
      sx={[
        { bgcolor: s.bg, color: s.fg, py: space.section, position: 'relative', scrollMarginTop: 'var(--header-h)' },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Wrap>{children}</Wrap>
    </Box>
  )
}

// A small plain label above a heading, e.g. "About me". No numbers.
export function Eyebrow({ children, tone = 'ivory', sx }: { children: ReactNode; tone?: Surface; sx?: SxProps<Theme> }) {
  return (
    <Typography variant="overline" component="p" sx={[{ m: 0, color: surface[tone].muted }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </Typography>
  )
}

type SectionHeaderProps = {
  title: string
  titleId: string
  eyebrow?: string
  lead?: ReactNode
  tone?: Surface
  aside?: ReactNode
}

// A section heading that says the point, with one or two sentences beside it.
// The title fills the left half and the lead starts exactly at the middle,
// the same line the About text, the contact form and the work grid use.
export function SectionHeader({ title, titleId, eyebrow, lead, tone = 'ivory', aside }: SectionHeaderProps) {
  const s = surface[tone]
  return (
    <Box
      sx={{
        ...grid12,
        rowGap: 4,
        alignItems: 'end',
        mb: space.afterHeader,
      }}
    >
      <Box sx={{ gridColumn: { md: 'span 6' } }}>
        {eyebrow && <Eyebrow tone={tone} sx={{ mb: 4 }}>{eyebrow}</Eyebrow>}
        <Typography id={titleId} variant="h2" component="h2" sx={{ color: s.fg, m: 0 }}>
          {title}
        </Typography>
      </Box>
      {(lead || aside) && (
        <Box sx={{ gridColumn: { md: '7 / span 5' }, display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
          {lead && (
            <Typography variant="subtitle1" component="div" sx={{ color: s.muted, maxWidth: 460 }}>
              {lead}
            </Typography>
          )}
          {aside}
        </Box>
      )}
    </Box>
  )
}
