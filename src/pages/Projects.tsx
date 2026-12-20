import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { BackLink } from '../components/BackLink'
import { Section } from '../components/Layout'
import { projectsPage } from '../content/home'
import { allProjects, caseStudyHref, findCaseStudy, type Project } from '../content/projects'
import { projectsMeta } from '../content/site'
import { canHover, color, ease, radius, space } from '../theme/tokens'

// The two kinds of work. The address remembers the choice, so /projects#graphic
// opens straight on graphic design.
const kinds = ['web', 'graphic'] as const
type Kind = (typeof kinds)[number]

const kindInAddress = (): Kind => (window.location.hash === '#graphic' ? 'graphic' : 'web')

// Every project on one page, at /projects, split into websites and graphic
// design. Websites with a case study open it; the others open the live site in
// a new tab, and each tile says which. Graphic design says "coming soon".
export function Projects() {
  const [kind, setKind] = useState<Kind>(kindInAddress)

  useEffect(() => {
    const previous = document.title
    document.title = projectsMeta.title
    return () => {
      document.title = previous
    }
  }, [])

  // Following a link to #graphic while already on this page.
  useEffect(() => {
    const follow = () => setKind(kindInAddress())
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [])

  const choose = (next: Kind) => {
    setKind(next)
    window.history.replaceState(null, '', next === 'web' ? window.location.pathname : `#${next}`)
  }

  return (
    <Section labelledBy="projects-title" tone="ivory" sx={{ pt: { xs: 8, md: 12 } }}>
      <BackLink label="Back to home" />
      <Typography id="projects-title" variant="h2" component="h1" sx={{ mt: { xs: 10, md: 16 } }}>
        {projectsPage.title}
      </Typography>
      <Typography variant="subtitle1" sx={{ mt: 4, maxWidth: 560, color: color.muted }}>
        {projectsPage.lead}
      </Typography>

      <KindTabs kind={kind} onChoose={choose} />

      <Box id={`panel-${kind}`} role="tabpanel" aria-labelledby={`tab-${kind}`} sx={{ mt: { xs: 8, md: 10 } }}>
        {kind === 'web' ? (
          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              m: 0,
              p: 0,
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
              columnGap: space.gutter,
              rowGap: { xs: 10, md: 16 },
            }}
          >
            {allProjects.map((project, i) => (
              <li key={project.slug}>
                <ProjectTile project={project} eager={i < 2} />
              </li>
            ))}
          </Box>
        ) : (
          <Box sx={{ px: space.card, py: { xs: 16, md: 24 }, borderRadius: radius.card, bgcolor: color.ivoryDeep, textAlign: 'center' }}>
            <Typography variant="h3" component="h2">
              {projectsPage.soon.title}
            </Typography>
            <Typography sx={{ mt: 3, mx: 'auto', maxWidth: 420, color: color.slate }}>{projectsPage.soon.text}</Typography>
          </Box>
        )}
      </Box>
    </Section>
  )
}

// Two options in one pill. Arrow keys move between them, like any tab list.
function KindTabs({ kind, onChoose }: { kind: Kind; onChoose: (kind: Kind) => void }) {
  const tabs = useRef<Partial<Record<Kind, HTMLButtonElement | null>>>({})

  const onKeyDown = (e: KeyboardEvent) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const other = kind === 'web' ? 'graphic' : 'web'
    const next = e.key === 'Home' ? 'web' : e.key === 'End' ? 'graphic' : other
    onChoose(next)
    tabs.current[next]?.focus()
  }

  return (
    <Box
      role="tablist"
      aria-label="Kind of work"
      onKeyDown={onKeyDown}
      sx={{ display: 'inline-flex', maxWidth: '100%', mt: space.afterHeader, p: 1, borderRadius: '999px', bgcolor: color.ivoryDeep }}
    >
      {kinds.map((k) => {
        const selected = k === kind
        return (
          <ButtonBase
            key={k}
            ref={(el: HTMLButtonElement | null) => {
              tabs.current[k] = el
            }}
            id={`tab-${k}`}
            role="tab"
            aria-selected={selected}
            aria-controls={selected ? `panel-${k}` : undefined}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChoose(k)}
            sx={{
              gap: 2,
              minHeight: 44,
              px: { xs: 3.5, sm: 6 },
              borderRadius: '999px',
              fontFamily: 'inherit',
              fontSize: { xs: '0.875rem', sm: '1rem' },
              fontWeight: 500,
              whiteSpace: 'nowrap',
              color: selected ? color.onAccent : color.slate,
              bgcolor: selected ? color.accent : 'transparent',
              transition: 'background-color 200ms ease, color 200ms ease',
              [canHover]: { '&:hover': { color: selected ? color.onAccent : color.ink } },
            }}
          >
            {projectsPage[k]}
          </ButtonBase>
        )
      })}
    </Box>
  )
}

function ProjectTile({ project, eager }: { project: Project; eager: boolean }) {
  const hasCaseStudy = !!findCaseStudy(project.slug)
  const picture = (
    <Box sx={{ borderRadius: radius.card, overflow: 'hidden', aspectRatio: '16 / 10', bgcolor: color.ivoryDeep }}>
      <Box
        component="img"
        src={project.images.desktop}
        alt={`The ${project.name} website homepage`}
        width={1440}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
      />
    </Box>
  )
  const words = (
    <>
      <Typography variant="h4" component="h2" sx={{ mt: 5 }}>
        {project.name}
      </Typography>
      <Typography variant="body2" sx={{ mt: 1, color: color.muted }}>
        {project.category}
      </Typography>
    </>
  )

  // Nothing to open while the client's site is down, so the tile isn't a link.
  if (project.offline)
    return (
      <>
        {picture}
        {words}
      </>
    )

  const link = hasCaseStudy ? { href: caseStudyHref(project.slug) } : { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
  const Arrow = hasCaseStudy ? ArrowRight : ArrowUpRight
  return (
    <Box
      component="a"
      {...link}
      aria-label={`${project.name}, ${project.category}. ${hasCaseStudy ? 'Read the case study.' : 'Visit the live site, opens in a new tab.'}`}
      sx={{
        display: 'block',
        color: 'inherit',
        textDecoration: 'none',
        borderRadius: radius.card,
        '& img': { transition: `transform 600ms ${ease.out}` },
        '& .tile-go': { transition: 'color 200ms ease' },
        [canHover]: {
          '&:hover img': { transform: 'scale(1.03)' },
          '&:hover .tile-go': { color: color.accent },
        },
      }}
    >
      {picture}
      {words}
      <Box className="tile-go" sx={{ mt: 3, display: 'inline-flex', alignItems: 'center', gap: 1.5, fontWeight: 500 }}>
        {hasCaseStudy ? 'Read case study' : 'Visit live site'}
        <Arrow size={16} weight="bold" aria-hidden />
      </Box>
    </Box>
  )
}
