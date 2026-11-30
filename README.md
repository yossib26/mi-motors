# mi-motors.co.il

Static website (HTML / CSS / vanilla JS, RTL Hebrew) for mi-motors — smart electric cars.

## Pages
| Page | Description |
|---|---|
| `index.html` | Homepage — Xiaomi SU7 background-video hero (v2 keeps its own carousel hero), models carousel + gallery, news, road tests |
| `auto/<key>/` | Model page — e.g. `mi-motors.co.il/auto/su7/` — gallery & road-test videos, performance, consumption, specs, prices, test-drive form. `?video=N` opens a road-test video |
| `model.html` | Model page template (old `model.html?model=<key>` links redirect to `auto/<key>/`) |
| `compare.html[?models=su7:pro,skynomad]` | Model comparison — choose models & trims; price, performance, range/charging, dimensions, equipment; best value highlighted |
| `news.html` | All articles, filtered by model, with search |
| `article.html?id=<id>` | Single article |
| `technology.html`, `smart-home.html`, `products.html`, `lifestyle.html`, `about.html`, `service.html`, `contact.html` | Content pages (marketing layout, dummy copy & generated art) — rendered by `js/page.js` from `js/pages-data.js` |
| `logos/` | Logo options (option 1 "Velocity" was chosen) |

Model keys: `su7`, `su7ultra`, `skynomad`, `visiongt`.

## Content / data
All content is data-driven — edit these files, not the page code:
- `js/models-data.js` — galleries, road-test videos (`VIDEOS`), trims, prices, specs
- `js/news-data.js` — articles and article body text
- `js/pages-data.js` — content pages (sections: hero, stats, split, cards, showcase, products, timeline, quote, faq, contact, cta).
  Dummy images are generated SVG "product shots" (`{art:{icon, theme, label, chips}}`) — replace with real photos (`'images/...jpg'`) when available

> Note: current figures, prices, articles and videos are **placeholder (dummy) data**.
> Images are temporary crops from the two mockup PNGs until real assets are added.

## Model URLs (`auto/<key>/`)
Every model has its own folder page, generated from the `model.html` template
(per-model title, description and canonical URL). After changing `model.html`, rebuild:
```
python build_auto.py
```
(`python v2/build_v2.py` also runs it, for both `auto/` and `v2/auto/`.)

## v2 — dark hi-tech design (`v2/`)
A second version of the site with a modern dark design. It shares **all content, data and JS**
with the main site (`../js/*.js`) and only adds:
- `v2/css/v2.css` — theme layer loaded after the main CSS (dark glass UI, gradients, Space Grotesk / JetBrains Mono)
- `v2/js/v2.js` — reveal-on-scroll, count-up stats, header on scroll
- new homepage hero ("model viewer" screen + live stats), tech ticker, numbered sections, CTA band

The v2 pages are **generated** from the main pages — after changing a main page, rebuild:
```
python v2/build_v2.py
```
This also rebuilds `v2/auto/<key>/`. Open at http://localhost:8000/v2/

## Run locally
Any static server works, e.g.:
```
python -m http.server 8000
```
then open http://localhost:8000

When changing CSS/JS, bump the `?v=` version in the `<link>`/`<script>` tags so browsers load the new files.
