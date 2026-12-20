import Box from '@mui/material/Box'
import { ArrowLeft } from '@phosphor-icons/react'
import { canHover, color, ease } from '../theme/tokens'

// The way back to the home page's work section, at the top of every other page.
export function BackLink({ label = 'All work' }: { label?: string }) {
  return (
    <Box
      component="a"
      href="/#work"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
        color: color.slate,
        textDecoration: 'none',
        fontWeight: 500,
        '& svg': { transition: `transform 200ms ${ease.out}` },
        [canHover]: { '&:hover': { color: color.ink }, '&:hover svg': { transform: 'translateX(-3px)' } },
      }}
    >
      <ArrowLeft size={16} weight="bold" aria-hidden />
      {label}
    </Box>
  )
}
