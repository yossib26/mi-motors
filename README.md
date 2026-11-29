# mi-motors.co.il

Static website (HTML / CSS / vanilla JS, RTL Hebrew) for mi-motors — smart electric cars.

## Pages
| Page | Description |
|---|---|
| `index.html` | Homepage — hero carousel, models carousel + gallery, news, road tests |
| `model.html?model=<key>` | Model page — gallery & road-test videos, performance, consumption, specs, prices, test-drive form |
| `news.html` | All articles, filtered by model, with search |
| `article.html?id=<id>` | Single article |
| `logos/` | Logo options (option 1 "Velocity" was chosen) |

Model keys: `su7`, `su7ultra`, `skynomad`, `visiongt`.

## Content / data
All content is data-driven — edit these files, not the page code:
- `js/models-data.js` — galleries, road-test videos (`VIDEOS`), trims, prices, specs
- `js/news-data.js` — articles and article body text

> Note: current figures, prices, articles and videos are **placeholder (dummy) data**.
> Images are temporary crops from the two mockup PNGs until real assets are added.

## Run locally
Any static server works, e.g.:
```
python -m http.server 8000
```
then open http://localhost:8000

When changing CSS/JS, bump the `?v=` version in the `<link>`/`<script>` tags so browsers load the new files.
