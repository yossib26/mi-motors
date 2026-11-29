// ---- Model page: model.html?model=<su7|su7ultra|skynomad|visiongt> ----
// Depends on: common.js, models-data.js (MODEL_DATA, GALLERIES), news-data.js (NEWS)

const KWH_PRICE = 0.64;   // ₪ per kWh, home charging — used for "cost per 100 km" (dummy assumption)
const BRANCHES = ['תל אביב', 'חיפה', 'ירושלים', 'באר שבע'];

const key = new URLSearchParams(location.search).get('model');
const data = MODEL_DATA[key];
const root = document.getElementById('modelRoot');
const num = (v, d = 0) => Number(v).toLocaleString('he-IL', {minimumFractionDigits: d, maximumFractionDigits: d});
const price = v => '₪' + num(v);
let trimIdx = Math.max(0, data ? data.trims.findIndex(t => t.recommended) : 0);

// ---------- Not found ----------
function notFound() {
  document.title = 'הדגם לא נמצא | mi-motors';
  root.innerHTML = `
    <div class="wrap art-missing">
      <h1>הדגם לא נמצא</h1>
      <p>בחרו אחד מהדגמים שלנו:</p>
      <div class="missing-links">${Object.keys(MODEL_DATA).map(k => `<a class="btn btn-light-outline" href="model.html?model=${k}">${esc(MODELS[k].name)}</a>`).join('')}</div>
    </div>`;
}

// ---------- Sections ----------
function heroHtml(m, d) {
  const t = d.trims;
  const minPrice = Math.min(...t.filter(x => x.price).map(x => x.price));
  const stats = [
    [num(Math.max(...t.map(x => x.energy.range))), 'ק״מ', 'טווח עד'],
    [num(Math.min(...t.map(x => x.perf.accel)), 2), 'שנ׳', '0-100 קמ״ש'],
    [num(Math.max(...t.map(x => x.perf.hp))), 'כ״ס', 'הספק עד'],
    d.concept ? ['קונספט', '', 'לא למכירה'] : [price(minPrice), '', 'החל מ-']
  ];
  return `
  <section class="mhero">
    <div class="wrap mhero-in">
      <div class="mhero-text">
        <nav class="crumbs" aria-label="פירורי לחם"><a href="index.html">דף הבית</a><span>/</span><a href="index.html#models">דגמי רכבים</a><span>/</span><span>${esc(m.name)}</span></nav>
        ${d.concept ? '<span class="concept-badge">רכב קונספט</span>' : ''}
        <h1>${esc(m.name)}</h1>
        <p class="tagline">${esc(d.tagline)}</p>
        <p class="intro">${esc(d.intro)}</p>
        <div class="hero-ctas">
          <a href="#test-drive" class="btn btn-dark">${d.concept ? 'הרשמה לעדכונים' : 'הזמנת נסיעת מבחן'} ${ARROW}</a>
          ${d.concept ? '' : '<a href="#prices" class="btn btn-light-outline">למחירים</a>'}
        </div>
      </div>
      <div class="slot mhero-img" data-gal="m"></div>
    </div>
    <div class="wrap">
      <dl class="key-stats">
        ${stats.map(([v, u, l]) => `<div><dt>${l}</dt><dd>${v}${u ? `<small>${u}</small>` : ''}</dd></div>`).join('')}
      </dl>
    </div>
  </section>`;
}

function subnavHtml(m, d) {
  const links = [['gallery', 'גלריה'], ['performance', 'ביצועים'], ['energy', 'צריכה וטעינה'], ['specs', 'מפרט'], ['prices', 'מחירים']];
  return `
  <nav class="subnav" aria-label="ניווט בעמוד">
    <div class="wrap subnav-in">
      <strong>${esc(m.name)}</strong>
      <div class="subnav-links">${links.map(([id, l]) => `<a href="#${id}" data-sec="${id}">${l}</a>`).join('')}</div>
      <a href="#test-drive" class="btn btn-dark btn-sm">${d.concept ? 'הרשמה' : 'נסיעת מבחן'}</a>
    </div>
  </nav>`;
}

const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';

