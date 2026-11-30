# Google Search Console actions (owner, signed in as the property owner)

Property: **Domain `sabsn.com`** (verified by DNS TXT). Keep the TXT record and the meta tag permanently.

## Today

1. **Sitemaps** → add `sitemap.xml` (full URL `https://sabsn.com/sitemap.xml`) → Submit. Expect "Success" and 17 discovered URLs.
2. **URL Inspection** → `https://sabsn.com/` → **Test live URL**. Confirm:
   - "URL is available to Google"
   - the user-declared canonical is `https://sabsn.com/`
   - the HTML in "View tested page" shows "Where Nature Finds Its Beauty." and the categories

   Then click **Request indexing**. The pages were redeployed after your earlier request, so request again.
3. Request indexing (one at a time; there is a daily limit) for:
   - `https://sabsn.com/plant-nursery-rajahmundry/`
   - `https://sabsn.com/plant-nursery-visakhapatnam/`
   - `https://sabsn.com/plants/`
   - `https://sabsn.com/about/`
   - `https://sabsn.com/contact/`
4. **Rich Results Test** (search.google.com/test/rich-results) on `https://sabsn.com/` and
   `https://sabsn.com/plant-nursery-rajahmundry/`: expect no errors. FAQ results are not expected; Google limits them.

## The staging host

5. If you control `shmtech.in`, add it in Search Console. Once `sabsn.shmtech.in` 301-redirects to sabsn.com, inspect
   `https://sabsn.shmtech.in/` and check the redirect is seen. Use **Removals** only for temporary hiding; the 301 is the real fix.

## Over the next 2–4 weeks

6. **Pages** (indexing report): watch for "Duplicate, Google chose different canonical" (which points to the staging
   host), "Crawled – currently not indexed" and "Discovered – currently not indexed". New sites often sit in these for days.
7. **Performance:** watch for impressions on queries such as "sabsn", "sri ayyappa bala sai nursery" and "plant nursery kadiyam".
8. Search `site:sabsn.com` on Google. When results appear, the site is indexed.

## Using Claude for these steps

To let Claude operate Search Console in your browser, the **Claude in Chrome** extension must be installed and signed in
with the same Claude account. Chrome is the supported browser; Edge can install Chrome Web Store extensions, but whether
this one connects from Edge has not been tested here. Signing in to Google in Chrome once is the reliable route. Claude will still not
approve permission prompts or enter passwords for you.
