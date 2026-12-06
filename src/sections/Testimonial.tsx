import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { visuallyHidden } from '@mui/utils'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Section } from '../components/Layout'
import { testimonials, type Testimonial } from '../content/site'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { canHover, color, ease, font, grid12, reducedMotion } from '../theme/tokens'

// Placeholders are for trying the layout on your own computer; the live site
// only ever shows real quotes.
const shown = testimonials.filter((t) => !t.placeholder || import.meta.env.DEV)

// Quotes of more than about 45 words step one size down the heading scale
// (24/32, 36/44, 44/52 instead of 36/44, 44/52, 56/64), so every quote fills
// about the same space.
const isLong = (quote: string) => quote.split(/\s+/).length > 45
const longQuote = {
  fontFamily: font.display,
  fontWeight: 500,
  letterSpacing: '-0.025em',
  fontSize: { xs: '1.5rem', sm: '2.25rem', lg: '2.75rem' },
  lineHeight: { xs: '2rem', sm: '2.75rem', lg: '3.25rem' },
}

// Kind words right after the work, one at a time and set large, so the proof
// sits next to the projects it is about. Each quote's words darken one by one
// as it appears: the first as it scrolls into the middle of the screen, a
// quiet way of reading it aloud, and every other one as soon as it is shown.
// Previous and next sit under the quote, where they stay put whichever quote
// is showing; on a phone a swipe works too.
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const slides = useRef<HTMLDivElement>(null)
  const scrollReading = useRef<gsap.core.Tween | null>(null)
  const lastShown = useRef(0)
  const swipeStart = useRef<number | null>(null)
  const count = shown.length
  const go = (step: number) => setIndex((i) => (i + step + count) % count)
  const wordsOf = (i: number) => slides.current?.children[i]?.querySelectorAll('.quote-word') ?? []

  // The first quote reads in with the scroll.
  useLayoutEffect(() => {
    const words = wordsOf(0)
    if (!words.length || prefersReducedMotion()) return
    const tween = gsap.fromTo(
      words,
      { color: color.ruleStrong },
      {
        color: color.ink,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: slides.current, start: 'top 85%', end: 'bottom 55%', scrub: true },
      },
    )
    scrollReading.current = tween
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  // Every quote shown with previous or next reads in over about a second and
  // a half, whatever its length. The first one stops following the scroll.
  useEffect(() => {
    if (index === lastShown.current) return
    lastShown.current = index
    const reading = scrollReading.current
    if (reading) {
      reading.scrollTrigger?.kill()
      reading.kill()
      scrollReading.current = null
    }
    const words = wordsOf(index)
    if (!words.length || prefersReducedMotion()) return
    gsap.killTweensOf(words)
    const tween = gsap.fromTo(words, { color: color.ruleStrong }, { color: color.ink, duration: 0.5, ease: 'none', stagger: { amount: 1 } })
    return () => {
      tween.kill()
    }
  }, [index])

  if (count === 0) return null

  return (
    <Section id="kind-words" labelledBy="kind-words-title" tone="ivory" sx={{ pt: 0 }}>
      <Typography id="kind-words-title" component="h2" sx={visuallyHidden}>
        What clients and teammates say
      </Typography>

      <Box role="group" aria-roledescription="carousel" aria-labelledby="kind-words-title" sx={{ ...grid12, rowGap: { xs: 6, md: 10 } }}>
        {/* The opening mark sits above the quote, on the same left edge as
            every other section. */}
        <Box
          aria-hidden
          sx={{ gridColumn: '1 / -1', color: color.accent, fontFamily: font.display, fontWeight: 500, fontSize: { xs: '4rem', md: '6rem' }, lineHeight: 1, height: { xs: 32, md: 48 } }}
        >
          &ldquo;
        </Box>

        {/* Every quote sits in the same grid cell, so the block is as tall as
            the longest one and nothing below it moves when the quote changes. */}
        <Box
          ref={slides}
          id="kind-words-slides"
          aria-live="polite"
          onPointerDown={(e) => {
            if (e.pointerType !== 'mouse') swipeStart.current = e.clientX
          }}
          onPointerUp={(e) => {
            const start = swipeStart.current
            swipeStart.current = null
            if (start === null || count < 2) return
            const dx = e.clientX - start
            if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1)
          }}
          onPointerCancel={() => {
            swipeStart.current = null
          }}
          sx={{ gridColumn: { xs: '1 / -1', md: '1 / span 10' }, display: 'grid', touchAction: 'pan-y' }}
        >
          {shown.map((t, i) => {
            const active = i === index
            return (
              <Box
                key={t.name}
                component="figure"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!active}
                sx={{
                  gridArea: '1 / 1',
                  m: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: { xs: 6, md: 10 },
                  opacity: active ? 1 : 0,
                  visibility: active ? 'visible' : 'hidden',
                  transform: active ? 'none' : 'translateY(8px)',
                  transition: `opacity 400ms ${ease.out}, transform 400ms ${ease.out}, visibility 0s ${active ? '0ms' : '400ms'}`,
                  [reducedMotion]: { transform: 'none', transition: 'none' },
                }}
              >
                <Box component="blockquote" sx={{ m: 0, color: color.ink, ...(isLong(t.quote) ? longQuote : { typography: 'h2' }) }}>
                  {t.quote.split(' ').map((word, k) => (
                    <span key={k} className="quote-word">
                      {word}{' '}
                    </span>
                  ))}
                </Box>
                <Box component="figcaption">
                  <Byline t={t} />
                </Box>
              </Box>
            )
          })}
        </Box>

        {/* Under the quote: the count, then previous and next. */}
        {count > 1 && (
          <Box sx={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2 }}>
            <Typography variant="body2" aria-hidden sx={{ color: color.muted, mr: 2, fontVariantNumeric: 'tabular-nums' }}>
              {index + 1} / {count}
            </Typography>
            <Arrow dir="prev" onClick={() => go(-1)} />
            <Arrow dir="next" onClick={() => go(1)} />
          </Box>
        )}
      </Box>
    </Section>
  )
}

function Arrow({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ArrowLeft : ArrowRight
  return (
    <ButtonBase
      onClick={onClick}
      aria-controls="kind-words-slides"
      aria-label={dir === 'prev' ? 'Previous testimonial' : 'Next testimonial'}
      sx={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        color: color.ink,
        boxShadow: `inset 0 0 0 1px ${color.ruleStrong}`,
        transition: 'background-color 200ms ease, color 200ms ease, box-shadow 200ms ease',
        '&:active': { bgcolor: color.ivoryDeep },
        [canHover]: { '&:hover': { bgcolor: color.ink, color: color.ivory, boxShadow: `inset 0 0 0 1px ${color.ink}` } },
        '&:focus-visible': { outline: `2px solid ${color.accent}`, outlineOffset: '2px' },
      }}
    >
      <Icon size={20} weight="bold" aria-hidden />
    </ButtonBase>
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
      {/* The photo, or the initials on blue. Empty alt: the name sits right beside it. */}
      {t.photo ? (
        <Box
          component="img"
          src={t.photo}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
          sx={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', bgcolor: color.ivoryDeep, flexShrink: 0 }}
        />
      ) : (
        <Box
          aria-hidden
          sx={{ width: 48, height: 48, borderRadius: '50%', bgcolor: color.accent, color: color.onAccent, display: 'grid', placeItems: 'center', fontWeight: 500, flexShrink: 0 }}
        >
          {initials}
        </Box>
      )}
      <Box sx={{ minWidth: 0, flex: '1 1 160px' }}>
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
