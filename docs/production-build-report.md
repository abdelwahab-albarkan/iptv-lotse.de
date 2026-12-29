# Production build report

| Item | Value |
|---|---|
| Built | 2026-12-26 01:16 UTC |
| Node.js | v20.18.0 |
| Content pages | 160 of 160 |
| Missing texts | 0 |
| Build errors | 0 |
| Files in `dist/` | 404 |
| Size | 10.73 MB, mostly preview images for social networks |
| Build time | 2.8 s |
| HTML documents | 177 |
| Indexable | 172 |
| Errors in the check | 0 |
| Notes in the check | 0 |
| External addresses | 144, of which 123 confirmed |
| Launch check | fails, operator and hosting details are missing |

## Commands

| Command | Purpose |
|---|---|
| `npm run build` | validates the architecture and builds the website into `dist/` |
| `npm run check` | checks the built website |
| `npm run check:links` | checks all external links |
| `npm run check:launch` | additionally checks operator and hosting details |
| `npm run reports` | writes these reports |
| `npm run dev` | preview at http://localhost:4390 |

## Deliverables

| Deliverable | File |
|---|---|
| Website | `dist/` |
| Content inventory | `docs/content-inventory.csv` |
| Content matrix | `docs/content-matrix.csv` |
| Keyword-to-URL mapping | `docs/keyword-to-url-mapping.csv` |
| Internal linking map | `docs/internal-linking-map.csv`, `docs/internal-linking-map.md` |
| Technical SEO audit | `docs/technical-seo-audit.md` |
| Content quality audit | `docs/content-quality-audit.md` |
| Verified sources | `docs/verified-sources.csv`, `docs/verified-sources.md` |
| Deployment instructions | `docs/deployment.md` |
| Build report | `docs/production-build-report.md` |
