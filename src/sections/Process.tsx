import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { ArrowRight } from '@phosphor-icons/react'
import { Section, SectionHeader } from '../components/Layout'
import { Reveal } from '../components/Reveal'
import { process } from '../content/home'
import { caseStudyHref, findCaseStudy } from '../content/projects'
import { canHover, color, ease, radius, space } from '../theme/tokens'

// The design process in four plain steps: what happens, and what comes out of
// it. Numbered, because the order matters.
export function Process() {
  const example = findCaseStudy(process.exampleSlug)
  return (
    <Section id="process" labelledBy="process-title" tone="paper">
      <SectionHeader titleId="process-title" title={process.title} lead={process.lead} />

      <Box
        component="ol"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, minmax(0, 1fr))' },
          gap: space.gutter,
        }}
      >
        {process.steps.map((step, i) => (
          <Reveal component="li" key={step.title} delay={i * 60} sx={{ display: 'flex' }}>
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                p: space.card,
                borderRadius: radius.card,
                bgcolor: color.ivory,
              }}
            >
              <Box
                aria-hidden
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: color.accent,
                  color: color.onAccent,
                  fontWeight: 500,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {i + 1}
              </Box>
              <Box>
                <Typography variant="h4" component="h3">
                  {step.title}
                </Typography>
                <Typography sx={{ color: color.slate, mt: 2 }}>{step.body}</Typography>
              </Box>
              <Box sx={{ mt: 'auto', pt: 4, boxShadow: `inset 0 1px 0 ${color.rule}` }}>
                <Typography variant="overline" component="p" sx={{ m: 0, color: color.muted }}>
                  What comes out of it
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: color.ink }}>
                  {step.output}
                </Typography>
              </Box>
            </Box>
          </Reveal>
        ))}
      </Box>

      {example && (
        <Box
          component="a"
          href={caseStudyHref(example.slug)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 2,
            mt: { xs: 8, md: 10 },
            color: color.accent,
            fontWeight: 500,
            textDecoration: 'none',
            boxShadow: `inset 0 -1px 0 currentColor`,
            '& svg': { transition: `transform 200ms ${ease.out}` },
            [canHover]: { '&:hover svg': { transform: 'translateX(3px)' } },
          }}
        >
          See the process in a real project: {example.name}
          <ArrowRight size={16} weight="bold" aria-hidden />
        </Box>
      )}
    </Section>
  )
}
