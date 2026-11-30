// Talentbridge — Sample 18 "Horizon" — a faithful rebuild of ova-investment.com's structure, pacing and motion
// (one long page: horizon-sky hero with a fixed curved band of photo cards that turns through the whole site,
// a word column under the band, full-screen portfolio chapters, a letter-by-letter manifesto word, a rising dome,
// a night sky and a contact close) carrying Talentbridge's own copy (talentbridge.co, verbatim), real imagery and brand
// (black/white, Hanken Grotesk, JetBrains Mono labels, blue #5B9BFF as the horizon). No numbering anywhere.
// Run: node build.mjs  → index.html, 404.html
import { writeFileSync } from 'node:fs';

const V = 23;
const MAIL = 'hello@talentbridge.co';
const amp = s => String(s).replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const AR = '<i class="ar" aria-hidden="true">↗</i>';

/* ---------- talentbridge.co copy (verbatim) ---------- */
const COMPANIES = [
  { id: 'biltflow', name: 'Biltflow', cat: 'Construction Intelligence', site: 'https://biltflow.com/', head: 'The AI operating system for construction.',
    desc: 'The AI operating system for construction — BiltFlow OS™ connects every team, document, estimate, and supplier into one intelligent agentic workflow, from site discovery to project closeout.' },
  { id: 'replaice', name: 'Replaice Technologies', cat: 'Technology and Engineering', site: 'https://replaice.ai/', head: 'Autonomous AI agents for enterprise growth.',
    desc: 'Autonomous AI Agents for enterprise growth — agentic CRM/ERP/HRMS/DMS systems, enterprise RAG (eRAG), AI Agent Workspace, LLM gateway.' },
  { id: 'huntjobs', name: 'HuntJobs', cat: 'AI · Talent Marketplace', site: 'https://huntjobs.ai/', head: 'AI-powered talent matching at scale.',
    desc: 'Your next opportunity, delivered in a heartbeat. An AI-powered jobs marketplace matching professionals with employers globally. Mobile apps available on the App Store and Google Play; used by candidates hired at major global companies.' },
  { id: 'skyforge', name: 'Skyforge Humanoids and Robotics', short: 'Skyforge', cat: 'Humanoids · Robotics', site: null, head: 'Humanoids for industry.',
    desc: 'Humanoids for industry. Skyforge builds humanoid robotics and operational intelligence for industrial environments, operating from Singapore, Bangalore and San Francisco — orchestrated and governed from Singapore.' },
  { id: 'tribe', name: 'Tribe', cat: 'Property and Lifestyle Technology', site: 'https://tribeapp.com.au/', head: 'The intelligent operating system for rental living.',
    desc: 'The AI-powered operating and lifestyle platform for modern rental communities - connecting leasing, residents, property teams and neighbourhood services through one intelligent experience.' }
];
const PRINCIPLES = [
  ['Permanent Capital', "We invest our own capital, ensuring complete alignment with our ventures. We don't dabble. We dominate."],
  ['Operational Depth', 'Our 120+ team works inside every venture. We build from within, we do not advise from the sidelines — forming companies, developing commercial models and scaling operating infrastructure.'],
  ['IP at the Core', 'With 39+ patents filed across our portfolio, we develop proprietary, patent-protected technology designed to compound into long-term structural advantage.'],
  ['Global by Design', 'We grow our core regions through autonomous products and partner with enterprises building their own AI — consistently governed from our Singapore headquarters.']
];
const WHO = "Singapore's Global Technology Holding Group. We build the companies that define industries. We invest our own capital, operate from within, and hold proprietary IP designed to compound.";
const HEART = [
  'Orchestrated from Singapore. Scaling globally across APAC, MENA, UK/Europe and North America.',
  'Our portfolio operates synchronously through a unified agentic framework. We partner with large enterprises across our key regions to build and deploy autonomous AI solutions, optimizing infrastructure and driving regional growth, all governed from our central HQ.',
  'Our presence across APAC, MENA, UK/Europe, and North America enables deep integration with regional enterprises.'
];
const SECS = [['portfolio', 'Portfolio'], ['operate', 'How we operate'], ['heart', 'The Heart'], ['contact', 'Contact']];

