// ---- Hero carousel (v2 homepage; the v1 homepage uses the video hero below) ----
if (document.getElementById('slides')) {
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
      heroLink.href = modelUrl(s.dataset.model);
      heroLink.setAttribute('aria-label', 'לפרטים נוספים על ' + s.dataset.name);
    }
    if (user) restart();
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); }
  // RTL: the right-side arrow is "previous", the left-side arrow is "next"
  document.getElementById('prev').onclick = () => go(cur - 1, true);
  document.getElementById('next').onclick = () => go(cur + 1, true);
  go(0); restart();
}

// ---- Hero background video (v1 homepage): Xiaomi SU7, muted loop ----
(() => {
  const frame = document.getElementById('hvFrame');
  if (!frame) return;
  const id = frame.dataset.yt, toggle = document.getElementById('hvToggle');
  // poster (cover-cropped SU7 photo) shown until the video plays / when it is paused
  mockupsLoaded.then(() => fillSlot(document.getElementById('hvPoster'), GALLERIES.su7.m));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cmd = func => frame.contentWindow && frame.contentWindow.postMessage(JSON.stringify({event: 'command', func, args: ''}), '*');
  let paused = reduce;
  const setPaused = p => {
    paused = p;
    if (!frame.src && !p) frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3&enablejsapi=1`;
    else cmd(p ? 'pauseVideo' : 'playVideo');
    frame.closest('.hero-video').classList.toggle('is-paused', p);
    toggle.setAttribute('aria-pressed', p);
    toggle.setAttribute('aria-label', p ? 'הפעלת סרטון הרקע' : 'השהיית סרטון הרקע');
  };
  // Show the video only once YouTube reports it is playing (until then the SU7 poster image stays visible)
  frame.addEventListener('load', () => { if (frame.src) frame.contentWindow.postMessage(JSON.stringify({event: 'listening', id: 'hv'}), '*'); });
  window.addEventListener('message', e => {
    if (e.source !== frame.contentWindow || typeof e.data !== 'string') return;
    try {
      const d = JSON.parse(e.data);
      const state = d.event === 'onStateChange' ? d.info : (d.info && d.info.playerState);
      if (state === 1) frame.closest('.hero-video').classList.add('is-ready');
    } catch { /* not a player message */ }
  });
  toggle.hidden = false;
  toggle.onclick = () => setPaused(!paused);
  setPaused(paused);
  // Full review with sound in the full-screen player; the background pauses meanwhile
  document.getElementById('hvPlay').onclick = () => {
    const wasPaused = paused;
    if (!wasPaused) cmd('pauseVideo');
    openVideo('su7', {youtube: id, title: 'Xiaomi SU7 — הסרטון המלא', source: 'YouTube'});
    const dlg = document.getElementById('vlb');
    if (dlg) dlg.addEventListener('close', () => { if (!wasPaused) cmd('playVideo'); }, {once: true});
  };
})();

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
  document.getElementById('mLink').href = modelUrl(m.dataset.key);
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
const roadGrid = document.getElementById('roadGrid');
if (roadGrid) {
  roadGrid.innerHTML = ROAD_ORDER.filter(k => (VIDEOS[k] || []).length).map(k => roadCard(k, 0)).join('');
  paintImages(roadGrid);

  const written = NEWS.filter(n => n.category === 'מבחני דרכים').sort((a, b) => b.date.localeCompare(a.date));
  document.getElementById('roadArticles').innerHTML = written.length ? `
    <h3>מבחני דרכים כתובים</h3>
    <div class="road-links">${written.map(n => `
      <a href="${articleUrl(n.id)}"><span>${esc(n.title)}</span><time datetime="${n.date}">${formatDate(n.date)}</time></a>`).join('')}
    </div>` : '';
}
