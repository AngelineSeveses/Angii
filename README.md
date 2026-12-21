# Angeline Seveses — portfolio

React 19 · TypeScript · MUI 9 · Vite. Motion: GSAP + ScrollTrigger, Lenis for smooth scrolling. Fonts: Geist and Inter (Google Fonts, SIL Open Font License). Icons: Phosphor, plus `simple-icons` for tool logos.

The previous version of the site is kept, unchanged, in [`old-version/`](old-version/). It has its own `package.json`; run it with `cd old-version && npm install && npm run dev`.

```bash
npm install
npm run dev
```

## How the site is organized

The home page answers a visitor's questions in the order they ask them:

1. **Hero** — inside the framed column: my round headshot (`site.headshot`, `public/images/headshot.jpg`) beside my name, role and country (the page's one `h1`), then the headline ("I make busy business websites feel simple.") in large Geist Light, dark with the last words in gray, what I do, Hire me (black) and See my work (white), and the client logos ruled off at the foot. On the right a colorful ring of orbit lines turns slowly (`src/components/HeroGraphic.tsx`, original, drawn in code; still with reduced motion). The words live in `hero` in `src/content/home.ts`.
2. **Selected work** — five case studies, each card near black with a hint of that client's brand color, the color itself glowing from behind the phone and above the laptop, and a fine grain over it (`mesh()` in `src/lib/brand.ts`). Their logo sits on a small plate, the kinds of work are tags, and the live homepage on a laptop and phone runs off the card's edge over a faint design grid. On a laptop or desktop they stack like a deck as you scroll: each card holds near the top and the next slides over it. On phones, short screens and with reduced motion turned on they are a plain list. The screenshots on the cards stand still (the scrolling preview of the whole page is on each case study). Then "See all projects", which opens the `/projects` page (`src/pages/Projects.tsx`) with two options: Web design & WordPress, with every website, and Graphic design, which says "Coming soon" until there are projects to show.
3. **Kind words** — five real quotes, one at a time and set large. On a wide screen all five people are listed beside the quote (photo, name and role); on smaller screens their faces sit in a row under it. Choosing a person shows their quote, previous and next buttons sit at the bottom, and on phones a swipe works too. Each quote's words darken one by one as it appears: the first as it scrolls into view, the others as soon as they are shown. Quotes are set in three sizes by length (up to 20 words, up to 45, longer), and the block is as tall as the longest quote, so the controls never move (`src/sections/Testimonial.tsx`, photos in `public/images/people/`). Hidden when there are no quotes.
4. **Why hire me** — the pitch on the brand blue: three reasons, each with a number (100+ projects completed, 2-in-1, the lowest accessibility score), then Hire me.
5. **How I work** — the four process steps and what each one produces.
6. **About** — my studio headshot (cropped to 4:5 from the top), two short paragraphs, Design / Build / Front-end / Maintain.
7. **Design & development tools** — one grid of gray logos with a line above it that fills in as you scroll. Names appear under the logos on hover, and are always shown on phones.
8. **FAQ** — the FAQ from the first version, in its centered layout: the questions from v1, plus "Are you open to part-time roles?" at the top while `availability.open` is true (`src/content/faqs.ts`, `src/sections/Faq.tsx`). The questions are also written into the home page as FAQ structured data.
9. **Contact** — the form from the first version: "Let's make your website work better.", then name, email, company, what you need (chips), a message and a timeline.

Every "Hire me" button opens the contact form with "A part-time role" already picked.

Each case study (`/work/<slug>`) has two layers: **At a glance** at the top (client, my role, tools, result, live site) for someone with a minute, then the full story (problem → what I did → before and after → phones and desktops → quality checks → result) for someone who wants the detail.

Writing rule: a heading says the point, and at most two sentences follow.

## Where things live

| What | File |
| --- | --- |
| Name, role, country, years of experience, tagline, email, social links, résumé, portrait, testimonials | `src/content/site.ts` |
| Search titles and descriptions (`homeMeta`, `caseStudyMeta`) | `src/content/site.ts` |
| Link previews, structured data (Person, WebSite, ProfilePage, FAQ, case study breadcrumbs and project), sitemap with images, robots.txt: all written at build time | `seo()` in `vite.config.ts` |
| SEO audit, keyword plan, manual tasks and roadmap | `SEO.md` |
| Availability: badge text, roles, hours, where, freelance (set `open: false` to hide it all) | `availability` in `src/content/site.ts` |
| "Why hire me" numbers (the project count is typed in; the accessibility score is worked out from `projects.ts`) | `why` in `src/content/home.ts` |
| Every word on the home page (hero, work, process, about, tools, contact) | `src/content/home.ts` |
| Projects: summary, role, tools, story, screenshots, scores, optional result / quote / "what I'd do next" | `src/content/projects.ts` |
| Brand colors, font, easing | `src/theme/tokens.ts` |
| Type scale and MUI overrides | `src/theme/theme.ts` |
| Section, heading and eyebrow building blocks | `src/components/Layout.tsx` |
| Header, menu and reading progress line | `src/components/Header.tsx` |
| Menu links (Work, Why me, Process, About, FAQ, Contact) and the smaller sections each one covers, so the right link is underlined while you read | `nav` in `src/content/site.ts` |
| Home page sections | `src/sections/` (`Hero`, `Work`, `Why`, `Process`, `About`, `Tools`, `Contact`) |
| Stacking project cards (sticky cards, scroll-scrubbed step back) | `src/sections/Work.tsx` |
| Client logo band under the hero (any project with a `logo`) | `src/components/ClientLogos.tsx` |
| "Open to part-time roles" badge and green dot | `src/components/Availability.tsx` |
| Tools grid, its logos and the letter marks for Photoshop, Illustrator and Canva | `src/sections/Tools.tsx` |
| FAQ questions and answers | `src/content/faqs.ts` |
| Case study page | `src/pages/CaseStudy.tsx` |
| Quality checks table on case studies | `src/components/PageSpeed.tsx` |
| Before/after slider | `src/components/BeforeAfter.tsx` |
| Laptop and phone preview on case studies | `src/components/DeviceShowcase.tsx` |
| Logo mark (also `public/favicon.svg`, `public/logo.svg`) | `src/components/Logo.tsx` |
| Footer (black: big email, waving doodle, link columns) | `src/components/Footer.tsx`, `src/components/WaveDoodle.tsx` |
| Contact form sending | `src/lib/submitInquiry.ts` |
| Photo in About and the hero (`site.portrait`, `site.headshot`) | `public/images/headshot.jpg`; the older blue halftone is `portrait.webp`, made by `scripts/halftone-portrait.swift` |

## Brand

- **Fonts:** Geist (Light 300) for headings and Inter (300 to 600) for text, both from Google Fonts under the SIL Open Font License.
- **Colors:** near-white `#FAFAF9` background framed by hairlines (down both sides of the content on a computer, across the page between sections), white `#FFFFFF` cards, ink `#0E0E0E` text and every button, a black footer, and one blue accent `#2B3AF7` kept for small marks (links, the active nav line, step numbers). Gray text is `#62625E`, which passes WCAG AA (4.5:1) on every light background used.
- Blue is the only accent. Keep it for things you can click and for a few highlighted words. The project cards are the one exception: each glows in its client's brand color, so the work stands apart from the page around it.
- **Type scale:** seven styles, every line height on a 4px grid except the hero headline, which grows with the screen (44px to 96px, line height 1.05). Display headings get about 1.1 to 1.2 line height so descenders (y, p, g) never touch the next line: section 52/60, card title 28/36, small title 20/28, lead 20/30, body 16/24, small 14/20 (desktop sizes; see `src/theme/theme.ts`). Don't add one-off font sizes in components; pick a variant.
- **Layout:** one 1240px column (100px margins on a 1440px screen) and one 12-column grid with a 24px gutter (`grid12` in `tokens.ts`). Section headings put the title on the left half and the lead from the middle line; About, Contact, the work grid and the case study chapters use the same line.
- **Spacing:** `space` in `tokens.ts`: 24px gutter, 32px inside cards, 120px around sections, 64px under a section heading (smaller on phones). Two corner sizes: `radius.card` (24px) and `radius.tile` (12px).

## Before launch

- **Testimonials.** The five quotes live in `testimonials` in `site.ts`, in the order they show; the first is the one people see before pressing next. To add one, give it `quote`, `name`, `role` and a `photo` (a small square picture in `public/images/people/`; without one the initials show). Only use real words, with the person's permission. In Francis's quote three typing slips were fixed ("possess" → "possesses", "runs of ideas" → "runs out of ideas", "gets the done job" → "gets the job done"); put the original back if you'd rather quote it exactly.
- **Photo.** About and the hero use `public/images/headshot.jpg` (400 × 400). For a sharper About photo, replace it with a larger square headshot (800 × 800 or more) under the same name. The older blue halftone version (`public/images/portrait.png`) is made from a photo with `swift scripts/halftone-portrait.swift <photo> public/images/portrait.png <left> <top> <width>`, which runs on any Mac with nothing to install. It cuts the person out, levels the head, sets them on a plain backdrop and prints them as blue halftone dots. The three numbers are the crop in the photo's pixels (head and shoulders, 4:5). To use a new photo, a front-facing head-and-shoulders shot in a collared top or blazer works best. The site shows `portrait.webp`, a lossless copy at half the size: after making a new PNG, run `cwebp -lossless public/images/portrait.png -o public/images/portrait.webp` (`brew install webp` once). To use it again, set `site.portrait` to `'/images/portrait.webp'`; set it to `''` to show the logo mark on a blue tile instead.
- **Résumé.** Put the PDF in `public/` and set `site.resume` (e.g. `'/angeline-seveses-resume.pdf'`). A "Résumé (PDF)" button then appears in the hero, About and footer.
- **Results and quotes.** Each project in `projects.ts` can take `outcome` (a measurable result), `quote` (a client's words) and `nextTime` (what you would improve). They only show when filled, so add real ones; don't invent numbers. Quotes about you in general go in `testimonials` in `site.ts`; they show one at a time after the work.
- **Card colors.** Each featured project in `projects.ts` has a `brand` color, picked from the client's live site. Change it there; the card's dark background and glows are made from it. A logo drawn on its own black background (1 Day Junk) is marked `onDark`: it sits on a black plate on its card and is left out of the gray logo band under the hero.
- **Tools.** Edit the list in `tools` in `src/content/home.ts`; the order there is the order on the page. A new name gets its logo from `brands` in `src/sections/Tools.tsx` (any icon in `simple-icons`); without one it shows its first two letters.
- **When you find a role.** Set `availability.open` to `false` in `site.ts`; the badge, the availability list and the part-time lines disappear.
- **Contact form.** Inquiries go to Netlify Forms. The form is the one from the first version: `name`, `email`, `company` (optional), `needs` (one or more of the chips, from `needs` in `src/content/home.ts`), `message` and `timeline` (optional). The budget field from v1 is left out. Hire me buttons scroll to the form without picking a chip. Netlify finds the form through the hidden copy in `index.html`, so keep it in step with `src/lib/submitInquiry.ts`. In the Netlify dashboard: **Forms → Enable form detection** (then redeploy) and **Forms → Submission notifications** for email alerts. Locally the form shows its error message, because it only sends on Netlify.
- **Case study pages.** The build writes a real HTML file for each `/work/<slug>`, so they work on any static host. `vercel.json` also has the single-page-app fallback for Vercel.
- **Screenshots.** The full-length laptop and phone captures on the project cards are made with `node scripts/capture-screens.mjs <url> public/images/projects <key>` (needs Google Chrome); rerun it when a site changes. Add `--still` for only the first screen, which is what the All projects page shows. The still screenshots (`-desktop`, `-mobile`, `-before`) are WebP; the five case studies also keep a JPG of their desktop shot, used as the link-preview picture when a case study is shared (`shareImage` in `projects.ts`).
- **Quality check scores** come from Google PageSpeed Insights (accessibility, best practices, SEO). Loading speed is left to the linked full report, because it also depends on the client's hosting and plugins. Rerun the reports and update the numbers when you refresh the portfolio.
- **1 Day Junk** is the first case study and points at a staging address (`1dayjunk.brinkunlimited.website`). Before launch: swap in the production URL and new screenshots, and check the story says exactly what you did. It has no PageSpeed scores yet, so its Quality checks chapter is hidden and "Why hire me" counts four tested sites; add `pageSpeed` once the live site is up.
- **Froggy Fence** shows without a link because froggyfence.com wasn't loading on December 20, 2026. Once it is back, delete its `offline: true` line in `projects.ts`.
- **New Media Services** moved from the case studies to the All projects page. Its full write-up, with the before/after images, is still in `old-version/src/content/projects.ts` if you want it back. Old links to `/work/new-media-services` redirect to the work section on Netlify (`public/_redirects`).
- **Draft values.** Anything in `projects.ts` written in [brackets] shows with a dashed brass outline on the home page and the case study, so it can't slip out unconfirmed.
- **Unused images.** `public/images/showcase/` belonged to the old hero and is no longer used; delete it if you don't need it.
- **Search.** See `SEO.md` for what was done, what still needs your accounts (Google Analytics, Bing) and the plan for service pages and articles. If the site moves to its own domain, change `site.url` in `site.ts` and every canonical address, sitemap entry and link preview follows.
