import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import { ArrowUpRight, X } from '@phosphor-icons/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Btn } from '../components/Btn'
import { DraftAware } from '../components/DraftAware'
import { Section, SectionHeader } from '../components/Layout'
import { ProjectStage } from '../components/Mockup'
import { work } from '../content/home'
import { allProjects, caseStudyHref, featuredProjects, moreProjects, type FeaturedProject } from '../content/projects'
import { mesh, onDark } from '../lib/brand'
import { gsap, pauseScroll } from '../motion/motion'
import { canHover, color, ease, grid12, radius, space } from '../theme/tokens'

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
  const [indexOpen, setIndexOpen] = useState(false)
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
    <Section id="work" labelledBy="work-title" tone="ivory" sx={{ pt: { xs: 4, md: 8 } }}>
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

      {/* The other websites, one click away instead of a long rail. */}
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
          Plus {moreProjects.length} more client websites, for cleaning, logistics, food, towing and other businesses.
        </Typography>
        <Btn tone="white" onClick={() => setIndexOpen(true)} aria-haspopup="dialog">
          See all {allProjects.length} websites
        </Btn>
      </Box>

      <ProjectIndex open={indexOpen} onClose={() => setIndexOpen(false)} />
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

function ProjectIndex({ open, onClose }: { open: boolean; onClose: () => void }) {
  const fullScreen = useMediaQuery('(max-width:639.95px)')

  // The page underneath stays put while the index is open.
  useEffect(() => {
    pauseScroll(open)
    return () => pauseScroll(false)
  }, [open])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="lg"
      fullWidth
      aria-labelledby="index-title"
      transitionDuration={{ enter: 300, exit: 180 }}
      slotProps={{
        paper: {
          sx: {
            bgcolor: color.ivory,
            borderRadius: fullScreen ? 0 : '24px',
            boxShadow: '0 40px 80px -40px rgba(14,14,14,0.5)',
          },
        },
        backdrop: { sx: { bgcolor: 'rgba(14, 14, 14, 0.56)' } },
      }}
    >
      {/* data-lenis-prevent lets the wheel scroll this list, not the page. */}
      <Box data-lenis-prevent>
        <Box
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 1,
            bgcolor: color.ivory,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: { xs: 4, sm: 8 },
            py: 4,
            boxShadow: `0 1px 0 ${color.rule}`,
          }}
        >
          <Box>
            <Typography id="index-title" variant="h4" component="h2">
              All {allProjects.length} websites
            </Typography>
            <Typography variant="body2" sx={{ color: color.muted }}>
              Each one opens the live site in a new tab.
            </Typography>
          </Box>
          <IconButton
            onClick={onClose}
            aria-label="Close the list of websites"
            sx={{ color: color.ink, bgcolor: color.paper, '&:active': { transform: 'scale(0.94)' } }}
          >
            <X size={20} />
          </IconButton>
        </Box>

        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            px: { xs: 4, sm: 8 },
            py: { xs: 6, sm: 8 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, minmax(0, 1fr))' },
            gap: 6,
          }}
        >
          {allProjects.map((p) => (
            <li key={p.slug}>
              <Box
                component="a"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name}, ${p.category}. Open the live site in a new tab.`}
                sx={{
                  display: 'block',
                  color: 'inherit',
                  textDecoration: 'none',
                  '& img': { transition: `transform 600ms ${ease.out}` },
                  '& .index-go': { transition: `transform 200ms ${ease.out}` },
                  [canHover]: {
                    '&:hover img': { transform: 'scale(1.03)' },
                    '&:hover .index-go': { transform: 'translate(2px, -2px)' },
                  },
                }}
              >
                <Box sx={{ borderRadius: '14px', overflow: 'hidden', aspectRatio: '16 / 10', bgcolor: color.ivoryDeep }}>
                  <Box
                    component="img"
                    src={p.images.desktop}
                    alt={`The ${p.name} website homepage`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                  />
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2 }}>
                    <Typography variant="h5" component="h3">
                      {p.name}
                    </Typography>
                    <Box className="index-go" sx={{ color: color.muted, flexShrink: 0, display: 'flex' }}>
                      <ArrowUpRight size={14} weight="bold" aria-hidden />
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ color: color.muted }}>
                    {p.category}
                  </Typography>
                </Box>
              </Box>
            </li>
          ))}
        </Box>
      </Box>
    </Dialog>
  )
}
