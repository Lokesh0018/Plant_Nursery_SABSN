# SABSN SEO implementation report

Date: 30 November 2026. Findings are in `SEO_AUDIT_REPORT.md`.

## Approach

The existing build-time SEO system was kept and extended. No new packages, no SSR framework, no visual redesign.

For static rendering, `seo/build-seo.js` writes each page's key content as plain HTML inside `#root`, using the
**same data and copy the React page renders**. `createRoot` replaces it when the app starts. Visitors without
JavaScript and crawlers read the same content, so it is not cloaking. The branch pages already worked this way, and
now every public page does.
Full `renderToString` prerendering was not used: the pages read `window` during render and use GSAP, and making them
hydrate safely would mean rewriting most components.

## Files

**Inspected:** `package.json`, `index.html`, `vite.config.js`, `seo/build-seo.js`, `src/main.jsx`, `src/Root.jsx`,
`src/App.jsx`, all of `src/data/`, `src/pages/*`, the home, layout and plant components, `public/robots.txt`,
`.htaccess`, `_redirects`, `_headers`, plus the live hosts (`curl`).

**Created**
- `src/data/categoryPages.js`: the copy for the eight category pages (title, description, H1, intro, related links, FAQs)
- `src/pages/CategoryPage.jsx`, `src/pages/CategoryPage.css`: the category page (reuses the branch page layout and the catalogue grid)
- `src/data/serviceText.js`: the service titles and text as plain data, so the build can read them
- `src/lib/analytics.js`, `.env.example`: GA4 and lead events, off until `VITE_GA4_ID` is set
- `src/components/shared/SocialIcons.jsx`: Instagram and LinkedIn icons
- `SEO_AUDIT_REPORT.md`, `SEO_IMPLEMENTATION_REPORT.md`, `SEO_VALIDATION_CHECKLIST.md`, `SEO_DEPLOYMENT_GUIDE.md`

**Modified**
- `index.html`: the `google-site-verification` meta tag (on every page)
- `public/.htaccess`: 301 from `www.sabsn.com` and `sabsn.shmtech.in` to `https://sabsn.com` (path and query kept);
  301 from `/plants/?category=<slug>` to `/plants/<slug>/`
- `public/_redirects`: the same category redirects, for Netlify-style hosts
- `public/robots.txt`, `src/data/site.js`: `https://sabsn.com` (already in the working tree). `site.js` also gains
  `BUSINESS.social` (Instagram) and `MANAGING_PARTNER` (LinkedIn)
- `seo/build-seo.js`: static content for every route; CollectionPage + ItemList (plants and category pages); 3-level
  BreadcrumbList; Person (About page); Organization `description` and `sameAs`
- `vite.config.js`: the static content goes into every route, home included
- `src/data/routes.js`: new home and branch titles and descriptions, a shorter Services title, the eight category routes
- `src/data/plantCatalogue.json`: 7 mis-encoded characters fixed
- `src/data/services.js`: builds `SERVICES` from `serviceText.js` (same output)
- `src/Root.jsx`: the `/plants/<slug>/` routes
- `src/components/layout/Navbar.jsx`: a `section` prop, so category pages highlight "Plants"
- `src/components/layout/Footer.jsx`, `src/pages/AboutPage.jsx`: Instagram and LinkedIn links
- `src/pages/LocationPage.jsx`, `src/components/home/CategoryModal.jsx`, `src/pages/PlantsPage.jsx` +
  `src/components/plants/IndoorPlants.{jsx,css}`: link to the category pages instead of the filter URLs
- `src/main.jsx`: calls `initAnalytics()` (does nothing without an ID)

## SEO improvements

- **One canonical host** in every canonical, `og:url`, JSON-LD `@id` and URL, the sitemap and `robots.txt`.
- **Static HTML on all 17 public URLs**, each with one H1, the intro copy, lists, FAQs, breadcrumb, site navigation
  and links to both branches (about 160 to 1,500 words per page).
- **Eight category pages**, `/plants/indoor-plants/` … `/plants/ground-cover-landscape-plants/`. Each has its own
  title, description and H1, the catalogue's plants (names, botanical names only where the catalogue gives a real
  name, descriptions), light, care and size facts, care tips, a WhatsApp and call call-to-action, related categories,
  links to both branches and Services, three FAQs, and CollectionPage, BreadcrumbList and FAQPage structured data.
  No prices, stock or invented botanical identities. Every list carries the "illustrative, confirm with the nursery"
  note.
- **Titles and descriptions:** home → `SABSN Plant Nursery | Kadiyam (Rajahmundry) & Visakhapatnam`. Branch pages →
  `Plant Nursery in Kadiyam Near Rajahmundry | SABSN` and `Plant Nursery in Madhurawada, Visakhapatnam | SABSN`.
  Every title is 46–63 characters and every description 135–161.
- **Social profiles:** Instagram `@_sabsn_nurseries_kadiyam` is in the footer, on the About page and as
  `Organization.sameAs`. Uppada Kumara Swamy's LinkedIn is in the footer, on the About page and in `Person.sameAs`
  (Person: Managing Partner, `worksFor` the Organization).
- **Search Console:** the verification meta tag is on every page.
- **Measurement (ready):** `phone_click`, `whatsapp_click`, `directions_click`, `email_click` and `enquiry_submit`,
  sent once `VITE_GA4_ID` is set.

## Build and validation results

- `npm run lint` (oxlint): clean. `npm run build`: succeeds with no warnings.
- A validation script over `dist/` found **0 problems**. It checked:
  - 17 sitemap URLs, all `https://sabsn.com/…/`, each with its own file
  - exactly 1 title, description, canonical (equal to its sitemap URL) and H1 per page
  - no duplicate titles or descriptions, and no `noindex` on public pages
  - all JSON-LD parses
  - no `shmtech` references
  - every internal link and image in the static HTML exists
  - `404.html` is noindex with no canonical
- Headless Edge rendering of the production preview: React replaces the static content on every page checked (one H1
  after mount). The category page renders the catalogue grid (9 cards on indoor plants). The footer and About page
  show the Instagram and LinkedIn links.
- Not checked:
  - Phone layout at 390 px: headless Edge renders wider than that, and the existing branch page shows the same
    cut-off, so it is a tool limit. Check on a real phone.
  - Live HTTP behaviour after deploy.
  - Rich Results Test.

## Remaining issues and owner actions

1. **Deploy** this build to `sabsn.com` (see `SEO_DEPLOYMENT_GUIDE.md`). The staging host also needs the redirect.
2. **Search Console:** verify the URL-prefix property `https://sabsn.com/` and submit `https://sabsn.com/sitemap.xml`.
   For a Domain property, add the TXT record
   `google-site-verification=iHP5WbNkWopOmBzmMDUeEx9T4KTz3tgK6p8ioybcPWQ` at the DNS host.
3. **GA4:** create a property and set `VITE_GA4_ID=G-…` in `.env.production`, then rebuild. Mark the lead events as
   key events. Add a consent notice if one is required.
4. **Confirm the business data:** the primary email, Kadiyam phone, coordinates and hours, and Visakhapatnam hours.
   Add them to `src/data/locations.js` and they flow into the pages and schema automatically.
5. **Confirm or remove** "We also export plants all over the world" (About page).
6. **Google Business Profiles** for both branches, with the same name, address and phone as the website.
7. More real branch photographs, especially Visakhapatnam.
8. A "Plants with Decorative Stands" page only once there are enough items to make it useful.