const MARK = `<svg viewBox="0 0 520 490" aria-hidden="true"><g transform="translate(0,490) scale(0.1,-0.1)"><path d="M2175 4409 c-16 -12 -115 -74 -220 -138 l-190 -118 -3 -1032 -2 -1031 -238 -1 c-130 -1 -304 -3 -387 -5 -82 -1 -162 0 -177 3 l-28 5 0 759 c0 418 -2 759 -4 759 -2 0 -62 -37 -133 -82 -71 -46 -165 -105 -211 -133 l-82 -50 0 -1321 0 -1321 217 -134 c119 -74 221 -135 225 -137 4 -2 9 302 10 675 l3 678 403 3 402 2 0 -347 c0 -192 3 -594 7 -895 l6 -548 217 0 217 0 6 422 c10 581 9 4008 0 4007 -5 0 -21 -9 -38 -20z"/><path d="M2612 2081 c1 -5 75 -72 162 -150 l159 -141 261 -2 c144 -1 329 -3 411 -3 83 -1 151 -4 153 -8 1 -4 2 -157 2 -339 l-1 -333 -237 -139 c-493 -290 -1207 -720 -1214 -730 -4 -6 -8 -62 -8 -123 l0 -113 264 0 264 0 358 218 c198 120 445 271 549 336 105 65 237 148 295 183 58 35 108 67 112 71 4 4 8 293 9 642 l2 635 -772 3 c-446 1 -771 -2 -769 -7z"/><path class="mk-acc" d="M2584 4256 c-55 -37 -64 -55 -64 -127 0 -53 21 -85 75 -119 30 -18 44 -21 88 -15 28 4 63 13 77 20 30 16 61 51 53 59 -30 30 243 -39 392 -99 702 -281 1214 -882 1374 -1610 58 -264 67 -638 22 -890 -104 -583 -417 -1089 -897 -1452 -16 -12 -24 -22 -18 -22 18 -1 154 106 261 205 382 354 627 834 699 1364 30 224 14 559 -37 800 -122 567 -497 1106 -1004 1444 -184 122 -411 226 -627 286 -134 37 -167 48 -152 49 14 1 2 64 -16 86 -15 19 -113 55 -148 55 -15 0 -50 -15 -78 -34z"/></g></svg>`;

const words = (t, cls = 'w') => t.split(/\s+/).map(w => `<span class="${cls}">${amp(w)}</span>`).join(' ');
const sky = cls => `<div class="sky ${cls}"><i class="sky__glow"></i><i class="sky__line"></i></div>`;
const pic = (k, alt = '') => `<picture><source media="(max-width:760px)" srcset="/assets/bg/${k}-m.webp?v=${V}"><img src="/assets/bg/${k}.webp?v=${V}" alt="${alt}" loading="lazy" decoding="async"></picture>`;

const head = (title, desc) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0B0D12">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%230B0D12'/%3E%3Crect x='12' y='12' width='16' height='16' fill='%235B9BFF' transform='rotate(45 20 20)'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/styles.css?v=${V}">
</head>`;

const band = Array.from({ length: 16 }, (_, i) => `<div class="card"><img src="/assets/band/b${String(i).padStart(2, '0')}.webp?v=${V}" alt="" decoding="async"></div>`).join('');

/* hero title: line 2 turns through three endings as you scroll, like OVA's "our future. / portfolio. / collaboration."
   (each ending is taken from talentbridge.co's own lines) */
const ROT = ['for an autonomous world.', 'that define industries.', 'under one house.'];
const ARROW_UR = '<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M12.995 4.067a.5.5 0 0 0-.428-.563l-4.46-.602a.5.5 0 1 0-.133.99l3.963.537-.535 3.964a.5.5 0 1 0 .99.133l.604-4.459Zm-10.692 8.33 10.5-8-.606-.795-10.5 8 .606.796Z"/></svg>';
const ARROW_D = '<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M7.646 13.354a.5.5 0 0 0 .708 0l3.182-3.182a.5.5 0 1 0-.708-.708L8 12.293 5.172 9.464a.5.5 0 1 0-.708.708l3.182 3.182ZM7.5 1v12h1V1h-1Z"/></svg>';
const ARROW_U = '<svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M7.646 1.646a.5.5 0 0 1 .708 0l3.182 3.182a.5.5 0 1 1-.708.708L8 2.707 5.172 5.536a.5.5 0 1 1-.708-.708l3.182-3.182ZM7.5 14V2h1v12h-1Z"/></svg>';
const btn = (href, label, icon = ARROW_UR, ext = false) => `<a class="c-btn" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}><span>${label}</span>${icon}</a>`;

const index = `${head('Talentbridge — Building companies for an autonomous world', "Singapore's Global Technology Holding Group. Capital, technology and operating capability under one house — building companies for an autonomous world.")}
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="intro" data-intro aria-hidden="true">${sky('sky--intro')}<span class="intro__mark">${MARK}</span></div>

<header class="nav">
  <div class="nav__anchors">${btn('#contact', 'Contact')}${btn('#heart', 'About us', ARROW_D)}</div>
  <span class="nav__time mono" data-time>--:-- SGT</span>
  <div class="nav__r">
    <span class="nav__sec mono" data-secname aria-hidden="true"></span>
    <button class="toggle" data-menu aria-expanded="false" aria-controls="menu">
      <span class="toggle__label mono"><span data-menulabel>Menu</span></span>
      <span class="toggle__time mono" data-time>--:-- SGT</span>
      <i class="toggle__lines" aria-hidden="true"></i>
      <span class="toggle__logo">${MARK}<b>talentbridge</b></span>
    </button>
  </div>
