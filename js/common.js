// ---- Shared helpers (loaded on every page, before the page script) ----

// Image items used across the site are one of:
//   'images/su7/1.jpg'                       -> a real image file (preferred, once assets exist)
//   {s:'A'|'B', x, y, w, h, fit?:'contain', bg?}  -> a crop from mockup A / B (temporary)
//   null                                     -> "image coming soon" placeholder
// Pages in a sub-folder (e.g. v2/) set window.ASSET_BASE = '../' before loading this file.
const ASSET_BASE = window.ASSET_BASE || '';
// Pages below the site root (auto/<model>/) set window.PAGE_BASE = '../../' so generated links resolve.
const PAGE_BASE = window.PAGE_BASE || '';
// Model page URL: auto/<key>/  (e.g. mi-motors.co.il/auto/su7/)
const modelUrl = (k, q = '') => `${PAGE_BASE}auto/${k}/${q}`;
const SRC = {
  A: ASSET_BASE + 'Xiaomi Smart Cars Homepage Mockup.png',
  B: ASSET_BASE + 'Xiaomi Vision GT_ חוויית העתיד החכמה.png'
};

const MODELS = {
  su7:      {name: 'Xiaomi SU7',       thumb: {s:'A', x:538, y:670, w:186, h:76}},
  su7ultra: {name: 'Xiaomi SU7 Ultra', thumb: {s:'A', x:318, y:670, w:186, h:76}},
  skynomad: {name: 'Xiaomi SkyNomad',  thumb: {s:'A', x:760, y:668, w:186, h:76}},
  visiongt: {name: 'Xiaomi Vision GT', thumb: {s:'A', x:88,  y:670, w:186, h:76}},
  general:  {name: 'Xiaomi Auto',      thumb: null}
};

const mockups = {};
const mockupsLoaded = Promise.all(Object.entries(SRC).map(([k, src]) => new Promise(res => {
  const im = new Image(); im.onload = im.onerror = res; im.src = src; mockups[k] = im;
})));

const PLACEHOLDER = '<div class="ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>תמונה בקרוב</div>';

// Render an image item into a .slot element (call after mockupsLoaded resolves).
function fillSlot(slot, item) {
  slot.innerHTML = '';
  slot.classList.toggle('contain', !!(item && item.fit === 'contain'));
  slot.style.background = (item && item.bg) || '';
  if (!item) { slot.innerHTML = PLACEHOLDER; return; }
  if (typeof item === 'string') {
    const im = document.createElement('img'); im.src = item; im.alt = ''; im.loading = 'lazy'; slot.appendChild(im); return;
  }
  const c = document.createElement('canvas');
  c.width = item.w; c.height = item.h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(mockups[item.s], item.x, item.y, item.w, item.h, 0, 0, item.w, item.h);
  slot.appendChild(c);
}

// dd.mm.yyyy
function formatDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

// ---- News helpers (used by news.html and article.html; need news-data.js) ----
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shortName = key => MODELS[key].name.replace('Xiaomi ', '');
const articleUrl = id => `${PAGE_BASE}article.html?id=${encodeURIComponent(id)}`;
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-6-6 6 6 6"/></svg>';

function newsCard(n) {
  return `
  <a class="ncard" href="${articleUrl(n.id)}">
    <div class="slot nthumb" data-img="news:${n.id}"></div>
    <div class="ncard-body">
      <div class="tags">${n.model !== 'general' ? `<span class="tag model">${esc(shortName(n.model))}</span>` : ''}<span class="tag">${esc(n.category)}</span></div>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.excerpt)}</p>
      <div class="ncard-foot"><time datetime="${n.date}">${formatDate(n.date)}</time><span>${n.readTime} דק׳ קריאה</span></div>
    </div>
  </a>`;
}