function galleryHtml() {
  const items = Object.values(GALLERIES[key] || {}).filter(Boolean);
  const vids = VIDEOS[key] || [];
  return `
  <section id="gallery" class="msec">
    <div class="wrap">
      <div class="sec-head">
        <h2>גלריה</h2>
        ${vids.length ? `
        <div class="trim-tabs gal-tabs" role="tablist" aria-label="סוג מדיה">
          <button role="tab" data-pane="photos" aria-selected="true">תמונות<span class="count">${items.length}</span></button>
          <button role="tab" data-pane="videos" aria-selected="false"><span class="lbl-long">סרטוני מבחני דרכים</span><span class="lbl-short">סרטונים</span><span class="count">${vids.length}</span></button>
        </div>` : ''}
        <span class="gal-count" id="galCount"></span>
      </div>

      <div class="gal-pane" data-pane="videos" hidden>
        <div class="vid-player" id="vidPlayer"></div>
        <div class="vid-list">
          ${vids.map((v, i) => `
          <button class="vid-card" data-v="${i}">
            <span class="vid-thumb-wrap">
              <span class="slot vid-thumb" data-vposter="${i}"></span>
              <span class="vid-play-sm">${PLAY_ICON}</span>
              <span class="vid-dur">${esc(v.duration)}</span>
            </span>
            <span class="vid-title">${esc(v.title)}</span>
            <span class="vid-src">${esc(v.source)}</span>
          </button>`).join('')}
        </div>
      </div>

      <div class="gal-pane" data-pane="photos">
      <div class="gal-viewer">
        <div class="slot gal-main" id="galMain"></div>
        ${items.length > 1 ? `
        <button class="gal-arrow prev" id="galPrev" aria-label="התמונה הקודמת"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>
        <button class="gal-arrow next" id="galNext" aria-label="התמונה הבאה"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button>` : ''}
      </div>
      <div class="gal-thumbs" id="galThumbs">
        ${items.map((_, i) => `<button class="slot gal-thumb" data-i="${i}" aria-label="תמונה ${i + 1}"></button>`).join('')}
        ${items.length < 3 ? '<div class="slot gal-thumb more-soon"></div>' : ''}
      </div>
      </div>
    </div>
  </section>`;
}

function trimTabs(id) {
  if (data.trims.length < 2) return '';
  return `<div class="trim-tabs" role="tablist" aria-label="בחירת גרסה" data-tabs="${id}">
    ${data.trims.map((t, i) => `<button role="tab" data-i="${i}">${esc(t.name)}</button>`).join('')}</div>`;
}

const tile = (value, unit, label, note = '') =>
  `<div class="tile-stat"><span class="t-label">${label}</span><span class="t-value">${value}<small>${unit}</small></span>${note ? `<span class="t-note">${note}</span>` : ''}</div>`;

function perfTiles(t) {
  const p = t.perf;
  return [
    tile(num(p.hp), 'כ״ס', 'הספק מרבי'),
    tile(num(p.torque), 'ניוטון-מטר', 'מומנט מרבי'),
    tile(num(p.accel, 2), 'שניות', 'תאוצה 0-100 קמ״ש'),
    tile(num(p.top), 'קמ״ש', 'מהירות מרבית')
  ].join('');
}

function energyTiles(t) {
  const e = t.energy;
  return [
    tile(num(e.range), 'ק״מ', 'טווח נסיעה (WLTP)'),
    tile(num(e.cons, 1), 'קוט״ש / 100 ק״מ', 'צריכה ממוצעת'),
    tile(num(e.battery, 1), 'קוט״ש', 'קיבולת סוללה'),
    tile(num(e.dc), 'דקות', 'טעינה מהירה DC', '10% עד 80%'),
    tile(e.ac ? num(e.ac, 1) : '—', e.ac ? 'שעות' : '', 'טעינה ביתית AC', '0% עד 100%, מטען 11 קילוואט'),
    tile('₪' + num(e.cons * KWH_PRICE, 1), '', 'עלות ל-100 ק״מ', `טעינה ביתית, ${num(KWH_PRICE, 2)} ₪ לקוט״ש`)
  ].join('');
}

function perfHtml() {
  return `
  <section id="performance" class="msec alt">
    <div class="wrap">
      <div class="sec-head"><h2>נתוני ביצועים</h2>${trimTabs('perf')}</div>
      <div class="tiles-grid four" id="perfTiles"></div>
    </div>
  </section>`;
}

