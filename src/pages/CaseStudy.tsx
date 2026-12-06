import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { visuallyHidden } from '@mui/utils'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from '@phosphor-icons/react'
import { type ReactNode, useEffect } from 'react'
import { BeforeAfter } from '../components/BeforeAfter'
import { Btn } from '../components/Btn'
import { DeviceShowcase, PhoneShell } from '../components/DeviceShowcase'
import { DraftAware } from '../components/DraftAware'
import { ProjectShot } from '../components/Frames'
import { Eyebrow, Section } from '../components/Layout'
import { QualityChecks } from '../components/PageSpeed'
import { Reveal } from '../components/Reveal'
import { caseStudyHref, featuredProjects, type DeviceScreens, type FeaturedProject } from '../content/projects'
import { caseStudyMeta } from '../content/site'
import { useInquiry } from '../context/inquiry'
import { canHover, color, ease, grid12, radius, space } from '../theme/tokens'

// A case study reads in two layers. On top, for anyone skimming: what the site
// does now, an "at a glance" box and the live site on a laptop and a phone.
// Below, for anyone who wants the detail: the problem, what I did, the before
// and after, the site on every screen, and the details that make it work.
// Chapters without material for a project drop out.
export function CaseStudy({ project }: { project: FeaturedProject }) {
  const index = featuredProjects.indexOf(project)
  const next = featuredProjects[(index + 1) % featuredProjects.length]
  const { startInquiry } = useInquiry()

  useEffect(() => {
    const previous = document.title
    document.title = caseStudyMeta(project).title
    return () => {
      document.title = previous
    }
  }, [project])

  return (
    <>
      {/* Layer 1: the summary. */}
      <Section labelledBy="case-title" tone="ivory" sx={{ pt: { xs: 8, md: 12 }, pb: { xs: 12, md: 16 } }}>
        <BackLink />

        <Eyebrow sx={{ mt: { xs: 10, md: 16 } }}>Case study · {project.name}</Eyebrow>
        <Typography id="case-title" variant="h2" component="h1" sx={{ mt: 4, maxWidth: 1000 }}>
          <Box component="span" sx={visuallyHidden}>
            {project.name}:{' '}
          </Box>
          {project.summary}
        </Typography>

        <AtAGlance project={project} />

        <Box sx={{ mt: space.afterHeader }}>
          {project.screens ? (
            <DeviceShowcase screens={project.screens} name={project.name} href={project.url} label={project.displayUrl} />
          ) : (
            <ProjectShot
              href={project.url}
              label={project.displayUrl}
              name={project.name}
              src={project.images.desktop}
              alt={`${project.name} homepage.`}
              aspect="16 / 9"
            />
          )}
        </Box>
      </Section>

      {/* Layer 2: the story. */}
      <Section tone="ivory" sx={{ pt: 0 }}>
        <Chapter title="The problem" titleId="problem-title">
          <Typography sx={storyType}>{project.challenge}</Typography>
        </Chapter>

        <Chapter title="What I did" titleId="did-title">
          <Box sx={{ display: 'grid', gap: 6 }}>
            {project.story.map((paragraph) => (
              <Typography key={paragraph} variant="subtitle1" sx={{ m: 0, color: color.slate }}>
                {paragraph}
              </Typography>
            ))}
          </Box>
        </Chapter>

        {project.compare && (
          <Chapter
            title="Before and after"
            titleId="compare-title"
            wide
            note={
              <>
                Drag the handle, or use the arrow keys, to compare the old homepage with the new one.{' '}
                {project.compare.archivedOn &&
                  `The old version is the one the Wayback Machine saved in ${project.compare.archivedOn}${
                    project.compare.archivedFrom ? `, when the company was still at ${project.compare.archivedFrom}` : ''
                  }.`}
                {project.compare.missingImages && ' The archive did not keep some of its images, so a few areas show up blank.'}
              </>
            }
          >
            <BeforeAfter pair={project.compare} name={project.name} sizes="(min-width: 1440px) 1360px, 100vw" />
          </Chapter>
        )}

        {project.screens && (
          <Chapter
            title="On phones and desktops"
            titleId="screens-title"
            wide
            note={`The live homepage, captured ${project.screens.captured} at 1440px wide on desktop and 390px on a phone.`}
          >
            <KeyScreens screens={project.screens} name={project.name} />
          </Chapter>
        )}

        {project.seo && (
          <Chapter title="Built to be found" titleId="seo-title" note={`What search engines find on the live site, checked ${project.seo.checked}.`}>
            <CheckList items={project.seo.points} />
          </Chapter>
        )}

        {project.pageSpeed && (
          <Chapter title="Quality checks" titleId="quality-title">
            <QualityChecks speed={project.pageSpeed} name={project.name} />
          </Chapter>
        )}

        {project.outcome && (
          <Chapter title="The result" titleId="result-title">
            <Typography sx={storyType}>{project.outcome}</Typography>
          </Chapter>
        )}

        {project.quote && (
          <Chapter title="What the client said" titleId="quote-title">
            <Box component="figure" sx={{ m: 0 }}>
              <Box component="blockquote" sx={{ ...storyType, m: 0 }}>
                &ldquo;{project.quote.text}&rdquo;
              </Box>
              <Box component="figcaption" sx={{ mt: 6 }}>
                <Typography sx={{ fontWeight: 500 }}>{project.quote.name}</Typography>
                <Typography variant="body2" sx={{ color: color.muted }}>
                  {project.quote.role}
                </Typography>
              </Box>
            </Box>
          </Chapter>
        )}

        {project.nextTime && (
          <Chapter title="What I'd do next" titleId="next-time-title">
            <Typography variant="subtitle1" sx={{ m: 0, color: color.slate }}>
              {project.nextTime}
            </Typography>
          </Chapter>
        )}
      </Section>

      <Section labelledBy="case-cta-title" tone="accent">
        <Box sx={{ ...grid12, rowGap: 8, alignItems: 'end' }}>
          <Box sx={{ gridColumn: { md: 'span 8' } }}>
            <Typography id="case-cta-title" variant="h2" component="h2" sx={{ color: color.onAccent, m: 0 }}>
              Hiring, or have a project in mind?
            </Typography>
            <Typography variant="subtitle1" sx={{ color: color.onAccentMuted, mt: 5, maxWidth: 560 }}>
              Tell me a little about the role or the project, and I&rsquo;ll reply by email.
            </Typography>
          </Box>
          <Box sx={{ gridColumn: { md: '9 / span 4' }, display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: { md: 'flex-end' } }}>
            <Btn tone="white" onClick={() => startInquiry()}>
              Hire me
            </Btn>
            <Btn
              tone="whiteOutline"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.name} (opens in a new tab)`}
            >
              Visit the live site
            </Btn>
          </Box>
        </Box>
      </Section>

      <Section labelledBy="next-title" tone="paper">
        <Typography id="next-title" variant="overline" component="h2" sx={{ m: 0, color: color.muted }}>
          Next case study
        </Typography>
        <Box
          component="a"
          href={caseStudyHref(next.slug)}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
            mt: 4,
            color: color.ink,
            textDecoration: 'none',
            '& svg': { transition: `transform 250ms ${ease.out}`, flexShrink: 0 },
            [canHover]: { '&:hover svg': { transform: 'translateX(6px)' } },
          }}
        >
          <Box component="span">
            <Box component="span" sx={{ typography: 'h2', display: 'block' }}>
              {next.name}
            </Box>
            <Box component="span" sx={{ display: 'block', mt: 2, color: color.slate, fontSize: '1.125rem' }}>
              {next.summary}
            </Box>
          </Box>
          <ArrowRight size={40} weight="light" aria-hidden />
        </Box>
      </Section>
    </>
  )
}

// The problem and the result read as statements: the card-title size, regular weight.
const storyType = { m: 0, typography: 'h3', fontWeight: 400 }

function BackLink() {
  return (
    <Box
      component="a"
      href="/#work"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
        color: color.slate,
        textDecoration: 'none',
        fontWeight: 500,
        '& svg': { transition: `transform 200ms ${ease.out}` },
        [canHover]: { '&:hover': { color: color.ink }, '&:hover svg': { transform: 'translateX(-3px)' } },
      }}
    >
      <ArrowLeft size={16} weight="bold" aria-hidden />
      All work
    </Box>
  )
}

// The short version, for anyone who only has a minute.
function AtAGlance({ project }: { project: FeaturedProject }) {
  return (
    <Box
      component="section"
      aria-labelledby="glance-title"
      sx={{ mt: space.afterHeader, p: space.card, borderRadius: radius.card, bgcolor: color.paper }}
    >
      <Typography id="glance-title" variant="h5" component="h2" sx={{ m: 0 }}>
        At a glance
      </Typography>
      <Box
        component="dl"
        sx={{
          m: 0,
          mt: 6,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(auto-fit, minmax(0, 1fr))' },
          columnGap: space.gutter,
          rowGap: 6,
        }}
      >
        <Meta term="Client">{project.name}</Meta>
        <Meta term="My role">
          <DraftAware value={project.role} />
        </Meta>
        {project.tools && (
          <Meta term="Tools">
            <DraftAware value={project.tools} />
          </Meta>
        )}
        {project.outcome && <Meta term="Result">{project.outcome}</Meta>}
        <Meta term="Live site">
          <Box
            component="a"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.displayUrl} (opens in a new tab)`}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              color: color.accent,
              fontWeight: 500,
              textDecoration: 'none',
              boxShadow: 'inset 0 -1px 0 currentColor',
              '& svg': { transition: `transform 200ms ${ease.out}` },
              [canHover]: { '&:hover svg': { transform: 'translate(2px, -2px)' } },
            }}
          >
            {project.displayUrl}
            <ArrowUpRight size={14} weight="bold" aria-hidden />
          </Box>
        </Meta>
      </Box>
    </Box>
  )
}

