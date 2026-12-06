import Box from '@mui/material/Box'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { caseStudyHref } from '../content/projects'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { canHover, color, ease } from '../theme/tokens'
import { BrowserFrame } from './Mockup'

// The hero's picture: one real project, Integra Built, at the three stages I
// handle myself. The sitemap (plan), the wireframe in Figma (design) and the
// live site (build) are stacked like papers on a desk, each numbered. Sizes
// are in cqw, a percent of the picture's width, so it scales as one piece.

const example = { slug: 'integra-built', name: 'Integra Built', url: 'integra-built.com', shot: '/images/projects/integra-hero.webp' }

// Their real main menu, and a few pages under two of the items.
const sitemap = [
  { name: 'About', leaves: 0 },
  { name: 'Services', leaves: 3 },
  { name: 'Locations', leaves: 2 },
  { name: 'Contact', leaves: 0 },
]

const steps = ['Plan', 'Design', 'Build']

export function HeroProcess() {
  const root = useRef<HTMLDivElement>(null)

  // The three layers land one after another, once, after the headline.
  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.process-layer', { y: 28, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.16, delay: 0.45 })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <Box ref={root}>
      <Box aria-hidden sx={{ position: 'relative', aspectRatio: '100 / 101', containerType: 'inline-size' }}>
        {/* 1. Plan: the sitemap. */}
        <Layer n={1} sx={{ left: 0, top: '2.5cqw', width: '60cqw' }}>
          <Box sx={{ p: '4cqw', pt: '3.6cqw', bgcolor: color.paper, borderRadius: '2.4cqw' }}>
            <Label>Sitemap</Label>
            <Box sx={{ mt: '2.4cqw', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Node strong>Home</Node>
              <Box sx={{ width: '1px', height: '2.6cqw', bgcolor: color.ruleStrong }} />
            </Box>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                position: 'relative',
                // The line joining the four menu items, centre to centre.
                '&::before': { content: '""', position: 'absolute', top: 0, left: '12.5%', right: '12.5%', height: '1px', bgcolor: color.ruleStrong },
              }}
            >
              {sitemap.map((item) => (
                <Box
                  key={item.name}
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1.2cqw',
                    pt: '2.6cqw',
                    '&::before': { content: '""', position: 'absolute', top: 0, left: '50%', width: '1px', height: '2.6cqw', bgcolor: color.ruleStrong },
                  }}
                >
                  <Node>{item.name}</Node>
                  {Array.from({ length: item.leaves }, (_, i) => (
                    <Box key={i} sx={{ width: '9cqw', height: '2.2cqw', borderRadius: '0.8cqw', bgcolor: color.ivoryDeep }} />
                  ))}
                </Box>
              ))}
            </Box>
          </Box>
        </Layer>

        {/* 2. Design: the homepage wireframe, as a Figma frame. */}
        <Layer n={2} sx={{ left: '15cqw', top: '30cqw', width: '60cqw' }}>
          <Box sx={{ p: '2.4cqw', bgcolor: color.paper, borderRadius: '2.4cqw' }}>
            <Box sx={{ fontSize: '2.2cqw', lineHeight: 1.4, color: color.accent, fontWeight: 500, mb: '1.2cqw', pl: '0.4cqw' }}>Home · Desktop</Box>
            <Box sx={{ position: 'relative', aspectRatio: '16 / 10', bgcolor: color.paper, boxShadow: `0 0 0 1px ${color.rule}`, overflow: 'visible' }}>
              {/* Header: logo in the middle, menu and button below it. */}
              <Bar x={46} y={3} w={8} h={6} tone="mid" />
              <Bar x={6} y={14} w={14} h={2.4} />
              {[34, 42, 50, 58, 66].map((x) => (
                <Bar key={x} x={x} y={14} w={6} h={2.4} />
              ))}
              <Bar x={84} y={12} w={10} h={6} tone="dark" />
              {/* The big picture with the headline, button and badges on it. */}
              <Box
                sx={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: '22%',
                  bottom: 0,
                  bgcolor: color.ivory,
                  // A wireframe's "picture goes here" cross.
                  backgroundImage: `linear-gradient(to top right, transparent calc(50% - 0.5px), ${color.rule} 50%, transparent calc(50% + 0.5px)), linear-gradient(to bottom right, transparent calc(50% - 0.5px), ${color.rule} 50%, transparent calc(50% + 0.5px))`,
                }}
              />
              <Bar x={6} y={30} w={18} h={4} tone="light" />
              <Bar x={6} y={39} w={40} h={4.6} tone="dark" />
              <Bar x={6} y={46.5} w={44} h={4.6} tone="dark" />
              <Bar x={6} y={54} w={30} h={4.6} tone="dark" />
              {/* The selected button, with Figma's handles and size tag. */}
              <Box sx={{ position: 'absolute', left: '6%', top: '65%', width: '15%', height: '8%', bgcolor: color.slate, outline: `1.5px solid ${color.accent}`, outlineOffset: '0.6cqw' }}>
                {[
                  { left: '-1.6cqw', top: '-1.6cqw' },
                  { right: '-1.6cqw', top: '-1.6cqw' },
                  { left: '-1.6cqw', bottom: '-1.6cqw' },
                  { right: '-1.6cqw', bottom: '-1.6cqw' },
                ].map((pos, i) => (
                  <Box key={i} sx={{ position: 'absolute', ...pos, width: '1.4cqw', height: '1.4cqw', bgcolor: color.paper, border: `1px solid ${color.accent}` }} />
                ))}
                <Box
                  sx={{
                    position: 'absolute',
                    left: '50%',
                    top: 'calc(100% + 2.2cqw)',
                    transform: 'translateX(-50%)',
                    px: '1cqw',
                    borderRadius: '0.6cqw',
                    bgcolor: color.accent,
                    color: color.paper,
                    fontSize: '1.8cqw',
                    lineHeight: 1.6,
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  180 × 48
                </Box>
              </Box>
              {[6, 13, 20].map((x) => (
                <Bar key={x} x={x} y={86} w={5.4} h={8} tone="light" />
              ))}
            </Box>
          </Box>
        </Layer>

        {/* 3. Build: the live site. */}
        <Layer n={3} sx={{ left: '36cqw', top: '55cqw', width: '62cqw' }}>
          <BrowserFrame compact url={example.url}>
            <Box sx={{ aspectRatio: '16 / 10', overflow: 'hidden', bgcolor: color.ivory }}>
              <Box
                component="img"
                src={example.shot}
                alt=""
                width={1200}
                height={750}
                decoding="async"
                sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </Box>
          </BrowserFrame>
        </Layer>
      </Box>

      {/* The key to the numbers, and the way into this project's story. */}
      <Box className="process-layer" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 6, rowGap: 3, mt: 6 }}>
        <Box component="ol" aria-label="How I work on a website" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', gap: 4 }}>
          {steps.map((step, i) => (
            <Box component="li" key={step} sx={{ display: 'flex', alignItems: 'center', gap: 2, typography: 'body2', color: color.slate }}>
              <Step n={i + 1} size={20} />
              {step}
            </Box>
          ))}
        </Box>
        <Box
          component="a"
          href={caseStudyHref(example.slug)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            typography: 'body2',
            fontWeight: 500,
            color: color.ink,
            textDecoration: 'none',
            boxShadow: `inset 0 -1px 0 ${color.ruleStrong}`,
            '& svg': { transition: `transform 200ms ${ease.out}` },
            [canHover]: { '&:hover': { boxShadow: `inset 0 -1px 0 ${color.ink}` }, '&:hover svg': { transform: 'translate(2px, -2px)' } },
          }}
        >
          Example: {example.name}
          <ArrowUpRight size={14} weight="bold" aria-hidden />
        </Box>
      </Box>
    </Box>
  )
}

