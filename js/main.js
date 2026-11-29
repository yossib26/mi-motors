// ---- Hero carousel ----
const slides = [...document.querySelectorAll('.slide')];
const dotsBox = document.getElementById('dots');
let cur = 0, timer;
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'שקופית ' + (i + 1));
  b.onclick = () => go(i, true);
  dotsBox.appendChild(b);
});
function go(i, user) {
  cur = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('active', k === cur));
  [...dotsBox.children].forEach((d, k) => d.classList.toggle('active', k === cur));
  // "More details" leads to the page of the car shown on the current slide
  const s = slides[cur], heroLink = document.getElementById('heroLink');
  if (heroLink && s.dataset.model) {
    heroLink.href = 'model.html?model=' + s.dataset.model;
    heroLink.setAttribute('aria-label', 'לפרטים נוספים על ' + s.dataset.name);
  }
  if (user) restart();
}
function restart() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); }
// RTL: the right-side arrow is "previous", the left-side arrow is "next"
document.getElementById('prev').onclick = () => go(cur - 1, true);
document.getElementById('next').onclick = () => go(cur + 1, true);
go(0); restart();

// ---- Models carousel ----
const track = document.getElementById('track');
const step = () => track.querySelector('.model').offsetWidth + 16;
document.getElementById('mPrev').onclick = () => track.scrollBy({left: step(), behavior: 'smooth'});
document.getElementById('mNext').onclick = () => track.scrollBy({left: -step(), behavior: 'smooth'});
track.querySelectorAll('.model').forEach(m => m.onclick = () => {
  if (m.classList.contains('active')) return;
  track.querySelectorAll('.model').forEach(x => x.classList.remove('active'));
  m.classList.add('active');
  document.getElementById('mName').textContent = m.dataset.name;
  document.getElementById('mDesc').textContent = m.dataset.desc;
  showGallery(m.dataset.key, true);
  document.getElementById('mLink').href = 'model.html?model=' + m.dataset.key;
});

// ---- Model galleries ----
// Gallery data (GALLERIES) lives in models-data.js
const gallery = document.getElementById('gallery');

async function showGallery(key, animate) {
  await mockupsLoaded;
  const set = GALLERIES[key] || {};
  const apply = () => gallery.querySelectorAll('.slot').forEach(s => fillSlot(s, set[s.dataset.slot]));
  if (!animate) return apply();
  gallery.classList.add('swap');
  setTimeout(() => { apply(); gallery.classList.remove('swap'); }, 250);
}
showGallery('su7');

// ---- Road tests section: one video per model + written road-test articles ----
const ROAD_ORDER = ['su7', 'skynomad', 'su7ultra', 'visiongt'];
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
const roadGrid = document.getElementById('roadGrid');
if (roadGrid) {
  const picks = ROAD_ORDER.filter(k => (VIDEOS[k] || []).length).map(k => ({k, i: 0, v: VIDEOS[k][0]}));
  roadGrid.innerHTML = picks.map(({k, i, v}) => `
    <a class="road-card" href="model.html?model=${k}&video=${i}">
      <span class="road-thumb">
        <span class="slot" data-road="${k}:${i}"></span>
        <span class="road-play">${PLAY}</span>
        <span class="road-dur">${esc(v.duration)}</span>
      </span>
      <span class="road-model">${esc(MODELS[k].name)}</span>
      <span class="road-name">${esc(v.title)}</span>
    </a>`).join('');
  mockupsLoaded.then(() => roadGrid.querySelectorAll('[data-road]').forEach(s => {
    const [k, i] = s.dataset.road.split(':');
    fillSlot(s, VIDEOS[k][+i].poster);
  }));

  const written = NEWS.filter(n => n.category === 'מבחני דרכים').sort((a, b) => b.date.localeCompare(a.date));
  document.getElementById('roadArticles').innerHTML = written.length ? `
    <h3>מבחני דרכים כתובים</h3>
    <div class="road-links">${written.map(n => `
      <a href="${articleUrl(n.id)}"><span>${esc(n.title)}</span><time datetime="${n.date}">${formatDate(n.date)}</time></a>`).join('')}
    </div>` : '';
}