function energyHtml() {
  return `
  <section id="energy" class="msec">
    <div class="wrap">
      <div class="sec-head"><h2>צריכה וטעינה</h2>${trimTabs('energy')}</div>
      <div class="tiles-grid three" id="energyTiles"></div>
      <p class="fine">נתוני הטווח והצריכה לפי תקן WLTP. הטווח בפועל משתנה בהתאם לסגנון הנהיגה, מזג האוויר ותנאי הדרך.</p>
    </div>
  </section>`;
}

function specsHtml() {
  const T = data.trims;
  const auto = [
    {group:'ביצועים', rows:[
      ['הספק (כ״ס)', T.map(t => num(t.perf.hp))],
      ['מומנט (ניוטון-מטר)', T.map(t => num(t.perf.torque))],
      ['0-100 קמ״ש (שניות)', T.map(t => num(t.perf.accel, 2))],
      ['מהירות מרבית (קמ״ש)', T.map(t => num(t.perf.top))]
    ]},
    {group:'סוללה וצריכה', rows:[
      ['קיבולת סוללה (קוט״ש)', T.map(t => num(t.energy.battery, 1))],
      ['טווח WLTP (ק״מ)', T.map(t => num(t.energy.range))],
      ['צריכה (קוט״ש / 100 ק״מ)', T.map(t => num(t.energy.cons, 1))],
      ['טעינה מהירה 10%-80% (דקות)', T.map(t => num(t.energy.dc))]
    ]}
  ];
  // Values without Hebrew letters (e.g. "4,997 / 1,963 / 1,455") are rendered LTR so their order isn't flipped
  const cell = (v, i) => {
    const s = String(Array.isArray(v) ? v[i] : v);
    return /[֐-׿]/.test(s) ? esc(s) : `<span dir="ltr">${esc(s)}</span>`;
  };
  const groups = [...auto, ...data.specs];
  return `
  <section id="specs" class="msec alt">
    <div class="wrap">
      <div class="sec-head"><h2>מפרט טכני</h2></div>
      <div class="spec-wrap">
        <table class="spec-table">
          <thead><tr><th scope="col">מאפיין</th>${T.map(t => `<th scope="col">${esc(t.name)}</th>`).join('')}</tr></thead>
          ${groups.map(g => `
          <tbody>
            <tr class="g-row"><th colspan="${T.length + 1}" scope="colgroup">${esc(g.group)}</th></tr>
            ${g.rows.map(([label, v]) => `<tr><th scope="row">${esc(label)}</th>${T.map((_, i) => `<td>${cell(v, i)}</td>`).join('')}</tr>`).join('')}
          </tbody>`).join('')}
        </table>
      </div>
      <p class="fine">המפרט עשוי להשתנות. הנתונים המחייבים הם אלה המופיעים בהזמנת הרכב.</p>
    </div>
  </section>`;
}

