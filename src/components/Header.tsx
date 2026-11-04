import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { useCallback, useEffect, useRef, useState } from 'react'
import { nav, mailto, site, type NavId } from '../content/site'
import { useInquiry } from '../context/inquiry'
import { useActiveSection } from '../hooks/useActiveSection'
import { sectionHref } from '../lib/links'
import { pauseScroll } from '../motion/motion'
import { canHover, color, ease, font, heroFrame, reducedMotion } from '../theme/tokens'
import { Btn } from './Btn'

const navIds = nav.map((n) => n.id)

// How far the page scrolls before the bar leaves the hero and floats.
const FLOAT_AFTER = 24

// The name is the logo: set in the display face, a size up from the nav, tightly tracked.
export function Wordmark({ tone = 'ink' }: { tone?: 'ink' | 'ivory' }) {
  return (
    <Typography
      component="span"
      sx={{
        fontFamily: font.display,
        fontWeight: 500,
        fontSize: '1.25rem',
        lineHeight: '28px',
        letterSpacing: '-0.04em',
        color: tone === 'ink' ? color.ink : color.onInk,
        whiteSpace: 'nowrap',
      }}
    >
      {site.name}
    </Typography>
  )
}

// The bar: name on the left, links in the middle, the call to action on the
// right, always in light type. On the home page it starts inside the hero card,
// as wide as the hero's copy with no background of its own. As soon as the page
// scrolls, it draws in from the edges into a floating deep-blue bar, frosted
// over whatever passes beneath, and stays there; scrolled back to the top, it
// opens out into the hero again. Case studies have the floating bar from the
// start. A thin lilac line along its bottom edge fills as you read down the page.
export function Header({ overHero = false }: { overHero?: boolean }) {
  const active = useActiveSection<NavId>(navIds)
  const { startInquiry } = useInquiry()
  const [atTop, setAtTop] = useState(true)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setAtTop(window.scrollY < FLOAT_AFTER))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const inHero = overHero && atTop
  const morph = `800ms ${ease.inOut}`

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1200,
          // Only the bar itself takes clicks, not the strip around it.
          pointerEvents: 'none',
          '& :focus-visible': { outlineColor: color.onAccent },
        }}
      >
        <Box
          sx={[
            {
              pointerEvents: 'auto',
              position: 'relative',
              mx: 'auto',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr auto', md: '1fr auto 1fr' },
              alignItems: 'center',
              columnGap: 4,
              // The floating bar.
              maxWidth: { xs: 'calc(100% - 16px)', md: 'min(1200px, calc(100% - 48px))' },
              mt: { xs: '8px', md: '10px' },
              height: { xs: 'calc(var(--header-h) - 8px)', md: 'calc(var(--header-h) - 12px)' },
              pl: { xs: 4, md: 6 },
              pr: { xs: 2, md: 2 },
              borderRadius: { xs: '18px', md: '20px' },
              bgcolor: 'rgba(9, 14, 84, 0.9)',
              backdropFilter: 'blur(18px) saturate(1.4)',
              boxShadow: `inset 0 0 0 1px rgba(201, 204, 255, 0.14), ${floatShadow}`,
              transition: ['max-width', 'margin-top', 'height', 'padding', 'border-radius'].map((p) => `${p} ${morph}`).concat('background-color 600ms ease', 'box-shadow 600ms ease').join(', '),
              [reducedMotion]: { transition: 'background-color 200ms ease, box-shadow 200ms ease' },
            },
            // Inside the hero: the card's width and the copy's side padding, clear.
            inHero && {
              maxWidth: { xs: 'calc(100% - 16px)', md: 'calc(100% - 24px)' },
              mt: heroFrame.inset,
              height: 'var(--header-h)',
              px: heroFrame.padX,
              bgcolor: 'rgba(9, 14, 84, 0)',
              backdropFilter: 'blur(0px) saturate(1)',
              boxShadow: `inset 0 0 0 1px rgba(201, 204, 255, 0), ${floatShadowOff}`,
            },
          ]}
        >
          <Box
            component="a"
            href={sectionHref('top')}
            aria-label={`${site.name}, back to top`}
            onClick={() => setOpen(false)}
            sx={{ justifySelf: 'start', textDecoration: 'none', display: 'flex', alignItems: 'center', borderRadius: '8px' }}
          >
            <Wordmark tone="ivory" />
          </Box>

          <NavLinks active={active} />

          <Box sx={{ justifySelf: 'end', display: 'flex', alignItems: 'center' }}>
            <Btn tone="white" size="sm" onClick={() => startInquiry()} sx={{ display: { xs: 'none', md: 'inline-flex' } }}>
              Let&rsquo;s Talk
            </Btn>
            <MenuToggle open={open} onToggle={() => setOpen((o) => !o)} />
          </Box>

          {/* Reading progress, drawn by the scroll position itself where the
              browser supports scroll-driven animation; otherwise left out. */}
          <Box
            aria-hidden
            sx={{
              display: 'none',
              position: 'absolute',
              left: { xs: 16, md: 24 },
              right: { xs: 16, md: 24 },
              bottom: 0,
              height: '2px',
              borderRadius: '2px',
              bgcolor: color.lilac,
              transformOrigin: 'left',
              opacity: inHero ? 0 : 0.9,
              transition: 'opacity 400ms ease',
              '@supports (animation-timeline: scroll())': {
                display: 'block',
                animation: 'read-progress linear both',
                animationTimeline: 'scroll(root)',
              },
            }}
          />
        </Box>
      </Box>
      {/* Case studies: the bar floats over the page, so hold its space at the top. */}
      {!overHero && <Box aria-hidden sx={{ height: 'var(--header-h)' }} />}
      <MobileMenu open={open} onClose={close} active={active} below={inHero ? 'calc(var(--header-h) + 16px)' : undefined} />
    </>
  )
}

