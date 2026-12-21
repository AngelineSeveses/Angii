import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useLayoutEffect, useRef } from 'react'
import { Btn } from '../components/Btn'
import { DraftAware } from '../components/DraftAware'
import { Section, SectionHeader } from '../components/Layout'
import { ProjectStage } from '../components/Mockup'
import { work } from '../content/home'
import { caseStudyHref, featuredProjects, moreProjects, projectsHref, type FeaturedProject } from '../content/projects'
import { mesh, onDark } from '../lib/brand'
import { gsap } from '../motion/motion'
import { canHover, color, grid12, radius, space } from '../theme/tokens'

// The projects stack like a deck while you scroll: each card holds near the
// top of the screen and the next one slides up over it, while the one beneath
// steps back a little. Only on screens wide and tall enough to show a whole
// card, and only when motion is welcome; everywhere else the cards are a
// plain list, one after another.
const stackQuery = '(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)'
const stackMedia = `@media ${stackQuery}`
// Motion is welcome but the screen is too narrow or too short for the stack.
const plainQuery = '(prefers-reduced-motion: no-preference) and (max-width: 899.95px), (prefers-reduced-motion: no-preference) and (max-height: 719.95px)'
const peek = 12 // px of each earlier card left showing above the next one
const pad = (n: number) => String(n).padStart(2, '0')
// Film-grain noise, drawn by the browser from this tiny SVG.
const grain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

