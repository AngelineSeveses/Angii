import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Check } from '@phosphor-icons/react'
import { useLayoutEffect, useRef } from 'react'
import { Btn } from '../components/Btn'
import { ClientLogos } from '../components/ClientLogos'
import { Wrap } from '../components/Layout'
import { Showcase } from '../components/Showcase'
import { SplitWords } from '../components/SplitWords'
import { mailto, site } from '../content/site'
import { useInquiry } from '../context/inquiry'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { canHover, color, font, gradient, heroFrame } from '../theme/tokens'

// The hero fills the screen: one deep blue card set just inside the edges,
// with the bar inside it at the top. The copy and calls to action sit on the
// left; real client homepages drift past in two columns on the right; a quiet
// line along the bottom says what the work is and how to reach me. The
// clients' own logos follow underneath.
export function Hero() {
  const { startInquiry } = useInquiry()
  const surface = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = surface.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // The card opens out from just inside its final edges, the headline rises
      // word by word (SplitWords), the rest of the copy follows in a short
      // stagger, and the columns of work rise into place beside it. Everything
      // is readable and clickable within about a second.
      const radius = getComputedStyle(el).borderTopLeftRadius
      gsap
        .timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
        .fromTo(
          el,
          { clipPath: 'inset(2% 1.5% 2% 1.5% round 40px)' },
          { clipPath: `inset(0% 0% 0% 0% round ${radius})`, duration: 1.2, clearProps: 'clipPath' },
        )
        .from('.hp-rise', { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.06 }, 0.2)
        .from('.hp-col', { y: 120, autoAlpha: 0, duration: 1.6, stagger: 0.15 }, 0.25)

      // Scrolling on, the card recedes a touch, like a page being set down.
      gsap.to(el, {
        scale: 0.97,
        transformOrigin: '50% 0%',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.4 },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <Box component="section" aria-labelledby="hero-title" sx={{ p: heroFrame.inset, pb: { xs: 8, md: 10 } }}>
      <Box
        ref={surface}
        sx={{
          position: 'relative',
          overflow: 'hidden',
          isolation: 'isolate',
          borderRadius: { xs: '20px', md: '28px' },
          background: { xs: gradient.heroStacked, md: gradient.hero },
          color: color.onAccent,
          // The whole screen, less the inset around the card.
          minHeight: { xs: 'calc(100svh - 16px)', md: 'calc(100svh - 24px)' },
          display: 'flex',
          flexDirection: 'column',
          px: heroFrame.padX,
          // Room for the bar, which sits over the top of the card.
          pt: 'var(--header-h)',
          // Focus rings in light, so they show on the blue.
          '& :focus-visible': { outlineColor: color.onAccent },
          '& .Mui-focusVisible': { outlineColor: `${color.onAccent} !important` },
        }}
      >
        {/* A faint grid, strongest behind the copy and gone by the edges. */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: -1,
            backgroundImage: `linear-gradient(${gridLine} 1px, transparent 1px), linear-gradient(90deg, ${gridLine} 1px, transparent 1px)`,
            backgroundSize: '72px 72px',
            backgroundPosition: 'center',
            maskImage: 'radial-gradient(70% 65% at 30% 45%, #000 0%, transparent 100%)',
          }}
        />

        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', pt: { xs: 8, md: 10 }, pb: { xs: 0, md: 10 } }}>
          <Box sx={{ position: 'relative', zIndex: 1, width: { md: '50%', lg: '48%' }, maxWidth: 660 }}>
            <Typography variant="overline" component="p" className="hp-rise" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: 3, color: onBlueMuted }}>
              <Box component="span" aria-hidden sx={{ width: 28, height: '1px', bgcolor: color.onAccent }} />
              Web designer &amp; WordPress developer
            </Typography>
            <SplitWords
              component="h1"
              id="hero-title"
              text="Your website should work as hard as you do."
              immediate
              delay={0.3}
              sx={{
                typography: 'h1',
                fontWeight: 500,
                fontSize: { xs: '2.75rem', sm: '3.5rem', md: '3.25rem', lg: '4.5rem', xl: '5rem' },
                lineHeight: 1,
                letterSpacing: '-0.045em',
                color: color.onAccent,
                m: 0,
                mt: { xs: 6, md: 7 },
              }}
            />
            <Typography variant="subtitle1" className="hp-rise" sx={{ color: onBlueMuted, mt: { xs: 6, md: 7 }, maxWidth: 540 }}>
              I design, build, and maintain websites that help businesses communicate clearly, present their work
              professionally, and make it easier for customers to take the next step.
            </Typography>
            <Box className="hp-rise" sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mt: { xs: 8, md: 9 } }}>
              <Btn href="#work" tone="white">
                Explore My Work
              </Btn>
              <Btn tone="whiteOutline" onClick={() => startInquiry()}>
                Start a Project
              </Btn>
            </Box>
            <Typography
              variant="body2"
              className="hp-rise"
              sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 5, color: onBlueMuted }}
            >
              {site.portrait ? (
                <Box component="img" src={site.portrait} alt="" sx={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
              ) : (
                <Check size={16} weight="bold" aria-hidden style={{ flexShrink: 0, color: color.lilac }} />
              )}
              From the first idea to the finished website, you work directly with me.
            </Typography>
          </Box>
        </Box>

        <Showcase
          sx={{
            position: { md: 'absolute' },
            top: { md: 0 },
            bottom: { md: 0 },
            right: { md: '32px', lg: '48px' },
            width: { md: '42%', lg: '44%' },
            // On phones the rows run under the copy, edge to edge.
            mt: { xs: 18, md: 0 },
            mb: { xs: 6, md: 0 },
            mx: { xs: -5, sm: -8, md: 0 },
          }}
        />

        {/* What the work is and where to write, along the bottom of the card. */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            display: { xs: 'none', md: 'flex' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 6,
            width: { md: '50%', lg: '48%' },
            pb: 6,
            fontSize: '0.8125rem',
            lineHeight: '20px',
            color: onBlueMuted,
          }}
        >
          <Box component="p" sx={{ m: 0, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box component="span" aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: color.lilac, boxShadow: `0 0 0 4px rgba(201, 204, 255, 0.16)` }} />
            Website design · WordPress · Maintenance
          </Box>
          <Box
            component="a"
            href={mailto}
            sx={{
              // Only where there's room beside the services on one line.
              display: { md: 'none', lg: 'inline' },
              color: 'inherit',
              textDecoration: 'none',
              fontFamily: font.body,
              whiteSpace: 'nowrap',
              transition: 'color 200ms ease',
              [canHover]: { '&:hover': { color: color.onAccent } },
            }}
          >
            {site.email}
          </Box>
        </Box>
      </Box>

      <Wrap>
        <ClientLogos sx={{ mt: { xs: 10, md: 12 } }} />
      </Wrap>
    </Box>
  )
}

// Softer ivory for the hero's supporting text: 7.9:1 on the blue behind the copy.
const onBlueMuted = 'rgba(241, 240, 236, 0.8)'
const gridLine = 'rgba(201, 204, 255, 0.07)'
