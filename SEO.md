# SEO: audit, changes and plan

The brief: help people find this portfolio on Google when they search for Angeline Seveses, for a web designer or WordPress developer in the Philippines and, over time, for web design and WordPress development in general. Without changing the design, the voice or the real content. Nothing here can promise a ranking; it gives the site the best chance and a plan to keep improving it.

Live site: https://angelineseveses.netlify.app (set once as `site.url` in `src/content/site.ts`; every canonical address, sitemap entry and link preview is built from it, and nothing points at the old Vercel address).

## How the site is built (for SEO)

- React + Vite, not Next.js. Two kinds of page: the home page (`/`) and five case studies (`/work/<slug>`).
- At build time the `seo()` plugin in `vite.config.ts` writes each page's title, description, canonical address, link preview tags and structured data into its own HTML file, so Google reads them without running JavaScript. It also writes `sitemap.xml` and `robots.txt`.
- The page content itself (headings, text, images) is drawn by JavaScript. Google runs JavaScript and indexes it, but a little more slowly than plain HTML. See "Prerender the pages" below.
- Netlify serves `/work/<slug>.html` at `/work/<slug>` and redirects `/work/<slug>/` there; unknown pages get a real 404; the old `/work/new-media-services` redirects to the work section (`public/_redirects`).

## 1. Issues found

- The page's main heading (`h1`) was the statement "I make busy business websites feel simple.": no name, no role, no country. A name and role in the `h1` is one of the clearest signals for "Angeline Seveses" and "web designer / WordPress developer" searches.
- The Philippines and the years of experience appeared nowhere on the site or in its search details.
- The role said "UI/UX Designer & WordPress Developer"; the brief's title is "Web Designer & WordPress Developer", the words people search for.
- Case study titles said only "Case study", and every page shared the same link-preview picture.
- Structured data had Person, WebSite and FAQ on the home page only; case studies had no breadcrumb or project markup.
- The sitemap listed pages but no images, so Google Images had to find the screenshots by itself.
- Most still screenshots were JPGs (3.4 MB in all); the screenshots in the "See all websites" list had empty alt text.
- Found and left alone (already right): one canonical per page, no `noindex`, robots.txt open to all with the sitemap, Search Console verification file in place, trailing-slash and `.html` duplicates handled by Netlify and the canonical tag.

## 2. Changes made

**Home page**
- A small line above the headline, "Angeline Seveses, Web Designer & WordPress Developer in the Philippines", is now the page's `h1`. The big statement looks exactly the same, set as a paragraph.
- About, first sentence: "I'm a web designer and WordPress developer based in the Philippines, with 3+ years of experience designing and building websites." The rest of the paragraph is unchanged.
- New FAQ: "Where are you based?" "In the Philippines. I work remotely, with clients in Canada, the United States and the Netherlands." (From the client sites in the portfolio.)
- Role is now "Web Designer & WordPress Developer" (footer, title, structured data). Country and years live in `site.ts` (`country`, `countryCode`, `experience`), so one edit updates them everywhere.
- Title: "Angeline Seveses · Web Designer & WordPress Developer, Philippines". Description (153 characters): "Web designer and WordPress developer in the Philippines with 3+ years of experience: website design, Elementor and front-end builds. Open to remote work."

**Case studies**
- Titles: "<Client> · WordPress Website Case Study · Angeline Seveses" (the name is dropped when the title would run past ~65 characters; Google adds the site name itself).
- Descriptions: the project's own one-line summary plus "A web design and WordPress case study by Angeline Seveses."
- Each case study now shares its own desktop screenshot as the link-preview picture, with alt text.

**On every page**
- `robots` meta with `max-image-preview:large`, so Google can show large previews of the screenshots; `author`; `og:locale`; full X/Twitter card tags; link-preview picture size and alt text.
- Structured data in one connected block per page:
  - Home: WebSite (with "Angeline Seveses Portfolio" as an alternate name), ProfilePage, Person and FAQPage.
  - Case studies: BreadcrumbList (home → case study), CreativeWork for the client website (made by Angeline, with its screenshots), and Person.
  - Person: name, role, country (no street address), portrait, email, LinkedIn and Behance as `sameAs`, what she knows, and the services she offers. No ratings, reviews, awards or invented credentials.
