import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useLayoutEffect, useRef } from 'react'
import { Btn } from '../components/Btn'
import { ClientLogos } from '../components/ClientLogos'
import { Wrap } from '../components/Layout'
import { SplitWords } from '../components/SplitWords'
import { hero } from '../content/home'
import { site } from '../content/site'
import { useInquiry } from '../context/inquiry'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { color, grid12 } from '../theme/tokens'

// Laid out like the opening page of a magazine, on the same 12-column grid
// as the rest of the site: the headline set large across the full width,
// then under a hairline what I do on the left and the two buttons on the
// right. On a computer it fills the first screen with the text in the middle
// and the clients' logos at the foot, so the space is part of the design; on
// a phone it is a simple column. No pictures: the type carries it.
export function Hero() {
  const { startInquiry } = useInquiry()
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      // The headline rises word by word (SplitWords); the rest follows in a
      // short stagger, and the rule draws from the left.
      gsap.from('.hero-rise', { y: 16, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, delay: 0.35 })
      gsap.from('.hero-rule', { scaleX: 0, duration: 1.2, ease: 'expo.inOut', delay: 0.3 })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <Box
      ref={root}
      component="section"
      aria-labelledby="hero-title"
      sx={{
        display: 'flex',
        pt: { xs: 10, md: 0 },
        pb: { xs: 12, md: 10 },
        minHeight: { md: 'calc(100svh - var(--header-h))' },
      }}
    >
      <Wrap sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        {/* Open space above and below the text, so it sits in the middle of the screen. */}
        <Box aria-hidden sx={{ flex: { md: 1 }, minHeight: { md: 48 } }} />

        {/* The page's main heading: who I am, what I do and where, in a small
            line above the statement, so visitors and Google both read it
            first. The statement below keeps its size, set as a paragraph. */}
        <Typography id="hero-title" variant="overline" component="h1" className="hero-rise" sx={{ m: 0, mb: { xs: 4, md: 6 }, color: color.slate }}>
          {site.name}, {site.role} in the {site.country}
        </Typography>

        <SplitWords
          component="p"
          text={hero.title}
          accent={hero.accent}
          immediate
          delay={0.1}
          sx={{ typography: 'h1', m: 0, maxWidth: '14em', textWrap: 'balance' }}
        />

        <Box className="hero-rule" aria-hidden sx={{ height: '1px', bgcolor: color.ruleStrong, mt: { xs: 10, md: 14 }, transformOrigin: 'left center' }} />

        <Box sx={{ ...grid12, rowGap: 8, mt: { xs: 6, md: 8 }, alignItems: 'start' }}>
          <Typography variant="subtitle1" className="hero-rise" sx={{ gridColumn: { md: 'span 5' }, color: color.slate }}>
            {hero.lead}
          </Typography>
          <Box
            className="hero-rise"
            sx={{ gridColumn: { md: '8 / span 5' }, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: { md: 'flex-end' }, gap: 3 }}
          >
            {site.resume && (
              <Box
                component="a"
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ order: { md: -1 }, mr: { md: 3 }, color: color.ink, fontWeight: 500, textUnderlineOffset: '4px', textDecorationColor: color.ruleStrong }}
              >
                Résumé (PDF)
              </Box>
            )}
            <Btn tone="blue" onClick={() => startInquiry()}>
              Hire me
            </Btn>
            <Btn href="#work" tone="white">
              See my work
            </Btn>
          </Box>
        </Box>

        <Box aria-hidden sx={{ flex: { md: 1 }, minHeight: { md: 64 } }} />

        <ClientLogos sx={{ mt: { xs: 14, md: 0 } }} />
      </Wrap>
    </Box>
  )
}