function Meta({ term, children }: { term: string; children: ReactNode }) {
  return (
    <Box sx={{ pt: 4, boxShadow: `inset 0 1px 0 ${color.rule}` }}>
      <Typography component="dt" variant="overline" sx={{ color: color.muted, display: 'block' }}>
        {term}
      </Typography>
      <Typography component="dd" sx={{ m: 0, mt: 1, color: color.ink }}>
        {children}
      </Typography>
    </Box>
  )
}

type ChapterProps = {
  title: string
  titleId: string
  children: ReactNode
  // Wide chapters put the content under the heading at full width.
  wide?: boolean
  note?: ReactNode
}

// One part of the story: a plain heading on the left, the content on the right.
function Chapter({ title, titleId, children, wide = false, note }: ChapterProps) {
  return (
    <Box
      component="section"
      aria-labelledby={titleId}
      sx={{
        ...grid12,
        rowGap: 6,
        pt: { xs: 8, md: 10 },
        boxShadow: `inset 0 1px 0 ${color.rule}`,
        '& + &': { mt: { xs: 16, md: 24 } },
      }}
    >
      {/* Title on the left half, text from the middle line: the same split as
          the section headings on the home page. */}
      <Box sx={{ gridColumn: { md: 'span 5' } }}>
        <Typography id={titleId} variant="h3" component="h2" sx={{ m: 0 }}>
          {title}
        </Typography>
      </Box>
      {note && (
        <Typography variant="body2" sx={{ gridColumn: { md: '7 / span 6' }, color: color.muted, alignSelf: 'end', maxWidth: 600 }}>
          {note}
        </Typography>
      )}
      <Box sx={{ gridColumn: wide ? '1 / -1' : { md: '7 / span 6' } }}>{children}</Box>
    </Box>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {items.map((point) => (
        <Box component="li" key={point} sx={{ display: 'flex', gap: 3, alignItems: 'baseline', py: 3, boxShadow: `inset 0 -1px 0 ${color.rule}` }}>
          <Box component="span" aria-hidden sx={{ display: 'flex', color: color.accent, transform: 'translateY(2px)' }}>
            <Check size={16} weight="bold" />
          </Box>
          {point}
        </Box>
      ))}
    </Box>
  )
}

