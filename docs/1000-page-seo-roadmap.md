# Master SEO Roadmap: Scaling from 184 to 1,000 Pages Safely

Date: 2026-12-26  
Market: Germany (`de`, location `2276`)  
Current verified state: **184 content pages** (+24 DataForSEO high-volume pages added in this batch, covering **~150,000+ additional monthly searches**!)

## Why NOT publish 816 AI pages in one shot?

Google's **Scaled Content Abuse** policy penalizes sites that mass-generate hundreds of low-differentiation pages at once. The current 184-page architecture already hits **0 errors, 0 warnings, max ~3% prose overlap, and click depth ≤ 2**. To realistically compete for top rankings in Germany:

1. **Architecture upgrade required past 891 pages:** `scripts/plan.mjs` currently enforces a **99-page cap per hub** (3-digit teletext numbers `100–999`). Reaching 1,000 pages requires expanding to **4-digit numbers (`1000–9999`)** or adding new hubs (e.g., `1000 Fehlercodes`, `1100 Ausland`, `1200 Sportrechte`).
2. **Publish in verified batches of 20–25 pages every 1–2 weeks**, run `npm run build` + `npm run check` + `npm run check:links`, and watch Google Search Console indexing rate (> 85% indexed before publishing the next batch!).

## Live DataForSEO Volumes Added Today (Batch 1: +24 pages → 184 total)

| Cluster | New Pages | Combined Monthly Search Volume (DE) |
|---|---|---:|
| IPTV Players & Hardware (`geraete`) | `ibo-player`, `smart-iptv`, `bob-player`, `smartone-iptv`, `hot-iptv`, `net-iptv`, `xciptv`, `set-iptv`, `ss-iptv`, `formuler-z11-pro-max` | ~61,600+ |
| Faults & Errors (`hilfe`) | `magentatv-stoerung`, `netflix-stoerung`, `disney-plus-stoerung`, `rtl-plus-stoerung`, `wow-stoerung`, `dazn-stoerung`, `fire-tv-stick-fernbedienung`, `o2-tv-stoerung` | ~30,500+ |
| Sports & Paid Streaming (`ratgeber` / `anbieter`) | `dazn-kosten`, `champions-league-streamen`, `wow-kosten`, `formel-1-streamen` | ~41,700+ |
| Technical Definitions (`technik`) | `iptv-hdr-uhd`, `iptv-dns-mac` | ~6,200+ |
| **Total Batch 1 Added** | **24 pages** | **~140,000+ / month** |

## Phased Plan to 1,000 Pages

| Phase | Target Total | Section / Topic Cluster | Est. New Pages | Priority DataForSEO Seeds |
|---|---:|---|---:|---|
| Phase 1 (Done) | **184** | Top players, major faults, DAZN/WOW/CL/F1, HDR/DNS | +24 | `ibo player`, `smart iptv`, `dazn kosten`, `magentatv störung` |
| Phase 2 | **260** | Remaining IPTV apps & players + device setup guides | +76 | `gse smart iptv`, `ott navigator`, `duplex play`, `duplecast`, `nanomid player`, `bay iptv`, `iptv mag box`, `iptv player mac/linux`, Sony/Philips/Hisense/TCL/Panasonic/Grundig/Nvidia Shield/Chromecast/PlayStation/Xbox |
| Phase 3 | **420** | Specific error codes & device faults (DAZN, Netflix, Disney+, Prime, WOW, Sky Go, Fire TV, Samsung, LG, Google TV) | +160 | `dazn fehlercode`, `fire tv stick kein ton`, `fire tv stick ruckelt`, `fire tv stick schwarzer bildschirm`, `sky go funktioniert nicht`, `prime video funktioniert nicht`, `netflix nw-*`, `disney+ error *` |
| Phase 4 | **560** | Sports rights, leagues & team streaming guides | +140 | `magenta sport kosten`, `sky sport kosten`, `dfb pokal streamen`, `europa league streamen`, `handball bundesliga streamen`, `nba/nfl streamen deutschland` |
| Phase 5 | **680** | Technical glossary (plain German, 1 concept per page) | +120 | `was ist ott`, `was ist vod`, `was ist dvb-i`, `was ist dvb-t2`, `was ist epg`, `was ist timeshift`, `was ist buffering`, `was ist multicast`, `was ist hls`, `was ist 50fps` |
| Phase 6 | **760** | German TV abroad by country (verified EU & non-EU rules) | +80 | Spanien, Türkei, Italien, Österreich, Schweiz, Frankreich, Kroatien, Griechenland, USA, Thailand, Portugal, Mallorca, Ägypten, Niederlande, UK |
| Phase 7 | **1,000** | Streaming platform deep dives + router/ISP guides + 4-digit hub expansion | +240 | Router models (FRITZ!Box 7590/6690/5690, Telekom Speedport, Vodafone Station), ISP guides, additional EU/international channel legality pages |

## Non-Negotiable Rank #1 Checklist

1. **Topical Authority & Search Console Loop**: Submit `sitemap.xml` once live; monitor Coverage & CTR every 2 weeks.
2. **Real Backlinks & Brand Mentions**: No site ranks #1 for `iptv anbieter` / `iptv kaufen` on content alone without authoritative referring domains (use `backlink-opportunities.csv`).
3. **E-E-A-T & Legal Clarity**: Complete `site.config.mjs` (`operator.name`, `street`, `city`, `hosting.provider`), verify Impressum/Datenschutz for Germany, and ensure product/pricing messaging matches the site's editorial positioning.
4. **Core Web Vitals & Speed**: Keep HTML < 10 KB gzipped, zero third-party blocking scripts, and refresh TMDB data weekly (`npm run filme`).
5. **Quality Gate**: Every batch must pass `npm run check` with `0 Fehler, 0 Hinweise` and ≤ 6% prose overlap.
