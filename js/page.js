// ---- Content pages (technology.html, smart-home.html, about.html, ...) ----
// The page key comes from <main id="pageRoot" data-page="<key>">; content lives in js/pages-data.js.
// Depends on: common.js, models-data.js (GALLERIES — for car photos), pages-data.js (CONTENT_PAGES)

// ---------- Marketing art: generated SVG "product shots" used as dummy images ----------
const ICONS = {
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  battery: '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
  home: '<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  tablet: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M11 17h2"/>',
  watch: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 10v2l1.5 1.5"/>',
  band: '<rect x="8" y="7" width="8" height="10" rx="4"/><path d="M10 7V2h4v5M10 17v5h4v-5"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  car: '<path d="M3 13l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v4a1 1 0 0 1-1 1h-1M3 13v4a1 1 0 0 0 1 1h1M3 13h18"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  speaker: '<rect x="5" y="2" width="14" height="20" rx="3"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6.5" r="1"/>',
  headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20a4 4 0 0 1-4 2h-2"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.8-.6-.6-2.8z"/>',
  pin: '<path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
  factory: '<path d="M2 21V10l6 4V10l6 4V6l8 5v10z"/><path d="M6 17h2M11 17h2M16 17h2"/>',
  lamp: '<path d="M9 18h6M10 22h4"/><path d="M12 2a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 2z"/>',
  tv: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  earbuds: '<path d="M7 4a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h1V4zM17 4a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-1V4z"/><path d="M8 12v7M16 12v7"/>',
  robot: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/>',
  scooter: '<circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M8 17.5h8l-3-11h3M13 6.5h-2"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  refresh: '<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>',
  gauge: '<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 14 4-5"/><circle cx="12" cy="14" r="1.2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  cap: '<path d="M3 15a9 9 0 0 1 18 0z"/><path d="M12 6V4M21 15h-3"/>',
  phoneCall: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  heart: '<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
  snow: '<path d="M12 2v20M4 7l16 10M4 17 20 7"/>',
  camera: '<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>'
};
// [background from, background to, glow]
const THEMES = {
  orange: ['#170c05', '#3d1a05', '#ff6a00'],
  blue:   ['#061428', '#0c3566', '#3fa9ff'],
  teal:   ['#041b1a', '#0a4440', '#2de0c0'],
  violet: ['#110a26', '#30186a', '#a678ff'],
  sand:   ['#2a1d13', '#7a5638', '#ffc58a'],
  steel:  ['#0c0f14', '#28313c', '#c9d6e3'],
  rose:   ['#22080f', '#5e1430', '#ff6b9a'],
  green:  ['#071a0c', '#145226', '#6ee787']
};
let artN = 0;
const icon = (k, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.spark}</svg>`;

function artSvg(a) {
  const T = THEMES[a.theme] || THEMES.orange, id = 'art' + (++artN), s = artN;
  const cx = 400, cy = 245, ang = s * 1.7;
  const side = s % 2;   // alternate the floating cards
  const pos = [[side ? 64 : 536, 58], [side ? 536 : 64, 352]];
  const chips = (a.chips || []).slice(0, 2).map((c, i) => {
    const [x, y] = pos[i];
    return `<g transform="translate(${x} ${y})">
      <rect width="200" height="76" rx="18" fill="#fff" fill-opacity=".09" stroke="#fff" stroke-opacity=".22"/>
      <circle cx="166" cy="38" r="15" fill="${T[2]}" fill-opacity=".9"/><circle cx="166" cy="38" r="6" fill="#fff"/>
      <text x="138" y="36" direction="ltr" text-anchor="end" fill="#fff" font-size="24" font-weight="800" font-family="Space Grotesk,Heebo,Arial,sans-serif">${esc(c[0])}</text>
      <text x="138" y="59" direction="rtl" text-anchor="start" fill="#fff" fill-opacity=".72" font-size="15" font-family="Heebo,Arial,sans-serif">${esc(c[1])}</text>
    </g>`;
  }).join('');
  return `<svg class="art" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(a.alt || a.label || '')}">
    <defs>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T[0]}"/><stop offset="1" stop-color="${T[1]}"/></linearGradient>
      <radialGradient id="${id}r"><stop offset="0" stop-color="${T[2]}" stop-opacity=".55"/><stop offset="1" stop-color="${T[2]}" stop-opacity="0"/></radialGradient>
      <pattern id="${id}p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".06"/></pattern>
      <linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#${id}g)"/>
    <rect width="800" height="500" fill="url(#${id}p)"/>
    <circle cx="${cx}" cy="${cy}" r="270" fill="url(#${id}r)"/>
    <circle cx="${cx}" cy="${cy}" r="115" fill="none" stroke="#fff" stroke-opacity=".18"/>
    <circle cx="${cx}" cy="${cy}" r="170" fill="none" stroke="#fff" stroke-opacity=".12" stroke-dasharray="3 9"/>
    <circle cx="${cx}" cy="${cy}" r="232" fill="none" stroke="#fff" stroke-opacity=".07"/>
    <circle cx="${(cx + 170 * Math.cos(ang)).toFixed(1)}" cy="${(cy + 170 * Math.sin(ang)).toFixed(1)}" r="6" fill="${T[2]}"/>
    <circle cx="${(cx + 232 * Math.cos(ang + 2.4)).toFixed(1)}" cy="${(cy + 232 * Math.sin(ang + 2.4)).toFixed(1)}" r="4" fill="#fff" fill-opacity=".8"/>
    <path d="M0 430C170 ${380 + side * 30} 300 480 470 430S720 ${370 + side * 20} 800 415" fill="none" stroke="${T[2]}" stroke-opacity=".45" stroke-width="2"/>
    <path d="M0 455C200 ${420 - side * 20} 330 500 520 452S740 420 800 440" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1.5"/>
    <rect x="${cx - 82}" y="${cy - 82}" width="164" height="164" rx="38" fill="url(#${id}t)" stroke="#fff" stroke-opacity=".35"/>
    <g transform="translate(${cx - 48} ${cy - 48}) scale(4)" fill="none" stroke="#fff" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">${ICONS[a.icon] || ICONS.spark}</g>
    ${chips}
    <text x="40" y="478" direction="ltr" text-anchor="start" fill="#fff" fill-opacity=".5" font-size="13" letter-spacing="3" font-family="JetBrains Mono,Consolas,monospace">MI-MOTORS · ${esc((a.label || '').toUpperCase())}</text>
  </svg>`;
}

// Images: {art:{...}} -> generated SVG;  {car:'su7'} -> model gallery photo;  crop object / path -> mockup crop / file
const pending = [];
function imgHtml(img, cls = '') {
  if (!img) return '';
  if (img.art) return `<div class="pimg ${cls}">${artSvg(img.art)}${img.badge ? `<span class="pimg-badge">${esc(img.badge)}</span>` : ''}</div>`;
  const item = img.car ? (GALLERIES[img.car] || {})[img.slot || 'm'] : img;
  pending.push(item);
  return `<div class="pimg ${cls}"><div class="slot" data-pimg="${pending.length - 1}"></div>${img.badge ? `<span class="pimg-badge">${esc(img.badge)}</span>` : ''}</div>`;
}

const btn = ([label, href, style = 'primary']) => `<a href="${esc(href)}" class="btn ${style === 'primary' ? 'btn-accent' : 'btn-glass'}">${esc(label)}${style === 'primary' ? ' ' + ARROW : ''}</a>`;
const head = s => (s.kicker || s.title || s.lead) ? `
  <div class="p-head${s.center ? ' center' : ''}">
    ${s.kicker ? `<span class="p-kicker">${esc(s.kicker)}</span>` : ''}
    ${s.title ? `<h2>${esc(s.title)}</h2>` : ''}
    ${s.lead ? `<p>${esc(s.lead)}</p>` : ''}
  </div>` : '';

// ---------- Section renderers ----------
const R = {
  hero: (s) => `
  <section class="p-hero">
    <div class="wrap p-hero-in">
      <div class="p-hero-text">
        <nav class="crumbs" aria-label="פירורי לחם"><a href="index.html">דף הבית</a><span>/</span><span>${esc(s.crumb)}</span></nav>
        <span class="p-kicker">${esc(s.kicker)}</span>
        <h1>${esc(s.title)}${s.highlight ? `<br><span class="grad">${esc(s.highlight)}</span>` : ''}</h1>
        <p class="lead">${esc(s.lead)}</p>
        ${s.ctas ? `<div class="p-ctas">${s.ctas.map(btn).join('')}</div>` : ''}
      </div>
      ${imgHtml(s.img, 'p-hero-img')}
    </div>
  </section>`,

  stats: (s) => `
  <section class="p-stats">
    <div class="wrap"><dl class="p-stats-in">
      ${s.items.map(([v, u, l]) => `<div><dt>${esc(l)}</dt><dd><b>${esc(v)}</b>${u ? `<small>${esc(u)}</small>` : ''}</dd></div>`).join('')}
    </dl></div>
  </section>`,

  split: (s) => `
  <section class="p-sec${s.alt ? ' alt' : ''}">
    <div class="wrap p-split${s.flip ? ' flip' : ''}">
      <div class="p-split-text">
        ${s.kicker ? `<span class="p-kicker">${esc(s.kicker)}</span>` : ''}
        <h2>${esc(s.title)}</h2>
        ${(Array.isArray(s.text) ? s.text : [s.text]).map(p => `<p>${esc(p)}</p>`).join('')}
        ${s.bullets ? `<ul class="p-checks">${s.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        ${s.chips ? `<div class="p-mini">${s.chips.map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join('')}</div>` : ''}
        ${s.link ? `<a class="p-link" href="${esc(s.link[1])}">${esc(s.link[0])} ${ARROW}</a>` : ''}
      </div>
      ${imgHtml(s.img, 'p-split-img')}
    </div>
  </section>`,

  cards: (s) => `
  <section class="p-sec${s.alt ? ' alt' : ''}">
    <div class="wrap">
      ${head(s)}
      <div class="p-cards cols-${s.cols || 3}">
        ${s.items.map((c, i) => `
        <article class="p-card">
          <span class="p-card-ico">${icon(c.icon)}</span>
          <span class="p-card-n">${String(i + 1).padStart(2, '0')}</span>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.text)}</p>
          ${c.link ? `<a class="p-link sm" href="${esc(c.link[1])}">${esc(c.link[0])} ${ARROW}</a>` : ''}
        </article>`).join('')}
      </div>
    </div>
  </section>`,

  showcase: (s) => `
  <section class="p-sec${s.alt ? ' alt' : ''}">
    <div class="wrap">
      <div class="p-show">
        ${imgHtml(s.img, 'p-show-img')}
        <div class="p-show-cap">
          ${s.kicker ? `<span class="p-kicker">${esc(s.kicker)}</span>` : ''}
          <h2>${esc(s.title)}</h2>
          <p>${esc(s.text)}</p>
          ${s.specs ? `<div class="p-show-specs">${s.specs.map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join('')}</div>` : ''}
        </div>
      </div>
    </div>
  </section>`,

  products: (s) => `
  <section class="p-sec${s.alt ? ' alt' : ''}">
    <div class="wrap">
      ${head(s)}
      <div class="p-prods" data-n="${s.items.length}">
        ${s.items.map(p => `
        <article class="p-prod">
          ${imgHtml(p.img, 'p-prod-img')}
          ${p.tag ? `<span class="p-tag">${esc(p.tag)}</span>` : ''}
          <div class="p-prod-body">
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.desc)}</p>
            <div class="p-prod-foot">${p.price ? `<span class="p-price"><small>החל מ-</small><b dir="ltr">₪${Number(p.price).toLocaleString('he-IL')}</b></span>` : '<span></span>'}<a href="contact.html" class="p-prod-go" aria-label="לפרטים על ${esc(p.name)}">${ARROW}</a></div>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>`,

  timeline: (s) => `
  <section class="p-sec${s.alt ? ' alt' : ''}">
    <div class="wrap">
      ${head(s)}
      <ol class="p-timeline${s.steps ? ' steps' : ''}">
        ${s.items.map(([k, t, d]) => `<li><span class="p-tl-k">${esc(k)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>`,

  quote: (s) => `
  <section class="p-sec${s.alt ? ' alt' : ''}">
    <div class="wrap">
      <figure class="p-quote">
        <svg class="p-quote-mark" viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M20 10C11 13 6 20 6 29v9h14V24h-7c0-6 3-9 8-10zm22 0c-9 3-14 10-14 19v9h14V24h-7c0-6 3-9 8-10z"/></svg>
        <blockquote>${esc(s.text)}</blockquote>
        <figcaption><span class="p-avatar">${esc(s.name.trim()[0])}</span><span><b>${esc(s.name)}</b><small>${esc(s.role)}</small></span></figcaption>
      </figure>
    </div>
  </section>`,

  faq: (s) => `
  <section class="p-sec${s.alt ? ' alt' : ''}">
    <div class="wrap p-faq-wrap">
      ${head(s)}
      <div class="p-faq">
        ${s.items.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
      </div>
    </div>
  </section>`,

  contact: (s) => `
  <section class="p-sec">
    <div class="wrap p-contact">
      <div class="p-channels">
        ${head(s)}
        ${s.channels.map(([ic, t, v, href]) => `<a class="p-channel" href="${esc(href)}"><span class="p-card-ico">${icon(ic)}</span><span><small>${esc(t)}</small><b dir="ltr">${esc(v)}</b></span></a>`).join('')}
        <h3 class="p-branches-t">מרכזי החוויה והשירות</h3>
        <ul class="p-branches">${s.branches.map(([c, a, h]) => `<li>${icon('pin')}<span><b>${esc(c)}</b><small>${esc(a)}</small><small>${esc(h)}</small></span></li>`).join('')}</ul>
      </div>
      <form class="p-form" id="contactForm" novalidate>
        <h3>השאירו פרטים ונחזור אליכם</h3>
        <label>שם מלא<input name="name" required autocomplete="name"></label>
        <label>טלפון<input name="phone" type="tel" required pattern="0[0-9\\-]{8,11}" autocomplete="tel" dir="ltr"></label>
        <label>דוא״ל<input name="email" type="email" autocomplete="email" dir="ltr"></label>
        <label>נושא הפנייה<select name="topic">${s.topics.map(t => `<option>${esc(t)}</option>`).join('')}</select></label>
        <label class="full">הודעה<textarea name="msg" rows="4"></textarea></label>
        <label class="p-consent full"><input type="checkbox" name="ok" required> אני מאשר/ת קבלת מידע ועדכונים מ-mi-motors</label>
        <button class="btn btn-accent full" type="submit">שליחה ${ARROW}</button>
        <p class="form-msg full" id="contactMsg" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>`,

  cta: (s) => `
  <section class="p-cta-sec">
    <div class="wrap">
      <div class="p-cta">
        <div><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></div>
        <div class="p-ctas">${s.ctas.map(btn).join('')}</div>
      </div>
    </div>
  </section>`
};

// ---------- Render ----------
const pageRoot = document.getElementById('pageRoot');
const P = CONTENT_PAGES[pageRoot.dataset.page];
if (P) {
  // optional section ids (anchors such as #faq)
  pageRoot.innerHTML = P.sections.map(s => { const h = R[s.type](s); return s.id ? h.replace('<section ', `<section id="${s.id}" `) : h; }).join('');
  (async () => {
    await mockupsLoaded;
    pageRoot.querySelectorAll('[data-pimg]').forEach(el => fillSlot(el, pending[+el.dataset.pimg]));
  })();
  // Demo contact form: validates only, nothing is sent
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = document.getElementById('contactMsg');
    form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
    const bad = [...form.querySelectorAll('input')].filter(el => !el.checkValidity());
    bad.forEach(el => (el.type === 'checkbox' ? el.parentElement : el).classList.add('invalid'));
    if (bad.length) { msg.className = 'form-msg full err'; msg.textContent = 'נא למלא את כל שדות החובה בצורה תקינה.'; bad[0].focus(); return; }
    msg.className = 'form-msg full ok';
    msg.textContent = `תודה ${form.name.value.trim()}! קיבלנו את פנייתך ונחזור אליך בהקדם.`;
    form.reset();
  });
}
