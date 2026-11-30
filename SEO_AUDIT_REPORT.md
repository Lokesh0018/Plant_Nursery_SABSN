# SABSN SEO audit report

Audit date: 30 November 2026. Checked directly against the source in this repository and the live hosts with
`curl`. This re-checks the earlier `SABSN_SEO_Audit_and_Implementation_Plan.md`. Its findings were accurate,
and the additional findings are marked **new**.

## Hosting (verified)

- Production is on **Hostinger** (Apache / LiteSpeed; response header `platform: hostinger`). `public/.htaccess` is the
  active config. `_redirects` and `_headers` only apply to Netlify or Cloudflare Pages.
- `https://sabsn.com/` → 200. `http://` → 301 to `https://` (the host forces HTTPS).
- `https://www.sabsn.com/` → **200, the same build (same ETag)**: a duplicate host (**new**).
- `https://sabsn.shmtech.in/` → **200, an older build (25 Nov)**: a second duplicate host (**new**).
- Unknown paths → a real 404 (`ErrorDocument 404 /404.html`). `/plants` → 301 to `/plants/`.

## What was already right

- A central route registry (`src/data/routes.js`) and a build plugin (`vite.config.js` + `seo/build-seo.js`) that write
  a separate `index.html` for each route, with a unique title, meta description, canonical, Open Graph and Twitter
  tags, and robots `index, follow`.
- JSON-LD: Organization, WebSite and FAQPage on the home page. GardenStore, BreadcrumbList and FAQPage on both branch
  pages, with one `@id` per entity and the branch entities linked to the Organization.
- Branch facts come from one place (`src/data/locations.js`). Kadiyam's phone, hours and coordinates are left out
  rather than guessed.
- `404.html` is noindex and has no canonical. Trailing slashes are consistent. `/index.html` → `/`.
- Images: every `<img>` has `alt` (decorative ones use `alt=""` + `aria-hidden`), explicit width and height,
  `loading="lazy"` below the fold, `fetchPriority="high"` on the hero. AVIF and WebP are used, and fonts are
  self-hosted and preloaded.
- Each route is its own JS chunk, with vendor chunks split out (react, gsap) and the catalogue loaded lazily.

## Findings

### P0 Critical
1. **Wrong canonical host in production.** The live `https://sabsn.com/` declared
   `<link rel="canonical" href="https://sabsn.shmtech.in/">`. Every canonical, `og:url`, JSON-LD URL and the sitemap
   pointed to the staging host, and `robots.txt` advertised `https://sabsn.shmtech.in/sitemap.xml`.
   (`SITE_URL` in `src/data/site.js` and `public/robots.txt` had already been changed to `https://sabsn.com` in the
   working tree when this audit started, but that change was not deployed.)
2. **Three hosts serve indexable copies of the site** (apex, `www`, `sabsn.shmtech.in`), with no redirects between them (**new**).

### P1 High
3. **Most pages had an empty `#root` before JavaScript ran.** Only the two branch pages had static content. The home,
   plants, services, pots, gallery, about and contact pages returned no H1, text or links in the HTML response.
4. **No category landing pages.** The eight categories existed only as the `/plants/?category=<slug>` filter, which
   canonicalises to `/plants/`. They had no URL of their own, no H1 and no sitemap entry.
5. **Internal links pointed to filter URLs** (branch pages → `/plants/?category=`). The home page's plant category
   windows linked only to `/plants/` (**new**).

### P2 Medium
6. **Mis-encoded text in the catalogue** (**new**). Plant names were shown on the live site as `Zephyr Lily â€“ Pink`,
   `Iris â€“ White` and `Bismarck palm Â· …`: 7 occurrences in `src/data/plantCatalogue.json`.
7. **Some meta descriptions were too long** (home 196, branch pages 178–192 characters) and would be cut off in
   results. The Services title was 71 characters. The home title did not include "plant nursery".
8. **Business data needs confirming by the owner.** Two email spellings (`sabsnnursery@` in schema and pages,
   `sabsnursery@` alone in the footer chip). Kadiyam has no phone, coordinates or hours, and Visakhapatnam has no
   hours. The site shows "Open daily, 7 am – 6 pm" but the structured data correctly leaves hours out.
9. **Unverifiable claim** (**new**). The About page says "We also export plants all over the world". It is not
   repeated in the static HTML or schema. The owner should confirm it or remove it.
10. **A ninth catalogue group, "Plants with Decorative Stands" (2 items), has no landing page** (**new**). It was
    left out on purpose because two items would make a thin page.
11. **No social profiles were linked** (`sameAs`), so search engines had nothing to tie the business's own profiles to the site.

### P3 Low
12. No Google Analytics or Search Console tag in the code. No lead-event tracking (calls, WhatsApp, directions, enquiries).
13. `priority` in the sitemap is ignored by Google (harmless).
14. Branch photos: Visakhapatnam has one real photo and Kadiyam three. More real branch photos would help local pages.
15. Performance: the largest JS is react (68 kB gzip) and gsap (45 kB gzip), both cached long-term. No regressions
    found. Field data (CrUX/PSI) could not be measured from here.

## Prioritised recommendations

| Priority | Action | Status |
|---|---|---|
| P0 | Canonical host `https://sabsn.com` everywhere; 301 `www` and the staging host to the apex | Implemented (redirect needs deploy) |
| P1 | Static HTML for every public page | Implemented |
| P1 | Eight category landing pages + sitemap + internal links | Implemented |
| P2 | Fix the mis-encoded catalogue text, tighten metadata | Implemented |
| P2 | Structured data: CollectionPage/ItemList, 3-level breadcrumbs, Person, `sameAs` | Implemented |
| P2 | Confirm email, branch phone/hours/coordinates, the export claim | **Owner** |
| P3 | GA4 + lead events | Ready, off until the owner sets an ID |
| P3 | Search Console verification | Meta tag added; owner verifies |
