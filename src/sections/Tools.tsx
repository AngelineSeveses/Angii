import Box from '@mui/material/Box'
import { Code } from '@phosphor-icons/react'
import { useLayoutEffect, useRef } from 'react'
import {
  siBootstrap,
  siCss,
  siElementor,
  siFigma,
  siFirebase,
  siGit,
  siHtml5,
  siJavascript,
  siMui,
  siNodedotjs,
  siOxygen,
  siPhp,
  siReact,
  siTailwindcss,
  siVite,
  siWordpress,
  type SimpleIcon,
} from 'simple-icons'
import { Section, SectionHeader } from '../components/Layout'
import { tools } from '../content/home'
import { gsap, prefersReducedMotion } from '../motion/motion'
import { canHover, color, ease, font, space } from '../theme/tokens'

// A quiet wall of logos in one gray. A line above it fills in as you scroll
// past. On a computer each name appears under its logo on hover; on touch
// screens the names are always shown, since there is no hover there. Screen
// readers always get the names.
const brands: Record<string, SimpleIcon> = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  Bootstrap: siBootstrap,
  'Node.js': siNodedotjs,
  React: siReact,
  Vite: siVite,
  'Tailwind CSS': siTailwindcss,
  MUI: siMui,
  Git: siGit,
  WordPress: siWordpress,
  PHP: siPhp,
  Firebase: siFirebase,
  Elementor: siElementor,
  Figma: siFigma,
  'Oxygen Builder': siOxygen,
}

// Brands with no free icon get a simple mark in the same gray.
const letters: Record<string, { text: string; round?: boolean }> = {
  Photoshop: { text: 'Ps' },
  Illustrator: { text: 'Ai' },
  Canva: { text: 'Canva', round: true },
}

const noHover = '@media (hover: none)'

export function Tools() {
  const lineRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const line = lineRef.current
    if (!line || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.firstElementChild,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: line, start: 'top 85%', end: () => `+=${line.parentElement!.offsetHeight * 0.6}`, scrub: true } },
      )
    }, line)
    return () => ctx.revert()
  }, [])

  return (
    <Section id="tools" labelledBy="tools-title" tone="ivory" pad={{ pt: 0 }}>
      <SectionHeader titleId="tools-title" title={tools.title} lead={tools.lead} />

      <Box ref={lineRef} aria-hidden sx={{ height: '2px', bgcolor: color.rule }}>
        <Box sx={{ height: '100%', bgcolor: color.ink, transformOrigin: 'left center' }} />
      </Box>

      <Box
        component="ul"
        aria-labelledby="tools-title"
        sx={{
          listStyle: 'none',
          m: 0,
          mt: { xs: 4, md: 6 },
          p: 0,
          display: 'grid',
          // Two rows of ten on wide screens, so the wall stays compact.
          gridTemplateColumns: { xs: 'repeat(4, minmax(0, 1fr))', sm: 'repeat(5, minmax(0, 1fr))', md: 'repeat(8, minmax(0, 1fr))', lg: 'repeat(10, minmax(0, 1fr))' },
          columnGap: space.gutter,
        }}
      >
        {tools.items.map((name) => (
          <Box
            component="li"
            key={name}
            sx={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: { xs: 92, md: 112 },
              color: color.muted,
              transition: `color 200ms ${ease.out}`,
              '& .tool-name': {
                opacity: 0,
                transform: 'translateY(-4px)',
                transition: `opacity 200ms ${ease.out}, transform 200ms ${ease.out}`,
              },
              [canHover]: {
                '&:hover': { color: color.ink },
                '&:hover .tool-name': { opacity: 1, transform: 'none' },
              },
              [noHover]: { '& .tool-name': { opacity: 1, transform: 'none' } },
            }}
          >
            <Mark name={name} />
            <Box
              className="tool-name"
              component="span"
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: { xs: 'calc(50% + 24px)', md: 'calc(50% + 28px)' },
                textAlign: 'center',
                fontSize: { xs: '0.75rem', md: '0.875rem' },
                lineHeight: { xs: '1rem', md: '1.25rem' },
                color: color.ink,
              }}
            >
              {name}
            </Box>
          </Box>
        ))}
      </Box>
    </Section>
  )
}

function Mark({ name }: { name: string }) {
  const size = { width: { xs: 32, md: 40 }, height: { xs: 32, md: 40 }, flexShrink: 0 }
  const brand = brands[name]
  if (brand) {
    return (
      <Box component="svg" viewBox="0 0 24 24" aria-hidden sx={{ ...size, fill: 'currentColor' }}>
        <path d={brand.path} />
      </Box>
    )
  }
  if (name === 'VS Code') {
    return (
      <Box component="span" aria-hidden sx={{ ...size, display: 'inline-flex', '& svg': { width: '100%', height: '100%' } }}>
        <Code weight="bold" />
      </Box>
    )
  }
  const mark = letters[name] ?? { text: name.slice(0, 2) }
  return (
    <Box component="svg" viewBox="0 0 24 24" aria-hidden sx={size}>
      {mark.round ? <circle cx="12" cy="12" r="11.5" fill="currentColor" /> : <rect x="1" y="1" width="22" height="22" rx="4" fill="currentColor" />}
      <text
        x="12"
        y="12.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill={color.ivory}
        fontFamily={mark.round ? 'Georgia, serif' : font.body}
        fontSize={mark.round ? 6.4 : 11}
        fontWeight={mark.round ? 400 : 700}
        fontStyle={mark.round ? 'italic' : 'normal'}
      >
        {mark.text}
      </text>
    </Box>
  )
}
