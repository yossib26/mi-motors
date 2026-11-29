// ---- News page ----
// Depends on: common.js (MODELS, newsCard, paintImages, esc, ...), news-data.js (NEWS)

const MODEL_ORDER = ['su7', 'su7ultra', 'skynomad', 'visiongt', 'general'];
const PER_SECTION = 3;           // cards per model section in the "all" view

const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
const params = new URLSearchParams(location.search);
const state = {
  model: MODELS[params.get('model')] ? params.get('model') : 'all',
  q: ''
};

const $ = id => document.getElementById(id);

// Old links (news.html?a=<id>) now go to the article page
if (params.get('a')) location.replace(articleUrl(params.get('a')));

// ---------- Tabs ----------
function renderTabs() {
  const counts = {all: NEWS.length};
  NEWS.forEach(n => counts[n.model] = (counts[n.model] || 0) + 1);
  const tabs = [['all', 'כל הכתבות'], ...MODEL_ORDER.filter(k => counts[k]).map(k => [k, MODELS[k].name])];
  $('tabs').innerHTML = tabs.map(([k, label]) =>
    `<button role="tab" data-model="${k}" aria-selected="${state.model === k}">${esc(label)}<span class="count">${counts[k]}</span></button>`
  ).join('');
  $('tabs').querySelectorAll('button').forEach(b => b.onclick = () => setModel(b.dataset.model));
}

function setModel(model) {
  state.model = model;
  const url = new URL(location.href);
  model === 'all' ? url.searchParams.delete('model') : url.searchParams.set('model', model);
  history.replaceState(null, '', url);
  $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.model === model));
  const tabsEl = $('tabs'), b = tabsEl.querySelector('[aria-selected=true]');
  const tr = tabsEl.getBoundingClientRect(), br = b.getBoundingClientRect();
  tabsEl.scrollBy({left: (br.left + br.width / 2) - (tr.left + tr.width / 2), behavior: 'smooth'});
  render();
  window.scrollTo({top: 0, behavior: 'smooth'});
}

// ---------- Templates ----------
function featured(n) {
  return `
  <a class="featured" href="${articleUrl(n.id)}">
    <div class="slot fthumb" data-img="news:${n.id}"></div>
    <div class="ftext">
      <span class="flabel">כתבה מובילה</span>
      <div class="tags"><span class="tag model">${esc(MODELS[n.model].name)}</span><span class="tag">${esc(n.category)}</span></div>
      <h2>${esc(n.title)}</h2>
      <p>${esc(n.excerpt)}</p>
      <div class="ncard-foot"><time datetime="${n.date}">${formatDate(n.date)}</time><span>${n.readTime} דק׳ קריאה</span></div>
      <span class="btn btn-dark">לקריאת הכתבה ${ARROW}</span>
    </div>
  </a>`;
}

function section(key, items, total, showAllBtn) {
  const m = MODELS[key];
  return `
  <section class="msection" aria-labelledby="h-${key}">
    <div class="mhead">
      ${m.thumb ? `<div class="slot mthumb" data-img="model:${key}"></div>` : '<div class="mthumb mlogo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7.5 9h6M7.5 12.5h6M7.5 16h4"/></svg></div>'}
      <div class="mtitle"><h2 id="h-${key}">${esc(m.name)}</h2><span>${total} כתבות</span></div>
      ${showAllBtn ? `<button class="more" data-model="${key}">לכל כתבות ${esc(shortName(key))} ${ARROW}</button>` : ''}
    </div>
    <div class="ngrid">${items.map(newsCard).join('')}</div>
    ${roadStrip(key)}
  </section>`;
}

// Road-test videos of a model, shown under its articles
function roadStrip(key) {
  const vids = VIDEOS[key] || [];
  if (!vids.length) return '';
  return `
    <div class="mroad">
      <div class="mroad-head">
        <h3><span class="mroad-icon">${ROAD_PLAY}</span>מבחני דרכים — ${esc(shortName(key))}</h3>
        <a class="more" href="model.html?model=${key}&video=0">לכל הסרטונים בעמוד הדגם ${ARROW}</a>
      </div>
      <div class="mroad-grid">${vids.map((_, i) => roadCard(key, i, false)).join('')}</div>
    </div>`;
}

// ---------- Render ----------
function render() {
  const q = state.q.trim().toLowerCase();
  const inModel = sorted.filter(n => state.model === 'all' || n.model === state.model);
  let feat = '', sections = '', results = '';

  if (q) {
    const hits = inModel.filter(n => [n.title, n.excerpt, n.category, MODELS[n.model].name].join(' ').toLowerCase().includes(q));
    results = hits.length ? `נמצאו ${hits.length} כתבות עבור "${esc(state.q.trim())}"` : '';
    sections = hits.length
      ? `<div class="ngrid">${hits.map(newsCard).join('')}</div>`
      : `<div class="empty"><b>לא נמצאו כתבות</b><span>נסו מילת חיפוש אחרת או בחרו "כל הכתבות"</span></div>`;
  } else if (state.model === 'all') {
    const top = inModel[0];
    feat = featured(top);
    sections = MODEL_ORDER.map(k => {
      const all = inModel.filter(n => n.model === k);
      const rest = all.filter(n => n !== top);
      return rest.length ? section(k, rest.slice(0, PER_SECTION), all.length, rest.length > PER_SECTION) : '';
    }).join('');
  } else {
    feat = inModel[0] ? featured(inModel[0]) : '';
    const rest = inModel.slice(1);
    sections = rest.length ? section(state.model, rest, inModel.length, false) : '';
  }

  $('featured').innerHTML = feat;
  $('sections').innerHTML = sections;
  $('results').hidden = !results;
  $('results').innerHTML = results;

  document.querySelectorAll('.more').forEach(b => b.onclick = () => setModel(b.dataset.model));
  paintImages(document.querySelector('.news-body'));
}

// ---------- Search ----------
let qTimer;
$('q').addEventListener('input', e => {
  clearTimeout(qTimer);
  qTimer = setTimeout(() => { state.q = e.target.value; render(); }, 150);
});

// ---------- Init ----------
renderTabs();
render();

// ---------- Road-test videos open full-screen ----------
document.addEventListener('click', e => {
  const card = e.target.closest('.mroad .road-card');
  if (!card) return;
  e.preventDefault();
  openVideo(card.dataset.k, +card.dataset.i);
});
