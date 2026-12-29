# Technical SEO audit

As of 2026-12-25. Based on the built website in `dist/` (177 HTML documents, 172 indexable). Repeat with `npm run build`, `npm run check`, `npm run check:links`, `npm run reports`.

**Result: 0 errors, 0 notes.** The site is not ready to publish yet: the operator and hosting details are missing.

## Automated checks

| Check | Errors | Notes | Details (German) |
|---|---|---|---|
| All content pages exist and are indexable | 0 | 0 | 160 von 160 URLs |
| Titles and meta descriptions unique and present | 0 | 0 | 177 Dokumente, Beschreibungen 124 bis 153 Zeichen |
| One H1 per page, no skipped heading levels, unique IDs | 0 | 0 |  |
| Internal links and anchor targets | 0 | 0 | 16231 interne Verweise, 741 externe Verweise auf 144 Adressen |
| Contextual linking and click depth | 0 | 0 | Textlinks je Seite 2 bis 15, Klicktiefe höchstens 2 |
| Canonical, Open Graph and Twitter tags | 0 | 0 | 172 indexierbare Dokumente, 5 mit noindex |
| Structured data | 0 | 0 | Organization 172, WebSite 1, BreadcrumbList 171, CollectionPage 8, Article 160 |
| XML sitemap and robots.txt | 0 | 0 | 172 Adressen |
| Accessibility basics and image texts | 0 | 0 | 721 Grafiken |
| Text checks | 0 | 0 | 64634 Wörter, je Seite 301 bis 871 |
| Overlap between pages | 0 | 0 | Fließtext höchstens 2.9 % (iptv-kosten, rtlzwei-live), mit Empfangstabellen höchstens 24.4 % (kabel-eins-live, sixx-live) |
| Zugangsdaten und Filmdaten | 0 | 0 | 187 Textdateien ohne Schlüssel, Filmdaten vom 2026-12-25 |
| Page weight and third-party files | 0 | 0 | HTML höchstens 7.3 KB, CSS 8.4 KB, JS 6.9 KB (komprimiert), keine Dateien von fremden Servern |

## Indexing

- Indexable: home page, 8 category pages, 160 content pages and 3 service pages (about, contact, editorial policy).
- `noindex, follow`: legal notice, privacy policy, search, page directory and 404 page. They have no search value.
- The hub for cluster 700 is itself a content page, which is why there are 8 separate category pages for 9 clusters.
- Every indexable page has a self-referencing canonical. The sitemap contains exactly the indexable pages.

## Structured data

| Type | Documents |
|---|---|
| Organization | 172 |
| WebSite | 1 |
| BreadcrumbList | 171 |
| CollectionPage | 8 |
| Article | 160 |

FAQ markup is left out on purpose. Google has limited FAQ rich results to well-known government and health websites and no longer shows HowTo results ([Google Search Central, August 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). The questions remain visible in the text.

## Performance

| File | Compressed size |
|---|---|
| HTML, largest page | 7.3 KB |
| HTML, average | 5.6 KB |
| CSS | 8.4 KB |
| Main script | 2.4 KB |
| Calculators and search, only where needed | 4.5 KB |
| atkinson-next-italic.woff2 | 36.8 KB |
| atkinson-next.woff2 | 33.2 KB |
| sofia-sans-semi-condensed.woff2 | 40.6 KB |

- No third-party files, no cookies, no tracking.
- Diagrams are inline SVG and need no extra request.
- **Core Web Vitals are not measured.** The preview browser returned no values. Run PageSpeed Insights after launch. Field data needs real visitors.

## Checked in the browser on 25 December 2026

This section is a record and is not renewed by the script.

- All 177 documents at 320, 390, 768 and 1280 pixels after the redesign: no horizontal overflow, menu opens, table of contents opens on desktop.
- Home page: all 36 combinations of the three questions fit the screen in the photo at 320, 360, 390, 1024 and 1280 pixels.
- Instant search by keyboard, channel filter and empty results: work as expected.
- Text contrast of all colour pairs in use: at least 4.5 to 1.
- Screenshots reviewed at 320, 390, 768, 1024, 1280 and 1440 pixels: home, comparison, guide, channel page, section pages, menu, footer.

## Fixed in the final round

- The main script loaded with `async` and sometimes missed its start signal. The mobile menu then did not open. It now loads reliably, and `npm run check` guards against it.
- Wide tables now fade at the edge while more columns follow. The large comparison table fits completely on desktop.
- Category numbers such as 600 now work in the search.
- The date "Geprüft am" no longer changes when only the launch date changes.
- The build no longer fails when OneDrive or the preview server holds a file open.

## Before launch

- Fill in `operator` and `hosting` in `site.config.mjs`. `npm run check:launch` fails until then.
- Set up HTTPS and one host name (without www). `dist/.htaccess` does this on Apache, `dist/_headers` sets security headers on Netlify and Cloudflare Pages.
- Submit `https://iptv-compass.de/sitemap.xml` in Google Search Console.
