export const site = {
  name: 'Angeline Seveses',
  firstName: 'Angeline',
  role: 'UI/UX Designer & WordPress Developer',
  tagline: 'I design websites that are easy to use, and I build them too.',
  email: 'angelinseveses@gmail.com',
  // The live address. Search tags, the sitemap and link previews are built from it,
  // so change it here when the site moves to its own domain.
  url: 'https://angelineseveses.netlify.app',
  year: 2026,
  // Entries without an href are not shown, so add a GitHub URL here to make it appear.
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/angeline-seveses/' },
    { label: 'Behance', href: 'https://www.behance.net/angelineseveses' },
    { label: 'GitHub', href: '' },
  ],
  // TODO: add your résumé as a PDF in /public, e.g. '/angeline-seveses-resume.pdf'.
  // Once set, a "Résumé" link shows in the hero, the About section and the footer.
  resume: '' as string,
  // The photo in the About section: a blue halftone print, 4:5, 1000 × 1250,
  // made from a photo with scripts/halftone-portrait.swift. Leave it empty to
  // show the "a" mark on a blue tile instead.
  portrait: '/images/portrait.png' as string,
} as const

// What I'm looking for right now. Shown in the hero badge, "Why hire me", the
// contact section and the footer. Set open to false to hide all of it once
// you've found a role.
export const availability = {
  open: true,
  badge: 'Open to part-time roles',
  where: 'Remote',
  hours: 'Flexible',
  roles: ['UI/UX Designer', 'WordPress Developer', 'Front-end Developer', 'Web Designer (design + build)'],
  also: 'Freelance website and front-end projects',
}

// Quotes from clients, managers or teammates. The first one is shown large
// right after the work; any others sit beside it in a row. Use real quotes
// only, with the person's permission.
//
// placeholder: true marks a stand-in for trying out the layout. It shows on
// your computer (npm run dev) with a "Placeholder" label, and never on the
// live site. Replace the words with a real quote, delete the placeholder line,
// and it goes live on the next deploy.
export type Testimonial = { quote: string; name: string; role: string; placeholder?: boolean }
export const testimonials: Testimonial[] = [
  {
    quote:
      'Our old site tried to say everything at once. Angeline sorted it into a few clear pages, and now customers find the right service and ask for a quote without calling to ask where to click.',
    name: 'Client name',
    role: 'Owner, client company',
    placeholder: true,
  },
]


// What Google and link previews show for each page. vite.config.ts writes it into
// the page's HTML at build time, so crawlers read it without running JavaScript.
// Google cuts titles at about 60 characters and descriptions at about 155.
export const homeMeta = {
  title: `${site.name} · ${site.role}`,
  description: `${site.name}, UI/UX designer, WordPress and front-end developer, open to part-time remote roles and freelance projects. Easy-to-use websites.`,
}

export const caseStudyMeta = (project: { name: string; summary: string }) => ({
  title: `${project.name} · Case study · ${site.name}`,
  description: `${project.summary} A UI/UX case study by ${site.name}.`,
})

// Every email link opens the visitor's mail app with a subject already filled in.
export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Hello from your portfolio')}`

// The menu, in the same order as the sections on the page. `also` lists the
// smaller sections that belong to an item, so its link stays underlined while
// you read them: the client quote after the work, the tools after About.
export const nav = [
  { id: 'work', label: 'Work', also: ['kind-words'] },
  { id: 'why', label: 'Why me', also: [] },
  { id: 'process', label: 'Process', also: [] },
  { id: 'about', label: 'About', also: ['tools'] },
  { id: 'faq', label: 'FAQ', also: [] },
  { id: 'contact', label: 'Contact', also: [] },
] as const

export type NavId = (typeof nav)[number]['id']

// Every section the menu follows, in page order, and the menu item each belongs to.
export const navSections: readonly string[] = nav.flatMap((n) => [n.id, ...n.also])
export const navItemFor = (section: string | null): NavId | null =>
  nav.find((n) => n.id === section || (n.also as readonly string[]).includes(section ?? ''))?.id ?? null
