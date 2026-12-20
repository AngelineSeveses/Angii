export type ProjectImages = {
  desktop: string // 1440 × 900 view of the homepage
  mobile?: string // 780 × 1688, used by the phone rail
}

const localShot = (key: string): ProjectImages => ({ desktop: `/images/projects/${key}-desktop.webp` })
const localShots = (key: string): Required<ProjectImages> => ({
  desktop: `/images/projects/${key}-desktop.webp`,
  mobile: `/images/projects/${key}-mobile.webp`,
})

export type Project = {
  slug: string
  name: string
  category: string
  url: string
  displayUrl: string
  // The site isn't loading right now: its tile shows the picture without a link.
  offline?: boolean
  images: ProjectImages
  // The client's own logo, from their live site, for the hero's logo band.
  // `display` is its height there in px, set so the logos read at an even weight.
  logo?: ClientLogo
}

export type ComparePair = {
  before: string
  after: string
  // Larger copies for wide or high density screens, by width in px.
  srcSet?: { before: string; after: string }
  width: number
  height: number
  // When the Wayback Machine saved the old design, e.g. "Sep 2025".
  archivedOn?: string
  // The archive did not keep some of the old site's images (often the hero
  // photo), so the before shot shows gaps the real site did not have.
  missingImages?: boolean
  // The old site's address, when it lived on a different domain.
  archivedFrom?: string
}

// One Google PageSpeed Insights lab run (Lighthouse) for a single device type.
export type SpeedScores = {
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
  // Core timings as PageSpeed reports them.
  fcp: string
  lcp: string
  tbt: string
  cls: string
  speedIndex: string
}

export type PageSpeed = {
  measured: string // the day the test ran
  report: string // the shareable PageSpeed Insights report
  mobile: SpeedScores
  desktop: SpeedScores
}


// Full-length captures of the live homepage for the case study's laptop and
// phone, which scroll through them slowly. Captured with headless Chrome at
// 1440px (laptop) and 390px @2x (phone), then resized to display size.
export type Screen = { src: string; width: number; height: number }
export type DeviceScreens = { laptop: Screen; phone: Screen; captured: string }

const CAPTURED = 'Oct 26, 2026'
const screens = (key: string, laptopHeight = 6000): DeviceScreens => ({
  laptop: { src: `/images/projects/${key}-laptop.webp`, width: 1200, height: laptopHeight },
  phone: { src: `/images/projects/${key}-phone.webp`, width: 600, height: 8308 },
  captured: CAPTURED,
})

export type FeaturedProject = Project & {
  // The client's main brand color, picked from their live site. Their card in
  // Selected work is filled with it; text turns light or dark to stay readable.
  brand: string
  // One line under the project name: what the site now does for its visitors.
  summary: string
  // What the website had to do. "The problem" on the case study.
  challenge: string
  // "What I did" on the case study, one paragraph per entry.
  story: string[]
  // Values wrapped in [brackets] are drafts and render with a "to confirm" marker.
  role: string
  tools?: string
  // The old site and the redesign in identical framing, so the swipe lines up.
  // Without one, the card shows a still screenshot of the live site.
  compare?: ComparePair
  // The live site as it tests today. Not a before/after claim: the old sites
  // can no longer be measured.
  pageSpeed?: PageSpeed
  // Technical SEO strengths found on the live site, as plain facts.
  seo?: { checked: string; points: string[] }
  // Laptop and phone captures for the case study header.
  screens?: DeviceScreens

  // Optional. Each one shows on the case study only once it is filled in.
  // Real facts and real words only.
  // What changed after launch, e.g. "Quote requests went up in the first month."
  outcome?: string
  // One thing you would do next, or differently. Shows you think past the brief.
  nextTime?: string
  // A short quote from the client, used with their permission.
  quote?: { text: string; name: string; role: string }
}

