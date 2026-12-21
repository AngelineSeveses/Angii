import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { AvailabilityBadge } from '../components/Availability'
import { Btn } from '../components/Btn'
import { Section, SectionHeader } from '../components/Layout'
import { Reveal } from '../components/Reveal'
import { why } from '../content/home'
import { availability, site } from '../content/site'
import { useInquiry } from '../context/inquiry'
import { color, radius, space } from '../theme/tokens'

// The pitch, right after the work. Each reason leads with a number a hiring
// manager can check on this site, set in a white card on the framed page,
// then ends on what to do about it: hire me.
export function Why() {
  const { startInquiry } = useInquiry()
  return (
    <Section id="why" labelledBy="why-title" tone="ivory">
      <SectionHeader titleId="why-title" title={why.title} lead={why.lead} />

      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: space.gutter,
        }}
      >
        {why.points.map((point, i) => (
          <Reveal component="li" key={point.label} delay={i * 60} sx={{ display: 'flex' }}>
            <Box
              sx={{
                flex: 1,
                p: space.card,
                borderRadius: radius.card,
                bgcolor: color.paper,
                boxShadow: `inset 0 0 0 1px ${color.rule}`,
              }}
            >
              <Typography variant="h2" component="p" sx={{ m: 0, color: color.ink, fontVariantNumeric: 'tabular-nums' }}>
                {point.stat}
              </Typography>
              <Typography variant="h4" component="h3" sx={{ mt: 4, color: color.ink }}>
                {point.label}
              </Typography>
              <Typography sx={{ mt: 2, color: color.muted }}>{point.body}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>

      <Box
        sx={{
          mt: space.afterHeader,
          pt: space.afterHeader,
          boxShadow: `inset 0 1px 0 ${color.rule}`,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
          <AvailabilityBadge />
          {availability.open && (
            <Typography sx={{ color: color.muted, m: 0 }}>
              {availability.hours} hours. Also open to {availability.also.toLowerCase()}.
            </Typography>
          )}
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3 }}>
          <Btn tone="black" onClick={() => startInquiry()}>
            Hire me
          </Btn>
          {site.resume && (
            <Btn tone="white" href={site.resume} target="_blank" rel="noopener noreferrer">
              Résumé (PDF)
            </Btn>
          )}
        </Box>
      </Box>
    </Section>
  )
}
