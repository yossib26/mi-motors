"""Build the v2 pages from the root pages.

v2 shares all content/data/JS with the root site (../js/*.js) and only changes:
  - styling   -> ../css/*.css + v2/css/v2.css (dark hi-tech theme layer)
  - header    -> adds a "test drive" CTA
  - homepage  -> new hero ("screen" + live stats), tech ticker, numbered sections, CTA band
  - footer    -> link back to the classic version

Run from the mi-auto folder:  python v2/build_v2.py
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'v2'
PAGES = ["index.html", "news.html", "article.html", "model.html", "compare.html", "technology.html", "smart-home.html", "products.html", "lifestyle.html", "about.html", "service.html", "contact.html"]
FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;700;800'
         '&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">')
ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
         'stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>')
PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>'


def one(pattern, text, flags=re.S):
    m = re.search(pattern, text, flags)
    assert m, pattern
    return m


def common(html, version):
    # assets live one folder up
    html = re.sub(r'href="css/', 'href="../css/', html)
    html = re.sub(r'src="js/', 'src="../js/', html)
    html = html.replace('href="favicon.svg"', 'href="../favicon.svg"')
    # fonts: Heebo (Hebrew) + Space Grotesk (Latin/numbers) + JetBrains Mono (labels)
    html = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?family=Heebo[^"]*" rel="stylesheet">', FONTS, html)
    # v2 theme layer after the last stylesheet
    last_css = list(re.finditer(r'<link rel="stylesheet" href="\.\./css/[^"]+">', html))[-1]
    html = html[:last_css.end()] + f'\n<link rel="stylesheet" href="css/v2.css?v={version}">' + html[last_css.end():]
    html = html.replace('</title>', '</title>\n<meta name="theme-color" content="#06080b">', 1)
    # images in ../ for the shared scripts
    first_js = one(r'<script src="\.\./js/common\.js[^"]*"></script>', html)
    html = html[:first_js.start()] + "<script>window.ASSET_BASE = '../';</script>\n" + html[first_js.start():]
    html = html.replace('</body>', f'<script src="js/v2.js?v={version}"></script>\n</body>')
    m = one(r'<body(?: class="([^"]*)")?>', html)
    cls = ('v2 ' + (m.group(1) or '')).strip()
    html = html[:m.start()] + f'<body class="{cls}">' + html[m.end():]
    # header: test-drive CTA before the burger
    html = html.replace('<button class="icon-btn burger"',
                        '<a href="auto/su7/#test-drive" class="btn btn-glow btn-sm hdr-cta">נסיעת מבחן</a>\n'
                        '      <button class="icon-btn burger"', 1)
    # footer: model links (some pages still had "#") + link back to the classic site
    for key, name in [('su7', 'Xiaomi SU7'), ('su7ultra', 'Xiaomi SU7 Ultra'), ('skynomad', 'Xiaomi SkyNomad'), ('visiongt', 'Xiaomi Vision GT')]:
        html = html.replace(f'<li><a href="#">{name}</a></li>', f'<li><a href="auto/{key}/">{name}</a></li>')
    html = html.replace('<div class="copy">© 2026 mi-motors.co.il. כל הזכויות שמורות.</div>',
                        '<div class="copy"><span>© 2026 mi-motors.co.il. כל הזכויות שמורות.</span>'
                        '<a href="../index.html" class="classic-link">לגרסה הקלאסית של האתר</a></div>')
    return html


HERO = f'''<!-- ================= HERO (v2) ================= -->
<section class="v2-hero" aria-roledescription="carousel" aria-label="דגמים מובילים">
  <div class="hero-grid-bg" aria-hidden="true"></div>
  <div class="wrap v2-hero-in">
    <div class="v2-hero-text">
      <span class="kicker"><i class="pulse"></i>ELECTRIC MOBILITY · 2026</span>
      <h1>הדור הבא של<br><span class="grad">הנהיגה החשמלית</span></h1>
      <p class="lead">רכבים חשמליים חכמים שמתחברים לטלפון, לבית ולעולם שלכם — עם טווח ארוך, טעינה מהירה וביצועים של מכונית ספורט.</p>
      <div class="hero-ctas">
        <a href="#models" class="btn btn-glow">לגלות את הדגמים {ARROW}</a>
        <a href="#road-tests" class="btn btn-ghost"><span class="play-dot">{PLAY}</span>מבחני דרכים</a>
      </div>
      <dl class="v2-stats">
        <div><dt>טווח מרבי</dt><dd><b data-count="800">800</b><small>ק״מ</small></dd></div>
        <div><dt>0-100 קמ״ש</dt><dd><b data-count="1.98" data-decimals="2">1.98</b><small>שנ׳</small></dd></div>
        <div><dt>הספק עד</dt><dd><b data-count="1548">1,548</b><small>כ״ס</small></dd></div>
        <div><dt>טעינה מהירה</dt><dd><b data-count="480">480</b><small>kW</small></dd></div>
      </dl>
    </div>

    <div class="hero-screen">
      <div class="screen-top" aria-hidden="true">
        <span class="mono">MODEL_VIEWER.v2</span>
        <span class="live"><i></i>LIVE</span>
      </div>
      <div class="slides" id="slides">
        <div data-model="visiongt" data-name="Xiaomi Vision GT" class="slide active sky">
          <div class="crop car" style="--x:150;--y:222;--w:720;--h:192"></div>
          <div class="slide-cap"><span class="mono">01 / 03</span><b>Xiaomi Vision GT</b><small>עוצב על ידי הרוח</small></div>
        </div>
        <div data-model="su7" data-name="Xiaomi SU7" class="slide photo">
          <div class="crop bg" style="--x:355;--y:855;--w:634;--h:349"></div>
          <div class="slide-cap"><span class="mono">02 / 03</span><b>Xiaomi SU7</b><small>הספורט החשמלי החכם</small></div>
        </div>
        <div data-model="skynomad" data-name="Xiaomi SkyNomad" class="slide photo">
          <div class="crop bg b" style="--x:358;--y:615;--w:309;--h:177"></div>
          <div class="slide-cap"><span class="mono">03 / 03</span><b>Xiaomi SkyNomad</b><small>להגיע לכל מקום</small></div>
        </div>
      </div>
      <div class="screen-ctrl">
        <button class="arrow prev" id="prev" aria-label="הקודם"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>
        <div class="dots" id="dots"></div>
        <button class="arrow next" id="next" aria-label="הבא"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button>
        <a href="auto/visiongt/" id="heroLink" class="btn btn-glow btn-sm">לעמוד הדגם {ARROW}</a>
      </div>
    </div>
  </div>
</section>

<!-- ================= TECH TICKER ================= -->
<div class="ticker" aria-hidden="true"><div class="ticker-track">
  {"".join(f'<span>{t}</span>' for t in ["SU7", "SU7 ULTRA", "SKYNOMAD", "VISION GT", "800V ARCHITECTURE", "HyperOS", "OTA UPDATES", "480 kW CHARGING", "Cd 0.19"] * 2)}
</div></div>
'''

CTA_BAND = f'''<!-- ================= CTA BAND ================= -->
<section class="cta-band" data-reveal>
  <div class="wrap cta-in">
    <div>
      <span class="sec-index">05 / TEST DRIVE</span>
      <h2>מוכנים להרגיש את זה מאחורי ההגה?</h2>
      <p>קבעו נסיעת מבחן באחד ממרכזי החוויה שלנו — תל אביב, חיפה, ירושלים ובאר שבע.</p>
    </div>
    <a href="auto/su7/#test-drive" class="btn btn-glow btn-lg">הזמנת נסיעת מבחן {ARROW}</a>
  </div>
</section>

'''


def build_index(html):
    # replace classic hero with the v2 hero + ticker
    html = re.sub(r'<!-- ================= HERO ================= -->.*?</section>\n', HERO, html, count=1, flags=re.S)
    # numbered section labels
    html = html.replace('<div class="title">\n      <h2>דגמי רכבים</h2>',
                        '<div class="title" data-reveal>\n      <span class="sec-index">01 / MODELS</span>\n      <h2>דגמי רכבים</h2>', 1)
    html = html.replace('<div class="title start">\n      <h2>חדשות ועדכונים</h2>',
                        '<div class="title start" data-reveal>\n      <span class="sec-index">02 / NEWS</span>\n      <h2>חדשות ועדכונים</h2>', 1)
    html = html.replace('<span class="road-kicker">וידאו</span>', '<span class="sec-index">03 / ROAD TESTS</span>', 1)
    html = html.replace('<div class="title">\n      <h2>אדם<span class="x">×</span>',
                        '<div class="title" data-reveal>\n      <span class="sec-index">04 / ECOSYSTEM</span>\n      <h2>אדם<span class="x">×</span>', 1)
    html = html.replace('<section class="news" id="news" style="background:var(--soft)">', '<section class="news" id="news">')
    html = html.replace('<div class="feat">', '<div class="feat" data-reveal>', 1)
    html = html.replace('<div class="cards">', '<div class="cards" data-reveal>', 1)
    html = html.replace('<div class="tiles">', '<div class="tiles" data-reveal>', 1)
    html = html.replace('<!-- ================= FOOTER ================= -->', CTA_BAND + '<!-- ================= FOOTER ================= -->', 1)
    html = html.replace('<title>mi-motors | רכבים חשמליים חכמים</title>', '<title>mi-motors | הדור הבא של הנהיגה החשמלית</title>')
    return html


def main():
    version = '20261130-7'
    OUT.mkdir(exist_ok=True)
    for name in PAGES:
        html = (ROOT / name).read_text(encoding='utf-8')
        html = common(html, version)
        if name == 'index.html':
            html = build_index(html)
        assert 'window.ASSET_BASE' in html and 'css/v2.css' in html and 'hdr-cta' in html, name
        (OUT / name).write_text(html, encoding='utf-8')
        print('built v2/' + name)
    # per-model URLs: v2/auto/<key>/ (and auto/<key>/ for the main site)
    import sys
    sys.path.insert(0, str(ROOT))
    import build_auto
    build_auto.main()


if __name__ == '__main__':
    main()