function pricesHtml() {
  if (data.concept) return `
  <section id="prices" class="msec">
    <div class="wrap">
      <div class="sec-head"><h2>מחירים</h2></div>
      <div class="concept-note">
        <b>ה-${esc(MODELS[key].name)} הוא רכב קונספט ואינו מוצע למכירה.</b>
        <span>הירשמו לעדכונים כדי לשמוע ראשונים על דגמי ייצור בהשראתו.</span>
        <a href="#test-drive" class="btn btn-dark">הרשמה לעדכונים ${ARROW}</a>
      </div>
    </div>
  </section>`;
  return `
  <section id="prices" class="msec">
    <div class="wrap">
      <div class="sec-head"><h2>מחירים וגרסאות</h2></div>
      <div class="price-grid">
        ${data.trims.map((t, i) => `
        <div class="price-card${t.recommended ? ' rec' : ''}">
          ${t.recommended ? '<span class="rec-badge">הכי משתלם</span>' : ''}
          <h3>${esc(t.name)}</h3>
          <div class="p-from">החל מ-</div>
          <div class="p-value">${price(t.price)}</div>
          <ul>${t.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
          <div class="p-meta">${num(t.energy.range)} ק״מ טווח · ${num(t.perf.accel, 2)} שנ׳ ל-100</div>
          <button class="btn ${t.recommended ? 'btn-orange' : 'btn-dark'}" data-pick="${i}">בחירת גרסה ונסיעת מבחן</button>
        </div>`).join('')}
      </div>
      <p class="fine">המחירים כוללים מע״מ ואינם כוללים אגרת רישוי והובלה. המחירים נכונים ליום הפרסום וכפופים לשינויים.</p>
    </div>
  </section>`;
}

function formHtml() {
  const c = data.concept;
  return `
  <section id="test-drive" class="msec alt">
    <div class="wrap form-wrap">
      <div class="form-text">
        <h2>${c ? 'הרשמה לעדכונים' : 'הזמנת נסיעת מבחן'}</h2>
        <p>${c ? 'השאירו פרטים ונעדכן אתכם ראשונים בכל חדש.' : 'השאירו פרטים ונציג יחזור אליכם לתיאום נסיעת מבחן באחד ממרכזי החוויה שלנו.'}</p>
      </div>
      <form class="lead-form" id="leadForm" novalidate>
        <label>שם מלא<input name="name" required autocomplete="name"></label>
        <label>טלפון<input name="phone" type="tel" required autocomplete="tel" inputmode="tel" pattern="0[0-9\\-]{8,11}"></label>
        <label>דוא״ל<input name="email" type="email" autocomplete="email"></label>
        ${c ? '' : `<label>גרסה<select name="trim" id="trimSelect">${data.trims.map((t, i) => `<option value="${i}">${esc(t.name)}</option>`).join('')}</select></label>
        <label>מרכז חוויה<select name="branch">${BRANCHES.map(b => `<option>${b}</option>`).join('')}</select></label>`}
        <label class="check"><input type="checkbox" name="consent" required> אני מאשר/ת קבלת פניות ועדכונים</label>
        <button class="btn btn-orange" type="submit">${c ? 'הרשמה' : 'שליחה'} ${ARROW}</button>
        <p class="form-msg" id="formMsg" role="status"></p>
      </form>
    </div>
  </section>`;
}

function newsHtml() {
  const items = NEWS.filter(n => n.model === key).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  if (!items.length) return '';
  return `
  <section class="msec">
    <div class="wrap">
      <div class="sec-head"><h2>חדשות ${esc(MODELS[key].name)}</h2><a class="more" href="news.html?model=${key}">לכל הכתבות ${ARROW}</a></div>
      <div class="ngrid">${items.map(newsCard).join('')}</div>
    </div>
  </section>`;
}

// ---------- Behaviour ----------
function setTrim(i) {
  trimIdx = i;
  const t = data.trims[i];
  document.getElementById('perfTiles').innerHTML = perfTiles(t);
  document.getElementById('energyTiles').innerHTML = energyTiles(t);
  document.querySelectorAll('.trim-tabs[data-tabs] button').forEach(b => b.setAttribute('aria-selected', +b.dataset.i === i));
  const sel = document.getElementById('trimSelect');
  if (sel) sel.value = i;
}

async function initGallery() {
  const items = Object.values(GALLERIES[key] || {}).filter(Boolean);
  const main = document.getElementById('galMain');
  const thumbs = [...document.querySelectorAll('.gal-thumb[data-i]')];
  let cur = 0;
  await mockupsLoaded;
  document.querySelectorAll('[data-gal]').forEach(s => fillSlot(s, (GALLERIES[key] || {})[s.dataset.gal]));
  thumbs.forEach((b, i) => fillSlot(b, items[i]));
  const more = document.querySelector('.more-soon'); if (more) fillSlot(more, null);
  const show = i => {
    if (!items.length) return fillSlot(main, null);
    cur = (i + items.length) % items.length;
    fillSlot(main, items[cur]);
    thumbs.forEach((b, k) => b.classList.toggle('active', k === cur));
    document.getElementById('galCount').textContent = `${cur + 1} / ${items.length}`;
  };
  thumbs.forEach((b, i) => b.onclick = () => show(i));
  const prev = document.getElementById('galPrev'), next = document.getElementById('galNext');
  if (prev) { prev.onclick = () => show(cur - 1); next.onclick = () => show(cur + 1); }
  show(0);

  // Photos / videos tabs
  const count = document.getElementById('galCount');
  document.querySelectorAll('.gal-tabs button').forEach(b => b.onclick = () => {
    const pane = b.dataset.pane;
    document.querySelectorAll('.gal-tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    document.querySelectorAll('.gal-pane').forEach(p => p.hidden = p.dataset.pane !== pane);
    count.hidden = pane !== 'photos';
    if (pane !== 'videos') selectVideo(curVideo, false);   // leaving the tab stops playback
  });
  initVideos();

  // Deep link from the homepage: model.html?model=su7&video=0 opens that video in the gallery
  const vParam = new URLSearchParams(location.search).get('video');
  if (vParam !== null && (VIDEOS[key] || [])[+vParam]) {
    document.querySelector('.gal-tabs [data-pane=videos]').click();
    selectVideo(+vParam, false);
    document.getElementById('gallery').scrollIntoView({behavior: 'instant', block: 'start'});
  }
}

// ---------- Videos ----------
let curVideo = 0;

// Accepts a YouTube ID or a youtube.com / youtu.be link
function youtubeId(v) {
  if (!v) return '';
  const m = String(v).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : (/^[\w-]{11}$/.test(v) ? v : '');
}

function selectVideo(i, autoplay) {
  const vids = VIDEOS[key] || [];
  const v = vids[i];
  const player = document.getElementById('vidPlayer');
  if (!v || !player) return;
  curVideo = i;
  document.querySelectorAll('.vid-card').forEach(c => c.classList.toggle('active', +c.dataset.v === i));

  const yt = youtubeId(v.youtube);
  if (autoplay && yt) {
    player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0" title="${esc(v.title)}"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    return;
  }
  if (autoplay && v.mp4) {
    player.innerHTML = `<video src="${esc(v.mp4)}" controls autoplay playsinline title="${esc(v.title)}"></video>`;
    return;
  }
  // Poster state
  player.innerHTML = `
    <div class="slot vid-poster"></div>
    <div class="vid-shade"></div>
    <button class="vid-big-play" aria-label="הפעלת הסרטון: ${esc(v.title)}">${PLAY_ICON}</button>
    <div class="vid-info"><b>${esc(v.title)}</b><span>${esc(v.source)} · ${esc(v.duration)}</span></div>
    ${autoplay ? '<div class="vid-soon" role="status">הסרטון יתווסף בקרוב</div>' : ''}`;
  fillSlot(player.querySelector('.vid-poster'), v.poster);
  player.querySelector('.vid-big-play').onclick = () => selectVideo(i, true);
}

function initVideos() {
  const vids = VIDEOS[key] || [];
  if (!vids.length) return;
  document.querySelectorAll('[data-vposter]').forEach(s => fillSlot(s, vids[+s.dataset.vposter].poster));
  document.querySelectorAll('.vid-card').forEach(c => c.onclick = () => {
    selectVideo(+c.dataset.v, true);
    document.getElementById('vidPlayer').scrollIntoView({behavior: 'smooth', block: 'nearest'});
  });
  selectVideo(0, false);
}

function initSubnav() {
  const links = [...document.querySelectorAll('.subnav-links a')];
  const obs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.dataset.sec === e.target.id));
  }), {rootMargin: '-45% 0px -50% 0px'});
  links.forEach(a => obs.observe(document.getElementById(a.dataset.sec)));
}

