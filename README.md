# IPTV-Lotse

Static German website about watching TV over the internet: 184 guides, comparisons and TV channel pages in 9 areas, planned for iptv-lotse.de.

## Start

```powershell
npm install
```

```powershell
npm run build
```

```powershell
npm run dev
```

The preview then runs at http://localhost:4390.

## Commands

| Command | Purpose |
|---|---|
| `npm run build` | Validates the architecture and builds the website into `dist/` |
| `npm run filme` | Fetches current films, pictures and German providers from TMDB for the home page. Needs `.env` |
| `npm run check` | Checks links, titles, structured data, sitemap, texts and page weight |
| `npm run check:links` | Checks all external sources |
| `npm run check:launch` | Also checks the operator and hosting details |
| `npm run reports` | Writes the inventories and audits in `docs/` |

## Folders

| Path | Content |
|---|---|
| `content/plan.mjs` | All pages: address, title, keyword, intent, related pages |
| `content/pages/` | One Markdown file per article |
| `content/sources.mjs` | All sources, cited in the text as `[[key]]` |
| `content/hubs/`, `content/static/`, `content/home.md` | Category, service and home page |
| `content/data/sender.json` | Reception data of the TV channels, shown in the text with `:::sender key` |
| `content/data/filme.json`, `content/data/filme/` | Films on the home page and their pictures, written by `npm run filme` |
| `.env` | TMDB access. Private: never upload or share it. The website itself does not need it |
| `src/` | Templates, styles, scripts, diagrams, fonts, photos |
| `design-system/MASTER.md` | Colours, type, layout and motion rules |
| `scripts/` | Build, checks and reports |
| `docs/` | Architecture, inventories, audits, deployment guide |
| `research/` and the ten files in the main folder | Market research the site is based on. `research/channels/` holds the channel data and its scripts |
| `dist/` | The finished website. Do not edit it, it is rebuilt every time |

## Writing an article

```
---
desc: Meta description, up to about 155 characters
lead: Opening paragraph that answers the question directly
updated: 2027-03-01
---
## Heading

Text with a source[[waipu-pakete]] and a link to [another page](@iptv-ruckelt).

:::hinweis Title of the box
Text in the box
:::
```

Boxes are `hinweis`, `achtung` and `recht`. The title and H1 come from `content/plan.mjs`.

## Publish

Follow [docs/deployment.md](docs/deployment.md). Open items are in [docs/progress.md](docs/progress.md).
