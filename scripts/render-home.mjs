import { glanceFor, factRows } from './glance.mjs';
// The homepage is independent of the project-page templates and their shared styles.
const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);

const icons = {
  audience: '<circle cx="9" cy="7.5" r="3.45"/><path d="M2.5 20v-1.3A5.2 5.2 0 0 1 7.7 14h2.6a5.2 5.2 0 0 1 5.2 4.7V20M16 4.4a3.5 3.5 0 0 1 0 6.2m1.4 3.6c2.5.5 4.1 2.3 4.1 4.7V20"/>',
  out: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M3 9h18M3 15h18"/>',
  light: '<circle cx="12" cy="12" r="4"/><path d="M12 1.5v2.3M12 20.2v2.3M1.5 12h2.3M20.2 12h2.3M4.5 4.5l1.7 1.7m11.6 11.6 1.7 1.7m-15 0 1.7-1.7M17.8 6.2l1.7-1.7"/>',
  dark: '<path d="M20.9 14.6A9.25 9.25 0 0 1 9.4 3.1a9.25 9.25 0 1 0 11.5 11.5Z"/>',
  grid: '<g fill="currentColor" stroke="none"><rect x="2" y="2" width="8.5" height="8.5" rx="1.4"/><rect x="13.5" y="2" width="8.5" height="8.5" rx="1.4"/><rect x="2" y="13.5" width="8.5" height="8.5" rx="1.4"/><rect x="13.5" y="13.5" width="8.5" height="8.5" rx="1.4"/></g>',
  list: '<path stroke-width="2.3" d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const monogram = '<a class="monogram" href="#top" aria-label="Khaled, back to top">kb<span>/</span></a>';
const github = (url, label = 'GitHub') => `<a class="external" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${label} ${icon('out')}</a>`;

function header(url) {
  return `<header class="masthead wrap">
    ${monogram}
    <div class="local">${icon('globe')} Dubai, UAE <time id="clock"></time></div>
    <nav aria-label="Main navigation">
      <a href="#projects">Work</a>
      <a href="#about">About</a>
      ${github(url)}
    </nav>
    <div class="choice theme" role="group" aria-label="Color theme" hidden>
      ${['light', 'dark'].map(mode => `<button type="button" data-theme-choice="${mode}" aria-label="Use ${mode} theme" aria-pressed="false">${icon(mode)}</button>`).join('')}
    </div>
  </header>`;
}

function hero(intro) {
  return `<section class="hero wrap" aria-labelledby="headline">
    <div class="intro">
      <p class="eyebrow"><span class="wing" aria-hidden="true"><i></i><i></i><i></i></span>Khaled <span class="slash">/</span> Founder &amp; Pilot<span class="city"><span class="slash">/</span> Dubai</span></p>
      <h1 id="headline">Building AI<br><em>products<span>.</span></em></h1>
      <p class="bio">${escape(intro.split('\n')[0])}</p>
      <a href="#projects" class="jump">View projects ${icon('down')}</a>
    </div>
    <div class="flight" aria-hidden="true">
      <img src="/media/dubai-flight.webp" alt="" fetchpriority="high" width="1536" height="1024">
      <svg class="route" viewBox="0 0 720 480" fill="none">
        <path class="track" d="M-76 380C-22 301 99 376 98 321C97 283 46 318 83 335C108 347 147 322 198 295"/>
        <circle cx="-76" cy="380" r="8" stroke="currentColor" stroke-opacity=".44"/>
        <circle cx="-76" cy="380" r="3.5" fill="currentColor"/>
        <text x="-76" y="404" text-anchor="middle">DXB</text>
      </svg>
    </div>
  </section>`;
}

// Business products are sold to companies; everything else is a side project.
const filters = { all: 'All work', business: 'Business', side: 'Side projects' };
function category(project) {
  return project.model === 'B2B' ? 'business' : 'side';
}

function toolbar(projects) {
  const buttons = Object.entries(filters).map(([id, label]) => {
    const count = id === 'all' ? projects.length : projects.filter(p => category(p) === id).length;
    return `<button data-filter="${id}" type="button" aria-pressed="${id === 'all'}">${label} <span>${count}</span></button>`;
  });
  return `<div class="toolbar">
      <h2 id="work-heading">Projects<span>.</span></h2>
      <div class="filters" role="group" aria-label="Filter projects" hidden>${buttons.join('\n        ')}</div>
      <div class="choice views" role="group" aria-label="Project layout" hidden>
        <button type="button" data-view="grid" aria-label="Grid view" aria-pressed="true">${icon('grid')}</button>
        <button type="button" data-view="list" aria-label="List view" aria-pressed="false">${icon('list')}</button>
      </div>
    </div>
    <p id="filter-status" class="sr-only" role="status" aria-live="polite" aria-atomic="true">Showing all ${projects.length} projects.</p>`;
}

// Match catalogue entries by file, never by their position within a gallery.
const covers = {
  readycheck: ['Web beta · Fictional data', 'readycheck-assistant-visit.webp', 'readycheck-camera.webp'],
  'quote-operations': ['Sample data', 'quote-review.webp'],
  oris: ['Local demo · Fictional data', 'oris-product-inbox.webp'],
  manzl: ['Local demo · Seed data', 'manzl-product-pipeline.webp'],
  frame: ['Simulator · Build 33', 'Frame33-Today.png', 'Frame33-Search.png'],
  'dubai-game': ['Concept art · Not gameplay', 'dubai-downtown.webp']
};

function cover(p, index) {
  // A catalogue entry may name its own cover: { "caption": "...", "files": ["one.webp"] } (two files show as phones).
  const chosen = p.cover ? [p.cover.caption, ...(p.cover.files || [])] : covers[p.slug];
  if (!chosen || typeof chosen[0] !== 'string' || !chosen[0].trim() || chosen.length < 2 || chosen.length > 3) throw new Error('Choose a cover caption and one or two gallery images for ' + p.slug);
  const [caption, ...files] = chosen;
  const kind = files.length === 2 ? 'phones' : p.slug === 'dubai-game' ? 'world' : 'desktop';
  const loading = index < 2 ? 'eager' : 'lazy';
  const images = files.map(file => {
    const shot = p.gallery.items.find(item => item.src.endsWith('/' + file));
    if (!shot) throw new Error('Missing gallery image for ' + p.slug + ': ' + file);
    return `<img src="${escape(shot.src)}" alt="${escape(shot.alt)}" width="${shot.width}" height="${shot.height}" loading="${loading}">`;
  });
  return `<div class="cover ${kind}">
          <div class="art">${images.join('')}</div>
          <span class="caption">${escape(caption)}</span>
        </div>`;
}

function card(p, index) {
  const id = escape(p.slug);
  const number = String(index + 1).padStart(2, '0');
  const g = glanceFor(p);
  return `<article class="project-card ${id}" data-category="${category(p)}">
      <a class="card-link" href="/projects/${id}/" aria-labelledby="name-${id} title-${id}" aria-describedby="stage-${id}">
        <div class="card-head">
          <h3 id="name-${id}">${escape(p.name)}${p.slug === 'oris' ? '<span aria-hidden="true">✳</span>' : ''}</h3>
          <span class="card-arrow">${icon('out')}</span>
        </div>
        ${cover(p, index)}
        <div class="details">
          <div class="meta"><span class="category">${number} / ${escape(p.category)}</span><span class="model">${escape(p.model)}</span></div>
          <p class="title" id="title-${id}">${escape(g.what)}</p>
          <dl class="facts">${factRows(g).map(([k, v]) => `<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>
          <p class="does">${escape(g.featuresLabel || 'What it does')}</p>
          <ul class="points">${g.features.map(x => `<li>${escape(x)}</li>`).join('')}</ul>
        </div>
        <p class="stage" id="stage-${id}">${escape(g.status)}</p>
      </a>
    </article>`;
}

function about(data) {
  const latest = data.projects.map(p => p.updatedAt).sort().at(-1);
  const date = new Intl.DateTimeFormat('en-US', {dateStyle: 'medium', timeZone: 'UTC'}).format(new Date(latest));
  return `<section class="about wrap" id="about" aria-labelledby="about-heading">
      <div>
        <p class="eyebrow"><span class="wing" aria-hidden="true"><i></i><i></i><i></i></span>About Khaled</p>
        <h2 id="about-heading">Founder <em>and former pilot<span>.</span></em></h2>
        <p>${escape(data.intro.split('\n').slice(1).join(' '))}</p>
      </div>
      <div class="biography">
        <p>${escape(data.about)}</p>
        <p>My aviation background shapes how I work. I follow clear procedures, document decisions and look for evidence before calling a product ready.</p>
        ${github(data.github, 'More on GitHub')}
      </div>
    </section>
  </main>
  <footer class="wrap">
    ${monogram}
    <p>Dubai, UAE <span class="slash">/</span> Updated <time datetime="${latest}">${date}</time></p>
    <a class="back" href="#top">Back to top ${icon('up')}</a>
  </footer>`;
}

export function renderHome(data, origin = 'https://kbartawi.github.io') {
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(data.title)}</title>
  <meta name="description" content="${escape(data.description)}">
  <meta name="color-scheme" content="light dark">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${escape(origin)}/media/portfolio.png">
  <meta property="og:title" content="${escape(data.title)}">
  <meta property="og:description" content="${escape(data.description)}">
  <link rel="canonical" href="${escape(origin)}/">
  <meta property="og:url" content="${escape(origin)}/">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" as="font" type="font/ttf" href="/fonts/Inter-Regular.ttf" crossorigin>
  <link rel="preload" as="font" type="font/woff" href="/fonts/InstrumentSerif-Italic.woff" crossorigin>
  <script src="/home.js"></script>
  <link rel="stylesheet" href="/fonts.css">
  <link rel="stylesheet" href="/home.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  ${header(data.github)}
  <main id="main">
    ${hero(data.intro)}
    <section class="work wrap" id="projects" aria-labelledby="work-heading">
    ${toolbar(data.projects)}
    <div class="projects" data-layout="grid">
    ${data.projects.map(card).join('\n    ')}
    </div>
    <p class="note">Each profile includes the target customer, product demos, technical and commercial readiness, and the next validation milestone.</p>
    </section>
    ${about(data)}
</body>
</html>
`;
}