- `sitemap.xml` now lists 30 images with their pages: the portrait and project screenshots on the home page, and each case study's laptop, phone, desktop and before shots.

**Images**
- 24 still screenshots converted to WebP: 3.4 MB → 1.5 MB, same sizes and framing. JPG copies of the five case study desktop shots are kept only for link previews.
- The portrait is served as a lossless WebP (210 KB → 102 KB, identical pixels).
- The "See all websites" list gives each screenshot alt text ("The Clean Space website homepage"). Purely decorative images (repeated logo band, cropped phone repeats) keep empty alt text on purpose, because their names are already read out.
- Existing behaviour kept: below-the-fold images lazy-load; the case study's laptop screenshot loads with high priority; every image has a width and height, so nothing jumps.

**Also**
- The no-JavaScript fallback text in `index.html` uses the new role, country and experience.
- README points here and lists where each search setting lives.

## 3. Existing content preserved

Unchanged: the hero statement and lead, the work section and every case study story, role, summary and quality-check table, all five testimonials word for word, Why hire me, Process, Tools, the second About paragraph, every existing FAQ answer, the contact section and footer copy (except the role line), the design, layout, animation and responsive behaviour.

Changed on purpose (all small, all listed above): the hero gained a name line, the first About sentence gained the country and years, "UI/UX designer" became "web designer" in that sentence and in the role, one FAQ was added, and alt text was added to the website list. If you'd rather keep "UI/UX Designer" in the role, change `role` in `site.ts`; everything follows.

## 4. Keyword plan

Each page aims at the searches it can honestly answer. The home page is not stuffed with all of them.

| Page | Main searches | Why |
| --- | --- | --- |
| Home | Angeline Seveses; Angeline Seveses portfolio / web designer / WordPress developer / UI/UX designer; web designer Philippines; WordPress developer Philippines; freelance web designer Philippines | It's the profile: name, role and country in the title, `h1`, About and structured data. |
| Case studies | "<client> website"; WordPress website design; WordPress website redesign (the four with before/after); Elementor website (1 Day Junk) | Real projects are the strongest proof; they also feed Google Images. |
| Future service pages (below) | web design, website design, business website design, responsive web design; WordPress development, WordPress website design; Elementor developer; landing page designer; website redesign, website maintenance services | Each needs its own page to compete. |
| Long term | web design, web designer, WordPress developer (no location) | Very competitive; reachable only with service pages, articles and links over time. |

## 5. Recommended next: service pages (needs your input first)

The site can take new pages the same way it has case studies: a route in `App.tsx`, the words in a content file, and one entry in the `seo()` plugin for the title, description, structured data and sitemap. I haven't written them, because each one needs real detail that only you have, and thin copy would do more harm than good.

