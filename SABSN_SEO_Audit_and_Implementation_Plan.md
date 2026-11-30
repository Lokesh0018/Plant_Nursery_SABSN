# SABSN SEO audit and implementation plan
Audit date: 30 November 2026
Repository: https://github.com/Lokesh0018/Plant_Nursery_SABSN
Production domain requested: https://sabsn.com/

## Executive finding

The repository already contains a substantial build-time SEO system. It is not a blank-slate SEO project. The highest-risk defect found is that the canonical site origin is configured as `https://sabsn.com`, and `public/robots.txt` advertises a sitemap on that same staging/subdomain host. If `sabsn.com` is the intended canonical domain, Google may be instructed to index the wrong host.

The second major weakness is incomplete static page content. The Vite SEO plugin creates route-specific HTML files and metadata for all configured routes, but only the two location routes receive a plain-HTML content shell inside `#root`. The homepage, plants, services, about, gallery, pots and contact routes start with an empty root and depend on React rendering. Google can render JavaScript, but rendering is a separate crawl stage and other crawlers may not execute the app consistently. Static rendering or prerendering is the safer architecture for a marketing site.

## Repository audit

### Confirmed strengths

- React 19 + Vite 8 project with a custom `seo-pages` Vite build plugin.
- `src/data/routes.js` is the central route metadata source and currently defines nine canonical routes.
- The build plugin emits a separate `index.html` for each configured route, plus `404.html` and `sitemap.xml`.
- Each configured route has a title and meta description.
- Canonical, Open Graph, Twitter card metadata and JSON-LD are generated at build time.
- The two branch pages have location-specific copy, breadcrumbs, LocalBusiness (`GardenStore`) structured data and FAQ data.
- `public/robots.txt` exists and allows crawling.
- `.htaccess`, `_redirects` and `_headers` already cover trailing-slash redirects, 404 handling and cache headers.
- The plant catalogue has eight categories and plant names / botanical names / descriptive fields.
- Location facts are centralized in `src/data/locations.js`; unverified Kadiyam coordinates, branch phone and branch opening hours are intentionally not fabricated.

### Critical findings

1. **Wrong canonical origin**
   - `src/data/site.js`: `SITE_URL = 'https://sabsn.com'`.
   - `public/robots.txt`: sitemap points to `https://sabsn.com/sitemap.xml`.
   - This must be changed together to `https://sabsn.com` if that is the confirmed production domain.
   - Before deployment, confirm that the apex domain resolves, HTTPS works, and the old host 301-redirects to the new canonical host. Do not leave both hosts serving indexable duplicates.

2. **Most routes are not statically populated**
   - `vite.config.js` creates route-specific HTML files for all `ROUTES`.
   - Only `route.location` pages call `locationShell(route)` and inject readable HTML into `#root`.
   - Other pages have an empty `<div id="root"></div>` until React executes.
   - Recommended: prerender the homepage and every public marketing route, not only the location pages. Verify the delivered HTML with `curl` and Google Search Console URL Inspection.

3. **No dedicated plant-category landing pages**
   - The eight plant categories are represented in the catalogue and category modal data.
   - Location pages link to `/plants/?category=<slug>`, but those filtered views are not separate canonical URLs in `ROUTES` or the sitemap.
   - Build dedicated, useful category URLs such as `/plants/indoor-plants/` and `/plants/fruit-plants/` with unique titles, H1s, copy, FAQs and internal links. Keep catalogue filter URLs canonicalized to the matching category page or otherwise prevent duplicate thin URLs.

4. **Client-rendered route content**
   - `src/Root.jsx` selects React pages by pathname.
   - The existing build-time metadata helps, but the actual page body for most routes is client-rendered.
   - Prefer prerendering/SSG for this static business website. Do not use crawler-specific cloaking or dynamic rendering as a workaround.

5. **Business data requires validation**
   - `src/data/site.js` contains two phone numbers and two email spellings (`sabsnnursery@gmail.com` and `sabsnursery@gmail.com`). Confirm which email is monitored and use one consistent primary address across site, schema and business profiles.
   - Kadiyam branch telephone, opening hours and coordinates are null; keep them absent until verified.
   - The Visakhapatnam branch has a coordinate pin and phone, but branch opening hours are still null.
   - Confirm whether the domain `sabsn.com` is the live canonical host before changing structured data and sitemap host.

6. **Sitemap coverage is limited to the nine routes**
   - The sitemap is generated from `ROUTES`.
   - Category pages, plant-care articles and other editorial resources do not exist as distinct URLs in the current route list.
   - Add each useful indexable landing page to the route registry. Do not include query-string filters, modal states or duplicate URLs.

7. **No visible evidence yet of Search Console / analytics integration**
   - The repository audit did not establish whether Search Console ownership, GA4, conversion events or Business Profile management are already configured externally.
   - Verify in the relevant Google accounts rather than adding duplicate tags blindly.

## Recommended implementation sequence

