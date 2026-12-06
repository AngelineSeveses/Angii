import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { visuallyHidden } from '@mui/utils'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Section } from '../components/Layout'
import { testimonials, type Testimonial } from '../content/site'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { canHover, color, ease, font, reducedMotion, space } from '../theme/tokens'

// Placeholders are for trying the layout on your own computer; the live site
// only ever shows real quotes.
const shown = testimonials.filter((t) => !t.placeholder || import.meta.env.DEV)

// Three sizes by length, so a one-line thank-you and a long reference fill
// about the same space: up to 20 words at the section heading size, up to 45
// one step down, longer ones two steps down.
const quoteType = { fontFamily: font.display, fontWeight: 500, letterSpacing: '-0.025em' }
const quoteSize = {
  short: { fontSize: { xs: '2.25rem', sm: '2.75rem', lg: '3.5rem' }, lineHeight: { xs: '2.75rem', sm: '3.25rem', lg: '4rem' } },
  medium: { fontSize: { xs: '1.75rem', sm: '2.25rem', lg: '2.75rem' }, lineHeight: { xs: '2.25rem', sm: '2.75rem', lg: '3.25rem' } },
  long: { fontSize: { xs: '1.5rem', sm: '2rem', lg: '2.25rem' }, lineHeight: { xs: '2rem', sm: '2.5rem', lg: '2.75rem' } },
}
const sizeOf = (quote: string) => {
  const words = quote.split(/\s+/).length
  return words <= 20 ? quoteSize.short : words <= 45 ? quoteSize.medium : quoteSize.long
}

// The lg breakpoint, spelled with a space so it doesn't replace the
// '@media (min-width:1200px)' block MUI builds from { lg: ... } values in the
// same sx.
const lgUp = '@media (min-width: 1200px)'
const slideId = (i: number) => `kind-words-slide-${i}`
const tabId = (i: number) => `kind-words-tab-${i}`

// Kind words right after the work, one quote at a time and set large, with
// everyone who gave one in view: on a wide screen as a list beside the quote
// (photo, name and role), on smaller screens as a row of faces under it.
// Choosing a person shows their quote; previous and next sit at the bottom,
// and on a phone a swipe works too. Each quote's words darken one by one as
// it appears: the first as it scrolls into view, the others as soon as they
// are shown.
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const slides = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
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

  // Every other quote reads in over about a second and a half, whatever its
  // length. The first one stops following the scroll.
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

  // The people work as tabs: the arrow keys move between them, Home and End
  // jump to the first and last.
  const onTabKey = (e: KeyboardEvent) => {
    const step: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    const next = e.key in step ? (index + step[e.key] + count) % count : e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : null
    if (next === null) return
    e.preventDefault()
    setIndex(next)
    tabs.current[next]?.focus()
  }

  if (count === 0) return null

  return (
    <Section id="kind-words" labelledBy="kind-words-title" tone="ivory" sx={{ pt: 0 }}>
      <Typography id="kind-words-title" component="h2" sx={visuallyHidden}>
        What clients and teammates say
      </Typography>

      <Box
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="kind-words-title"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr) auto', lg: 'repeat(12, minmax(0, 1fr))' },
          gridTemplateRows: { lg: 'auto 1fr' },
          columnGap: space.gutter,
          rowGap: { xs: 8, md: 10, lg: 8 },
        }}
      >
        {/* Every quote sits in the same grid cell, so the block is as tall as
            the longest one and the controls stay put when the quote changes.
            On smaller screens each quote sits at the bottom of that cell,
            right above the faces; on a wide screen at the top, level with
            the list. */}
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
          sx={{ gridColumn: { xs: '1 / -1', lg: '1 / span 7' }, gridRow: { lg: '1 / span 2' }, display: 'grid', touchAction: 'pan-y' }}
        >
          {shown.map((t, i) => {
            const active = i === index
            return (
              <Box
                key={t.name}
                id={slideId(i)}
                component="figure"
                role={count > 1 ? 'tabpanel' : undefined}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!active}
                sx={{
                  gridArea: '1 / 1',
                  m: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: { xs: 'flex-end', lg: 'flex-start' },
                  opacity: active ? 1 : 0,
                  visibility: active ? 'visible' : 'hidden',
                  transform: active ? 'none' : 'translateY(8px)',
                  transition: `opacity 400ms ${ease.out}, transform 400ms ${ease.out}, visibility 0s ${active ? '0ms' : '400ms'}`,
                  [reducedMotion]: { transform: 'none', transition: 'none' },
                }}
              >
                <Box
                  aria-hidden
                  sx={{ color: color.accent, fontFamily: font.display, fontWeight: 500, fontSize: { xs: '4rem', md: '6rem' }, lineHeight: 1, height: { xs: 32, md: 48 }, mb: { xs: 4, md: 6 } }}
                >
                  &ldquo;
                </Box>
                <Box component="blockquote" sx={{ m: 0, maxWidth: '26em', color: color.ink, ...quoteType, ...sizeOf(t.quote) }}>
                  {t.quote.split(' ').map((word, k) => (
                    <span key={k} className="quote-word">
                      {word}{' '}
                    </span>
                  ))}
                </Box>
                {/* Who said it. On a wide screen the list beside the quote
                    shows it instead, so here it is kept for screen readers. */}
                <Box component="figcaption" sx={{ mt: { xs: 6, md: 8 }, [lgUp]: visuallyHidden }}>
                  <Typography sx={{ fontWeight: 500 }}>{t.name}</Typography>
                  <Typography variant="body2" sx={{ color: color.muted }}>
                    {t.role}
                  </Typography>
                  {t.placeholder && <PlaceholderTag />}
                </Box>
              </Box>
            )
          })}
        </Box>

        {count > 1 && (
          <>
            {/* Everyone who gave a quote. Choosing a person shows theirs. */}
            <Box
              role="tablist"
              aria-label="Choose whose words to read"
              onKeyDown={onTabKey}
              sx={{
                gridColumn: { xs: '1', lg: '9 / -1' },
                gridRow: { xs: '2', lg: '1' },
                alignSelf: { xs: 'center', lg: 'start' },
                display: 'flex',
                flexWrap: 'wrap',
                flexDirection: { lg: 'column' },
                gap: { xs: 0, sm: 1, lg: 0 },
                [lgUp]: { boxShadow: `inset 1px 0 0 ${color.rule}` },
              }}
            >
              {shown.map((t, i) => (
                <Person
                  key={t.name}
                  t={t}
                  i={i}
                  active={i === index}
                  onSelect={() => setIndex(i)}
                  buttonRef={(el) => {
                    tabs.current[i] = el
                  }}
                />
              ))}
            </Box>

            {/* Previous and next, at the bottom: beside the faces, or under
                the list on a wide screen. */}
            <Box
              sx={{
                gridColumn: { xs: '2', lg: '9 / -1' },
                gridRow: '2',
                alignSelf: { xs: 'center', lg: 'end' },
                display: 'flex',
                gap: 2,
                [lgUp]: { pl: 5 },
              }}
            >
              <Arrow dir="prev" onClick={() => go(-1)} />
              <Arrow dir="next" onClick={() => go(1)} />
            </Box>
          </>
        )}
      </Box>
    </Section>
  )
}