const floatShadow = '0 16px 40px -12px rgba(2, 4, 30, 0.45)'
const floatShadowOff = '0 16px 40px -12px rgba(2, 4, 30, 0)'

// The phone menu card floats a little off the page, like a sheet.
const cardShadow = '0 0 0 1px rgba(14, 14, 14, 0.06), 0 1px 2px rgba(10, 16, 90, 0.08), 0 24px 48px -20px rgba(10, 16, 90, 0.4)'

// Plain ivory text links, brightening on hover. The section you're reading is
// at full strength with a short underline.
const linkTone = { rest: 'rgba(241, 240, 236, 0.78)', hover: color.onAccent, current: color.onAccent }

function NavLinks({ active }: { active: NavId | null }) {
  const tone = linkTone
  return (
    <Box component="nav" aria-label="Primary" sx={{ display: { xs: 'none', md: 'block' } }}>
      <Box component="ul" sx={{ display: 'flex', gap: 8, listStyle: 'none', m: 0, p: 0 }}>
        {nav.map((item) => {
          const current = active === item.id
          return (
            <li key={item.id}>
              <Box
                component="a"
                href={sectionHref(item.id)}
                aria-current={current ? 'true' : undefined}
                sx={{
                  position: 'relative',
                  display: 'block',
                  py: 2,
                  fontSize: '0.875rem',
                  lineHeight: '20px',
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  textDecoration: 'none',
                  color: current ? tone.current : tone.rest,
                  transition: 'color 200ms ease',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 2,
                    height: '2px',
                    borderRadius: '2px',
                    bgcolor: tone.current,
                    transform: current ? 'scaleX(1)' : 'scaleX(0)',
                    transition: `transform 300ms ${ease.out}`,
                  },
                  [canHover]: { '&:hover': { color: current ? tone.current : tone.hover } },
                  [reducedMotion]: { '&::after': { transition: 'none' } },
                }}
              >
                {item.label}
              </Box>
            </li>
          )
        })}
      </Box>
    </Box>
  )
}

// A white circle on the blue bar.
function MenuToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const line = {
    position: 'absolute',
    left: 13,
    width: 14,
    height: '1.5px',
    borderRadius: 1,
    bgcolor: color.ink,
    top: '50%',
    transition: `transform 400ms ${ease.out}`,
  } as const
  return (
    <ButtonBase
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      sx={{
        display: { xs: 'inline-flex', md: 'none' },
        position: 'relative',
        width: 40,
        height: 40,
        borderRadius: '50%',
        bgcolor: color.paper,
        transition: `transform 160ms ${ease.out}`,
        '&:active': { transform: 'scale(0.94)' },
      }}
    >
      <Box component="span" sx={{ ...line, transform: open ? 'translateY(-50%) rotate(45deg)' : 'translateY(calc(-50% - 3px))' }} />
      <Box component="span" sx={{ ...line, transform: open ? 'translateY(-50%) rotate(-45deg)' : 'translateY(calc(-50% + 3px))' }} />
    </ButtonBase>
  )
}

