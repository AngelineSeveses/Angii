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

// The pitch, on the brand blue right after the work, so it stands out from
// everything around it. Each reason leads with a number a hiring manager can
// check on this site, then ends on what to do about it: hire me.
export function Why() {
  const { startInquiry } = useInquiry()
  return (
    <Section id="why" labelledBy="why-title" tone="accent">
      <SectionHeader titleId="why-title" title={why.title} lead={why.lead} tone="accent" />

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
                bgcolor: 'rgba(241, 240, 236, 0.08)',
                boxShadow: 'inset 0 0 0 1px rgba(241, 240, 236, 0.16)',
              }}
            >
              <Typography variant="h2" component="p" sx={{ m: 0, color: color.onAccent, fontVariantNumeric: 'tabular-nums' }}>
                {point.stat}
              </Typography>
              <Typography variant="h4" component="h3" sx={{ mt: 4, color: color.onAccent }}>
                {point.label}
              </Typography>
              <Typography sx={{ mt: 2, color: color.onAccentMuted }}>{point.body}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>

      <Box
        sx={{
          mt: space.afterHeader,
          pt: space.afterHeader,
          boxShadow: 'inset 0 1px 0 rgba(241, 240, 236, 0.22)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
          <AvailabilityBadge tone="accent" />
          {availability.open && (
            <Typography sx={{ color: color.onAccentMuted, m: 0 }}>
              {availability.hours} hours. Also open to {availability.also.toLowerCase()}.
            </Typography>
          )}
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3 }}>
          <Btn tone="white" onClick={() => startInquiry()}>
            Hire me
          </Btn>
          {site.resume && (
            <Btn tone="whiteOutline" href={site.resume} target="_blank" rel="noopener noreferrer">
              Résumé (PDF)
            </Btn>
          )}
        </Box>
      </Box>
    </Section>
  )
}
