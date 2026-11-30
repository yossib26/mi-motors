"""Generate a unique URL for every model:  auto/<key>/index.html  ->  mi-motors.co.il/auto/<key>/

Each page is a copy of the model page template (model.html, and v2/model.html for v2/auto/<key>/)
with:
  - every relative link / asset path moved two folders up (../../)
  - window.MODEL_KEY / PAGE_BASE / ASSET_BASE set before the shared scripts
  - a per-model <title>, description and canonical URL (works without JS / for search engines)

The old model.html?model=<key> links redirect to the new URLs (js/model.js).

Run from the mi-auto folder after changing model.html (build_v2.py runs it too):
    python build_auto.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent
DOMAIN = 'https://mi-motors.co.il'
MODELS = {
    'su7':      ('Xiaomi SU7',       'סדאן ספורט חשמלית חכמה — מפרט, ביצועים, צריכה, מחירים ונסיעת מבחן.'),
    'su7ultra': ('Xiaomi SU7 Ultra', 'גרסת הביצועים הקיצונית של ה-SU7 — מפרט, ביצועים, מחירים ונסיעת מבחן.'),
    'skynomad': ('Xiaomi SkyNomad',  'רכב שטח חשמלי חכם — מפרט, ביצועים, צריכה, מחירים ונסיעת מבחן.'),
    'visiongt': ('Xiaomi Vision GT', 'רכב הקונספט של Xiaomi — עיצוב, טכנולוגיה ומפרט.'),
}
UP = '../../'
# relative = not absolute, not a scheme, not an in-page anchor
REL = r'(?![a-z][a-z0-9+.-]*:|/|#)'


def make_page(tpl, key, site):
    name, desc = MODELS[key]
    html = re.sub(rf'\b(href|src)="{REL}', rf'\1="{UP}', tpl)
    html = re.sub(r'<title>[^<]*</title>',
                  f'<title>{name} | mi-motors</title>\n'
                  f'<meta name="description" content="{desc}">\n'
                  f'<link rel="canonical" href="{DOMAIN}/{site}auto/{key}/">', html, count=1)
    # existing ASSET_BASE (v2) moves up too; otherwise add one
    if 'window.ASSET_BASE' in html:
        html = re.sub(r"window\.ASSET_BASE = '([^']*)';", lambda m: f"window.ASSET_BASE = '{UP}{m.group(1)}';", html)
        boot = ''
    else:
        boot = f"window.ASSET_BASE = '{UP}'; "
    boot += f"window.PAGE_BASE = '{UP}'; window.MODEL_KEY = '{key}';"
    m = re.search(r'<script>window\.ASSET_BASE[^<]*</script>\n|<script src="[^"]*js/common\.js', html)
    assert m, key
    html = html[:m.start()] + f'<script>{boot}</script>\n' + html[m.start():]
    # mark the current model in the dropdown without waiting for JS
    html = html.replace(f'data-model="{key}">', f'data-model="{key}" class="current" aria-current="page">', 1)
    assert 'window.MODEL_KEY' in html and 'href="model.html' not in html, key
    return html


def build(site=''):
    """site = '' for the main site, 'v2/' for the v2 site."""
    tpl = (ROOT / site / 'model.html').read_text(encoding='utf-8')
    for key in MODELS:
        out = ROOT / site / 'auto' / key / 'index.html'
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(make_page(tpl, key, site), encoding='utf-8')
        print(f'built {site}auto/{key}/')


def main():
    build('')
    for site in ('v2/', 'v3/'):
        if (ROOT / site / 'model.html').exists():
            build(site)


if __name__ == '__main__':
    main()