// onDark: the logo is drawn on its own black background, so it sits on a dark
// plate on its project card and is left out of the gray logo band.
export type ClientLogo = { src: string; width: number; height: number; display: number; onDark?: boolean }


// Old designs recovered from the Wayback Machine (web.archive.org), captured at
// the same 1440 × 900 framing as the live site, so the swipe lines up.
const archivedPair = (key: string, archived: string, { missingImages = false, from }: { missingImages?: boolean; from?: string } = {}): ComparePair => ({
  before: `/images/projects/${key}-before.webp`,
  after: `/images/projects/${key}-desktop.webp`,
  width: 1440,
  height: 900,
  archivedOn: archived,
  missingImages,
  archivedFrom: from,
})

// Measured with pagespeed.web.dev on Oct 25, 2026 (Lighthouse 13.5). Rerun the
// reports and update these numbers whenever you refresh the portfolio.
const MEASURED = 'Oct 25, 2026'
const speed = (report: string, mobile: SpeedScores, desktop: SpeedScores): PageSpeed => ({
  measured: MEASURED,
  report: `https://pagespeed.web.dev/analysis/${report}`,
  mobile,
  desktop,
})

export const featuredProjects: FeaturedProject[] = [
  {
    slug: '1-day-junk',
    brand: '#D40C1B',
    logo: { src: '/images/clients/onedayjunk.png', width: 465, height: 112, display: 36, onDark: true },
    // Captured Dec 5, 2026 from the staging address below, the same way as the
    // others. The YouTube videos on the homepage show as their thumbnails.
    screens: {
      laptop: { src: '/images/projects/onedayjunk-laptop.webp', width: 1200, height: 6000 },
      phone: { src: '/images/projects/onedayjunk-phone.webp', width: 600, height: 8308 },
      captured: 'Dec 5, 2026',
    },
    name: '1 Day Junk',
    category: 'Junk Removal · Web Design · WordPress',
    // TODO: a staging address. Swap in the production URL once the site is live,
    // and set its site title in WordPress (Settings → General): the browser tab
    // still reads "My WordPress Blog".
    url: 'https://1dayjunk.brinkunlimited.website/',
    displayUrl: '1dayjunk.brinkunlimited.website',
    images: localShots('onedayjunk'),
    summary: 'Helping people around Hamilton get their junk hauled away, starting with a free quote.',
    challenge:
      'A junk removal company with more than 20 services across Southern Ontario needs visitors to find their kind of job quickly and ask for a free quote without hunting for it.',
    // Facts from the site as it stands. Edit these to say exactly what you did.
    story: [
      '1 Day Junk clears out homes, offices and job sites around Hamilton, Ontario. I designed the website and built it in WordPress with Elementor.',
      'Every service, from appliance removal to estate cleanouts, has its own page under one "What we Remove" menu, so visitors can go straight to their kind of job.',
      'Every page leads to the same next step: a free quote, by form or by phone. The homepage explains the three-step process and the upfront pricing before anyone has to call.',
    ],
    role: 'Web designer and WordPress developer (Elementor)',
    tools: 'WordPress, Elementor',
  },
  {
    slug: 'integra-built',
    brand: '#FF8D00',
    screens: screens('integra'),
    logo: { src: '/images/clients/integra.png', width: 199, height: 96, display: 42 },
    name: 'Integra Built',
    category: 'Web Design · UI/UX · Responsive Design',
    url: 'https://www.integra-built.com/',
    displayUrl: 'integra-built.com',
    images: localShot('integra'),
    summary: 'A construction website where asking for a quote is the obvious next step.',
    challenge: 'A service-focused website needs to present the business clearly, organize its offering, and make it straightforward for potential customers to enquire.',
    story: [
      'Integra Built does construction and remodeling. I designed their website, and worked on how the pages lead people along.',
      'There are a lot of services to explain, so I kept the content well organized and the interface consistent on every screen size. Visitors can see what the company does and get to the quote form without going in circles.',
    ],
    role: 'Web designer',
    compare: archivedPair('integra', 'Sep 2025', { missingImages: true }),
    pageSpeed: speed(
      'https-www-integra-built-com/cylwbeeiq5',
      { performance: 69, accessibility: 95, bestPractices: 100, seo: 100, fcp: '3.9 s', lcp: '5.2 s', tbt: '120 ms', cls: '0', speedIndex: '4.7 s' },
      { performance: 93, accessibility: 96, bestPractices: 100, seo: 100, fcp: '1.0 s', lcp: '1.3 s', tbt: '10 ms', cls: '0.001', speedIndex: '1.6 s' },
    ),
    seo: {
      checked: MEASURED,
      points: [
        'An SEO score of 100 in Google PageSpeed Insights, on mobile and desktop.',
        '60 pages in the XML sitemap, including 20 location pages for the towns it serves and a home building guide.',
        'Local business structured data, so search engines can read the company details.',
        "A search title and description that fit Google's usual limits.",
        'One main heading that says what the company does and where.',
        'Alt text on every image on the homepage, all 30 of them.',
      ],
    },
  },
  {
    slug: 'americas-fence-and-deck',
    brand: '#0D3862',
    screens: screens('americasfence'),
    logo: { src: '/images/clients/americasfence.png', width: 294, height: 64, display: 29 },
    name: 'America’s Fence & Deck',
    category: 'Web Design · UX Improvements',
    url: 'https://www.americasfence.com/',
    displayUrl: 'americasfence.com',
    images: localShot('americasfence'),
    summary: 'Helping homeowners choose the right fence and request an estimate.',
    challenge: 'A website for a local service business should make its services easy to explore and the path to contacting the business easy to follow.',
    story: [
      'I designed the website for homeowners comparing fence and deck options.',
      'The focus was practical: service pages that are easy to read, layouts that are easy to follow, and an estimate button that is never far away, from the first look at the options to the request itself.',
    ],
    role: 'Web designer',
    // Before the rebrand the company was O'Fallon Warrenton Fence; that domain now redirects here.
    compare: archivedPair('americasfence', 'Jun 2023', { missingImages: true, from: 'ofallonwarrentonfence.com' }),
    pageSpeed: speed(
      'https-www-americasfence-com/x45jx3478h',
      { performance: 71, accessibility: 97, bestPractices: 100, seo: 100, fcp: '3.9 s', lcp: '4.6 s', tbt: '120 ms', cls: '0.06', speedIndex: '5.4 s' },
      { performance: 87, accessibility: 100, bestPractices: 100, seo: 100, fcp: '1.0 s', lcp: '1.4 s', tbt: '160 ms', cls: '0.023', speedIndex: '2.0 s' },
    ),
    seo: {
      checked: MEASURED,
      points: [
        'An SEO score of 100 in Google PageSpeed Insights, on mobile and desktop.',
        'Detailed local business structured data: address, phone, opening hours, map location, service areas, services and review rating.',
        'FAQ and breadcrumb structured data.',
        '73 pages in the XML sitemap, including 11 service-area pages and buying guides on permits, materials and costs.',
        "A search title and description that fit Google's usual limits, and one main heading that names the service area.",
      ],
    },
  },
  {
    slug: 'ja-fence',
    brand: '#F37C49',
    screens: screens('jafence', 4583),
    logo: { src: '/images/clients/jafence.png', width: 166, height: 104, display: 46 },
    name: 'J&A Fence',
    category: 'Web Design · UI/UX · Content Layout',
    url: 'https://jafence.com/',
    displayUrl: 'jafence.com',
    images: localShot('jafence'),
    summary: 'Fence services that are easy to browse and easy to ask about.',
    challenge: 'A service website should help visitors understand their options and find the next step without unnecessary friction.',
    story: [
      'I designed the J&A Fence website, and spent most of my time on the service pages and how they read.',
      'The aim was simple. Someone should be able to look through the fencing options, understand what J&A offers, and always see how to ask for a free estimate.',
    ],
    role: 'Web designer',
    compare: archivedPair('jafence', 'Jan 2026'),
    pageSpeed: speed(
      'https-jafence-com/98dd45jmhw',
      { performance: 51, accessibility: 94, bestPractices: 100, seo: 100, fcp: '3.5 s', lcp: '14.3 s', tbt: '510 ms', cls: '0', speedIndex: '5.4 s' },
      { performance: 43, accessibility: 94, bestPractices: 100, seo: 100, fcp: '1.0 s', lcp: '4.6 s', tbt: '730 ms', cls: '0.103', speedIndex: '2.3 s' },
    ),
    seo: {
      checked: MEASURED,
      points: [
        'An SEO score of 100 in Google PageSpeed Insights, on mobile and desktop.',
        'Local business structured data with the address, phone, opening hours, service areas, services and the Pennsylvania contractor license number.',
        'FAQ and breadcrumb structured data.',
        '80 pages in the XML sitemap, including 16 service-area pages and blog guides on fence types and costs.',
        'Alt text on every image on the homepage, all 27 of them.',
        "A search title and description that fit Google's usual limits, and one main heading that names the service area.",
      ],
    },
  },
  {
    slug: 'gl-auto',
    brand: '#0F2A4A',
    screens: screens('glauto'),
    logo: { src: '/images/clients/glauto.png', width: 207, height: 88, display: 40 },
    name: 'G&L Auto',
    category: 'Web Design · User Experience · WordPress',
    url: 'https://glauto.ca/',
    displayUrl: 'glauto.ca',
    images: localShot('glauto'),
    summary: 'Helping drivers find the right service and get in touch with the shop.',
    challenge: 'A straightforward browsing experience helps visitors find relevant automotive services and the information they need to contact the business.',
    story: [
      'G&L Auto offers repairs, towing and used parts. I designed the website for people looking for any of those, and built it in WordPress with Elementor.',
      'Most of the work went into the service information: making it easy to scan, so a visitor can find the right service, check the details and contact the shop without wondering where to go next.',
    ],
    role: 'Web designer and WordPress developer (Elementor)',
    tools: 'WordPress, Elementor',
    compare: archivedPair('glauto', 'Sep 2025', { missingImages: true }),
    pageSpeed: speed(
      'https-glauto-ca/lqcj9mha3c',
      { performance: 67, accessibility: 100, bestPractices: 100, seo: 100, fcp: '3.8 s', lcp: '5.6 s', tbt: '210 ms', cls: '0', speedIndex: '3.8 s' },
      { performance: 86, accessibility: 100, bestPractices: 100, seo: 100, fcp: '1.2 s', lcp: '1.6 s', tbt: '180 ms', cls: '0', speedIndex: '1.4 s' },
    ),
    seo: {
      checked: MEASURED,
      points: [
        'An SEO score of 100 in Google PageSpeed Insights, on mobile and desktop.',
        "Auto repair structured data with the shop's address, phone and service area, plus FAQ structured data.",
        'A preview image for links shared on social media and in messaging apps.',
        "A search title and description that fit Google's usual limits, and one main heading that names the service and the town.",
        'An XML sitemap listing 22 pages.',
      ],
    },
  },
]

