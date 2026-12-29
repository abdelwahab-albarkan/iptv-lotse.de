# IPTV-Compass: design system, version 2

## Idea

Teletext was the clearest interface television ever had: a number, a page, an answer. The site takes that literally. **The television in the opening photo is the interface.** Visitors answer three questions, and the screen in the picture shows the matching pages.

One bold element per page: the panel with its page number. Everything around it stays quiet.

## Audience

German households of all ages, many without technical knowledge, often under time pressure (contract ends, picture is gone). They need to find one answer quickly and trust it.

## Colour

| Token | Value | Use |
|---|---|---|
| `--tafel` | #14206b | the panel, primary surfaces |
| `--nacht` | #0c1446 | footer, deepest surface |
| `--gelb` | #ffd21f | page numbers and the current choice, only on dark |
| `--wand` | #f1f0ee | the wall in the photo, large calm areas |
| `--raster` | #eaeef8 | tables, notes, tools |
| `--tinte` | #161d3f | text |
| `--blau` | #2147c7 | links and actions |
| Four keys | #d2332b, #17804a, #ffd21f, #2147c7 | only for the four related pages, as on a remote control |

## Type

- Headlines and numbers: Sofia Sans Semi Condensed, 700 to 800. Numbers are tabular.
- Text: Atkinson Hyperlegible Next, 18 px on desktop, 17 px on phones, line length up to 68 characters.
- No all-caps labels, no accent words in headlines.

## Layout

- Home: film opening at full height, then photo with panel, free titles as a poster row that runs to the screen edge, three questions, lead stories, price comparison as bars, symptom finder, channel wall, all sections, how the site works.
- Article: number and headline, text column with a wide lane for tables, contents list that follows along.
- Section page: photo or panel, three starting points, filterable directory.

## Motion

- The page number runs up to its value once, 420 ms. On articles it is the only decorative motion.
- The panel switches line by line, 40 ms apart, when an answer changes.
- Film opening, home page only: the picture opens once like a cinema screen (1.25 s), the title rises word by word, pictures change every 9 s with a hard wipe and a slow zoom. It pauses on hover, focus and in a hidden tab, stops after the visitor picks a film, and has a pause button.
- "Auf den Fernseher": the film picture moves onto the television in the living-room photo (View Transitions, 0.95 s), then the panel appears. Browsers without support jump there directly.
- Menus 200 ms, press feedback 140 ms, custom ease-out. Nothing moves on keyboard use.
- With reduced motion: instant changes only.

## Not used

Neon, glow, decorative gradients, glass, stock portraits, invented reviews, provider logos, card grids with identical boxes.

## Text on film pictures

The dark layer is tied to the text block and the header, not to the picture height. Text must reach at least 4.5:1 on every picture. Measured on 26 December 2026: 5.5:1 or better on all seven pictures at seven screen sizes. Focus points for narrow screens are set automatically and can be corrected in `content/data/filme-fokus.json`.

## Photos

Neutral living-room scenes, marked as symbolic pictures. Rights and origin must be confirmed by the site owner.
