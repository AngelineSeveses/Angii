import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { ArrowUpRight } from '@phosphor-icons/react'
import { Eyebrow, Section } from '../components/Layout'
import { LogoMark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { about } from '../content/home'
import { site } from '../content/site'
import { canHover, color, ease, grid12, radius } from '../theme/tokens'

// Who is behind the work: a photo, two short paragraphs and what I do in four
// lines. The tools follow in their own section. The About link lands here.
export function About() {
  const links = [
    ...site.social.filter((s) => s.href),
    ...(site.resume ? [{ label: 'Résumé (PDF)', href: site.resume }] : []),
  ]

  return (
    <Section id="about" labelledBy="about-title" tone="ivory">
      <Box sx={{ ...grid12, rowGap: 10, alignItems: 'start' }}>
        <Reveal sx={{ gridColumn: { md: 'span 5' }, maxWidth: { xs: 360, md: 'none' } }}>
          <Portrait />
        </Reveal>

        <Box sx={{ gridColumn: { md: '7 / span 6' } }}>
          <Eyebrow>About me</Eyebrow>
          <Typography id="about-title" variant="h2" component="h2" sx={{ mt: 4 }}>
            {about.title}
          </Typography>
          {about.paragraphs.map((p) => (
            <Typography key={p} variant="subtitle1" sx={{ color: color.slate, mt: 6, maxWidth: 600 }}>
              {p}
            </Typography>
          ))}

          {/* What I do, as ruled rows rather than small boxes: one
              left edge, nothing to squeeze into narrow columns. */}
          <Box component="ul" aria-label="What I do" sx={{ listStyle: 'none', m: 0, mt: 10, p: 0, boxShadow: `inset 0 -1px 0 ${color.rule}` }}>
            {about.services.map((s) => (
              <Box
                component="li"
                key={s.title}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '120px 1fr' },
                  columnGap: 6,
                  rowGap: 1,
                  py: 4,
                  boxShadow: `inset 0 1px 0 ${color.rule}`,
                }}
              >
                <Typography variant="h4" component="h3">
                  {s.title}
                </Typography>
                <Typography sx={{ color: color.slate, alignSelf: 'center' }}>{s.body}</Typography>
              </Box>
            ))}
          </Box>

          <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 8, p: 0, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {links.map((l) => (
              <li key={l.label}>
                <Box
                  component="a"
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${l.label} (opens in a new tab)`}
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
                  {l.label}
                  <ArrowUpRight size={14} weight="bold" aria-hidden />
                </Box>
              </li>
            ))}
          </Box>
        </Box>
      </Box>

    </Section>
  )
}

// My studio headshot, cropped to 4:5 from the top so the face stays in view,
// or without one, the "a" mark on a blue tile. The tile is white under the
// photo (which is on white) so nothing flashes blue while it loads.
function Portrait() {
  return (
    <Box sx={{ aspectRatio: '4 / 5', borderRadius: radius.card, overflow: 'hidden', bgcolor: site.portrait ? color.paper : color.accent }}>
      {site.portrait ? (
        <Box
          component="img"
          src={site.portrait}
          alt={`Portrait of ${site.name}`}
          width={400}
          height={400}
          loading="lazy"
          decoding="async"
          sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%' }}
        />
      ) : (
        <Box aria-hidden sx={{ height: '100%', display: 'grid', placeItems: 'center', color: color.onAccent }}>
          <LogoMark size="38%" />
        </Box>
      )}
    </Box>
  )
}