type PersonProps = { t: Testimonial; i: number; active: boolean; onSelect: () => void; buttonRef: (el: HTMLButtonElement | null) => void }

// One person in the picker: a face on smaller screens, with a blue ring when
// it is their quote; on a wide screen the face, name and role, with a blue
// bar beside the one showing. The others are grey until you point at them.
function Person({ t, i, active, onSelect, buttonRef }: PersonProps) {
  return (
    <ButtonBase
      ref={buttonRef}
      id={tabId(i)}
      role="tab"
      aria-selected={active}
      aria-controls={slideId(i)}
      aria-label={t.name}
      tabIndex={active ? 0 : -1}
      onClick={onSelect}
      sx={{
        width: { xs: 44, sm: 52, lg: '100%' },
        height: { xs: 44, sm: 52, lg: 'auto' },
        borderRadius: { xs: '50%', lg: 0 },
        justifyContent: { xs: 'center', lg: 'flex-start' },
        gap: 4,
        textAlign: 'left',
        '& .person-face': {
          filter: active ? 'none' : 'grayscale(1)',
          opacity: active ? 1 : 0.6,
          boxShadow: active ? `0 0 0 2px ${color.ivory}, 0 0 0 4px ${color.accent}` : 'none',
          transition: `filter 200ms ${ease.out}, opacity 200ms ${ease.out}, box-shadow 200ms ${ease.out}`,
        },
        '& .person-name': { color: active ? color.ink : color.muted, transition: `color 200ms ${ease.out}` },
        [canHover]: { '&:hover .person-face': { filter: 'none', opacity: 1 }, '&:hover .person-name': { color: color.ink } },
        '&:focus-visible': { outline: `2px solid ${color.accent}`, outlineOffset: '2px' },
        [lgUp]: {
          py: 3,
          pl: 5,
          boxShadow: active ? `inset 2px 0 0 ${color.accent}` : 'none',
          transition: `box-shadow 200ms ${ease.out}`,
          '& .person-face': { boxShadow: 'none' },
        },
      }}
    >
      <Face t={t} />
      <Box sx={{ display: { xs: 'none', lg: 'block' }, minWidth: 0 }}>
        <Typography className="person-name" sx={{ fontWeight: 500 }}>
          {t.name}
        </Typography>
        <Typography variant="body2" sx={{ color: color.muted }}>
          {t.role}
        </Typography>
      </Box>
    </ButtonBase>
  )
}

// The photo, or the initials on blue. Empty alt: the button carries the name.
function Face({ t }: { t: Testimonial }) {
  const size = { xs: 36, sm: 44, lg: 48 }
  const shape = { width: size, height: size, borderRadius: '50%', flexShrink: 0 }
  if (t.photo) {
    return <Box component="img" className="person-face" src={t.photo} alt="" width={48} height={48} loading="lazy" decoding="async" sx={{ ...shape, display: 'block', objectFit: 'cover', bgcolor: color.ivoryDeep }} />
  }
  const initials = t.name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <Box aria-hidden className="person-face" sx={{ ...shape, bgcolor: color.accent, color: color.onAccent, display: 'grid', placeItems: 'center', fontWeight: 500, fontSize: '0.875rem' }}>
      {initials}
    </Box>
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
        width: { xs: 44, sm: 48 },
        height: { xs: 44, sm: 48 },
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

function PlaceholderTag() {
  return (
    <Box
      component="span"
      title="Only shows on your computer. Replace it with a real quote in src/content/site.ts."
      sx={{ display: 'inline-block', mt: 2, px: 2, py: 0.5, borderRadius: '6px', typography: 'body2', color: '#7A5A2B', outline: `1px dashed ${color.brass}` }}
    >
      Placeholder: not shown on the live site
    </Box>
  )
}
