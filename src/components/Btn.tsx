import Button, { type ButtonProps } from '@mui/material/Button'
import type { SxProps, Theme } from '@mui/material/styles'
import { canHover, color, ease, radius } from '../theme/tokens'

// Buttons are black: black is the main action, white (with a hairline edge)
// the quieter one beside it. Soft rectangles, labels only, no arrows.
export type Tone = 'black' | 'white'

type BtnProps = Omit<ButtonProps, 'variant' | 'color' | 'size'> & {
  tone?: Tone
  size?: 'md' | 'sm'
  target?: string
  rel?: string
}

const tones: Record<Tone, SxProps<Theme>> = {
  black: {
    bgcolor: color.ink,
    color: color.paper,
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 1px 2px rgba(14, 14, 14, 0.2)',
    [canHover]: { '&:hover': { bgcolor: color.inkHover } },
  },
  white: {
    bgcolor: color.paper,
    color: color.ink,
    boxShadow: `inset 0 0 0 1px ${color.ruleStrong}`,
    [canHover]: { '&:hover': { bgcolor: color.paper, boxShadow: `inset 0 0 0 1px ${color.ink}` } },
  },
}

export function Btn({ tone = 'black', size = 'md', sx, children, ...rest }: BtnProps) {
  return (
    <Button
      disableElevation
      {...rest}
      sx={[
        {
          minWidth: 0,
          borderRadius: radius.button,
          fontWeight: 500,
          fontSize: size === 'md' ? '1rem' : '0.875rem',
          lineHeight: size === 'md' ? '24px' : '20px',
          px: size === 'md' ? 6 : 4,
          py: size === 'md' ? 3 : 2,
          whiteSpace: 'nowrap',
          transition: `transform 160ms ${ease.out}, background-color 200ms ease, box-shadow 200ms ease, color 200ms ease`,
          '&:active': { transform: 'scale(0.97)' },
          '&.Mui-disabled': { opacity: 0.56, color: 'inherit' },
        },
        tones[tone],
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Button>
  )
}
