import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useEffect } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Section } from './components/Layout'
import { findCaseStudy, projectsHref } from './content/projects'
import { InquiryProvider } from './context/InquiryProvider'
import { scrollToTarget, startSmoothScroll } from './motion/motion'
import { CaseStudy } from './pages/CaseStudy'
import { Projects } from './pages/Projects'
import { About } from './sections/About'
import { ContactForm } from './sections/Contact'
import { Faq } from './sections/Faq'
import { Hero } from './sections/Hero'
import { Process } from './sections/Process'
import { Testimonials } from './sections/Testimonial'
import { Tools } from './sections/Tools'
import { Why } from './sections/Why'
import { Work } from './sections/Work'
import { color } from './theme/tokens'

// Three kinds of page: the home page, every project at /projects, and a case
// study at /work/<slug>.
const isProjects = window.location.pathname.replace(/\/$/, '') === projectsHref
const caseSlug = window.location.pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
const caseStudy = caseSlug ? findCaseStudy(decodeURIComponent(caseSlug)) : undefined

export default function App() {
  useEffect(() => {
    const stop = startSmoothScroll()
    // Arriving from a case study at /#contact or /#work: land on that section.
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) requestAnimationFrame(() => scrollToTarget(id, { immediate: true }))
    return stop
  }, [])

  return (
    <InquiryProvider>
      <Box id="top" />
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'fixed',
          top: 8,
          left: 8,
          zIndex: 1300,
          px: 4,
          py: 2,
          borderRadius: '999px',
          bgcolor: color.ink,
          color: color.ivory,
          fontWeight: 500,
          textDecoration: 'none',
          transform: 'translateY(-200%)',
          '&:focus-visible': { transform: 'none' },
        }}
      >
        Skip to content
      </Box>
      <Header />
      <Box component="main" id="main" tabIndex={-1} sx={{ outline: 'none' }}>
        {isProjects ? (
          <Projects />
        ) : caseStudy ? (
          <CaseStudy project={caseStudy} />
        ) : caseSlug ? (
          <NotFound />
        ) : (
          // Who I am and what I do, the proof, why hire me, how I work, more
          // about me and my tools, then how to reach me.
          <>
            <Hero />
            <Work />
            <Testimonials />
            <Why />
            <Process />
            <About />
            <Tools />
            <Faq />
            <ContactForm />
          </>
        )}
      </Box>
      <Footer />
    </InquiryProvider>
  )
}

function NotFound() {
  return (
    <Section labelledBy="missing-title" tone="ivory">
      <Typography id="missing-title" variant="h2" component="h1">
        This case study isn&rsquo;t here.
      </Typography>
      <Box component="a" href={projectsHref} sx={{ display: 'inline-block', mt: 6, color: color.accent, fontWeight: 500 }}>
        See all projects
      </Box>
    </Section>
  )
}
