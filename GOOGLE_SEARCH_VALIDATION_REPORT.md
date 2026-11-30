# Google search validation report

Date: 30 November 2026, after the second deploy to https://sabsn.com.

## Build

- `npm run lint` (oxlint): clean.
- `npm run build`: succeeds.
- Validation script over `dist/`: **0 problems**. It checks:
  - one title, description, canonical and H1 per page
  - no duplicate titles or descriptions
  - JSON-LD parses
  - no `shmtech` references
  - internal links and images resolve
  - `404.html` is noindex

## Live site (`curl`)

| Check | Result |
|---|---|
| 17 public URLs | 200 |
| `/no-such-page/` | 404 |
| `/plants/fruit-plants` (no slash) | 301 → `/plants/fruit-plants/` |
| `/plants/?category=fruit-plants` | 301 → `/plants/fruit-plants/` |
| `/index.html` | 301 → `/` |
| `https://www.sabsn.com/…` | 301 → `https://sabsn.com/…` (path and query kept) |
| `http://sabsn.com/` | 301 → `https://sabsn.com/` |
| `http://www.sabsn.com/…` | 2 hops (host HTTPS, then `.htaccess`), acceptable |
| `robots.txt` | `Allow: /`, `Sitemap: https://sabsn.com/sitemap.xml` |
| `sitemap.xml` | 17 `https://sabsn.com/` URLs, 0 old-host URLs |
| Each page's HTML | canonical = own URL, 1 H1 in static HTML, JSON-LD valid, verification meta present, no noindex |
| Home `<title>` | `Sri Ayyappa Bala Sai Nursery (SABSN) \| Plant Nursery` |
| Home JSON-LD | Organization, WebSite (`alternateName` SABSN), WebPage, FAQPage |
| DNS TXT | `google-site-verification=iHP5…` returned by Google Public DNS |
| `https://sabsn.shmtech.in/` | **200, self-canonical, indexable: not fixed (other account)** |

## Not validated

- **Rich Results Test:** not run. The JSON-LD parses and uses schema.org types, but Google's validator was not run.
- **Rankings:** not claimed. Only the homepage is confirmed indexed (URL Inspection, below), and it does not show in
  live results yet.
- **PageSpeed Insights:** today's keyless API quota was used up.

## Search Console and Google Search, checked in the browser (30 Nov 2026, signed in as the property owner)

| Item | Result |
|---|---|
| Sitemap `https://sabsn.com/sitemap.xml` | Submitted, status **Success**, 17 pages discovered, last read 30 Nov |
| `https://sabsn.com/` | **URL is on Google: page is indexed.** Crawled 30 Nov 11:23 by Googlebot smartphone. User-declared canonical = Google-selected = `https://sabsn.com/`. Crawled before the second deploy, so **indexing was requested again** |
| `/plant-nursery-rajahmundry/` | Not indexed: "Discovered – currently not indexed" (via sitemap). **Indexing requested** |
| `/plant-nursery-visakhapatnam/` | Not indexed: "Discovered – currently not indexed". **Indexing requested** |
| `/plants/` | Not indexed: "URL is unknown to Google" (sitemap not yet attributed). **Indexing requested** |
| Google `site:sabsn.com` | No results yet. An indexed page can take hours to days to appear in results |
| Google `site:sabsn.shmtech.in` | No results: the staging host is not in Google's index (still redirect it to prevent this) |
| Google `"Sri Ayyappa Bala Sai Nursery"` | Shows Justdial (Visakhapatnam), Facebook `@gardencontractor`, a YouTube channel and **other businesses with the same name** in Berhampur (Odisha) and Belgaum (Karnataka). The AI Overview merges them. **No Google Maps pin for the Madhurawada nursery** |

### What this means

- The website side is now correct and Google has indexed the homepage. The remaining gap is the **entity**: Google
  cannot tell this business apart from the same-named nurseries in other states, and it has no Maps listing for it.
- The fastest fixes are off-site, and the owner needs to make them:
  1. **Google Business Profile** for both branches, with website = the branch page on sabsn.com.
  2. **Justdial (Visakhapatnam):** add `https://sabsn.com` and correct the hours. Justdial shows 8 AM – 8 PM, the
     website says 7 AM – 6 PM; one of them is wrong.
  3. **Facebook page and YouTube channel:** add `https://sabsn.com`. If they are the business's own, tell the developer
     so they can be added to `BUSINESS.social` (structured data `sameAs`).
