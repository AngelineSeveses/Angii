import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useLayoutEffect, useRef } from 'react'
import { Btn } from '../components/Btn'
import { ClientLogos } from '../components/ClientLogos'
import { HeroGraphic } from '../components/HeroGraphic'
import { Wrap } from '../components/Layout'
import { SplitWords } from '../components/SplitWords'
import { hero } from '../content/home'
import { site } from '../content/site'
import { useInquiry } from '../context/inquiry'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { color } from '../theme/tokens'

// Set like the first page of a well-made notebook, inside the framed column:
// my portrait beside my name and role, then the statement in large light type
// (dark, then the last words in gray), what I do, the two buttons, and the
// clients' logos ruled off at the foot. On a computer it fills the first
// screen; on a phone it is a simple column.
export function Hero() {
  const { startInquiry } = useInquiry()
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // The statement rises word by word (SplitWords); the rest follows in a
      // short stagger.
      gsap.from('.hero-rise', { y: 16, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, delay: 0.35 })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <Box ref={root} component="section" aria-labelledby="hero-title" sx={{ display: 'flex', overflow: 'hidden' }}>
      <Wrap
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          pt: { xs: 12, md: 20 },
          pb: { xs: 12, md: 10 },
          minHeight: { md: 'calc(100svh - var(--header-h))' },
          '& > *:not(.hero-graphic)': { position: 'relative', zIndex: 1 },
        }}
      >
        {/* The colorful graphic. From 900px wide it sits on the right,
            running past the frame's edge; on phones and upright tablets it
            gets its own space under the buttons, so it never sits behind text. */}
        <HeroGraphic
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'absolute',
            zIndex: 0,
            width: 'min(46vw, 680px)',
            top: '42%',
            right: '-12%',
            transform: 'translateY(-50%)',
          }}
        />

        <Box aria-hidden sx={{ flex: { md: 1 }, maxHeight: { md: 96 } }} />

        {/* Who I am, what I do and where: the page's main heading, so
            visitors and Google both read it first. */}
        <Box className="hero-rise" sx={{ display: 'flex', alignItems: 'center', gap: { xs: 3, md: 4 }, mb: { xs: 8, md: 10 } }}>
          {site.headshot && (
            <Box
              component="img"
              src={site.headshot}
              alt=""
              width={56}
              height={56}
              sx={{ width: { xs: 48, md: 56 }, height: { xs: 48, md: 56 }, borderRadius: '50%', objectFit: 'cover', objectPosition: '50% 20%', bgcolor: color.paper, flexShrink: 0, boxShadow: `0 0 0 1px ${color.rule}` }}
            />
          )}
          <Typography id="hero-title" component="h1" sx={{ m: 0, fontSize: { xs: '0.9375rem', md: '1rem' }, lineHeight: '24px' }}>
            <Box component="span" sx={{ display: 'block', color: color.ink, fontWeight: 500 }}>
              {site.name},
            </Box>
            <Box component="span" sx={{ display: 'block', color: color.muted }}>
              {site.role} in the {site.country}
            </Box>
          </Typography>
        </Box>

        <SplitWords
          component="p"
          text={hero.title}
          accent={hero.accent}
          accentColor={color.muted}
          immediate
          delay={0.1}
          sx={{ typography: 'h1', color: color.ink, m: 0, maxWidth: '12em', textWrap: 'balance' }}
        />

        <Typography variant="subtitle1" className="hero-rise" sx={{ mt: { xs: 6, md: 8 }, color: color.slate, maxWidth: 600 }}>
          {hero.lead}
        </Typography>

        <Box className="hero-rise" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3, mt: { xs: 8, md: 10 } }}>
          <Btn tone="black" onClick={() => startInquiry()}>
            Hire me
          </Btn>
          <Btn href="#work" tone="white">
            See my work
          </Btn>
          {site.resume && (
            <Box
              component="a"
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ ml: 3, color: color.ink, fontWeight: 500, textUnderlineOffset: '4px', textDecorationColor: color.ruleStrong }}
            >
              Résumé (PDF)
            </Box>
          )}
        </Box>

        <HeroGraphic sx={{ display: { xs: 'block', md: 'none' }, width: { xs: '88%', sm: 400 }, maxWidth: 440, mx: 'auto', mt: 10 }} />

        <Box aria-hidden sx={{ flex: { md: 1 }, minHeight: { md: 64 } }} />

        <Box sx={{ mt: { xs: 14, md: 0 }, pt: { xs: 6, md: 8 }, borderTop: `1px solid ${color.rule}` }}>
          <ClientLogos />
        </Box>
      </Wrap>
    </Box>
  )
}
