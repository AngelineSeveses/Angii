// Client homepages for the moving columns in the hero: the first screen of each
// live site, captured at 1440 × 900 on 4 November 2026 and saved at 960 × 600.
// Every site appears once, each column has its own seven, and a column is
// always longer than the hero is tall, so no site is ever on screen twice.
export type ShowcaseShot = { name: string; src: string; alt: string }

const shot = (name: string, key: string): ShowcaseShot => ({
  name,
  src: `/images/showcase/${key}.webp`,
  alt: `The ${name} homepage`,
})

export const showcaseLanes: ShowcaseShot[][] = [
  [
    shot('Fiftyone-fifty', 'fiftyone-fifty'),
    shot('Rehive', 'rehive'),
    shot('Crusaders Fence', 'crusaders-fence'),
    shot('New Media Services', 'new-media-services'),
    shot('Trace', 'trace-design'),
    shot('Bidfood Home', 'bidfoodhome'),
    shot('G&L Auto', 'gl-auto'),
  ],
  [
    shot('Wax Poets', 'waxpoets'),
    shot('White Glove Services', 'white-glove-services'),
    shot('Genesys', 'genesys'),
    shot('Froggy Fence', 'froggy-fence'),
    shot('Integra Built', 'integra-built'),
    shot('Choice School Systems', 'choice-school-systems'),
    shot('Clean Space', 'clean-space'),
  ],
]