function Layer({ n, sx, children }: { n: number; sx: object; children: ReactNode }) {
  return (
    <Box
      className="process-layer"
      sx={{
        position: 'absolute',
        borderRadius: '2.4cqw',
        boxShadow: '0 0 0 1px rgba(14,14,14,0.06), 0 24px 48px -28px rgba(14,14,14,0.35)',
        ...sx,
      }}
    >
      {children}
      {/* Top right: the one corner no other layer covers. */}
      <Box sx={{ position: 'absolute', right: '-2.2cqw', top: '-2.2cqw' }}>
        <Step n={n} size="5cqw" />
      </Box>
    </Box>
  )
}

function Step({ n, size }: { n: number; size: number | string }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: '50%',
        bgcolor: color.accent,
        color: color.onAccent,
        display: 'grid',
        placeItems: 'center',
        fontWeight: 500,
        fontSize: typeof size === 'number' ? '0.75rem' : '2.4cqw',
        lineHeight: 1,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {n}
    </Box>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <Box sx={{ fontSize: '2.2cqw', lineHeight: 1.4, color: color.muted, fontWeight: 500 }}>{children}</Box>
}

function Node({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <Box
      sx={{
        px: '1.2cqw',
        py: '0.7cqw',
        borderRadius: '1cqw',
        fontSize: '2.2cqw',
        lineHeight: 1.3,
        fontWeight: 500,
        whiteSpace: 'nowrap',
        color: strong ? color.paper : color.ink,
        bgcolor: strong ? color.ink : color.paper,
        boxShadow: strong ? 'none' : `inset 0 0 0 1px ${color.ruleStrong}`,
      }}
    >
      {children}
    </Box>
  )
}

const tones = { light: 'rgba(14,14,14,0.1)', base: 'rgba(14,14,14,0.16)', mid: 'rgba(14,14,14,0.3)', dark: color.slate }

// A gray block in the wireframe, placed in percent of the frame.
function Bar({ x, y, w, h, tone = 'base' }: { x: number; y: number; w: number; h: number; tone?: keyof typeof tones }) {
  return <Box sx={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, borderRadius: '0.5cqw', bgcolor: tones[tone] }} />
}
