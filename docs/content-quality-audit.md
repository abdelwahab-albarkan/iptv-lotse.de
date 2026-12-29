# Content quality audit

As of 2026-12-25. Figures come from the article files and from `docs/check-report.json`.

## Overview

| Measure | Value |
|---|---|
| Content pages | 160 |
| Words in total | 64,634 |
| Words per page | 301 to 871, average 404 |
| Pages with a table | 102 |
| Pages with numbered steps | 93 |
| Pages with questions and answers | 160 |
| Sources per page | 1 to 11, average 4.5 |
| Pages that openly mark something as unverified | 31 |
| Highest text overlap between two pages | 2.86 % (iptv-kosten, rtlzwei-live) |

Length follows the question. The shortest page is /sender/hr-live/ (301 words), the longest /iptv-anbieter-vergleich/ (871 words).

## What was done

- **Proofreading:** the first 100 pages, the home page, category pages and service pages were read in full. Corrected were unsupported statements such as "most often" or "in most cases", awkward sentences, a duplicate sentence and captions that did not match their diagram.
- **Channel pages:** the 60 pages in the section Sender were written from fact sheets (`content/data/sender.json`) and compared with the channel pages of Netzwelt as a second source (`research/channels/compare.mjs`). Differences were corrected or named in the text.
- **Numbers:** amounts were compared with the saved source texts. Amounts that do not appear in a source are own calculations or marked examples.
- **Spelling:** words that occur in no source text were listed and reviewed.
- **Overlap:** one primary keyword and one search intent per page. 20 topic groups were merged into existing pages instead of getting their own page (`docs/architecture.md`).
- **No invented tests:** third-party test results are attributed. The site says openly that it has not tested the services itself.

This was a check by an AI system, the same one that wrote the texts. It does not replace an editor.

## Needs human review

### Legal review required (16 pages)

- /anbieter/tv-abo-kuendigen/
- /geraete/iptv-box/
- /technik/m3u-playlist-legal/
- /technik/iptv-aufnehmen/
- /technik/iptv-aufnehmen-pc/
- /fernsehen-ohne-kabel/nebenkostenprivileg/
- /fernsehen-ohne-kabel/nebenkostenprivileg-eigentuemer/
- /fernsehen-ohne-kabel/kabelanschluss-kuendigen/
- /recht/ist-iptv-legal/
- /recht/iptv-strafe/
- /recht/iptv-vpn/
- /recht/serioese-iptv-anbieter-erkennen/
- /recht/illegales-iptv-risiken/
- /recht/iptv-nachverfolgen/
- /recht/streaming-eu-ausland-recht/
- /recht/rundfunkbeitrag-internet-tv/

The legal notice and the privacy policy also need a legal check.

### Prices to recheck every quarter (37 pages)

All prices are as of 25 December 2026.

- /ratgeber/iptv-kosten/
- /ratgeber/tv-streaming-mit-netflix/
- /iptv-anbieter-vergleich/
- /anbieter/waipu-tv/
- /anbieter/zattoo-kosten/
- /anbieter/magentatv-ohne-telekom/
- /anbieter/magentatv-stick/
- /anbieter/hd-plus-ip-tv-stick/
- /anbieter/joyn/
- /anbieter/rtl-plus/
- /anbieter/o2-tv/
- /anbieter/1und1-tv/
- /anbieter/vodafone-gigatv/
- /vergleich/waipu-tv-oder-zattoo/
- /vergleich/waipu-tv-oder-magentatv/
- /vergleich/waipu-tv-oder-hd-plus/
- /vergleich/zattoo-oder-joyn/
- /vergleich/iptv-oder-kabel/
- /vergleich/iptv-oder-satellit/
- /vergleich/satellit-oder-antenne/
- /vergleich/tuerkische-sender-legal/
- /vergleich/internationale-sender-legal/
- /geraete/fire-tv-stick/
- /geraete/tv-stick-ohne-vertrag/
- /technik/iptv-aufnehmen/
- /hilfe/iptv-stoerung-heute/
- /fernsehen-ohne-kabel/
- /fernsehen-ohne-kabel/nebenkostenprivileg/
- /fernsehen-ohne-kabel/nebenkostenprivileg-eigentuemer/
- /fernsehen-ohne-kabel/dvb-t2-antenne/
- /fernsehen-ohne-kabel/alternative-vodafone-kabel/
- /recht/serioese-iptv-anbieter-erkennen/
- /sender/rtl-live/
- /sender/rtlzwei-live/
- /sender/dmax-live/
- /sender/nitro-live/
- /sender/motorvision-live/

### Pages with only one source (10)

- /ratgeber/iptv-einrichten/ (Zattoo)
- /ratgeber/iptv-untertitel/ (IETF)
- /anbieter/zattoo/ (Zattoo)
- /anbieter/1und1-tv/ (DSLWEB)
- /geraete/fire-tv-vega-os/ (AFTVnews)
- /geraete/samsung-tv-plus/ (Samsung)
- /geraete/lg-channels-deaktivieren/ (LG Support UK)
- /geraete/iptv-player-windows/ (GitHub)
- /technik/igmp-snooping-switch/ (IETF)
- /hilfe/iptv-stoerung-heute/ (Bundesnetzagentur)

They mostly give general instructions. A second source would strengthen them.

## Known limits

- Device menus are described from documentation and trade reports. They change with updates and were not tried on real devices.
- Some provider pages could not be read automatically, for example 1und1.de. The articles use named trade publications there.
- The stream measurement covers three public broadcasters and short samples.
- The research recommended 40 pages to start with. The site has 160 as requested. The next steps are in `docs/expansion-plan.md`. Pages with low priority should be judged by their Search Console data after six months.