// Fill every .slot[data-img="news:<id>" | "model:<key>"] inside root.
async function paintImages(root) {
  await mockupsLoaded;
  root.querySelectorAll('.slot[data-img]').forEach(s => {
    const [kind, key] = s.dataset.img.split(':');
    const item = kind === 'model' ? MODELS[key].thumb : (NEWS.find(n => n.id === key) || {}).image;
    fillSlot(s, item);
  });
  // road-test video posters (needs models-data.js)
  root.querySelectorAll('.slot[data-road]').forEach(s => {
    const [k, i] = s.dataset.road.split(':');
    fillSlot(s, ((VIDEOS[k] || [])[+i] || {}).poster || null);
  });
}

// ---- Road-test video card (homepage + news page; needs models-data.js) ----
const ROAD_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
function roadCard(k, i, showModel = true) {
  const v = VIDEOS[k][i];
  return `
    <a class="road-card" data-k="${k}" data-i="${i}" href="${modelUrl(k, '?video=' + i)}">
      <span class="road-thumb">
        <span class="slot" data-road="${k}:${i}"></span>
        <span class="road-play">${ROAD_PLAY}</span>
        <span class="road-dur">${esc(v.duration)}</span>
      </span>
      ${showModel ? `<span class="road-model">${esc(MODELS[k].name)}</span>` : `<span class="road-model">${esc(v.source)}</span>`}
      <span class="road-name">${esc(v.title)}</span>
    </a>`;
}

// ---- Models dropdown: highlight the model page we're on ----
{
  const cur = window.MODEL_KEY || (/model\.html$/.test(location.pathname) ? new URLSearchParams(location.search).get('model') : null);
  document.querySelectorAll('.submenu a[data-model]').forEach(a => a.classList.toggle('current', a.dataset.model === cur));
}

// Accepts a YouTube ID or a youtube.com / youtu.be link
function youtubeId(v) {
  if (!v) return '';
  const m = String(v).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : (/^[\w-]{11}$/.test(v) ? v : '');
}

// ---- Full-screen video player (100% width; close button, Esc or click outside closes) ----
// Removing the player element is what stops playback, so it runs directly on close (not only via the 'close' event).
function cleanupVideo() {
  const dlg = document.getElementById('vlb');
  if (dlg) dlg.innerHTML = '';
  document.documentElement.classList.remove('vlb-open');
}
function closeVideo() {
  const dlg = document.getElementById('vlb');
  cleanupVideo();
  if (dlg && dlg.open) dlg.close();
}
// i = index into VIDEOS[k], or a video object {youtube, title, source?, duration?}
function openVideo(k, i) {
  const v = typeof i === 'object' ? i : (VIDEOS[k] || [])[i];
  if (!v) return;
  const yt = youtubeId(v.youtube);
  let dlg = document.getElementById('vlb');
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.id = 'vlb';
    dlg.className = 'vlb';
    document.body.appendChild(dlg);
    dlg.addEventListener('close', cleanupVideo);      // Esc (native) still cleans up
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('vlb-stage')) closeVideo(); });
  }
  const player = yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1" title="${esc(v.title)}"
         allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
    : v.mp4
      ? `<video src="${esc(v.mp4)}" controls autoplay playsinline></video>`
      : `<div class="vlb-soon">הסרטון יתווסף בקרוב</div>`;
  dlg.setAttribute('aria-label', 'וידאו: ' + v.title);
  dlg.innerHTML = `
    <div class="vlb-bar">
      <div class="vlb-meta"><span>${[MODELS[k].name, v.source, v.duration].filter(Boolean).map(esc).join(' · ')}</span><b>${esc(v.title)}</b></div>
      <div class="vlb-actions">
        ${yt ? `<a class="vlb-yt" href="https://www.youtube.com/watch?v=${yt}" target="_blank" rel="noopener">צפייה ב-YouTube</a>` : ''}
        <button class="vlb-close" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg><span>סגירה</span></button>
      </div>
    </div>
    <div class="vlb-stage"><div class="vlb-frame">${player}</div></div>`;
  dlg.querySelector('.vlb-close').onclick = closeVideo;
  document.documentElement.classList.add('vlb-open');
  dlg.showModal();
  dlg.querySelector('.vlb-close').focus();
}

// ---- Mobile menu ----
const burger = document.getElementById('burger');
if (burger) burger.onclick = () => document.getElementById('menu').classList.toggle('open');
