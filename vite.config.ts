import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { faqSchema } from './src/content/faqs.ts'
import { allProjects, caseStudyHref, featuredProjects, projectsHref, shareImage, type FeaturedProject } from './src/content/projects.ts'
import { caseStudyMeta, homeMeta, projectsMeta, site } from './src/content/site.ts'

// One page's search and link-preview details. images are the pictures on the
// page that the sitemap lists for Google Images; data is its structured data.
type Page = {
  path: string
  title: string
  description: string
  type: 'website' | 'article'
  share: { src: string; width: number; height: number; alt: string }
  images: string[]
  data: object[]
}

const abs = (src: string) => (src.startsWith('http') ? src : site.url + src)
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const unique = (list: (string | undefined)[]) => [...new Set(list.filter((x): x is string => !!x && x.startsWith('/')))]

// What I offer, as the services Google can connect to my name.
const services = [
  'Web design',
  'WordPress development',
  'Elementor development',
  'Landing page design',
  'Responsive web design',
  'Front-end development',
  'Website redesign',
  'Website maintenance',
]

const personId = `${site.url}/#person`
const websiteId = `${site.url}/#website`

// Who the site belongs to, in the form Google reads for the profile links it
// shows in results. Only facts that are on the site: no ratings, no street
// address (the country only), no awards.
const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  jobTitle: site.role,
  description: `${site.role} in the ${site.country} with ${site.experience} of experience designing and building websites for businesses.`,
  url: `${site.url}/`,
  ...(site.portrait ? { image: abs(site.portrait) } : {}),
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressCountry: site.countryCode },
  sameAs: site.social.map((s) => s.href).filter(Boolean),
  knowsAbout: [...services, 'UI/UX design', 'Figma', 'WordPress', 'Elementor'],
  makesOffer: services.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, provider: { '@id': personId } } })),
}

// The site name Google shows above the result instead of the host's name. Google
// reads it from the home page only.
const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: site.name,
  alternateName: `${site.name} Portfolio`,
  url: `${site.url}/`,
  inLanguage: 'en',
  publisher: { '@id': personId },
}

// The home page is about one person, which Google reads as a profile page.
const profilePage = {
  '@type': 'ProfilePage',
  '@id': `${site.url}/#profile`,
  url: `${site.url}/`,
  name: homeMeta.title,
  inLanguage: 'en',
  isPartOf: { '@id': websiteId },
  mainEntity: { '@id': personId },
}

// A case study: where it sits on the site, and the website it is about, made
// by me. Only what the case study itself says.
const caseStudyData = (p: FeaturedProject) => {
  const url = site.url + caseStudyHref(p.slug)
  return [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.name, item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: `${p.name} case study`, item: url },
      ],
    },
    {
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      name: `${p.name} website`,
      description: p.summary,
      url: p.url,
      mainEntityOfPage: url,
      image: unique([p.images.desktop, p.screens?.laptop.src, p.screens?.phone.src]).map(abs),
      keywords: p.category.split(' · ').join(', '),
      creator: { '@id': personId },
    },
  ]
}

// The page with every project: where it sits, and the list itself.
const projectsData = [
  {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: site.name, item: `${site.url}/` },
      { '@type': 'ListItem', position: 2, name: 'All projects', item: site.url + projectsHref },
    ],
  },
  {
    '@type': 'CollectionPage',
    '@id': `${site.url}${projectsHref}#page`,
    url: site.url + projectsHref,
    name: projectsMeta.title,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    author: { '@id': personId },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: allProjects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'CreativeWork', name: `${p.name} website`, ...(p.offline ? {} : { url: p.url }), creator: { '@id': personId } },
      })),
    },
  },
]

const pages: Page[] = [
  {
    path: '/',
    ...homeMeta,
    type: 'website',
    share: { src: '/og-image.png', width: 1200, height: 630, alt: `${site.name}, ${site.role}` },
    images: unique([site.portrait, ...featuredProjects.flatMap((p) => [p.screens?.laptop.src ?? p.images.desktop, p.screens?.phone.src])]),
    data: [website, profilePage, person, faqSchema],
  },
  {
    path: projectsHref,
    ...projectsMeta,
    type: 'website',
    share: { src: '/og-image.png', width: 1200, height: 630, alt: `${site.name}, ${site.role}` },
    images: unique(allProjects.map((p) => p.images.desktop)),
    data: [...projectsData, person],
  },
  ...featuredProjects.map((p): Page => {
    const share = shareImage(p)
    return {
      path: caseStudyHref(p.slug),
      ...caseStudyMeta(p),
      type: 'article',
      share: { ...share, alt: `The ${p.name} homepage, designed ${p.role.includes('WordPress') ? 'and built ' : ''}by ${site.name}` },
      images: unique([p.screens?.laptop.src, p.screens?.phone.src, p.images.desktop, p.compare?.before]),
      data: [...caseStudyData(p), person],
    }
  }),
]

// All of a page's structured data in one block, so the parts can point at
// each other by @id. FAQ schema comes with its own @context, which is dropped.
const jsonLd = (data: object[]) => {
  const graph = data.map((d) => Object.fromEntries(Object.entries(d).filter(([k]) => k !== '@context')))
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`
}

const headTags = (page: Page) => {
  const url = site.url + page.path
  const image = abs(page.share.src)
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    // Let Google show large previews of the screenshots in Images and Discover.
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${page.type}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${page.share.width}" />`,
    `<meta property="og:image:height" content="${page.share.height}" />`,
    `<meta property="og:image:alt" content="${esc(page.share.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${esc(page.share.alt)}" />`,
    jsonLd(page.data),
  ].join('\n    ')
}

const block = (page: Page) => `<!-- seo -->\n    ${headTags(page)}\n    <!-- /seo -->`
const blockPattern = /<!-- seo -->[\s\S]*?<!-- \/seo -->/

// Every page in the sitemap with the pictures on it, so Google Images can find
// the project screenshots.
const sitemap = () => {
  const urls = pages.map((p) => {
    const images = p.images.map((src) => `\n    <image:image><image:loc>${esc(abs(src))}</image:loc></image:image>`).join('')
    return `  <url>\n    <loc>${site.url}${p.path}</loc>${images}\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`
}

// Writes each page's title, description, address, preview tags and structured
// data into its HTML. The home page fills index.html; every other page
// gets its own copy, e.g. /work/<slug>.html, which Netlify serves at /work/<slug>.
// sitemap.xml and robots.txt point Google at all of them.
function seo(): Plugin {
  return {
    name: 'seo',
    // After Vite's own HTML step, so index.html is in the bundle to copy from.
    enforce: 'post',
    transformIndexHtml: (html) => html.replace('<!-- seo -->', block(pages[0])),
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') return
      const html = String(index.source)
      for (const page of pages.slice(1)) {
        this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}.html`, source: html.replace(blockPattern, block(page)) })
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
})
