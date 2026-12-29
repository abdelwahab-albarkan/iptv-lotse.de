# Website architecture

Research date: 2026-12-25. Market: Germany, language: de-DE, search engine: Google.de. Site status: not live, domain not registered.

## Recommendation in short

- Eight topic folders, at most three levels deep, 40 content pages, published in three phases.
- One search intent per page. Close keyword variants become sections, not extra pages.
- Every page is reachable from the home page in three clicks or fewer.
- No city pages, no pages per router model and no pages per TV model. They would be thin copies.

## What competitors do (observation)

| Website | URL pattern | Structure and internal links | Lesson |
|---|---|---|---|
| [netzwelt.de](https://www.netzwelt.de/live-tv-anbieter/index.html) | `/live-tv-anbieter/name-testbericht.html` | One topic folder; the same box with about 14 TV guides on each guide page | Copy the idea of a topic box, but keep it short |
| [iptv-kompass.de](https://iptv-kompass.de/) | `/vergleich/waipu-vs-zattoo/` | 28 addresses in the sitemap, six topic folders plus a checkout page | Clear folders; closest structural rival |
| [dslweb.de](https://www.dslweb.de/tv/) | `/zattoo.php` | Flat files, over 260 internal links on a page, old brands such as Unitymedia still in the menu | Remove outdated pages from the navigation |
| [waipu.tv](https://www.waipu.tv/iptv/) | `/iptv/`, `/so-gehts/fire-tv/`, `/sender/zdf/` | Product, device and channel pages | Channel pages suit a provider, not a guide |
| [zattoo.com](https://zattoo.com/de/zattoo-free) | `/de/tv-ratgeber/...` | Offers, channels, devices and a guide folder | Clean separation by language and purpose |
| [telekom.de](https://www.telekom.de/magenta-tv) | `/magenta-tv/tarife-und-optionen/...` | Deep product tree with several similar tariff pages | Hard to compare, which is a gap for us |
| [easy-ip.tv](https://easy-ip.tv/de/blog) | `/de/blog/bester-iptv-player-lg-tv` | One post per device and problem | Shows which device topics are worth a page |
| [marovisiptv.com](https://marovisiptv.com/) | `/geraete/`, `/apps/`, `/ratgeber/` | Reseller with about 88 internal links to devices, apps and guides | Broad coverage, but a commercial motive |
| [maxplayer.tv](https://maxplayer.tv/de/blog) | `/de/blog/how-to-install-iptv-samsung-smart-tv` | English URL text on German pages | Use German words in the URL |

### Technical findings (observation)

Based on the inspected page of 38 competitors (two could not be opened):

- **Mobile:** 37 of 38 set a mobile viewport tag. No tag was found on the inspected teltarif.de page.
- **Structured data:** 19 use an article type, 17 breadcrumbs and 9 an FAQ type. None was detected on seven pages, for example joyn.de and hd-plus.de.
- **Missing basics:** no H1 was found in the HTML of the computerbild.de home page and the fritz.com help page. No meta description was found for heise.de, teltarif.de, fritz.com, iptv.blog and ihgp-recht.de.
- **Long titles:** six titles are longer than 80 characters (digitalfernsehen.de, netzwelt.de, heise.de, verbraucherzentrale.de, the kodinerds GitHub page and teltarif.de). Google may shorten them.
- **Heavy HTML:** waipu.tv/fernsehen-ohne-kabel/ about 3.4 MB, waipu.tv/iptv/ about 2.5 MB, the Netzwelt main comparison about 1.6 MB. The iptv-kompass.de home page has about 0.14 MB.
- **Indexing:** none of the inspected pages carried a noindex tag.

### Mobile check

One load per page in a 375 × 812 pixel view. Times are single values from one computer and only show rough differences. They are not Core Web Vitals.

| Page | Fits the width | Page height (px) | HTML ready | Links | Remark |
|---|---|---|---|---|---|
| [iptv-kompass.de](https://iptv-kompass.de/vergleich/iptv-anbieter/) | yes | 8,968 | 0.5 s | 58 |  |
| [netzwelt.de](https://www.netzwelt.de/live-tv-anbieter/iptv-anbieter-vergleich-telekom-vodafone-1und1.html) | yes | 45,501 | 12.2 s | 1,235 | consent-or-pay dialog fills the first screen |
| [dslweb.de](https://www.dslweb.de/zattoo.php) | yes | 19,327 | 7.0 s | 377 |  |
| [ott-genuss.de](https://ott-genuss.de/iptv-buffering-beheben/) | yes | 13,467 | 0.9 s | 64 |  |
| [inside-digital.de](https://www.inside-digital.de/ratgeber/vergleich-zattoo-waipu-sky-magenta-tv-streaming-fernsehen) | yes | 29,892 | 10.7 s | 332 | one fixed overlay covering a large part of the screen |
| [paytvguru.de](https://www.paytvguru.de/magazin/zattoo-oder-waipu-tv) | not measured | | | | page had not finished rendering |

*Assumption:* a light page with a short answer at the top is a visible advantage over very long pages with consent dialogs.

## Proposed URL structure

```text
/                                         Startseite
/iptv-anbieter-vergleich/                 iptv anbieter vergleich [Phase 1]
/vergleich/                               Übersichtsseite
  /vergleich/waipu-tv-oder-zattoo/         waipu tv oder zattoo [Phase 1]
  /vergleich/iptv-oder-satellit/           iptv vs sat bildqualität [Phase 2]
  /vergleich/tuerkische-sender-legal/      iptv türkische sender legal [Phase 2]
  /vergleich/waipu-tv-oder-magentatv/      waipu tv oder magentatv [Phase 2]
  /vergleich/waipu-tv-oder-hd-plus/        waipu tv oder hd+ [Phase 3]
/anbieter/                                Übersichtsseite
  /anbieter/waipu-tv/                      waipu tv kosten [Phase 2]
  /anbieter/zattoo/                        zattoo kostenlos welche sender [Phase 2]
  /anbieter/magentatv-ohne-telekom/        magentatv ohne telekom anschluss [Phase 2]
  /anbieter/hd-plus-ip-tv-stick/           hd+ ip tv-stick erfahrungen [Phase 3]
  /anbieter/joyn/                          joyn kostenlos ohne anmeldung [Phase 3]
/fernsehen-ohne-kabel/                    fernsehen ohne kabelanschluss [Phase 1]
  /fernsehen-ohne-kabel/wohnmobil/         internet fernsehen wohnmobil [Phase 1]
  /fernsehen-ohne-kabel/dvb-i/             dvb-i deutschland [Phase 1]
  /fernsehen-ohne-kabel/nebenkostenprivileg/   nebenkostenprivileg [Phase 3]
  /fernsehen-ohne-kabel/deutsches-fernsehen-ausland/   deutsches fernsehen im ausland [Phase 3]
/geraete/                                 Übersichtsseite
  /geraete/fire-tv-stick/                  iptv app fire tv stick [Phase 1]
  /geraete/iptv-app-samsung-tv/            iptv samsung tv app [Phase 1]
  /geraete/iptv-app-lg-tv/                 iptv lg tv app [Phase 2]
  /geraete/iptv-player/                    iptv player [Phase 3]
  /geraete/iptv-app-apple-tv/              iptv apple tv app [Phase 3]
  /geraete/tv-stick-ohne-vertrag/          tv stick ohne vertrag [Phase 3]
  /geraete/iptv-box/                       iptv box [Phase 3]
/technik/                                 Übersichtsseite
  /technik/iptv-bandbreite/                iptv bandbreite [Phase 1]
  /technik/m3u-playlist-legal/             m3u playlist deutsche sender kostenlos [Phase 2]
  /technik/iptv-epg/                       iptv epg quellen [Phase 2]
  /technik/m3u-oder-xtream-codes/          xtream codes oder m3u [Phase 2]
  /technik/iptv-aufnehmen/                 iptv aufnehmen [Phase 2]
  /technik/iptv-kodi-einrichten/           iptv kodi einrichten [Phase 3]
  /technik/sat-ip-server/                  sat ip server fritzbox [Phase 3]
/hilfe/                                   Übersichtsseite
  /hilfe/iptv-ruckelt/                     iptv ruckelt was tun [Phase 1]
  /hilfe/iptv-fritzbox-einstellungen/      iptv fritzbox einstellungen [Phase 2]
  /hilfe/waipu-tv-funktioniert-nicht/      waipu tv funktioniert nicht [Phase 3]
  /hilfe/zattoo-funktioniert-nicht/        zattoo funktioniert nicht [Phase 3]
  /hilfe/joyn-funktioniert-nicht/          joyn funktioniert nicht [Phase 3]
/recht/                                   Übersichtsseite
  /recht/ist-iptv-legal/                   ist iptv legal in deutschland [Phase 1]
  /recht/iptv-strafe/                      iptv strafe nutzer [Phase 3]
  /recht/iptv-vpn/                         iptv vpn sinnvoll [Phase 3]
/ratgeber/                                Übersichtsseite
  /ratgeber/was-ist-iptv/                  iptv was ist das [Phase 3]
  /ratgeber/kostenlos-fernsehen-internet/   fernsehen über internet kostenlos [Phase 3]
/so-testen-wir/                           Prüfmethode
/ueber-uns/                               Redaktion und Finanzierung
/impressum/  /datenschutz/
```

"Übersichtsseite" means a short overview page for the folder. Publish it once the folder has at least three finished pages. Until then, link the pages from the home page and leave the folder out of the breadcrumb.

### URL rules

- German words, lower case, hyphens, `ue/ae/oe` instead of umlauts, trailing slash.
- No year in the URL. The year may appear in the title when the content was really checked.
- One canonical address per page; http and www redirect to it.
- Filter and calculator results get no indexable addresses of their own.

## Internal links

1. **Breadcrumbs** on every page: Startseite > folder > page.
2. **Topic box** with four to six related pages, chosen by hand.
3. **Links in the text** as listed below. Use descriptive link text, for example "Bandbreite für IPTV berechnen".
4. **Problem to solution:** help pages link to the comparison only where changing the provider really helps.
5. **Trust links:** each comparison links to `/so-testen-wir/` and shows how the site earns money.

| From | To |
|---|---|
| `/iptv-anbieter-vergleich/` | `/vergleich/waipu-tv-oder-zattoo/`, `/anbieter/waipu-tv/`, `/anbieter/zattoo/`, `/recht/ist-iptv-legal/`, `/vergleich/tuerkische-sender-legal/`, `/technik/iptv-aufnehmen/` |
| `/vergleich/waipu-tv-oder-zattoo/` | `/iptv-anbieter-vergleich/`, `/anbieter/waipu-tv/`, `/anbieter/zattoo/`, `/technik/iptv-bandbreite/` |
| `/hilfe/iptv-ruckelt/` | `/hilfe/iptv-fritzbox-einstellungen/`, `/technik/iptv-bandbreite/`, `/geraete/fire-tv-stick/` |
| `/technik/iptv-bandbreite/` | `/hilfe/iptv-ruckelt/`, `/fernsehen-ohne-kabel/wohnmobil/` |
| `/geraete/fire-tv-stick/` | `/hilfe/iptv-ruckelt/`, `/technik/m3u-playlist-legal/`, `/geraete/iptv-player/` |
| `/geraete/iptv-app-samsung-tv/` | `/geraete/iptv-app-lg-tv/`, `/hilfe/iptv-ruckelt/`, `/iptv-anbieter-vergleich/` |
| `/fernsehen-ohne-kabel/` | `/fernsehen-ohne-kabel/nebenkostenprivileg/`, `/fernsehen-ohne-kabel/wohnmobil/`, `/fernsehen-ohne-kabel/dvb-i/`, `/iptv-anbieter-vergleich/` |
| `/fernsehen-ohne-kabel/wohnmobil/` | `/technik/iptv-bandbreite/`, `/fernsehen-ohne-kabel/deutsches-fernsehen-ausland/`, `/geraete/tv-stick-ohne-vertrag/` |
| `/fernsehen-ohne-kabel/dvb-i/` | `/fernsehen-ohne-kabel/`, `/iptv-anbieter-vergleich/`, `/ratgeber/was-ist-iptv/` |
| `/recht/ist-iptv-legal/` | `/iptv-anbieter-vergleich/`, `/recht/iptv-strafe/`, `/recht/iptv-vpn/`, `/so-testen-wir/` |
| `/hilfe/iptv-fritzbox-einstellungen/` | `/hilfe/iptv-ruckelt/`, `/technik/sat-ip-server/` |
| `/geraete/iptv-app-lg-tv/` | `/geraete/iptv-app-samsung-tv/`, `/hilfe/iptv-ruckelt/` |
| `/technik/m3u-playlist-legal/` | `/technik/iptv-epg/`, `/technik/iptv-kodi-einrichten/`, `/technik/m3u-oder-xtream-codes/`, `/recht/ist-iptv-legal/` |
| `/technik/iptv-epg/` | `/technik/m3u-playlist-legal/`, `/technik/iptv-kodi-einrichten/` |
| `/technik/m3u-oder-xtream-codes/` | `/technik/m3u-playlist-legal/`, `/recht/ist-iptv-legal/` |
| `/technik/iptv-aufnehmen/` | `/iptv-anbieter-vergleich/`, `/technik/sat-ip-server/` |
| `/vergleich/iptv-oder-satellit/` | `/fernsehen-ohne-kabel/`, `/technik/sat-ip-server/` |
| `/vergleich/tuerkische-sender-legal/` | `/iptv-anbieter-vergleich/`, `/recht/ist-iptv-legal/` |
| `/anbieter/waipu-tv/` | `/vergleich/waipu-tv-oder-zattoo/`, `/vergleich/waipu-tv-oder-magentatv/`, `/hilfe/waipu-tv-funktioniert-nicht/` |
| `/anbieter/zattoo/` | `/vergleich/waipu-tv-oder-zattoo/`, `/ratgeber/kostenlos-fernsehen-internet/`, `/hilfe/zattoo-funktioniert-nicht/` |
| `/anbieter/magentatv-ohne-telekom/` | `/vergleich/waipu-tv-oder-magentatv/`, `/iptv-anbieter-vergleich/` |
| `/vergleich/waipu-tv-oder-magentatv/` | `/anbieter/waipu-tv/`, `/anbieter/magentatv-ohne-telekom/` |
| `/vergleich/waipu-tv-oder-hd-plus/` | `/anbieter/hd-plus-ip-tv-stick/`, `/anbieter/waipu-tv/` |
| `/anbieter/hd-plus-ip-tv-stick/` | `/geraete/tv-stick-ohne-vertrag/`, `/vergleich/waipu-tv-oder-hd-plus/` |
| `/anbieter/joyn/` | `/anbieter/zattoo/`, `/hilfe/joyn-funktioniert-nicht/`, `/ratgeber/kostenlos-fernsehen-internet/` |
| `/fernsehen-ohne-kabel/nebenkostenprivileg/` | `/fernsehen-ohne-kabel/`, `/iptv-anbieter-vergleich/` |
| `/fernsehen-ohne-kabel/deutsches-fernsehen-ausland/` | `/fernsehen-ohne-kabel/wohnmobil/`, `/anbieter/waipu-tv/` |
| `/geraete/iptv-player/` | `/geraete/fire-tv-stick/`, `/geraete/iptv-app-apple-tv/`, `/technik/m3u-playlist-legal/` |
| `/geraete/iptv-app-apple-tv/` | `/geraete/iptv-player/`, `/geraete/fire-tv-stick/` |
| `/geraete/tv-stick-ohne-vertrag/` | `/geraete/fire-tv-stick/`, `/geraete/iptv-box/`, `/ratgeber/kostenlos-fernsehen-internet/` |
| `/geraete/iptv-box/` | `/geraete/tv-stick-ohne-vertrag/`, `/recht/ist-iptv-legal/` |
| `/technik/iptv-kodi-einrichten/` | `/technik/iptv-epg/`, `/technik/m3u-playlist-legal/` |
| `/technik/sat-ip-server/` | `/vergleich/iptv-oder-satellit/`, `/hilfe/iptv-fritzbox-einstellungen/` |
| `/hilfe/waipu-tv-funktioniert-nicht/` | `/hilfe/iptv-ruckelt/`, `/anbieter/waipu-tv/` |
| `/hilfe/zattoo-funktioniert-nicht/` | `/hilfe/iptv-ruckelt/`, `/anbieter/zattoo/` |
| `/hilfe/joyn-funktioniert-nicht/` | `/hilfe/iptv-ruckelt/`, `/anbieter/joyn/` |
| `/recht/iptv-strafe/` | `/recht/ist-iptv-legal/`, `/iptv-anbieter-vergleich/` |
| `/recht/iptv-vpn/` | `/recht/ist-iptv-legal/`, `/hilfe/iptv-ruckelt/` |
| `/ratgeber/was-ist-iptv/` | `/iptv-anbieter-vergleich/`, `/recht/ist-iptv-legal/`, `/fernsehen-ohne-kabel/` |
| `/ratgeber/kostenlos-fernsehen-internet/` | `/anbieter/zattoo/`, `/anbieter/joyn/`, `/technik/m3u-playlist-legal/` |

If a target page is not live yet, leave the link out and add it at publication. Never link to an empty page.

## Page template

1. H1 and a two-sentence answer
2. Check date, author and "what changed"
3. Table, calculator or decision box
4. Details in H2 sections, with H3 for devices or steps
5. Method and sources
6. Short FAQ only for questions not answered above
7. Topic box

## Structured data

| Page type | Schema |
|---|---|
| All pages | `BreadcrumbList`, `Organization` |
| Guides | `Article` with real author and dates |
| Comparisons | `Article` and, where it fits, `ItemList` |
| Calculators | `WebApplication` |

Mark up only what is visible. Do not add star ratings without a real, documented test.

## Technical checklist before launch

- [ ] Name and trademark check finished, domain registered
- [ ] Complete legal notice and privacy policy, no placeholders
- [ ] Affiliate links labelled and marked `rel="sponsored"`
- [ ] Text visible in the HTML without JavaScript
- [ ] Tables usable at 375 pixels, tap targets at least 24 pixels high
- [ ] Images sized and compressed, consent dialog small and fast
- [ ] XML sitemap with real change dates, robots.txt open for content
- [ ] Unfinished pages set to noindex or not published
- [ ] Search Console connected
