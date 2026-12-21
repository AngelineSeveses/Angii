import { featuredProjects } from './projects'
import { site } from './site'

// All the words on the home page, in one place, in the order they appear.
// Rule of thumb: a heading says the point, and at most two sentences follow.

export const hero = {
  // Words set in gray after the dark opening, matched without punctuation.
  // A point of view, not a job title: the name line above it (the page's h1,
  // built from site.ts) already says who I am, the role and where.
  title: 'I make busy business websites feel simple.',
  accent: ['feel', 'simple'],
  lead: 'I plan how a website is organized, design the screens in Figma and build them myself, in WordPress or in React, so visitors quickly see what a business offers and what to do next.',
}

export const work = {
  title: 'Selected work',
  lead: 'Five client websites. Each case study shows the problem, what I did and how the site works now.',
}

// The page with every project, at /projects.
export const projectsPage = {
  title: 'All projects',
  lead: 'Websites for construction, fencing, cleaning, logistics, towing and other businesses. Open a case study, or visit the live site.',
  web: 'Web design & WordPress',
  graphic: 'Graphic design',
  // Shown under Graphic design until there are projects to put there.
  soon: {
    title: 'Coming soon',
    text: 'I’m getting my graphic design projects ready to share. Until then, have a look at the websites.',
  },
}

// The lowest Google PageSpeed accessibility score across the case study sites
// that have been tested, phone and desktop. Worked out from projects.ts, so it
// stays true when scores are added or refreshed.
const tested = featuredProjects.filter((p) => p.pageSpeed)
const lowestAccessibility = Math.min(...tested.flatMap((p) => [p.pageSpeed!.mobile.accessibility, p.pageSpeed!.desktop.accessibility]))
const testedCount = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][tested.length] ?? String(tested.length)

// The sales pitch, right after the work: three reasons, each with a number.
// The project count is yours to keep up to date; the accessibility score is
// worked out from the case studies, so it stays true.
export const why = {
  title: 'Why hire me',
  lead: 'A designer and a developer in one hire, with live client websites to show for it.',
  points: [
    {
      stat: '100+',
      label: 'projects completed',
      body: 'Built for real businesses in outsourcing, construction, fencing, cleaning, logistics, towing and more.',
    },
    {
      stat: '2-in-1',
      label: 'designer and developer',
      body: 'I design the screens in Figma and build them in WordPress myself, so nothing gets lost between the design and the live site.',
    },
    {
      stat: `${lowestAccessibility}+`,
      label: 'accessibility score',
      body: `${testedCount} case study sites tested on Google PageSpeed all score ${lowestAccessibility} or higher out of 100 for accessibility, on phones and desktops.`,
    },
  ],
}

// The same four steps run through every project, from the first call to launch.
export const process = {
  title: 'How I work',
  lead: 'Every project follows the same four steps, so nothing important gets skipped.',
  steps: [
    {
      title: 'Understand',
      body: 'Learn about the business, who visits the site and what they need to do there.',
      output: 'Goals, audience and a review of the current site',
    },
    {
      title: 'Structure',
      body: 'Plan the pages and content so the most important things are easy to find.',
      output: 'Page plan, content structure and wireframes',
    },
    {
      title: 'Design & build',
      body: 'Design the screens in Figma, then build them as a responsive WordPress site.',
      output: 'Figma designs and the working website',
    },
    {
      title: 'Test & refine',
      body: 'Check every page on phones and desktops, and fix anything that gets in the way.',
      output: 'A checked site, handed over with next steps',
    },
  ],
  // A case study where the whole process shows.
  exampleSlug: '1-day-junk',
}

export const about = {
  title: "Hi, I'm Angeline.",
  paragraphs: [
    `I'm a web designer and WordPress developer based in the ${site.country}, with ${site.experience} of experience designing and building websites. I like websites that are simple to use: visitors understand what a business offers and always know what to do next.`,
    'I work across the whole project, from planning the structure and designing in Figma to building in WordPress and looking after the site once it is live. I also take on front-end development projects, building responsive interfaces in HTML, CSS, JavaScript and React.',
  ],
  services: [
    { title: 'Design', body: 'UX planning, wireframes and UI design in Figma.' },
    { title: 'Build', body: 'Responsive WordPress and Elementor websites.' },
    { title: 'Front-end', body: 'Interfaces coded in HTML, CSS, JavaScript and React.' },
    { title: 'Maintain', body: 'Updates, fixes and improvements after launch.' },
  ],
}

// Grouped by what each tool is for, so a visitor who doesn't know the logos can
// still read the list. Icons live in src/sections/Tools.tsx; a name without an
// icon there shows its first two letters instead.
// One grid of logos, in this order. Names are shown under each logo on touch
// screens and on hover, and are always read out by screen readers. A logo
// comes from \`brands\` in src/sections/Tools.tsx; a name without one shows
// as a letter mark.
export const tools = {
  title: 'Design & development tools',
  lead: 'What I use to plan, design and build websites, from the first sketch to launch.',
  items: [
    'HTML',
    'CSS',
    'JavaScript',
    'Bootstrap',
    'Node.js',
    'React',
    'Vite',
    'VS Code',
    'Tailwind CSS',
    'MUI',
    'Git',
    'WordPress',
    'PHP',
    'Firebase',
    'Elementor',
    'Figma',
    'Photoshop',
    'Illustrator',
    'Canva',
    'Oxygen Builder',
  ],
}

// "What do you need?" on the contact form, from the first version of the site.
export const needs = ['Website Design', 'WordPress Development', 'Front-end Development', 'Website Maintenance', 'Not sure yet'] as const
export type Need = (typeof needs)[number]