export function Work() {
  const listRef = useRef<HTMLUListElement>(null)

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const items = Array.from(list.children) as HTMLElement[]
    const mm = gsap.matchMedia()

    mm.add(stackQuery, () => {
      items.slice(0, -1).forEach((item, i) => {
        const next = items[i + 1]
        // Full size while it rests; steps back once the next card starts to
        // cover it, until that card reaches its own resting place.
        const restsAt = (el: HTMLElement) => parseFloat(getComputedStyle(el).top) || 0
        gsap
          .timeline({
            scrollTrigger: {
              trigger: next,
              start: () => `top ${restsAt(item) + item.offsetHeight}px`,
              end: () => `top ${restsAt(next)}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(item.querySelector('.project-card'), { scale: 0.94, ease: 'none' }, 0)
          .to(item.querySelector('.project-shade'), { opacity: 1, ease: 'none' }, 0)
      })
    })

    // The plain list fades each card up as it arrives, like the rest of the page.
    mm.add(plainQuery, () => {
      items.forEach((item) => {
        gsap.from(item, { autoAlpha: 0, y: 24, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 92%', once: true } })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <Section id="work" labelledBy="work-title" tone="ivory" pad={{ pt: { xs: 4, md: 8 } }}>
      <SectionHeader titleId="work-title" title={work.title} lead={work.lead} />

      <Box
        component="ul"
        ref={listRef}
        sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', rowGap: { xs: 6, md: 8 } }}
      >
        {featuredProjects.map((project, i) => (
          <Box
            component="li"
            key={project.slug}
            sx={{
              [stackMedia]: {
                position: 'sticky',
                top: `calc(var(--header-h) + 24px + ${i * peek}px)`,
              },
            }}
          >
            <ProjectCard project={project} index={i} total={featuredProjects.length} />
          </Box>
        ))}
      </Box>

      {/* The other websites, on their own page at /projects. */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 4,
          mt: { xs: 12, md: 16 },
          p: space.card,
          borderRadius: radius.card,
          bgcolor: color.ivoryDeep,
        }}
      >
        <Typography sx={{ color: color.slate, maxWidth: 560 }}>
          Plus {moreProjects.length} more client websites, for fencing, cleaning, logistics, towing and other businesses.
        </Typography>
        <Btn tone="black" href={projectsHref}>
          See all projects
        </Btn>
      </Box>
    </Section>
  )
}

// One project on a deep, dark version of the client's brand color, with the
// color itself glowing behind the screens and a fine grain over it (see
// mesh() in lib/brand.ts): their logo on a small plate, what kind of work it
// was, the name, the one-line outcome, my role and the way into the case
// study, beside the live homepage on desktop and phone. On hover the screens
// lift a little; nothing else moves, since the cards themselves move while
// the page scrolls.
function ProjectCard({ project, index, total }: { project: FeaturedProject; index: number; total: number }) {
  const titleId = `project-${project.slug}`
  const caseStudy = caseStudyHref(project.slug)
  const logo = project.logo
  return (
    <Box
      component="article"
      className="project-card"
      id={`work-${project.slug}`}
      aria-labelledby={titleId}
      sx={{
        ...grid12,
        position: 'relative',
        overflow: 'hidden',
        minHeight: { md: 'clamp(480px, 40vw, 560px)' },
        borderRadius: radius.card,
        background: mesh(project.brand),
        color: onDark.fg,
        // The page's blue focus ring would vanish on the dark card.
        '& :focus-visible': { outlineColor: onDark.fg },
        // Fine grain, so the gradient reads as a surface rather than a screen fill.
        '&::before': { content: '""', position: 'absolute', inset: 0, backgroundImage: grain, opacity: 0.22, mixBlendMode: 'overlay', pointerEvents: 'none' },
        transformOrigin: 'center top',
        scrollMarginTop: 'calc(var(--header-h) + 16px)',
        [canHover]: {
          '&:hover .stage-browser': { transform: 'translateY(-8px)' },
          '&:hover .stage-phone': { transform: 'translateY(-14px)' },
        },
        // A soft edge along the top, so a card reads as lying on the one below.
        [stackMedia]: { boxShadow: '0 -1px 0 rgba(14,14,14,0.04), 0 -16px 40px -28px rgba(14,14,14,0.28)' },
      }}
    >
      <Box
        sx={{
          gridColumn: { md: '1 / span 6', lg: '1 / span 5' },
          p: space.card,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
          {logo && (
            <Box
              sx={{
                display: 'inline-flex',
                px: 4,
                py: 3,
                borderRadius: '12px',
                bgcolor: logo.onDark ? color.ink : color.paper,
                boxShadow: `inset 0 0 0 1px ${onDark.edge}`,
              }}
            >
              <Box
                component="img"
                src={logo.src}
                alt=""
                width={logo.width}
                height={logo.height}
                decoding="async"
                sx={{ display: 'block', height: Math.round(logo.display * 0.85), width: 'auto' }}
              />
            </Box>
          )}
          <Typography variant="body2" sx={{ color: onDark.soft, fontVariantNumeric: 'tabular-nums', display: { xs: 'none', md: 'block' } }}>
            <Box component="span" sx={{ color: onDark.fg, fontWeight: 500 }}>{pad(index + 1)}</Box> / {pad(total)}
          </Typography>
        </Box>

        <Box sx={{ mt: { xs: 10, md: 'auto' }, pt: { md: 10 } }}>
          <Box component="ul" aria-label="Services" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 2, mb: 5 }}>
            {project.category.split(' · ').map((c) => (
              <Box
                component="li"
                key={c}
                sx={{ px: 3, py: 1, borderRadius: '999px', bgcolor: onDark.tag, color: onDark.fg, fontSize: '0.8125rem', lineHeight: '20px', fontWeight: 500 }}
              >
                {c}
              </Box>
            ))}
          </Box>
          <Typography id={titleId} variant="h3" component="h3" sx={{ color: 'inherit' }}>
            {project.name}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 2, color: onDark.soft }}>
            {project.summary}
          </Typography>
          <Typography variant="body2" sx={{ mt: 3, color: onDark.soft }}>
            My role: <DraftAware value={project.role} />
          </Typography>
        </Box>

        <Box sx={{ pt: 6 }}>
          <Btn href={caseStudy} tone="white" className="card-cta" aria-label={`Read the ${project.name} case study`} >
            Read case study
          </Btn>
        </Box>
      </Box>

      {/* The picture repeats the case study link, so it stays out of the tab order. */}
      <Box component="a" href={caseStudy} tabIndex={-1} aria-hidden sx={{ display: 'block', gridColumn: { md: '7 / -1', lg: '6 / -1' }, position: 'relative' }}>
        <ProjectStage project={project} />
      </Box>

      {/* Darkens a card a touch as the next one covers it. */}
      <Box
        className="project-shade"
        aria-hidden
        sx={{ position: 'absolute', inset: 0, zIndex: 2, borderRadius: 'inherit', bgcolor: 'rgba(14,14,14,0.3)', opacity: 0, pointerEvents: 'none' }}
      />
    </Box>
  )
}
