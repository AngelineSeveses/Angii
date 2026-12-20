export const site = {
  name: 'Angeline Seveses',
  firstName: 'Angeline',
  role: 'Web Designer & WordPress Developer',
  // Where I work from and for how long, said in the hero, About, the FAQ and
  // what Google reads. countryCode is the two-letter ISO code.
  country: 'Philippines',
  countryCode: 'PH',
  experience: '3+ years',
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
  // made from a photo with scripts/halftone-portrait.swift (which writes
  // portrait.png) and saved as a lossless WebP, half the size with the same
  // pixels. Leave it empty to show the "a" mark on a blue tile instead.
  portrait: '/images/portrait.webp' as string,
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

// Quotes from clients, managers and teammates, shown large right after the
// work one at a time, in this order, with previous and next. Use real quotes
// only, with the person's permission. photo is a small square picture in
// public/images/people/ (160 × 160 is plenty); without one the initials show.
//
// placeholder: true marks a stand-in for trying out the layout. It shows on
// your computer (npm run dev) with a "Placeholder" label, and never on the
// live site.
export type Testimonial = { quote: string; name: string; role: string; photo?: string; placeholder?: boolean }
export const testimonials: Testimonial[] = [
  {
    quote: 'Angeline always does a great job! Her designs are clean, professional, and exactly what we’re looking for. The clients love her work, and it’s always great working with her!',
    name: 'Ashton Sanders',
    role: 'Secure Line Marketing',
    photo: '/images/people/ashton.jpg',
  },
  {
    quote:
      'Angeline is a talented and dedicated Web Designer and WordPress Developer with a great eye for detail and design. She consistently delivers clean, user-friendly websites while demonstrating creativity, initiative, and a willingness to learn. Her ability to turn ideas into functional and visually appealing digital experiences makes her a valuable part of any team.',
    name: 'Marjon Doping',
    role: 'Former Design Manager, New Media Services',
    photo: '/images/people/marjon.jpg',
  },
  {
    quote: 'Hey Angie, looks very clean! Thank you so much! All because of you 🫶',
    name: 'Jesse van der Sluis',
    role: 'Co-founder, Digitale Timmerman · Marketing and findability',
    photo: '/images/people/jesse.jpg',
  },
  {
    quote:
      'I’ve had the pleasure of working with Angie, and I truly admire her work. Her designs are always clean and informative, beautiful yet professional. I have so much respect for her, both for her craft and her, as a person. I’ve seen how much she’s grown in her design skills, and I know she’ll only continue to grow even more over time.',
    name: 'Moesha King',
    role: 'Graphic/Web Designer & Content Creator, Rogers Hollow Consulting',
    photo: '/images/people/moesha.jpg',
  },
  {
    quote:
      'Angeline is such an awesome and talented person to work with! With such an exceptional and creative mind she possesses in design, she never runs out of ideas and gets the job done quickly. I learned a lot from working with her!',
    name: 'Francis Joshua Collado',
    role: 'Front-end Developer, Rogers Hollow Consulting',
    photo: '/images/people/francis.jpg',
  },
]


// What Google and link previews show for each page. vite.config.ts writes it into
// the page's HTML at build time, so crawlers read it without running JavaScript.
// Google cuts titles at about 60 characters and descriptions at about 155.
export const homeMeta = {
  title: `${site.name} · ${site.role}, ${site.country}`,
  description: `Web designer and WordPress developer in the ${site.country} with ${site.experience} of experience: website design, Elementor and front-end builds. Open to remote work.`,
}

export const projectsMeta = {
  title: `All Projects · Web Design & WordPress · ${site.name}`,
  description: `Client websites by ${site.name}, a web designer and WordPress developer in the ${site.country}: construction, fencing, cleaning, towing and more.`,
}

// Case study titles end with my name when it fits in about 65 characters;
// for longer project names Google adds the site name itself.
// WordPress is named only where it was part of my role.
export const caseStudyMeta = (project: { name: string; summary: string; role: string }) => {
  const wordpress = project.role.includes('WordPress')
  const title = `${project.name} · ${wordpress ? 'WordPress Website' : 'Web Design'} Case Study`
  return {
    title: title.length + site.name.length + 3 <= 65 ? `${title} · ${site.name}` : title,
    description: `${project.summary} A web design${wordpress ? ' and WordPress' : ''} case study by ${site.name}.`,
  }
}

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
