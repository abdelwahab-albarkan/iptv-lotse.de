# Progress checklist

As of 26 December 2026.

## Done

- [x] 160 content pages in 9 sections: the first 100 plus 60 TV channel pages
- [x] Channel pages built from fact sheets and compared with a second source
- [x] Redesign, version 2: `design-system/MASTER.md`. The television in the opening photo is the interface
- [x] Instant search with page numbers, topic menu, filter on section pages
- [x] All 177 documents checked at 320, 390, 768 and 1280 pixels
- [x] Automated check: 0 errors, 0 notes
- [x] 123 external sources confirmed, aftvnews.com in the browser
- [x] Film opening on the home page with TMDB data: 7 films and series with their German provider, 12 free titles from ARD, ZDF, arte, Joyn and Pluto TV
- [x] Access data stay in `.env`. The check fails if a key ever reaches `dist/`
- [x] Inventories, audits and build report renewed
- [x] Plan for the next pages: `docs/expansion-plan.md`

## Next step, needs a decision

- [ ] Start with section 1 of the plan (error messages and faults), or publish first and use Search Console data

## Needed from the operator before launch

- [ ] Confirm the rights to the seven photos in `src/assets/fotos/`. Several file names point to AI image generators
- [ ] TMDB: read the terms, add the approved logo as `src/assets/tmdb.svg`, clarify the rights to stills and posters, get a commercial licence before earning money with the site
- [ ] Name check: iptv-kompass.de, iptvkompass.de and the product name COMPASS already exist
- [ ] Domain registration
- [ ] Operator and hosting details in `site.config.mjs`. `npm run check:launch` fails until then
- [ ] Legal review: Impressum, privacy policy and 16 articles (`docs/content-quality-audit.md`)
- [ ] Human review of the AI-drafted texts, starting with the pages of high priority

## After launch

- [ ] Measure Core Web Vitals with PageSpeed Insights. No values could be measured locally
- [ ] Submit the sitemap in Google Search Console
- [ ] Refresh the films every week: `npm run filme`, `npm run build`, `npm run check`, upload
- [ ] Recheck prices and channel lists every quarter
