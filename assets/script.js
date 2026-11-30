/* Talentbridge — "Horizon": ova-investment.com's layout and scroll timing (measured live), no WebGL.
   Lag-free rules: geometry is measured on load/resize only; each scroll frame works from scrollY; only
   transform/opacity/class changes; the card band turns with ONE transform per frame and drifts only on desktop. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const body = document.body;

  let lenis = null;
  if (!RM && FINE && window.Lenis) { try { lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true }); } catch (e) { lenis = null; } }
  window.hgLenis = lenis; // lets test scripts jump instantly
  const goTo = y => lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });

  /* clock in the header, like OVA's "3:06 MTL" — Singapore time */
  const clock = () => { let t = ''; try { t = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Singapore', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date()).replace(/\s?[AP]M/i, ''); } catch (e) {} $$('[data-time]').forEach(el => { el.textContent = (t || '--:--') + ' SGT'; }); };
  clock(); setInterval(clock, 15000);

  /* menu + anchors */
  const mbtn = $('[data-menu]'), mnu = $('#menu'), mlabel = $('[data-menulabel]');
  const setMenu = o => { body.classList.toggle('menu-open', o); mbtn.setAttribute('aria-expanded', o); mnu.setAttribute('aria-hidden', !o); mlabel.textContent = o ? 'Close' : 'Menu'; if (lenis) o ? lenis.stop() : lenis.start(); else body.style.overflow = o ? 'hidden' : ''; };
  mbtn.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1), t = id ? document.getElementById(id) : null;
    if (!t) return; e.preventDefault(); setMenu(false);
    goTo(t.getBoundingClientRect().top + scrollY + innerHeight * 0.05);
  }));
  $$('[data-top]').forEach(b => b.addEventListener('click', () => goTo(0)));

  /* intro: once per session */
  const intro = $('[data-intro]'), band = $('[data-band]');
  let seen = false; try { seen = sessionStorage.getItem('hgo-intro') === '1'; } catch (e) {}
  const heroC = $('.hero__c');
  const start = () => { band.classList.add('on'); heroC.classList.add('in'); };
  if (!intro) start();
  else if (RM || seen) { body.classList.add('no-intro'); start(); }
  else { lenis && lenis.stop(); setTimeout(() => { intro.classList.add('gone'); lenis && lenis.start(); start(); try { sessionStorage.setItem('hgo-intro', '1'); } catch (e) {} }, 1800); }

  /* hero paragraph: split into its rendered lines so they rise in one after another (OVA's .line reveal) */
  function splitLines(el) {
    const txt = el.dataset.src || el.textContent; el.dataset.src = txt;
    el.textContent = ''; const words = txt.split(/\s+/), spans = words.map(w => { const s = document.createElement('span'); s.textContent = w + ' '; el.appendChild(s); return s; });
    const lines = []; let top = null;
    spans.forEach(s => { if (s.offsetTop !== top) { lines.push([]); top = s.offsetTop; } lines[lines.length - 1].push(s.textContent); });
    el.textContent = ''; lines.forEach((l, i) => { const d = document.createElement('span'); d.className = 'ln'; d.style.transitionDelay = (i * 0.12) + 's'; d.textContent = l.join('').trim(); el.appendChild(d); });
  }

  /* portfolio intro text: never taller than OVA's block (top 13% → about 60% of the screen) */
  function fitIntros() {
    $$('.pf__intro').forEach(el => {
      el.style.fontSize = '';
      const maxH = innerHeight * (innerWidth <= 760 ? 0.36 : 0.5);
      let fs = parseFloat(getComputedStyle(el).fontSize);
      while (el.offsetHeight > maxH && fs > 14) { fs -= 1; el.style.fontSize = fs + 'px'; }
    });
  }

  /* manifesto word: OVA's size, unless Talentbridge's longer words would run off the screen */
  function fitMan() {
    const rotEl = $('.man__rot'); if (!rotEl) return;
    rotEl.style.fontSize = '';
    const avail = innerWidth <= 760 ? innerWidth - 30 : innerWidth * 0.619 - 40;
    const widest = () => Math.max(...$$('.man__t', rotEl).map(t => { const k = t.children; return k[k.length - 1].getBoundingClientRect().right - k[0].getBoundingClientRect().left; }));
    let fs = parseFloat(getComputedStyle(rotEl).fontSize);
    while (widest() > avail && fs > 20) { fs -= 1; rotEl.style.fontSize = fs + 'px'; }
  }

  /* ---------- sections ---------- */
  const S = {}; $$('.s').forEach(s => { const k = s.className.match(/s--(\w+)/)[1]; S[k] = { el: s, t: 0, h: 1 }; });
  let vw = innerWidth, vh = innerHeight;
  const prog = (k, y) => { const s = S[k]; return clamp((y - s.t) / Math.max(1, s.h - vh)); };
  const inSec = (k, y) => y >= S[k].t - vh * 0.5 && y < S[k].t + S[k].h - vh * 0.5;

  /* backgrounds */
  const bgs = $('[data-bgs]'), L = { hero: $('.bg--hero', bgs), pf: $$('.bg--pf', bgs), man: $('.bg--man', bgs), dome: $('.bg--dome', bgs), night: $('.bg--night', bgs) };
  const domeEl = $('.dome', bgs);
  let bgKey = '';
  const setBg = key => { if (key === bgKey) return; bgKey = key; L.hero.classList.toggle('on', key === 'hero'); L.pf.forEach((b, i) => b.classList.toggle('on', key === 'pf' + i)); L.man.classList.toggle('on', key === 'man'); L.dome.classList.toggle('on', key === 'dome'); L.night.classList.toggle('on', key === 'night'); };

  const heroT = $('.hero__t'), rot = $$('[data-rot] li'); let rotCur = 0;
  const pf = { items: $$('.pf'), nav: $$('.pf__nav button'), cur: 0, lit: -1 };
  pf.words = pf.items.map(p => $$('.pf__intro .w', p));
  pf.nav.forEach((b, i) => b.addEventListener('click', () => goTo(S.pf.t + (S.pf.h - vh) * (i + 0.4) / pf.items.length)));
  const man = { t: $$('.man__t'), c: $$('.man__c'), cur: 0 };
  const ab = { p: $$('.ab__p'), cur: -1 }, heartEl = $('.s--heart');
  const secName = $('[data-secname]'); let secCur = null;

  /* ---------- the band ---------- */
  const cards = $$('.card', band); let R = 900, D = 280, SP = 14, TOTAL = 200, LIM = 50, cw = 240;
  function sizeBand() {
    cw = cards[0].offsetWidth || 240;
    R = Math.max(vw * 0.95, cw * 3.2); D = R * 0.21;            // wide, flat cylinder → OVA's gentle arc
    SP = (cw * 1.1 / R) * 180 / Math.PI; TOTAL = SP * cards.length;
    LIM = Math.min(TOTAL / 2 - SP / 2, Math.asin(clamp((vw / 2 + cw) / R, 0, 1)) * 180 / Math.PI + 2);
    cards.forEach(c => { c._v = null; c._k = null; });
  }
  let drift = 0;
  const track = $('[data-track]', band);
  function placeBand(y) {
    const off = (y / Math.max(1, vh)) * 13 + drift;
    track.style.transform = `translate3d(0,0,${(R - D).toFixed(0)}px) rotateY(${off.toFixed(3)}deg)`;
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const k = Math.floor((off - i * SP + TOTAL / 2) / TOTAL);
      const th = i * SP + k * TOTAL, a = th - off, vis = Math.abs(a) <= LIM;
      if (c._k !== k || c._R !== R) { c.style.transform = `rotateY(${(-th).toFixed(3)}deg) translate3d(0,0,${(-R).toFixed(0)}px)`; c._k = k; c._R = R; }
      if (vis !== c._v) { c.style.visibility = vis ? 'visible' : 'hidden'; c._v = vis; }
    }
  }

  function drawStars() {
    const cv = $('[data-stars]'); if (!cv) return;
    const d = Math.min(1.5, devicePixelRatio || 1), w = cv.offsetWidth, h = cv.offsetHeight; if (!w || !h) return;
    cv.width = w * d; cv.height = h * d; const g = cv.getContext('2d'); g.scale(d, d);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0, n = Math.round(w * h / 2400); i < n; i++) { const x = rnd() * w, yy = Math.pow(rnd(), 1.3) * h; g.globalAlpha = (1 - yy / h) * (0.25 + rnd() * 0.75); g.fillStyle = rnd() > 0.93 ? '#cfe0ff' : '#fff'; g.beginPath(); g.arc(x, yy, rnd() * 0.9 + 0.2, 0, 6.283); g.fill(); }
  }

  /* ---------- one scroll frame (OVA timings) ---------- */
  function onScroll(y) {
    placeBand(y);
    let key = 'hero', sec = '';
    if (inSec('pf', y)) { key = 'pf'; sec = 'Portfolio'; } else if (inSec('man', y)) { key = 'man'; sec = 'How we operate'; } else if (inSec('heart', y)) { key = 'heart'; sec = 'The Heart'; } else if (y >= S.contact.t - vh * 0.5) { key = 'contact'; sec = 'Contact'; }
    if (sec !== secCur) { secCur = sec; secName.textContent = sec; body.classList.toggle('has-sec', !!sec); }

    // hero: the second line turns at ~22% and ~55% of the section, title + paragraph fade out by ~88%
    if (y < S.hero.t + S.hero.h) {
      const hp = prog('hero', y);
      const i = Math.min(rot.length - 1, Math.floor(hp * 3.6));
      if (i !== rotCur) { rot.forEach((li, j) => { li.classList.toggle('on', j === i); li.classList.toggle('past', j < i); }); rotCur = i; }
      const o = (1 - clamp((hp - 0.72) / 0.16)).toFixed(3); heroT.style.opacity = o; heroC.style.opacity = o;
      if (key === 'hero') setBg(hp > 0.9 ? 'none' : 'hero');
    }
    // portfolio: one company per ~105vh, its words light up as you go
    if (key === 'pf') {
      const n = pf.items.length, p = prog('pf', y) * n * 0.9999, i = Math.min(n - 1, Math.floor(p)), local = p - i;
      setBg('pf' + i);
      if (i !== pf.cur) { pf.items.forEach((el, j) => el.classList.toggle('on', j === i)); pf.nav.forEach((el, j) => el.classList.toggle('on', j === i)); pf.cur = i; pf.lit = -1; }
      const ws = pf.words[i], lit = Math.round(clamp((local + 0.05) / 0.55) * ws.length);
      if (lit !== pf.lit) { ws.forEach((w, j) => w.classList.toggle('on', j < lit)); pf.lit = lit; }
    }
    // manifesto: the word turns letter by letter
    if (key === 'man') {
      setBg('man');
      const n = man.t.length, i = Math.min(n - 1, Math.floor(prog('man', y) * n * 0.9999));
      if (i !== man.cur) { man.t.forEach((t, j) => { t.classList.toggle('on', j === i); t.classList.toggle('past', j < i); }); man.c.forEach((c, j) => c.classList.toggle('on', j === i)); man.cur = i; }
    }
    // the heart: the dome rises under the title, then the paragraphs light one by one, then the night
    if (key === 'heart') {
      const p = prog('heart', y);
      setBg(p < 0.7 ? 'dome' : 'night');
      domeEl.style.transform = `translate3d(0,${(-clamp(p / 0.45) * vh * 0.62).toFixed(0)}px,0)`;
      heartEl.classList.toggle('st-ps', p > 0.28);
      const i = p <= 0.28 ? -1 : Math.min(ab.p.length - 1, Math.floor((p - 0.28) / 0.66 * ab.p.length));
      if (i !== ab.cur) { ab.p.forEach((el, j) => el.classList.toggle('on', j <= i)); ab.cur = i; }
    }
    if (key === 'contact') setBg('night');
  }

  let lastY = -1, lastT = performance.now(), hidden = false;
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; });
  function frame(now) {
    const dt = Math.min(64, now - lastT); lastT = now;
    lenis && lenis.raf(now);
    const y = scrollY;
    if (FINE && !RM && !hidden) { drift += dt * 0.0016; placeBand(y); }
    if (y !== lastY) { lastY = y; onScroll(y); }
    requestAnimationFrame(frame);
  }

  function measure() {
    vw = innerWidth; vh = innerHeight;
    Object.values(S).forEach(s => { s.t = s.el.getBoundingClientRect().top + scrollY; s.h = s.el.offsetHeight; });
    splitLines(heroC); fitIntros(); fitMan(); sizeBand(); drawStars(); lastY = -1;
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(measure);
  measure();
  let lastW = vw;
  addEventListener('resize', () => { clearTimeout(measure._t); measure._t = setTimeout(() => { if (innerWidth !== lastW || Math.abs(innerHeight - vh) > 120) { lastW = innerWidth; measure(); } else { vh = innerHeight; lastY = -1; } }, 150); });
  addEventListener('load', measure);
  requestAnimationFrame(frame);
})();
