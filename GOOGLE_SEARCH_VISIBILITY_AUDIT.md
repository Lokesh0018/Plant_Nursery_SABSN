# Google search visibility audit: sabsn.com

Date: 30 November 2026. Checked against the source code and against the live site (`curl` and Hostinger DNS/API).
Google's index itself was **not** checked: no browser session with Search Console was available to this audit
(see `GOOGLE_SEARCH_CONSOLE_ACTIONS.md`).

## Why the site does not appear for "SABSN" / "Sri Ayyappa Bala Sai Nursery" yet

The main reasons are timing and history, not a blocking defect on the live site:

1. **The domain is brand new to Google.** The `sabsn.com` website was created on Hostinger on 30 Nov 2026 05:08 UTC,
   and the Search Console Domain property was verified the same day. "URL was added to a priority crawl queue" means
   Google will crawl the page, not that it is indexed. For a new domain, crawling, indexing and showing in results
   usually take from a few days to a few weeks.
2. **Until today the live site told Google to index a different host.** Before the 30 Nov deploy, every page on
   `https://sabsn.com/` declared `<link rel="canonical" href="https://sabsn.shmtech.in/…">`, the sitemap listed
   `sabsn.shmtech.in` URLs, and `robots.txt` pointed to `https://sabsn.shmtech.in/sitemap.xml`. Any crawl of
   sabsn.com before the fix would have been consolidated into the staging host. This is fixed and deployed.
3. **The old staging host is still live and competing (unfixed, outside this hosting account).**
   `https://sabsn.shmtech.in/` returns 200 with `index, follow`, a self-referencing canonical and its own sitemap.
   It is the same site under another name. If Google indexed it, brand searches may show it, or nothing, instead of sabsn.com.
4. **Few brand signals outside the site yet.** The audit found no evidence of a verified Google Business Profile, a
   link to sabsn.com from the Instagram profile, or directory listings. For a new brand, these are what tie the
   name "Sri Ayyappa Bala Sai Nursery" to the domain.

## Checklist results (live site, after today's deploys)

| # | Check | Result | Severity | Evidence / location |
|---|---|---|---|---|
| 1 | Homepage indexed | **Unknown**, needs Search Console | — | not checkable without GSC |
| 2 | Google can crawl homepage | OK | — | `https://sabsn.com/` 200, no `X-Robots-Tag`, ~865 words of HTML before JS |
| 3 | robots.txt blocks pages | OK | — | `Allow: /`, `Sitemap: https://sabsn.com/sitemap.xml` |
| 4 | Canonical URL | **Was wrong, fixed** | Critical | `src/data/site.js` `SITE_URL` (was `sabsn.shmtech.in` on the live site) |
| 5 | Old domain references | Fixed in code and on sabsn.com; **staging host still live** | Critical | `grep shmtech dist` = 0. `sabsn.shmtech.in` serves an old self-canonical build |
| 6 | Redirect chains / loops | OK, one 2-hop chain | Low | `http://www.sabsn.com/` → `https://www.sabsn.com/` → `https://sabsn.com/` (Hostinger forces HTTPS before `.htaccess` runs) |
| 7 | HTTP status codes | OK | — | 17 pages 200, unknown 404, `/plants/x` → 301 `/plants/x/` |
| 8 | noindex | OK | — | only `404.html` is noindex |
| 9 | Sitemap missing / invalid | OK | — | 17 URLs, valid XML |
| 10 | Old domain in sitemap | Was wrong, fixed | Critical | `seo/build-seo.js` `sitemapXml` uses `SITE_URL` |
| 11 | Duplicate titles / descriptions | OK | — | validation script: all unique |
| 12–13 | JS-only rendering | Was the case for 7 of 9 pages, fixed | High | every page now has its H1, copy and links inside `#root` (`seo/build-seo.js` `pageShell`) |
| 14 | Internal links | Was weak (filter URLs), fixed | Medium | category pages linked from home, plants, branch pages, footer and static HTML |
| 15 | Organization / LocalBusiness schema | Present | — | Organization, WebSite, GardenStore ×2 |
| 16 | Business name consistency | **Inconsistent, fixed** | Medium | home title had no full name; WebSite name was "… (SABSN)"; no `alternateName` for the site name |
| 17 | Duplicate / conflicting schema | OK | — | one `@id` per entity; branches reference the Organization |
| 18 | Trailing slashes | OK | — | all canonical URLs end in `/`; no-slash URLs 301 |
| 19 | HTTPS / www | OK | — | `www` → apex 301 (`public/.htaccess`); HTTP → HTTPS by host |

## Not verifiable from code

- Index status, crawl stats and coverage → Search Console.
- Whether `sabsn.shmtech.in` URLs are in Google's index → Search Console for `shmtech.in`, or a `site:sabsn.shmtech.in` search.
- Google Business Profile status for both branches.
- The `shmtech.in` DNS is in a different account: Hostinger API `DNS:4002 Customer does not own shmtech.in domain`.