| Page | Address | What it needs from you |
| --- | --- | --- |
| Web Design | `/services/web-design` | How you plan and design a site (the Process section is a start), which projects show it best, who it's for. |
| WordPress Development | `/services/wordpress-development` | What you build (themes, page builders, plugins you use), handover and training, the four WordPress case studies. |
| Elementor Development | `/services/elementor` | Which projects used Elementor (only 1 Day Junk says so today), what you do in it (templates, theme builder, speed). Skip this page if Elementor isn't a big part of your work. |
| Landing Page Design | `/services/landing-pages` | Real landing pages you've designed, even small ones. Without examples, fold it into Web Design. |
| Website Redesign & Maintenance | `/services/redesign-and-maintenance` | The before/after projects (Integra Built, America's Fence & Deck, J&A Fence, G&L Auto) and what your maintenance covers. |
| Work / Projects | `/work` | An index of all 13 websites with a line each; today they live in a dialog that Google can't see until it's opened. |

Each page gets: its own title and description, one `h1`, a few `h2`s, the relevant case studies linked, a Hire me button, a breadcrumb and Service structured data. Write the words with me, page by page; I'll build them.

## 6. Recommended: articles (months 2–6)

A small Resources section helps with the broader searches, but only if each article shows real experience. Start with the ones your projects can illustrate:

1. When Should a Business Redesign Its Website? (with the before/after shots)
2. WordPress Website Maintenance: What to Check Every Month
3. Landing Page Design Best Practices (with your own pages)
4. Common Website Design Mistakes (from what you fixed in the redesigns)
5. How to Make a WordPress Website Responsive
6. Elementor vs. Other WordPress Page Builders (Elementor and Oxygen, both in your tools)
7. How to Improve Website User Experience
8. WordPress Website Design: What Businesses Should Consider

One a month is plenty. Each links to the matching service page and case studies.

## 7. Prerender the pages (technical, later)

The headings, text and images are drawn by JavaScript after the page loads. Google handles this, but Bing, link-preview bots and AI search tools see much less. Rendering each page's HTML at build time would fix that. It's a bigger change: the animations and smooth scroll would need care so nothing flickers. Worth doing together with the service pages, which need new routes anyway.

## 8. Your manual tasks (accounts I can't reach)

- **Google Search Console** (already verified by the `google…html` file in `public/`):
  1. Open the property for `https://angelineseveses.netlify.app/`.
  2. Sitemaps → submit `sitemap.xml`.
  3. URL inspection → paste the home page, then each case study → Request indexing.
  4. Check back in a week: Pages (indexed / not indexed and why), Performance (queries, clicks, impressions, position; switch Search type to Image for Google Images).
- **Bing Webmaster Tools**: sign in, choose "Import from Google Search Console". It copies the site and sitemap.
- **Google Analytics 4**: create a property and send me the Measurement ID (`G-…`) if you want it; I'll add it. Analytics sets cookies, so consider a short consent notice for visitors from the EU.
- **LinkedIn**: put the portfolio link in Contact info and Featured, use the same headline ("Web Designer & WordPress Developer") and location (Philippines).
- **Behance**: add the portfolio link to the profile, and link each Behance project to its case study here.
- **Images on marjondoping.com**: the G&L Auto phone shot and New Media Services load from there. Copy them into `public/images/projects/` so the portfolio owns its images.
- **1 Day Junk**: swap the staging address for the live one once it launches, and confirm the role.
- **Custom domain** (optional, recommended): a domain such as angelineseveses.com looks more established and keeps your links if you ever leave Netlify. If you add one, set it as the primary domain in Netlify (the netlify.app address then redirects to it) and change `site.url`. Nothing about hosting or the domain was changed.
- **Résumé**: adding the PDF (`site.resume`) gives Google and recruiters another page about your experience.

Behance and LinkedIn can't be added to your Search Console: they're their own sites. Links from them to this one are what helps.

## 9. Building authority

- Link the portfolio from LinkedIn, Behance and any profile you keep, with the same name, title and country everywhere.
- Write fuller Behance case studies that link back to the matching page here.
- Ask clients and agencies you've worked with whether they'd mention or credit you (a "Website by Angeline Seveses" footer link, a line on their about page).
- Look for genuine portfolio features, design communities, interviews and Philippine freelancer directories.
- No paid links, link farms or automated link building: they can get the site penalised.

## 10. Checking it's working

- Search Console Performance after 4–8 weeks: impressions for "Angeline Seveses" first, then role and location searches.
- Pages with impressions but few clicks: improve their title and description.
- Pages close to page one (position 8–20): add content and internal links there first.
- Count enquiries that came from search, not just rankings.

## 11. Roadmap

**Now (done above):** technical foundation, home and case study metadata, structured data, image sitemap, WebP images.

**Within 30 days:** the Search Console and Bing steps above, LinkedIn and Behance links, analytics if wanted, self-hosted images.

**Months 2–3:** write and build the service pages (start with WordPress Development and Website Redesign & Maintenance, which have the most proof), a `/work` page, prerendering, the first two articles.

**Months 4–6:** an article a month, ask for mentions and features, review Search Console monthly, expand case studies that get impressions.

**Months 6–12:** improve pages approaching page one, update older content, look at international searches (US, Canada, Australia) where your clients are, consider the custom domain if not done.

**After 12 months:** keep service pages and case studies current, keep publishing what you learn, keep building real relationships and links, judge by enquiries.
