import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import { LockSimple } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import type { FeaturedProject, Screen } from '../content/projects'
import { color, ease } from '../theme/tokens'
import { PhoneShell } from './DeviceShowcase'

type BrowserFrameProps = {
  url: string
  children: ReactNode
  // A control on the right of the toolbar, e.g. pause.
  action?: ReactNode
  // Smaller toolbar for the project cards.
  compact?: boolean
  className?: string
  sx?: SxProps<Theme>
}

// A desktop browser window: traffic lights, a locked address bar with the
// site's real address, then the page.
export function BrowserFrame({ url, children, action, compact = false, className, sx }: BrowserFrameProps) {
  const dot = compact ? { xs: 6, md: 8 } : { xs: 8, md: 11 }
  return (
    <Box
      className={className}
      sx={[
        { bgcolor: color.paper, borderRadius: compact ? { xs: '6px', md: '10px' } : { xs: '8px', md: '12px' }, overflow: 'hidden' },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: { xs: 2, md: 3 },
          height: compact ? { xs: 22, md: 30 } : { xs: 30, md: 40 },
          px: compact ? { xs: 2, md: 3 } : { xs: 2.5, md: 4 },
          bgcolor: '#F7F6F3',
          boxShadow: `inset 0 -1px 0 ${color.rule}`,
        }}
      >
        <Box aria-hidden sx={{ display: 'flex', gap: compact ? { xs: '4px', md: '5px' } : { xs: '5px', md: '7px' } }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <Box key={c} sx={{ width: dot, height: dot, borderRadius: '50%', bgcolor: c, boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.14)' }} />
          ))}
        </Box>
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', minWidth: 0 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.5,
              width: '60%',
              minWidth: 0,
              height: compact ? { xs: 14, md: 20 } : { xs: 20, md: 26 },
              borderRadius: compact ? '5px' : '7px',
              bgcolor: 'rgba(14,14,14,0.05)',
              color: color.slate,
              fontSize: compact ? { xs: '0.5625rem', md: '0.6875rem' } : { xs: '0.6875rem', md: '0.8125rem' },
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            <LockSimple size={compact ? 9 : 11} weight="bold" aria-hidden style={{ flexShrink: 0 }} />
            {/* A long address ends in an ellipsis instead of being cut at both ends. */}
            <Box component="span" sx={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {url}
            </Box>
          </Box>
        </Box>
        {action ?? <Box aria-hidden sx={{ width: dot, flexShrink: 0 }} />}
      </Box>
      {children}
    </Box>
  )
}

type StillScreenProps = { shot: Screen; aspect: string; radius?: string; alt: string }

// The top of a full-length capture, standing still. The project cards stack
// and move while the page scrolls, so the screens inside them do not scroll;
// the scrolling preview of the whole page is on each case study instead.
function StillScreen({ shot, aspect, radius = '0', alt }: StillScreenProps) {
  return (
    <Box sx={{ position: 'relative', aspectRatio: aspect, overflow: 'hidden', borderRadius: radius, bgcolor: color.paper }}>
      <Box
        component="img"
        src={shot.src}
        alt={alt}
        width={shot.width}
        height={shot.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 'auto', userSelect: 'none' }}
      />
    </Box>
  )
}

// The picture half of a project card: a faint white design grid over the
// card's gradient, the live homepage in a browser that runs off the card's
// right and bottom edges, and the phone in front of it.
// The browser fills whatever height the card has, so it always bleeds off the
// edge; the capture is a full-length page, so there is always more to show.
export function ProjectStage({ project }: { project: FeaturedProject }) {
  const line = 'rgba(255, 255, 255, 0.07)'
  const screens = project.screens
  return (
    <Box
      sx={{
        position: 'relative',
        height: { xs: 300, sm: 420, md: 'auto' },
        minHeight: { md: '100%' },
        '& .stage-browser, & .stage-phone': { transition: `transform 700ms ${ease.out}` },
      }}
    >
      {/* Grid, fading out toward the text. */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          backgroundPosition: '-1px -1px',
          maskImage: 'radial-gradient(ellipse 70% 80% at 60% 45%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 60% 45%, #000 20%, transparent 75%)',
        }}
      />

      <BrowserFrame
        compact
        url={project.displayUrl}
        className="stage-browser"
        sx={{
          position: 'absolute',
          left: { xs: '16%', md: '9%' },
          right: { xs: '-24%', md: '-14%' },
          top: { xs: 0, md: 72 },
          bottom: { xs: -40, md: -48 },
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 40px 80px -24px rgba(0,0,0,0.6)',
        }}
      >
        <Box sx={{ position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden', bgcolor: color.paper }}>
          <Box
            component="img"
            src={screens ? screens.laptop.src : project.images.desktop}
            alt={`The ${project.name} homepage on a desktop browser.`}
            width={screens ? screens.laptop.width : 1440}
            height={screens ? screens.laptop.height : 900}
            loading="lazy"
            decoding="async"
            draggable={false}
            sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 'auto', userSelect: 'none' }}
          />
        </Box>
      </BrowserFrame>

      {screens && (
        <Box className="stage-phone" sx={{ position: 'absolute', left: { xs: '4%', md: '2%' }, bottom: { xs: -56, md: -40 }, width: { xs: '30%', sm: '24%', md: '23%' }, maxWidth: 190 }}>
          <PhoneShell>
            <StillScreen shot={screens.phone} aspect="390 / 844" radius="12.4% / 5.75%" alt={`The ${project.name} homepage on a phone.`} />
          </PhoneShell>
        </Box>
      )}
    </Box>
  )
}
