// ---- Compare page: compare.html[?models=su7:pro,skynomad:n90] ----
// Depends on: common.js, models-data.js (MODEL_DATA, GALLERIES)

const CMP_KWH_PRICE = 0.64;   // ₪ per kWh, home charging (same assumption as the model page)
const ORDER = ['su7', 'su7ultra', 'skynomad', 'visiongt'];
const MIN_COLS = 2;
const cmpRoot = document.getElementById('cmpRoot');
const fmtNum = (v, d = 0) => Number(v).toLocaleString('he-IL', {minimumFractionDigits: d, maximumFractionDigits: d});
const defTrim = key => Math.max(0, MODEL_DATA[key].trims.findIndex(t => t.recommended));

// Spec row lookup from MODEL_DATA[key].specs (value may be per-trim array)
function specVal(key, ti, label) {
  for (const g of MODEL_DATA[key].specs) for (const [l, v] of g.rows) if (l === label) return Array.isArray(v) ? v[ti] : v;
  return null;
}

// Rows: get(trim, key, trimIndex) -> number | string | null.  best: 'max' | 'min' (numeric rows only)
const GROUPS = [
  {group: 'מחיר', rows: [
    {label: 'מחיר הגרסה', get: t => t.price, money: true, best: 'min', empty: 'טרם נקבע'}
  ]},
  {group: 'ביצועים', rows: [
    {label: 'הספק', unit: 'כ״ס', get: t => t.perf.hp, best: 'max'},
    {label: 'מומנט', unit: 'ניוטון-מטר', get: t => t.perf.torque, best: 'max'},
    {label: 'תאוצה 0-100 קמ״ש', unit: 'שניות', get: t => t.perf.accel, dec: 2, best: 'min'},
    {label: 'מהירות מרבית', unit: 'קמ״ש', get: t => t.perf.top, best: 'max'}
  ]},
  {group: 'סוללה, טווח וטעינה', rows: [
    {label: 'קיבולת סוללה', unit: 'קוט״ש', get: t => t.energy.battery, dec: 1, best: 'max'},
    {label: 'טווח (WLTP)', unit: 'ק״מ', get: t => t.energy.range, best: 'max'},
    {label: 'צריכה ממוצעת', unit: 'קוט״ש / 100 ק״מ', get: t => t.energy.cons, dec: 1, best: 'min'},
    {label: 'עלות ל-100 ק״מ', note: 'טעינה ביתית', unit: '₪', get: t => t.energy.cons * CMP_KWH_PRICE, dec: 1, best: 'min'},
    {label: 'טעינה מהירה DC', note: '10% עד 80%', unit: 'דקות', get: t => t.energy.dc, best: 'min'},
    {label: 'טעינה ביתית AC', note: '0% עד 100%', unit: 'שעות', get: t => t.energy.ac, dec: 1, best: 'min'}
  ]},
  {group: 'מידות והנעה', rows: [
    {label: 'מערך הנעה', get: (t, k, i) => specVal(k, i, 'מערך הנעה')},
    {label: 'מתח מערכת', get: (t, k, i) => specVal(k, i, 'מתח מערכת')},
    {label: 'אורך / רוחב / גובה (מ״מ)', get: (t, k, i) => specVal(k, i, 'אורך / רוחב / גובה (מ״מ)')},
    {label: 'משקל עצמי (ק״ג)', get: (t, k, i) => specVal(k, i, 'משקל עצמי (ק״ג)')}
  ]},
  {group: 'אבזור עיקרי', rows: [
    {label: 'בגרסה הנבחרת', get: t => t.features, list: true}
  ]}
];

// ---------- State (synced to the URL so a comparison can be shared) ----------
let cols = [];          // [{key, ti}]
let diffOnly = false;

function readState() {
  const p = new URLSearchParams(location.search).get('models');
  const seen = new Set();
  (p ? p.split(',') : []).forEach(part => {
    const [key, tid] = part.split(':');
    if (!MODEL_DATA[key] || seen.has(key)) return;
    seen.add(key);
    const ti = MODEL_DATA[key].trims.findIndex(t => t.id === tid);
    cols.push({key, ti: ti >= 0 ? ti : defTrim(key)});
  });
  // fill up to at least two models
  for (const key of ORDER) { if (cols.length >= (p ? MIN_COLS : ORDER.length)) break; if (!seen.has(key)) { cols.push({key, ti: defTrim(key)}); seen.add(key); } }
}

