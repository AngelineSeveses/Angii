import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { visuallyHidden } from '@mui/utils'
import { ArrowUpRight } from '@phosphor-icons/react'
import type { PageSpeed, SpeedScores } from '../content/projects'
import { canHover, color, ease } from '../theme/tokens'

// Google's own bands: 90–100 good, 50–89 needs work, 0–49 poor. The dot uses
// the same colors as the PageSpeed report; the number always sits beside it,
// so the color is never the only signal.
const band = (score: number) => (score >= 90 ? '#0CCE6B' : score >= 50 ? '#FFA400' : '#FF4E42')

// The checks a careful build controls directly: semantic markup, alt text,
// headings, contrast and search basics. Loading speed also depends on the
// client's hosting, plugins and images, so it stays in the full report, which
// is one click away and says so.
const rows: { key: keyof SpeedScores; label: string }[] = [
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'bestPractices', label: 'Best practices' },
  { key: 'seo', label: 'SEO' },
]

export function QualityChecks({ speed, name }: { speed: PageSpeed; name: string }) {
  const cell = { py: 3, px: 0, textAlign: 'right' as const, fontVariantNumeric: 'tabular-nums', boxShadow: `inset 0 -1px 0 ${color.rule}` }
  const head = { ...cell, textAlign: 'left' as const, fontWeight: 400, color: color.slate }

  return (
    <Box>
      <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: '1rem' }}>
        <Box component="caption" sx={visuallyHidden}>
          Accessibility, best practices and SEO scores for {name} in Google PageSpeed Insights, out of 100, tested {speed.measured}
        </Box>
        <thead>
          <tr>
            <Box component="th" scope="col" sx={{ ...head, color: color.muted }}>
              <Box component="span" sx={visuallyHidden}>
                Check
              </Box>
            </Box>
            <Box component="th" scope="col" sx={{ ...cell, fontWeight: 500, color: color.muted }}>
              Phone
            </Box>
            <Box component="th" scope="col" sx={{ ...cell, fontWeight: 500, color: color.muted }}>
              Desktop
            </Box>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, label }) => (
            <tr key={key}>
              <Box component="th" scope="row" sx={head}>
                {label}
              </Box>
              {(['mobile', 'desktop'] as const).map((device) => {
                const score = speed[device][key] as number
                return (
                  <Box component="td" key={device} sx={cell}>
                    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontWeight: 700 }}>
                      <Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '999px', bgcolor: band(score), flexShrink: 0 }} />
                      {score}
                    </Box>
                  </Box>
                )
              })}
            </tr>
          ))}
        </tbody>
      </Box>

      <Typography variant="body2" sx={{ color: color.muted, mt: 4, maxWidth: 560 }}>
        Scores out of 100 from Google PageSpeed Insights, tested {speed.measured}. The full report also measures loading
        speed, which depends on the site&rsquo;s hosting, plugins and images as well as the build.
      </Typography>
      <Box
        component="a"
        href={speed.report}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View the full PageSpeed report for ${name} (opens in a new tab)`}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1.5,
          mt: 4,
          color: color.accent,
          fontWeight: 500,
          textDecoration: 'none',
          boxShadow: 'inset 0 -1px 0 currentColor',
          '& svg': { transition: `transform 200ms ${ease.out}` },
          [canHover]: { '&:hover svg': { transform: 'translate(2px, -2px)' } },
        }}
      >
        View the full report
        <ArrowUpRight size={14} weight="bold" aria-hidden />
      </Box>
    </Box>
  )
}