### P0 — Canonical domain and indexation safety
- Set `SITE_URL` to `https://sabsn.com` (after domain confirmation).
- Update `public/robots.txt` sitemap URL to `https://sabsn.com/sitemap.xml`.
- Configure a single permanent 301 from `sabsn.com` to `sabsn.com`, preserving paths and query strings where appropriate.
- Ensure HTTPS and one hostname variant (www or apex) are canonical.
- Verify `https://sabsn.com/robots.txt`, `/sitemap.xml`, `/` and both location URLs return 200.
- Check no accidental `noindex` is present on public pages.

### P1 — Static rendering and page architecture
- Prerender all public routes at build time so each route's HTML response contains its H1, primary copy, key links and relevant structured data.
- Keep React hydration for interactions and animations.
- Preserve the existing static location shells or replace them with a consistent prerender pipeline.
- Add genuine 404 responses at the host level; do not serve a 200 homepage for unknown URLs.

### P1 — Category landing pages
Create eight distinct pages:
- `/plants/indoor-plants/`
- `/plants/outdoor-plants/`
- `/plants/flowering-plants/`
- `/plants/ornamental-topiary-plants/`
- `/plants/avenue-shade-trees/`
- `/plants/fruit-plants/`
- `/plants/native-forest-trees/`
- `/plants/ground-cover-landscape-plants/`

Each page should contain:
- Unique title, meta description, canonical, H1 and introductory copy.
- Useful plant examples drawn from the catalogue, with availability caveats.
- Care / placement guidance only where accurate.
- A visible path to enquire about stock and bulk orders.
- Internal links to both branch pages and relevant service pages.
- A small FAQ section only when the answers add genuine value.

### P2 — Structured data
- Keep `Organization` and `WebSite` at the root.
- Keep one `GardenStore` entity per actual physical branch, with unique `@id`, exact NAP, verified coordinates and hours only.
- Use `BreadcrumbList` for internal landing pages.
- Use `CollectionPage` / `ItemList` only where the visible page really presents a collection.
- Do not use `Product` markup for illustrative catalogue entries or imply live stock/prices when those are not available.
- FAQ structured data can help machines understand content, but do not promise FAQ rich results; Google limits FAQ rich-result visibility.

### P2 — On-page content and local SEO
- Write distinct Kadiyam/Rajahmundry and Madhurawada/Visakhapatnam copy. Avoid city-name swapping.
- Make NAP consistent across website, Google Business Profiles and reputable directories.
- Add actual branch photographs, captions, alt text, directions and branch-specific contact details.
- Add service pages only where there is enough original detail to satisfy a real customer query.
- Publish helpful plant-care content grounded in local climate, light, watering and soil requirements.

### P3 — Performance and measurement
- Run Lighthouse / PageSpeed Insights on mobile for homepage, category and location pages.
- Track LCP, INP and CLS; prioritize hero image payload, JS chunking, font loading and layout stability.
- Add GA4 events for phone clicks, WhatsApp clicks, directions clicks and enquiry submissions.
- In Search Console monitor indexing, sitemap processing, queries, CTR and page-level performance.
- Compare leads and enquiries, not just impressions.

## Metadata recommendations

Use page-specific metadata, not one title copied across the site.

Homepage:
- Title: `SABSN | Plant Nursery in Kadiyam & Visakhapatnam`
- Description: `Explore indoor, outdoor, flowering, fruit and ornamental plants at SABSN. Visit our nurseries in Kadiyam near Rajahmundry and Madhurawada, Visakhapatnam. Ask about bulk orders and landscaping.`

Location pages:
- Kadiyam title: `Plant Nursery in Kadiyam Near Rajahmundry | SABSN`
- Visakhapatnam title: `Plant Nursery in Madhurawada, Visakhapatnam | SABSN`

Do not publish unverified claims such as all-India delivery, guaranteed availability, exact plant counts or branch hours unless the business can substantiate them.

## Validation checklist after deployment

- `curl -I https://sabsn.com/` returns 200 over HTTPS.
- `curl -I https://sabsn.com/plant-nursery-rajahmundry/` returns 200.
- `curl -I https://sabsn.com/plant-nursery-visakhapatnam/` returns 200.
- Old host redirects with one 301 to the matching new-host URL.
- `robots.txt` points to the production sitemap.
- Sitemap contains only canonical, indexable, 200 URLs.
- View-source HTML for each important route contains its unique title, description, canonical, H1 and meaningful page text.
- Rich Results Test / Schema Markup Validator reports no malformed JSON-LD.
- Search Console URL Inspection shows the expected rendered HTML and canonical.
- Unknown paths return a real 404 status.

## What could not be verified

- The live `https://sabsn.com` website could not be retrieved by the audit browser, so live HTTP status, redirect chain, rendered content, robots and sitemap were not independently verified.
- No Search Console, Analytics or Google Business Profile account data was available in this audit.
- The GitHub integration rejected branch creation with HTTP 403 (`Resource not accessible by integration`). No repository files were changed or committed. The companion patch contains the safe, directly verified canonical-host correction; the remaining work requires a writable GitHub connection or applying changes locally.