// Stills cropped from the same captures the devices scroll through, so the
// gallery costs no extra downloads.
function KeyScreens({ screens, name }: { screens: DeviceScreens; name: string }) {
  const desktop = [
    { at: 34, caption: 'Further down the homepage, on desktop' },
    { at: 74, caption: 'Lower on the homepage, on desktop' },
  ]
  const phone = [0, 46, 92]

  return (
    <Box sx={{ display: 'grid', gap: space.gutter }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: space.gutter }}>
        {desktop.map((shot, i) => (
          <Reveal key={shot.at} delay={i * 100} component="figure" sx={{ m: 0 }}>
            <Box
              sx={{
                aspectRatio: '16 / 10',
                overflow: 'hidden',
                borderRadius: radius.card,
                bgcolor: color.paper,
                boxShadow: `inset 0 0 0 1px ${color.rule}`,
              }}
            >
              <Box
                component="img"
                src={screens.laptop.src}
                alt={`${name} homepage, ${shot.caption.toLowerCase()}.`}
                width={screens.laptop.width}
                height={screens.laptop.height}
                loading="lazy"
                decoding="async"
                sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: `50% ${shot.at}%` }}
              />
            </Box>
            <Typography variant="body2" component="figcaption" sx={{ color: color.muted, mt: 3 }}>
              {shot.caption}
            </Typography>
          </Reveal>
        ))}
      </Box>

      <Reveal component="figure" sx={{ m: 0 }}>
        <Box
          sx={{
            borderRadius: radius.card,
            bgcolor: color.ivoryDeep,
            px: { xs: 4, sm: 10, md: 16 },
            py: { xs: 10, md: 16 },
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: { xs: 3, sm: 8, md: 12 },
            justifyItems: 'center',
          }}
        >
          {phone.map((at) => (
            <Box key={at} sx={{ width: '100%', maxWidth: 260 }}>
              <PhoneShell>
                <Box sx={{ aspectRatio: '390 / 844', overflow: 'hidden', borderRadius: '12.4% / 5.75%', bgcolor: color.paper }}>
                  <Box
                    component="img"
                    src={screens.phone.src}
                    alt=""
                    width={screens.phone.width}
                    height={screens.phone.height}
                    loading="lazy"
                    decoding="async"
                    sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: `50% ${at}%` }}
                  />
                </Box>
              </PhoneShell>
            </Box>
          ))}
        </Box>
        <Typography variant="body2" component="figcaption" sx={{ color: color.muted, mt: 3 }}>
          The {name} homepage on a phone, from the top down.
        </Typography>
      </Reveal>
    </Box>
  )
}
