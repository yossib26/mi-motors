// ---- Article page: article.html?id=<article id> ----
// Depends on: common.js (MODELS, newsCard, paintImages, esc, articleUrl, ...), news-data.js (NEWS, NEWS_BODY)

const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
const id = new URLSearchParams(location.search).get('id');
const n = NEWS.find(x => x.id === id);
const root = document.getElementById('art');

function notFound() {
  document.title = 'הכתבה לא נמצאה | mi-motors';
  root.innerHTML = `
    <div class="wrap art-missing">
      <h1>הכתבה לא נמצאה</h1>
      <p>ייתכן שהקישור שגוי או שהכתבה הוסרה.</p>
      <a href="news.html" class="btn btn-dark">לכל החדשות ${ARROW}</a>
    </div>`;
}

function bodyHtml(n) {
  if (n.body) return n.body.map(p => `<p>${esc(p)}</p>`).join('');
  const b = NEWS_BODY[n.model];
  return `
    ${b.intro.map(p => `<p>${esc(p)}</p>`).join('')}
    <h2>עיקרי הדברים</h2>
    <ul>${b.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
    <blockquote><p>״${esc(b.quote.text)}״</p><cite>— ${esc(b.quote.by)}</cite></blockquote>
    <p>${esc(b.outro)}</p>`;
}

const listItem = x => `
  <a class="side-item" href="${articleUrl(x.id)}">
    <div class="slot side-thumb" data-img="news:${x.id}"></div>
    <div><span class="side-title">${esc(x.title)}</span><time datetime="${x.date}">${formatDate(x.date)}</time></div>
  </a>`;

function pagerLink(x, label, cls) {
  if (!x) return '<span></span>';
  return `<a class="pager-link ${cls}" href="${articleUrl(x.id)}"><span class="pager-label">${label}</span><span class="pager-title">${esc(x.title)}</span></a>`;
}

function render(n) {
  const model = MODELS[n.model];
  document.title = `${n.title} | mi-motors`;

  const idx = sorted.indexOf(n);
  const newer = sorted[idx - 1], older = sorted[idx + 1];
  const sameModel = sorted.filter(x => x.model === n.model && x !== n).slice(0, 4);
  const latest = sorted.filter(x => x.model !== n.model).slice(0, 4);
  const more = sorted.filter(x => x.model !== n.model && !latest.includes(x)).slice(0, 3);

  root.innerHTML = `
  <div class="art-top">
    <div class="wrap">
      <nav class="crumbs" aria-label="פירורי לחם">
        <a href="index.html">דף הבית</a><span>/</span>
        <a href="news.html">חדשות ועדכונים</a><span>/</span>
        <a href="news.html${n.model === 'general' ? '' : '?model=' + n.model}">${esc(model.name)}</a>
      </nav>
      <div class="tags"><a class="tag model" href="news.html?model=${n.model}">${esc(model.name)}</a><span class="tag">${esc(n.category)}</span></div>
      <h1>${esc(n.title)}</h1>
      <div class="art-meta">
        <time datetime="${n.date}">${formatDate(n.date)}</time><span>·</span><span>${n.readTime} דק׳ קריאה</span>
        <button class="share" id="share" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>
          <span>העתקת קישור</span>
        </button>
      </div>
    </div>
  </div>

  <div class="wrap art-layout">
    <article class="art-main">
      <div class="slot art-hero" data-img="news:${n.id}"></div>
      <div class="art-body">
        <p class="lead">${esc(n.excerpt)}</p>
        ${bodyHtml(n)}
      </div>
      <div class="art-actions">
        <a href="news.html" class="btn btn-light-outline">${ARROW.replace('M19 12H5m6-6-6 6 6 6', 'M5 12h14m-6-6 6 6-6 6')} חזרה לכל החדשות</a>
        ${n.model !== 'general' ? `<a href="news.html?model=${n.model}" class="btn btn-dark">לכל כתבות ${esc(shortName(n.model))} ${ARROW}</a>` : ''}
      </div>
      <nav class="pager" aria-label="ניווט בין כתבות">
        ${pagerLink(newer, 'הכתבה הבאה', 'next')}
        ${pagerLink(older, 'הכתבה הקודמת', 'prev')}
      </nav>
    </article>

    <aside class="art-side">
      ${sameModel.length ? `
      <div class="side-box">
        <h3>עוד על ${esc(model.name)}</h3>
        ${sameModel.map(listItem).join('')}
        ${n.model !== 'general' ? `<a class="more" href="news.html?model=${n.model}">לכל הכתבות ${ARROW}</a>` : ''}
      </div>` : ''}
      <div class="side-box">
        <h3>כתבות אחרונות</h3>
        ${latest.map(listItem).join('')}
      </div>
    </aside>
  </div>`;

  // "More articles" strip at the bottom
  if (more.length) {
    document.getElementById('moreGrid').innerHTML = more.map(newsCard).join('');
    document.getElementById('moreNews').hidden = false;
  }

  // Copy link
  const share = document.getElementById('share');
  share.onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); share.querySelector('span').textContent = 'הקישור הועתק'; }
    catch { share.querySelector('span').textContent = location.href; }
    setTimeout(() => share.querySelector('span').textContent = 'העתקת קישור', 2500);
  };

  paintImages(document.querySelector('main'));
}

n ? render(n) : notFound();