</header>
<nav class="mnu" id="menu" aria-hidden="true" aria-label="Menu">
  ${sky('sky--menu')}
  <div class="mnu__in">${SECS.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</div>
  <div class="mnu__foot mono"><a href="mailto:${MAIL}">${MAIL}</a><span>Level 8, 2 Venture Drive, Singapore 608526</span></div>
</nav>

<!-- fixed layers: backgrounds (z0) → the band of cards (z1) → the page text (z2) -->
<div class="bgs" data-bgs aria-hidden="true">
  ${sky('sky--hero bg bg--hero')}
  ${COMPANIES.map(c => `<div class="bg bg--pf" data-pf="${c.id}">${pic(c.id)}<i class="shade"></i></div>`).join('')}
  <div class="bg bg--man">${pic('manifesto')}<i class="shade"></i></div>
  <div class="bg bg--dome"><i class="dome"></i></div>
  <div class="bg bg--night">${sky('sky--dusk')}<canvas class="stars" data-stars></canvas></div>
</div>
<div class="band" data-band aria-hidden="true"><div class="band__ring"><div class="band__track" data-track>${band}</div></div></div>

<main id="main">
<section class="s s--hero" aria-label="Talentbridge">
  <div class="stage">
    <h1 class="h1 hero__t"><span class="hero__l1">Building companies</span><span class="hero__l2"><ul class="rot" data-rot>${ROT.map((w, i) => `<li${i ? '' : ' class="on"'}>${w}</li>`).join('')}</ul></span></h1>
    <p class="sp1 hero__c" data-lines>${amp(WHO)}</p>
  </div>
</section>

<section class="s s--pf" id="portfolio" style="--n:${COMPANIES.length}" aria-label="Operating Companies">
  <div class="stage">
    ${COMPANIES.map((c, i) => `<div class="pf${i ? '' : ' on'}">
      <p class="sp2 pf__intro" data-fit>${words(c.desc)}</p>
      <div class="pf__text"><h3 class="h3">${amp(c.name)}</h3><p class="sp3">${amp(c.head)} ${c.site ? `<a class="pf__link" href="${c.site}" target="_blank" rel="noopener">${amp(c.site.replace(/^https?:\/\/|\/$/g, ''))} ↗</a>` : ''}</p></div>
    </div>`).join('')}
    <nav class="pf__nav" aria-label="Operating companies">${COMPANIES.map((c, i) => `<button type="button"${i ? '' : ' class="on"'}>${amp(c.short || c.name)}</button>`).join('')}</nav>
  </div>
  <div class="sr-only">${COMPANIES.map(c => `<h3>${amp(c.name)}</h3><p>${amp(c.desc)}</p>`).join('')}</div>
</section>

<section class="s s--man" id="operate" aria-label="How we operate">
  <div class="stage">
    <div class="man">
      <div class="man__titles"><small class="man__k">Talentbridge</small>
        <div class="man__rot">${PRINCIPLES.map(([t], i) => `<h2 class="man__t${i ? '' : ' on'}">${[...t].map((ch, j) => ch === ' ' ? '<span class="sp"> </span>' : `<span class="ch" style="--j:${j}">${amp(ch)}</span>`).join('')}</h2>`).join('')}</div>
      </div>
      <div class="man__cs">${PRINCIPLES.map(([, p], i) => `<p class="man__c${i ? '' : ' on'}">${amp(p)}</p>`).join('')}</div>
    </div>
    <a class="man__sig" href="#heart"><strong>Talentbridge</strong><br>Singapore HQ</a>
  </div>
  <ol class="sr-only">${PRINCIPLES.map(([t, p]) => `<li>${t}: ${amp(p)}</li>`).join('')}</ol>
</section>

<section class="s s--heart" id="heart" aria-label="The Heart">
  <div class="stage">
    <h2 class="h1 ab__t"><span class="ab__k mono">Operations</span>The Heart.</h2>
    <div class="ab__ps">${HEART.map(p => `<p class="sp1 ab__p">${amp(p)}</p>`).join('')}</div>
  </div>
</section>

<section class="s s--contact" id="contact" aria-label="Contact">
  <div class="stage">
    <div class="ct">
      <h2 class="h1 ct__t">Contact us</h2>
      <p class="sp1 ct__p">For investment opportunities, strategic partnerships and portfolio enquiries, speak with Talentbridge. Governed from Singapore.</p>
    </div>
    <footer class="ft">
      <button class="c-btn ft__top" type="button" data-top aria-label="Back to top">${ARROW_U}</button>
      <p class="ft__addr">Level 8, 2 Venture Drive<br>Singapore 608526</p>
      <ul class="ft__btns"><li>${btn(`mailto:${MAIL}`, 'Email')}</li><li>${btn(`mailto:${MAIL}?subject=${encodeURIComponent('Start a conversation')}`, 'Contact')}</li></ul>
      <p class="ft__copy mono">© 2026 Talentbridge PTE Ltd. All rights reserved.</p>
    </footer>
  </div>
</section>
</main>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="/assets/script.js?v=${V}" defer></script>
</body>
</html>
`;

const notFound = `${head('Not found — Talentbridge', 'Page not found.')}
<body class="nf">${sky('sky--hero bg bg--hero on')}<main class="nf__in"><span class="mono">Talentbridge</span><h1 class="h1">Page not found.</h1>${btn('/', 'Back home')}</main></body></html>`;

writeFileSync('index.html', index);
writeFileSync('404.html', notFound);
console.log('built index.html, 404.html');