// The other websites, in the order they show on the All projects page. Category
// is the client's line of work.
export const moreProjects: Project[] = [
  {
    slug: 'dutch-dragons',
    name: 'Dutch Dragons',
    category: 'Business & Investment',
    url: 'https://www.dutchdragons.nl/',
    displayUrl: 'dutchdragons.nl',
    images: localShots('dutchdragons'),
  },
  {
    slug: 'wax-poets',
    name: 'Wax Poets',
    category: 'Mobile Car Detailing',
    url: 'https://www.waxpoets.nl/',
    displayUrl: 'waxpoets.nl',
    images: localShot('waxpoets'),
  },
  {
    slug: 'hurricane-fence',
    name: 'Hurricane Fence',
    category: 'Fencing',
    url: 'https://www.hurricanefenceinc.com/residential/wood-fence/',
    displayUrl: 'hurricanefenceinc.com',
    images: localShot('hurricane'),
  },
  {
    slug: 'at4-fence',
    name: 'AT4 Fence & Custom Exteriors',
    category: 'Fencing & Exteriors',
    url: 'https://at4fence.com/',
    displayUrl: 'at4fence.com',
    images: localShot('at4fence'),
  },
  {
    slug: 'froggy-fence',
    name: 'Froggy Fence',
    category: 'Fencing',
    url: 'https://froggyfence.com/',
    displayUrl: 'froggyfence.com',
    // Not loading on Dec 20, 2026 (no valid certificate, an error page without
    // one). Delete this line once the site is back, and the tile links to it.
    offline: true,
    images: localShot('froggy'),
  },
  {
    slug: 'crusaders-fence',
    name: 'Crusaders Fence',
    category: 'Fencing',
    url: 'https://crusadersfenceva.com/',
    displayUrl: 'crusadersfenceva.com',
    images: localShot('crusaders'),
  },
  {
    // A case study until Dec 2026, now one of the other websites. Its write-up,
    // before/after images and PageSpeed report are in old-version/src/content/projects.ts.
    slug: 'new-media-services',
    logo: { src: '/images/clients/nms.png', width: 297, height: 49, display: 25 },
    name: 'New Media Services',
    category: 'Outsourcing · Web Design · UI/UX',
    url: 'https://newmediaservices.com.au/',
    displayUrl: 'newmediaservices.com.au',
    images: localShot('nms'),
  },
  {
    slug: 'originclear',
    name: 'OriginClear',
    category: 'Water & Investment',
    url: 'https://www.originclear.com/',
    displayUrl: 'originclear.com',
    images: localShot('originclear'),
  },
  {
    slug: 'clean-space',
    name: 'Clean Space',
    category: 'Commercial Cleaning · WordPress',
    url: 'https://cleanspaceonline.com/',
    displayUrl: 'cleanspaceonline.com',
    images: localShots('cleanspace'),
  },
  {
    slug: 'impact-cleaning',
    name: 'Impact Cleaning Services',
    category: 'Commercial Cleaning',
    url: 'https://impact.ca/',
    displayUrl: 'impact.ca',
    images: localShots('impact'),
  },
  {
    slug: 'dm-tilt-n-load',
    name: 'D&M Tilt ’n Load Inc.',
    category: 'Transportation & Logistics',
    url: 'https://dmtiltnload.ca/',
    displayUrl: 'dmtiltnload.ca',
    images: localShots('dm'),
  },
  {
    slug: 'canadian-towing-ottawa',
    name: 'Canadian Towing Ottawa',
    category: 'Towing & Roadside Assistance',
    url: 'https://canadiantowingottawa.com/',
    displayUrl: 'canadiantowingottawa.com',
    images: localShots('towing'),
  },
]

export const allProjects: Project[] = [...featuredProjects, ...moreProjects]

// The page that shows every project.
export const projectsHref = '/projects'

// Each featured project gets its own case study page at /work/<slug>.
export const caseStudyHref = (slug: string) => `/work/${slug}`
export const findCaseStudy = (slug: string) => featuredProjects.find((p) => p.slug === slug)

// The picture a case study shows when its link is shared: the JPG copy of its
// desktop screenshot, kept next to the WebP because not every app that draws
// link previews reads WebP.
export const shareImage = (p: Project) => ({ src: p.images.desktop.replace(/\.webp$/, '.jpg'), width: 1440, height: 900 })

export const isDraft = (value: string) => /\[.*\]/.test(value)