function writeState() {
  const q = cols.map(c => `${c.key}:${MODEL_DATA[c.key].trims[c.ti].id}`).join(',');
  history.replaceState(null, '', `${location.pathname}?models=${q}${location.hash}`);
}

// ---------- Rendering ----------
const valText = (row, v) => {
  if (v === null || v === undefined || v === '') return `<span class="cmp-na">${row.empty || '—'}</span>`;
  if (row.list) return `<ul class="cmp-list">${v.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`;
  if (typeof v === 'number') {
    if (row.money) return `<b class="cmp-num" dir="ltr">₪${fmtNum(v)}</b>`;
    const n = fmtNum(v, row.dec || 0);
    return row.unit === '₪' ? `<b class="cmp-num" dir="ltr">₪${n}</b>` : `<b class="cmp-num">${n}</b> <small>${esc(row.unit)}</small>`;
  }
  const s = String(v);
  return /[֐-׿]/.test(s) ? esc(s) : `<span dir="ltr">${esc(s)}</span>`;
};

function rowHtml(row) {
  const vals = cols.map(c => row.get(MODEL_DATA[c.key].trims[c.ti], c.key, c.ti));
  const present = vals.filter(v => v !== null && v !== undefined && v !== '');
  if (!present.length) return '';
  const same = vals.every(v => JSON.stringify(v) === JSON.stringify(vals[0]));
  if (diffOnly && same) return '';
  const nums = vals.filter(v => typeof v === 'number');
  const max = nums.length ? Math.max(...nums) : 0;
  const bestVal = row.best && nums.length > 1 && !same ? (row.best === 'max' ? max : Math.min(...nums)) : null;
  const bars = nums.length && !row.money && row.unit !== '₪';
  return `<tr${same ? ' class="same"' : ''}>
    <th scope="row">${esc(row.label)}${row.note ? `<small>${esc(row.note)}</small>` : ''}</th>
    ${vals.map(v => {
      const best = bestVal !== null && v === bestVal;
      const bar = bars && typeof v === 'number' ? `<span class="cmp-bar" aria-hidden="true"><i style="width:${Math.max(4, v / max * 100).toFixed(1)}%"></i></span>` : '';
      return `<td${best ? ' class="best"' : ''}>${valText(row, v)}${best ? '<span class="best-tag">המוביל</span>' : ''}${bar}</td>`;
    }).join('')}
  </tr>`;
}