// On phones the menu opens as a white card just below the bar, anchored to
// the menu button, over a dimmed page. Tap outside or press Escape to close.
function MobileMenu({ open, onClose, active, below }: { open: boolean; onClose: () => void; active: NavId | null; below?: string }) {
  const firstLink = useRef<HTMLAnchorElement>(null)
  const { startInquiry } = useInquiry()

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    pauseScroll(true)
    firstLink.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const mq = window.matchMedia('(min-width: 900px)')
    const onWide = () => mq.matches && onClose()
    mq.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = prev
      pauseScroll(false)
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
    }
  }, [open, onClose])

  // Opening eases in over 260ms; closing is quicker, so it gets out of the way.
  const show = (ms: number, delay = 0) => (open ? `${ms}ms ${ease.out} ${delay}ms` : `160ms ${ease.out}`)

  return (
    <Box sx={{ display: { xs: 'block', md: 'none' } }}>
      <Box
        aria-hidden
        onClick={onClose}
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 1100,
          bgcolor: 'rgba(14, 14, 14, 0.36)',
          opacity: open ? 1 : 0,
          visibility: open ? 'visible' : 'hidden',
          transition: open ? 'opacity 260ms ease, visibility 0s' : 'opacity 160ms ease, visibility 0s 160ms',
        }}
      />
      <Box
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        data-lenis-prevent
        sx={{
          position: 'fixed',
          zIndex: 1150,
          // Just under the bar, wherever it sits.
          top: below ?? 'calc(var(--header-h) + 8px)',
          left: { xs: '16px', sm: '24px' },
          right: { xs: '16px', sm: '24px' },
          maxHeight: 'calc(100svh - var(--header-h) - 24px)',
          overflowY: 'auto',
          bgcolor: color.paper,
          borderRadius: '28px',
          boxShadow: cardShadow,
          p: 2,
          transformOrigin: 'top right',
          opacity: open ? 1 : 0,
          transform: open ? 'none' : 'translateY(-8px) scale(0.97)',
          visibility: open ? 'visible' : 'hidden',
          transition: `opacity ${show(260)}, transform ${show(260)}, visibility 0s ${open ? 0 : 160}ms`,
          [reducedMotion]: { transform: 'none' },
        }}
      >
        <Box component="nav" aria-label="Mobile">
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {nav.map((item, i) => (
              <li key={item.id}>
                <Box
                  component="a"
                  ref={i === 0 ? firstLink : undefined}
                  href={sectionHref(item.id)}
                  onClick={onClose}
                  aria-current={active === item.id ? 'true' : undefined}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: 4,
                    py: 3,
                    borderRadius: '18px',
                    textDecoration: 'none',
                    color: color.ink,
                    bgcolor: active === item.id ? color.ivory : 'transparent',
                    fontFamily: font.display,
                    fontWeight: 500,
                    fontSize: '1.75rem',
                    lineHeight: '36px',
                    letterSpacing: '-0.03em',
                    '&:active': { bgcolor: color.ivoryDeep },
                    // Links settle in one after another as the card opens.
                    opacity: open ? 1 : 0,
                    transform: open ? 'none' : 'translateY(10px)',
                    transition: `opacity ${show(360, 60 + i * 40)}, transform ${show(360, 60 + i * 40)}`,
                    [reducedMotion]: { transform: 'none' },
                  }}
                >
                  {item.label}
                  <Typography variant="overline" component="span" sx={{ color: color.muted }}>
                    0{i + 1}
                  </Typography>
                </Box>
              </li>
            ))}
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gap: 3, mt: 2, p: 2, pt: 4, boxShadow: `inset 0 1px 0 ${color.rule}` }}>
          <Btn
            tone="blue"
            onClick={() => {
              onClose()
              startInquiry()
            }}
          >
            Let&rsquo;s Talk
          </Btn>
          <Box component="a" href={mailto} sx={{ justifySelf: 'center', color: color.slate, fontSize: '0.9375rem', lineHeight: '24px', py: 1 }}>
            {site.email}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
