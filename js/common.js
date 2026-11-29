// ---- Shared helpers (loaded on every page, before the page script) ----

// Image items used across the site are one of:
//   'images/su7/1.jpg'                       -> a real image file (preferred, once assets exist)
//   {s:'A'|'B', x, y, w, h, fit?:'contain', bg?}  -> a crop from mockup A / B (temporary)
//   null                                     -> "image coming soon" placeholder
const SRC = {
  A: 'Xiaomi Smart Cars Homepage Mockup.png',
  B: 'Xiaomi Vision GT_ חוויית העתיד החכמה.png'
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
const articleUrl = id => `article.html?id=${encodeURIComponent(id)}`;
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
}

// ---- Models dropdown: highlight the model page we're on ----
if (/model\.html$/.test(location.pathname)) {
  const cur = new URLSearchParams(location.search).get('model');
  document.querySelectorAll('.submenu a[data-model]').forEach(a => a.classList.toggle('current', a.dataset.model === cur));
}

// ---- Mobile menu ----
const burger = document.getElementById('burger');
if (burger) burger.onclick = () => document.getElementById('menu').classList.toggle('open');