function headHtml(c, i) {
  const m = MODELS[c.key], d = MODEL_DATA[c.key], t = d.trims[c.ti];
  const trimCtl = d.trims.length > 1
    ? `<label class="cmp-trim"><span class="sr-only">גרסה של ${esc(m.name)}</span>
        <select data-col="${i}">${d.trims.map((x, j) => `<option value="${j}"${j === c.ti ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>`
    : `<span class="cmp-trim one">${esc(t.name)}</span>`;
  return `<th scope="col" class="cmp-col">
    ${cols.length > MIN_COLS ? `<button type="button" class="cmp-remove" data-remove="${c.key}" aria-label="הסרת ${esc(m.name)} מההשוואה">×</button>` : ''}
    <a class="slot cmp-img" data-cmp-img="${c.key}" href="${modelUrl(c.key)}" aria-label="${esc(m.name)} – לעמוד הדגם" tabindex="-1"></a>
    <a class="cmp-name" href="${modelUrl(c.key)}">${esc(m.name)}</a>
    <small class="cmp-tagline">${esc(d.tagline)}</small>
    ${trimCtl}
    <div class="cmp-price">${t.price ? `<small>מחיר</small><b dir="ltr">₪${fmtNum(t.price)}</b>` : `<small>${d.concept ? 'רכב קונספט' : ''}</small><b>טרם נקבע</b>`}</div>
    <div class="cmp-actions">
      <a class="btn btn-dark btn-sm" href="${modelUrl(c.key, '#test-drive')}">${d.concept ? 'הרשמה לעדכונים' : 'נסיעת מבחן'}</a>
      <a class="cmp-more" href="${modelUrl(c.key)}">לעמוד הדגם ${ARROW}</a>
    </div>
  </th>`;
}

function render() {
  const active = new Set(cols.map(c => c.key));
  cmpRoot.innerHTML = `
  <section class="cmp-sec">
    <div class="wrap">
      <div class="cmp-bar-top">
        <div class="cmp-chips" role="group" aria-label="בחירת דגמים להשוואה">
          ${ORDER.map(k => `<button type="button" class="cmp-chip" data-chip="${k}" aria-pressed="${active.has(k)}">
            <span class="slot" data-img="model:${k}"></span>${esc(MODELS[k].name.replace('Xiaomi ', ''))}</button>`).join('')}
        </div>
        <label class="cmp-diff"><input type="checkbox" id="diffOnly"${diffOnly ? ' checked' : ''}> הצגת הבדלים בלבד</label>
      </div>
      <p class="cmp-msg" id="cmpMsg" role="status" aria-live="polite"></p>
      ${cols.length > 2 ? '<p class="cmp-hint">החליקו את הטבלה הצידה כדי לראות את כל הדגמים ←</p>' : ''}
      <div class="cmp-wrap">
        <table class="cmp-table" style="--cols:${cols.length}">
          <caption class="sr-only">השוואת דגמים: ${cols.map(c => esc(MODELS[c.key].name)).join(', ')}</caption>
          <thead><tr><th scope="col" class="cmp-corner"><span>${cols.length} דגמים</span><small>בחרו גרסה לכל דגם</small></th>${cols.map(headHtml).join('')}</tr></thead>
          ${GROUPS.map(g => {
            const rows = g.rows.map(rowHtml).join('');
            return rows ? `<tbody><tr class="g-row"><th colspan="${cols.length + 1}" scope="colgroup"><span>${esc(g.group)}</span></th></tr>${rows}</tbody>` : '';
          }).join('')}
        </table>
      </div>
      <p class="fine">הנתונים להמחשה בלבד ועשויים להשתנות. עלות ל-100 ק״מ מחושבת לפי טעינה ביתית ב-${fmtNum(CMP_KWH_PRICE, 2)} ₪ לקוט״ש.</p>
    </div>
  </section>`;
  paint();
}

async function paint() {
  paintImages(cmpRoot);   // chip thumbnails (data-img="model:<key>")
  await mockupsLoaded;
  cmpRoot.querySelectorAll('[data-cmp-img]').forEach(s => fillSlot(s, (GALLERIES[s.dataset.cmpImg] || {}).m || MODELS[s.dataset.cmpImg].thumb));
}

function update() { writeState(); render(); }

function say(text) {
  const msg = document.getElementById('cmpMsg');
  msg.textContent = text;
  clearTimeout(say.t); say.t = setTimeout(() => { msg.textContent = ''; }, 3500);
}

// ---------- Events (delegated; the table is re-rendered on every change) ----------
cmpRoot.addEventListener('change', e => {
  if (e.target.matches('select[data-col]')) { cols[+e.target.dataset.col].ti = +e.target.value; update(); }
  else if (e.target.id === 'diffOnly') { diffOnly = e.target.checked; render(); }
});

function removeModel(key) {
  if (cols.length <= MIN_COLS) { say(`יש להשאיר לפחות ${MIN_COLS} דגמים בהשוואה.`); return false; }
  cols = cols.filter(c => c.key !== key); update(); return true;
}

cmpRoot.addEventListener('click', e => {
  const chip = e.target.closest('[data-chip]');
  if (chip) {
    const key = chip.dataset.chip;
    if (cols.some(c => c.key === key)) { if (removeModel(key)) cmpRoot.querySelector(`[data-chip="${key}"]`).focus(); }
    else {
      cols.push({key, ti: defTrim(key)});
      cols.sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key));
      update(); cmpRoot.querySelector(`[data-chip="${key}"]`).focus();
    }
    return;
  }
  const rm = e.target.closest('[data-remove]');
  if (rm && removeModel(rm.dataset.remove)) cmpRoot.querySelector(`[data-chip="${rm.dataset.remove}"]`).focus();
});

readState();
render();