function initForm() {
  const form = document.getElementById('leadForm');
  const msg = document.getElementById('formMsg');
  form.onsubmit = e => {
    e.preventDefault();
    form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
    const bad = [...form.querySelectorAll('input')].filter(el => !el.checkValidity());
    bad.forEach(el => (el.type === 'checkbox' ? el.parentElement : el).classList.add('invalid'));
    if (bad.length) { msg.className = 'form-msg err'; msg.textContent = 'נא למלא את כל שדות החובה בצורה תקינה.'; bad[0].focus(); return; }
    // DEMO: nothing is sent anywhere. Connect to a real endpoint / CRM here.
    msg.className = 'form-msg ok';
    msg.textContent = `תודה ${form.name.value.trim()}! הפרטים התקבלו ונציג יחזור אליך בהקדם.`;
    form.reset(); if (document.getElementById('trimSelect')) document.getElementById('trimSelect').value = trimIdx;
  };
}

// ---------- Render ----------
function render() {
  const m = MODELS[key];
  document.title = `${m.name} | mi-motors`;
  root.innerHTML = heroHtml(m, data) + subnavHtml(m, data) + galleryHtml() + perfHtml() + energyHtml() + specsHtml() + pricesHtml() + formHtml() + newsHtml();

  document.querySelectorAll('.trim-tabs[data-tabs] button').forEach(b => b.onclick = () => setTrim(+b.dataset.i));
  document.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
    setTrim(+b.dataset.pick);
    document.getElementById('test-drive').scrollIntoView({behavior: 'smooth'});
  });
  setTrim(trimIdx);
  initGallery();
  initSubnav();
  initForm();
  paintImages(root);
}

data ? render() : notFound();
