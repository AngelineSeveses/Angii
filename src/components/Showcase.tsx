import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import type { SxProps, Theme } from '@mui/material/styles'
import { Pause, Play } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { showcaseLanes as lanes, type ShowcaseShot } from '../content/showcase'
import { prefersReducedMotion } from '../motion/motion'
import { canHover, color, ease } from '../theme/tokens'

// Client homepages drifting past in two lanes that move against each other:
// columns up the right of the hero on wide screens, rows along its bottom on
// phones. Each lane holds its set twice and slides by half its length, so the
// loop has no seam. They run only while on screen and stop under the pointer;
// the button pauses them for good, and under reduced motion they wait for it.
export function Showcase({ sx }: { sx?: SxProps<Theme> }) {
  const ref = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const state = playing && onScreen ? 'running' : 'paused'

  return (
    <Box ref={ref} role="group" aria-label="Client websites" sx={[{ position: 'relative' }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {/* Wide screens: two columns, cut off by the hero's top and bottom edges. */}
      <Box
        className="hp-lanes"
        sx={{
          display: { xs: 'none', md: 'grid' },
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: { md: 3, lg: 4 },
          height: '100%',
          overflow: 'hidden',
          // Clear behind the bar, so its links never sit on a screenshot, then
          // fading in below it and out again at the bottom.
          maskImage: 'linear-gradient(to bottom, transparent 0, transparent calc(var(--header-h) + 8px), #000 calc(var(--header-h) + 112px), #000 calc(100% - 96px), transparent 100%)',
          [canHover]: { '&:hover .hp-track': { animationPlayState: 'paused' } },
        }}
      >
        {lanes.map((shots, i) => (
          <Box key={i} className="hp-col" sx={{ minWidth: 0 }}>
            <Lane shots={shots} axis="y" reverse={i === 1} state={state} seconds={i === 1 ? 64 : 56} />
          </Box>
        ))}
      </Box>

      {/* Phones: two rows sliding sideways, running off both edges of the hero. */}
      <Box
        className="hp-lanes"
        sx={{
          display: { xs: 'grid', md: 'none' },
          gap: 2.5,
          overflow: 'hidden',
          [canHover]: { '&:hover .hp-track': { animationPlayState: 'paused' } },
        }}
      >
        {lanes.map((shots, i) => (
          <Lane key={i} shots={shots} axis="x" reverse={i === 1} state={state} seconds={i === 1 ? 48 : 42} />
        ))}
      </Box>

      <ButtonBase
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Pause the moving websites' : 'Play the moving websites'}
        sx={{
          position: 'absolute',
          zIndex: 1,
          right: { xs: '20px', sm: '32px', md: 0 },
          bottom: { xs: 'auto', md: 24 },
          top: { xs: -52, md: 'auto' },
          width: 36,
          height: 36,
          borderRadius: '50%',
          color: color.onAccent,
          bgcolor: 'rgba(6, 10, 61, 0.72)',
          boxShadow: 'inset 0 0 0 1px rgba(241, 240, 236, 0.24)',
          backdropFilter: 'blur(8px)',
          transition: `background-color 200ms ease, transform 160ms ${ease.out}`,
          '&:active': { transform: 'scale(0.92)' },
          [canHover]: { '&:hover': { bgcolor: 'rgba(6, 10, 61, 0.9)' } },
        }}
      >
        {playing ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
      </ButtonBase>
    </Box>
  )
}

type LaneProps = { shots: ShowcaseShot[]; axis: 'x' | 'y'; reverse: boolean; state: 'running' | 'paused'; seconds: number }

// One lane: the set twice over. Only the first copy is read out.
function Lane({ shots, axis, reverse, state, seconds }: LaneProps) {
  const vertical = axis === 'y'
  const name = vertical ? (reverse ? 'column-down' : 'column-up') : reverse ? 'marquee-back' : 'marquee'
  return (
    <Box
      className="hp-track"
      sx={{
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        width: vertical ? '100%' : 'max-content',
        animation: `${name} ${seconds}s linear infinite`,
        animationPlayState: state,
      }}
    >
      {[0, 1].map((copy) => (
        <Box
          key={copy}
          component="ul"
          aria-hidden={copy === 1 ? true : undefined}
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'flex',
            flexDirection: vertical ? 'column' : 'row',
            flexShrink: 0,
            gap: vertical ? { md: 3, lg: 4 } : 2.5,
            // The gap after the set, so the seam spaces like the rest.
            ...(vertical ? { pb: { md: 3, lg: 4 } } : { pr: 2.5 }),
          }}
        >
          {shots.map((s) => (
            <Box component="li" key={s.src} sx={{ flexShrink: 0, width: vertical ? '100%' : { xs: 208, sm: 260 } }}>
              <Box
                component="img"
                src={s.src}
                alt={copy === 0 ? s.alt : ''}
                width={960}
                height={600}
                decoding="async"
                draggable={false}
                sx={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  aspectRatio: '16 / 10',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  borderRadius: { xs: '8px', md: '12px' },
                  bgcolor: 'rgba(241, 240, 236, 0.08)',
                  boxShadow: '0 0 0 1px rgba(241, 240, 236, 0.14), 0 24px 48px -24px rgba(2, 4, 30, 0.7)',
                  userSelect: 'none',
                }}
              />
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  )
}
