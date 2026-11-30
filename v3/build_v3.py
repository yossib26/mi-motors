"""Build the v3 pages from the root (v1) pages.

v3 = the classic v1 design stretched to 100% of the screen width. It shares all content/data/JS
with the root site (../js/*.js) and only adds a layout layer:
  - styling -> ../css/*.css + v3/css/v3.css (full-width container + component adjustments)

Run from the mi-auto folder:  python v3/build_v3.py
(also rebuilds v3/auto/<model>/ via build_auto.py)
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'v3'
PAGES = ['index.html', 'news.html', 'article.html', 'model.html', 'compare.html', 'technology.html', 'smart-home.html',
         'products.html', 'lifestyle.html', 'about.html', 'service.html', 'contact.html']
VERSION = '20261130-3'


def build_page(html):
    # assets live one folder up
    html = html.replace('href="css/', 'href="../css/').replace('src="js/', 'src="../js/')
    html = html.replace('href="favicon.svg"', 'href="../favicon.svg"')
    # v3 layout layer after the last stylesheet
    last_css = list(re.finditer(r'<link rel="stylesheet" href="\.\./css/[^"]+">', html))[-1]
    html = html[:last_css.end()] + f'\n<link rel="stylesheet" href="css/v3.css?v={VERSION}">' + html[last_css.end():]
    # shared scripts load images from the root folder
    m = re.search(r'<script src="\.\./js/common\.js[^"]*"></script>', html)
    assert m
    html = html[:m.start()] + "<script>window.ASSET_BASE = '../';</script>\n" + html[m.start():]
    m = re.search(r'<body(?: class="([^"]*)")?>', html)
    assert m
    html = html[:m.start()] + f'<body class="{("v3 " + (m.group(1) or "")).strip()}">' + html[m.end():]
    # footer: links to the other versions
    html = html.replace('<div class="copy">© 2026 mi-motors.co.il. כל הזכויות שמורות.</div>',
                        '<div class="copy"><span>© 2026 mi-motors.co.il. כל הזכויות שמורות.</span> · '
                        '<a href="../index.html">לגרסה הקלאסית</a> · <a href="../v2/index.html">לגרסה הכהה (v2)</a></div>')
    assert 'css/v3.css' in html and 'window.ASSET_BASE' in html
    return html


def main():
    OUT.mkdir(exist_ok=True)
    for name in PAGES:
        (OUT / name).write_text(build_page((ROOT / name).read_text(encoding='utf-8')), encoding='utf-8')
        print('built v3/' + name)
    sys.path.insert(0, str(ROOT))
    import build_auto
    build_auto.build('v3/')


if __name__ == '__main__':
    main()
