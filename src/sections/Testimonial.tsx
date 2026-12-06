import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { visuallyHidden } from '@mui/utils'
import { useLayoutEffect, useRef } from 'react'
import { Section } from '../components/Layout'
import { testimonials, type Testimonial } from '../content/site'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { color, font, grid12, radius, space } from '../theme/tokens'

// Placeholders are for trying the layout on your own computer; the live site
// only ever shows real quotes.
const shown = testimonials.filter((t) => !t.placeholder || import.meta.env.DEV)

// One client's words, set large right after the work, so the proof sits next
// to the projects it is about. The words darken one by one as the quote
// scrolls into the middle of the screen, a quiet way of reading it aloud.
export function Testimonials() {
  const quoteRef = useRef<HTMLQuoteElement>(null)
  const [lead, ...others] = shown

  useLayoutEffect(() => {
    const quote = quoteRef.current
    if (!quote || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        quote.querySelectorAll('.quote-word'),
        { color: color.ruleStrong },
        {
          color: color.ink,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: quote, start: 'top 85%', end: 'bottom 55%', scrub: true },
        },
      )
    }, quote)
    return () => ctx.revert()
  }, [])

  if (!lead) return null

  return (
    <Section id="kind-words" labelledBy="kind-words-title" tone="ivory" sx={{ pt: 0 }}>
      <Typography id="kind-words-title" component="h2" sx={visuallyHidden}>
        What clients say
      </Typography>

      <Box component="figure" sx={{ ...grid12, m: 0, rowGap: { xs: 6, md: 10 } }}>
        {/* The opening mark sits above the quote, on the same left edge as
            every other section. */}
        <Box
          aria-hidden
          sx={{
            gridColumn: '1 / -1',
            color: color.accent,
            fontFamily: font.display,
            fontWeight: 500,
            fontSize: { xs: '4rem', md: '6rem' },
            lineHeight: 1,
            height: { xs: 32, md: 48 },
          }}
        >
          &ldquo;
        </Box>

        <Box
          component="blockquote"
          ref={quoteRef}
          sx={{ gridColumn: { md: '1 / span 10' }, m: 0, typography: 'h2', color: color.ink }}
        >
          {lead.quote.split(' ').map((word, i) => (
            <span key={i} className="quote-word">
              {word}{' '}
            </span>
          ))}
        </Box>

        <Box component="figcaption" sx={{ gridColumn: { md: '1 / span 10' } }}>
          <Byline t={lead} />
        </Box>
      </Box>

      {others.length > 0 && (
        <Box
          component="ul"
          aria-label="More kind words"
          sx={{ listStyle: 'none', m: 0, mt: { xs: 12, md: 16 }, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: space.gutter }}
        >
          {others.map((t) => (
            <Box component="li" key={t.name} sx={{ p: space.card, borderRadius: radius.card, bgcolor: color.paper }}>
              <Box component="figure" sx={{ m: 0, display: 'flex', flexDirection: 'column', gap: 6, height: '100%' }}>
                <Box component="blockquote" sx={{ m: 0, typography: 'subtitle1', color: color.ink }}>
                  &ldquo;{t.quote}&rdquo;
                </Box>
                <Box component="figcaption" sx={{ mt: 'auto' }}>
                  <Byline t={t} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Section>
  )
}

function Byline({ t }: { t: Testimonial }) {
  const initials = t.name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
      <Box
        aria-hidden
        sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: color.accent, color: color.onAccent, display: 'grid', placeItems: 'center', fontWeight: 500, flexShrink: 0 }}
      >
        {initials}
      </Box>
      <Box>
        <Typography sx={{ fontWeight: 500 }}>{t.name}</Typography>
        <Typography variant="body2" sx={{ color: color.muted }}>
          {t.role}
        </Typography>
      </Box>
      {t.placeholder && (
        <Box
          component="span"
          title="Only shows on your computer. Replace it with a real quote in src/content/site.ts."
          sx={{ ml: { sm: 2 }, px: 2, py: 0.5, borderRadius: '6px', typography: 'body2', color: '#7A5A2B', outline: `1px dashed ${color.brass}` }}
        >
          Placeholder: not shown on the live site
        </Box>
      )}
    </Box>
  )
}
