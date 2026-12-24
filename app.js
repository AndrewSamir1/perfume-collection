// Shared by every page. Builds the menu, filters, groups, cards and large view.
// You don't need to edit anything here to add or change perfumes.

const PAGES = [
  ['collection', 'index.html', 'Collection'],
  ['had', 'had.html', 'Used to own'],
  ['wanted', 'want-to-buy.html', 'Want to buy'],
  ['try', 'want-to-try.html', 'Want to try'],
  ['sampling', 'sampling.html', 'Sampled']
];
const PAGE = document.body.dataset.page;

// GitHub finds had.html at /had, so the live site leaves .html out of its
// addresses. Opened from a folder on your PC, the full file name is needed.
const LIVE = location.protocol === 'https:';
const short = address => address.replace(/index\.html$/, '').replace(/\.html$/, '');
const pageLink = file => LIVE ? short(file) || './' : file;

const VERDICTS = {
  sampling: { buy: 'Will buy', skip: 'Will not buy', undecided: 'Still deciding' },
  wanted: {},
  try: {}
};
const VERDICT = VERDICTS[PAGE] || { again: 'Will buy again', skip: 'Will not buy again' };
const VERDICT_LABEL = PAGE === 'sampling' ? 'Decision' : 'Verdict';
const OWNED = PAGE === 'collection' || PAGE === 'had';
const REVIEW_LABEL = OWNED ? 'My review' : 'My comments';
const NO_REVIEW = OWNED ? 'No review yet.' : 'No comments yet.';

// How each page is split up: by verdict, by brand, or not at all
const GROUP_BY = PAGE === 'wanted' ? null : PAGE === 'try' ? 'brand' : 'verdict';

const svg = (body, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const SUN = '<circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4"/>';
const ICON = {
  sun: SUN,
  moon: '<path d="M16.8 12.1A7.2 7.2 0 0 1 7.9 3.2a7.2 7.2 0 1 0 8.9 8.9z"/>',
  grid: '<rect x="3" y="3" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="3" width="5.5" height="5.5" rx="1"/><rect x="3" y="11.5" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1"/>',
  list: '<rect x="3" y="3.5" width="4" height="4" rx="1"/><rect x="3" y="12.5" width="4" height="4" rx="1"/><path d="M10.5 5.5H17M10.5 14.5H17"/>',
  down: '<path d="M5 7.8l5 5 5-5"/>',
  close: '<path d="M4 4l12 12M16 4L4 16"/>',
  left: '<path d="M12.5 4.5L7 10l5.5 5.5"/>',
  right: '<path d="M7.5 4.5L13 10l-5.5 5.5"/>',
  spark: '<path d="M10 2.5l1.9 5.6 5.6 1.9-5.6 1.9L10 17.5l-1.9-5.6L2.5 10l5.6-1.9z"/>',
  open: '<path d="M8 4H4.5A1.5 1.5 0 0 0 3 5.5v10A1.5 1.5 0 0 0 4.5 17h10a1.5 1.5 0 0 0 1.5-1.5V12M11.5 3H17v5.5M17 3l-8 8"/>'
};

const SEASONS = {
  'summer': { style: 'summer', icon: SUN },
  'winter': { style: 'winter', icon: '<path d="M10 1.8v16.4M2.9 5.9l14.2 8.2M17.1 5.9L2.9 14.1M7.8 3.2L10 5.2l2.2-2M7.8 16.8l2.2-2 2.2 2"/>' },
  // Year-round cycle
  'all seasons': { style: 'all-seasons', icon: '<path d="M3 9a7.2 7.2 0 0 1 12.8-3.4L17.4 7.4M17.4 3v4.4H13M17 11a7.2 7.2 0 0 1-12.8 3.4L2.6 12.6M2.6 17v-4.4H7"/>' }
};

// Fragrantica's main accords. The number is the icon's colour, as a hue from 0
// to 360. An accord that isn't listed here still works, just without an icon.
const ACCORDS = {
  'fruity': [350, '<circle cx="6" cy="14" r="3.1"/><circle cx="14" cy="13" r="3.1"/><path d="M6.6 11C7 7 9 4.3 12.5 2.5M14 9.9c-.2-3-.7-5-1.5-7.4"/>'],
  'citrus': [52, '<path d="M2.4 6.5h15.2a7.6 7.6 0 0 1-15.2 0zM10 6.5v7.6M10 6.5l-5.3 5.4M10 6.5l5.3 5.4"/>'],
  'aquatic': [205, '<path d="M2 6.5c2-2 3.3-2 5.3 0s3.4 2 5.4 0 3.3-2 5.3 0M2 13c2-2 3.3-2 5.3 0s3.4 2 5.4 0 3.3-2 5.3 0"/>'],
  'fresh': [180, '<path d="M2.5 8h9a2.6 2.6 0 1 0-2.4-3.6M2.5 12h12a2.5 2.5 0 1 1-2.3 3.4"/>'],
  'sweet': [325, '<circle cx="10" cy="10" r="3.6"/><path d="M6.7 8.5L2.4 6v8l4.3-2.5M13.3 8.5L17.6 6v8l-4.3-2.5"/>'],
  'vanilla': [42, '<path d="M4.8 9a5.2 5.2 0 0 1 10.4 0zM6 9l4 8.8L14 9"/>'],
  'aromatic': [265, '<path d="M10 18V5.5M10 9.5c-3.2 0-4.8-1.7-4.8-4.7 3.2 0 4.8 1.7 4.8 4.7zM10 9.5c3.2 0 4.8-1.7 4.8-4.7-3.2 0-4.8 1.7-4.8 4.7zM10 15c-3.2 0-4.8-1.5-4.8-4.2M10 15c3.2 0 4.8-1.5 4.8-4.2"/>'],
  'green': [125, '<path d="M5.3 14.7C1.8 8.5 7 3.3 16.7 3.3c0 9.7-5.2 14.9-11.4 11.4zM3 17l7.5-7.5"/>'],
  'fresh spicy': [90, '<path d="M12.6 5.6c2.7 0 4 1.6 3.5 4-.9 4.5-6.6 8-12.6 7.5 4-1.5 5.5-4 6-7.5.3-2.6 1.3-4 3.1-4zM12.6 5.6c0-1.7.8-2.7 2.4-3.1"/>'],
  'warm spicy': [14, '<path d="M10 2.3c.5 3.5 5.3 5.2 5.3 9.9a5.3 5.3 0 0 1-10.6 0c0-2 .9-3.3 2-4.4.2 1.5.8 2.3 1.7 2.6-.3-3 .1-6 1.6-8.1z"/>'],
  'amber': [30, '<path d="M6 3.5h8L17.5 8 10 17.3 2.5 8zM2.5 8h15M7.3 8l2.7 9.3L12.7 8"/>'],
  'woody': [22, '<path d="M10 18v-4M10 2.3l4 5.2h-2l3.7 6.5H4.3L8 7.5H6z"/>'],
  'white floral': [300, '<circle cx="10" cy="10" r="1.9"/><circle cx="10" cy="5" r="2.9"/><circle cx="15" cy="10" r="2.9"/><circle cx="10" cy="15" r="2.9"/><circle cx="5" cy="10" r="2.9"/>'],
  'leather': [18, '<rect x="2.5" y="4.8" width="15" height="11" rx="2"/><path d="M17.5 8.5h-4a1.8 1.8 0 0 0 0 3.6h4"/>'],
  'smoky': [220, '<path d="M6 17.5c-3-3 2.5-4.7 0-7.7s1.5-4.5.5-7.3M12.5 17.5c-3-3 2.5-4.7 0-7.7s1.5-4.5.5-7.3"/>'],
  'musky': [290, '<path d="M6 15.5a3.7 3.7 0 0 1-.4-7.4 4.8 4.8 0 0 1 9.2-.5 4 4 0 0 1-.6 7.9z"/>'],
  'powdery': [335, '<circle cx="10" cy="10" r="1.2"/><circle cx="10" cy="4" r="1.2"/><circle cx="10" cy="16" r="1.2"/><circle cx="4.8" cy="7" r="1.2"/><circle cx="15.2" cy="7" r="1.2"/><circle cx="4.8" cy="13" r="1.2"/><circle cx="15.2" cy="13" r="1.2"/>'],
  'lavender': [255, '<path d="M10 18v-7"/><circle cx="10" cy="3.5" r="1.6"/><circle cx="7.6" cy="6.5" r="1.6"/><circle cx="12.4" cy="6.5" r="1.6"/><circle cx="7.6" cy="10" r="1.6"/><circle cx="12.4" cy="10" r="1.6"/>'],
  'tropical': [160, '<path d="M8 18c.3-4 1.2-7 3-9.5M11 8.5C8.5 5.8 5.5 5.8 3 8.2M11 8.5C9.5 4.7 7 3.5 4.5 3.8M11 8.5c1-3.5 3.3-4.8 6-4.5M11 8.5c3-1.8 5.3-.8 6.3 2.2"/>'],
  'coconut': [28, '<circle cx="10" cy="10" r="7.5"/><circle cx="7.5" cy="8" r=".7"/><circle cx="12.5" cy="8" r=".7"/><circle cx="10" cy="12" r=".7"/>'],
  'animalic': [20, '<circle cx="10" cy="13.2" r="3.2"/><circle cx="4.5" cy="9" r="1.5"/><circle cx="8" cy="5.2" r="1.5"/><circle cx="12" cy="5.2" r="1.5"/><circle cx="15.5" cy="9" r="1.5"/>'],
  'chocolate': [22, '<rect x="4" y="2.5" width="12" height="15" rx="1.5"/><path d="M10 2.5v15M4 7.5h12M4 12.5h12"/>'],
  'coffee': [26, '<path d="M3.5 7.5h10V12a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4zM13.5 9H15a2 2 0 0 1 0 4h-1.5M6.5 2.8v2M10.5 2.8v2"/>'],
  'honey': [44, '<path d="M10 2.5l6.5 3.8v7.5L10 17.5l-6.5-3.7V6.3z"/>'],
  'balsamic': [16, '<path d="M10 2.5c3 4 5 6.5 5 9.5a5 5 0 0 1-10 0c0-3 2-5.5 5-9.5z"/>'],
  'nutty': [32, '<path d="M10 2.5c4 3 5.5 6 5.5 9a5.5 5.5 0 0 1-11 0c0-3 1.5-6 5.5-9zM10 7v7"/>'],
  'rum': [36, '<path d="M4.8 3.5h10.4L14 16.5H6zM5.3 9h9.4"/>'],
  'earthy': [40, '<path d="M3 7.5l7-4 7 4-7 4zM3 12l7 4 7-4"/>'],
  'aldehydic': [190, '<circle cx="7" cy="12" r="4.5"/><circle cx="14.2" cy="6" r="2.8"/><circle cx="15" cy="14.5" r="1.5"/>'],

  // These borrow the icon of a close relative, in their own colour
  'marine': [198, 'aquatic'],
  'salty': [190, 'aquatic'],
  'ozonic': [210, 'fresh'],
  'herbal': [140, 'aromatic'],
  'mossy': [95, 'green'],
  'patchouli': [70, 'green'],
  'tobacco': [34, 'green'],
  'conifer': [145, 'woody'],
  'oud': [10, 'woody'],
  'floral': [330, 'white floral'],
  'yellow floral': [50, 'white floral'],
  'rose': [345, 'white floral'],
  'iris': [270, 'white floral'],
  'violet': [280, 'white floral'],
  'tuberose': [310, 'white floral'],
  'cinnamon': [18, 'warm spicy'],
  'soft spicy': [28, 'warm spicy'],
  'caramel': [32, 'sweet'],
  'cherry': [355, 'fruity'],
  'cacao': [18, 'chocolate'],
  'almond': [26, 'nutty'],
  'whiskey': [30, 'rum'],
  'lactonic': [45, 'balsamic'],
  'soapy': [200, 'aldehydic'],
  'mineral': [205, 'amber'],
  'metallic': [215, 'amber']
};

const VERDICT_STYLES = {
  again: { style: 'yes', icon: '<circle cx="10" cy="10" r="7.6"/><path d="M6.6 10.3l2.4 2.4 4.5-5"/>' },
  buy: { style: 'yes', icon: '<path d="M4.2 6.8h11.6l.9 10.4H3.3zM7 9V5.4a3 3 0 0 1 6 0V9"/>' },
  skip: { style: 'no', icon: '<circle cx="10" cy="10" r="7.6"/><path d="M7.3 7.3l5.4 5.4M12.7 7.3l-5.4 5.4"/>' },
  undecided: { style: 'neutral', icon: '<circle cx="10" cy="10" r="7.6"/><path d="M7.8 8a2.3 2.3 0 1 1 3.4 2c-.8.5-1.2.9-1.2 1.7M10 14.2v.1"/>' }
};

const byId = id => document.getElementById(id);
const make = (tag, props = {}, ...children) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
};
const fragment = html => document.createRange().createContextualFragment(html);
const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
const plural = n => `${n} ${n === 1 ? 'perfume' : 'perfumes'}`;

/* ---------- Moving between pages ---------- */
// Each page notes that it was the last one open. The next page uses that to
// slide its content in from the matching side, and the menu line across.
const store = (key, value) => {
  try {
    if (value === undefined) return sessionStorage.getItem(`perfumes-${key}`);
    sessionStorage.setItem(`perfumes-${key}`, value);
  } catch { /* storage is turned off */ }
  return null;
};
const placeOf = page => PAGES.findIndex(([id]) => id === page);
const cameFrom = placeOf(store('last-page'));
const direction = cameFrom < 0 ? 0 : Math.sign(placeOf(PAGE) - cameFrom);

function slideMenuLine() {
  if (!direction || still()) return;
  // Measured by the last page, because this one's font may not be ready yet
  const links = JSON.parse(store('menu') || '[]');
  const from = links[cameFrom];
  const to = links[placeOf(PAGE)];
  if (!from || !to) return;
  document.querySelector('.pages a[aria-current]').animate(
    { transformOrigin: ['0 0', '0 0'], transform: [`translateX(${from.x - to.x}px) scaleX(${from.width / to.width})`, 'none'] },
    { duration: 340, easing: EASE, pseudoElement: '::after' });
}

function slideContent(...elements) {
  if (!direction || still()) return;
  for (const el of elements) {
    el.animate({ opacity: [0, 1], transform: [`translateX(${direction * 40}px)`, 'none'] }, { duration: 340, easing: EASE });
  }
}

/* ---------- Parts every page shares ---------- */
function buildPage() {
  addEventListener('pagehide', () => {
    const links = [...document.querySelectorAll('.pages a')].map(a => a.getBoundingClientRect());
    store('menu', JSON.stringify(links.map(({ x, width }) => ({ x, width }))));
    store('last-page', PAGE);
  });
  document.body.prepend(fragment(`
    <a class="skip-link" href="#perfumes">Skip to perfumes</a>
    <nav class="wrap pages" aria-label="Pages">
      ${PAGES.map(([id, file, name]) => `<a href="${pageLink(file)}"${id === PAGE ? ' aria-current="page"' : ''}>${name}</a>`).join('')}
    </nav>`));

  const list = byId('perfumes');
  list.classList.add('wrap');
  list.before(fragment(`
    <div class="toolbar">
      <div class="wrap">
        <div class="filters" id="filters"></div>
        <div class="view">
          <p id="result-count" role="status"></p>
          <div class="switch" id="layouts" role="group" aria-label="Layout">
            <button type="button" data-layout="grid" aria-label="Grid" title="Grid">${svg(ICON.grid)}</button>
            <button type="button" data-layout="list" aria-label="List" title="List">${svg(ICON.list)}</button>
          </div>
          <button type="button" class="icon-button" id="theme"></button>
        </div>
      </div>
    </div>`));
  list.after(fragment(`
    <div class="wrap no-results" id="no-results" hidden>
      <p>No perfumes match these filters</p>
      <button type="button" class="chip" id="reset">Show all perfumes</button>
    </div>`));

  document.body.append(fragment(`
    <footer class="wrap">Bottle photos from <a href="https://www.fragrantica.com/">Fragrantica</a></footer>
    <dialog id="dialog" aria-labelledby="dialog-title">
      <button type="button" class="icon-button close" id="close" aria-label="Close">${svg(ICON.close, 24)}</button>
      <div class="detail" id="detail"></div>
      <div class="steps">
        <button type="button" id="previous">${svg(ICON.left, 24)}<span></span></button>
        <p id="position"></p>
        <button type="button" id="next"><span></span>${svg(ICON.right, 24)}</button>
      </div>
    </dialog>`));

  const theme = byId('theme');
  const showTheme = () => {
    const other = settings.get('theme') === 'dark' ? 'light' : 'dark';
    theme.innerHTML = svg(other === 'light' ? ICON.sun : ICON.moon, 22);
    theme.title = `Switch to ${other} theme`;
    theme.setAttribute('aria-label', theme.title);
    theme.onclick = () => animate(() => { settings.set('theme', other); showTheme(); });
  };
  showTheme();

  const layouts = document.querySelectorAll('#layouts button');
  const showLayout = () => layouts.forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.layout === settings.get('layout')));
  layouts.forEach(b => { b.onclick = () => glide(() => { settings.set('layout', b.dataset.layout); showLayout(); }, true); });
  showLayout();
}

/* ---------- Cards ---------- */
function iconTag({ style, icon }, text) {
  const tag = make('span', { className: `tag ${style}`, innerHTML: svg(icon, 16) });
  tag.append(text);
  return tag;
}

// Empty when no verdict has been written yet
const verdictTag = p => VERDICT[p.verdict] ? [iconTag(VERDICT_STYLES[p.verdict], VERDICT[p.verdict])] : [];

const otherTags = p => [
  ...p.season.map(s => iconTag(SEASONS[s], capital(s))),
  ...p.tag.map(t => make('span', { className: 'tag', textContent: capital(t) }))
];

function verdictOf(el) {
  const written = (el.dataset.verdict || '').trim().toLowerCase();
  if (PAGE === 'sampling') return written || 'undecided';
  return written;
}

function buildCard(el) {
  const { tags = '', accords = '', notes = '' } = el.dataset;
  const img = el.querySelector('img');
  const title = el.querySelector('h2');
  const house = el.querySelector('.house');
  const review = el.querySelector('.review');
  const split = text => text.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  const allTags = split(tags);
  const name = title.textContent.trim();

  const p = {
    el, img, review, name,
    // The photo's file name is the perfume's Fragrantica number
    number: img.src.match(/(\d+)\.\w+$/)?.[1],
    verdict: verdictOf(el),
    brand: house.textContent.trim(),
    season: allTags.filter(t => t in SEASONS),
    tag: allTags.filter(t => !(t in SEASONS)),
    accord: split(accords),
    note: split(notes),
    button: make('button', { type: 'button', textContent: name })
  };
  p.id = p.number || encodeURIComponent(name);
  p.button.onclick = () => openDetail(p);

  img.classList.toggle('uncut', img.src.includes('fimgs.net'));
  if (!img.complete) {
    img.classList.add('loading');
    img.onload = img.onerror = () => img.classList.remove('loading');
  }
  const heading = make(GROUP_BY ? 'h3' : 'h2', { className: 'name' }, p.button);
  title.remove();
  el.prepend(
    make('div', { className: 'panel' }, img),
    make('div', { className: 'who' }, heading, house, make('p', { className: 'tags' }, ...otherTags(p))));

  if (!review.textContent.trim()) {
    review.classList.add('empty');
    review.replaceChildren(make('p', { textContent: NO_REVIEW }));
  }
  return p;
}

/* ---------- Groups ---------- */
// Puts the cards into sections and returns the sections in page order.
function buildGroups(perfumes) {
  const list = byId('perfumes');
  if (!perfumes.length) return [];
  const known = Object.keys(VERDICT);
  const names = {
    brand: () => [...new Set(perfumes.map(p => p.brand))].sort((a, b) => a.localeCompare(b)),
    verdict: () => [...known, ...new Set(perfumes.map(p => p.verdict).filter(v => !known.includes(v)))]
  }[GROUP_BY]?.() ?? [null];

  return names.map(name => {
    const items = name === null ? perfumes : perfumes.filter(p => p[GROUP_BY] === name);
    const cards = make('div', { className: 'cards' }, ...items.map(p => p.el));
    const section = make('section', { className: `group by-${GROUP_BY || 'none'}` }, cards);
    const count = make('span', { className: 'n' });
    if (GROUP_BY) {
      const verdict = GROUP_BY === 'verdict';
      const look = verdict && VERDICT_STYLES[name];
      const heading = make('h2', {}, verdict ? VERDICT[name] || 'Undecided' : name);
      const head = make('header', { className: `group-head ${look ? look.style : ''}` }, heading, count);
      if (look) heading.prepend(fragment(svg(look.icon, 30)));
      if (verdict) section.dataset.verdict = name || 'undecided';
      section.prepend(head);
    }
    return { section, count, items };
  }).filter(g => {
    if (g.items.length) list.append(g.section);
    return g.items.length;
  });
}

/* ---------- Large view ---------- */
// Fragrantica finds a perfume by the number at the end of the address. The
// brand and name are only there to be readable.
function fragranticaAddress({ brand, name, number }) {
  const slug = text => encodeURIComponent(text.replace(/[^\p{L}\p{N}]+/gu, '-'));
  return `https://www.fragrantica.com/perfume/${slug(brand)}/${slug(name)}-${number}.html`;
}

function fragranticaLink(p) {
  if (!p.number) return [];
  return [make('a', {
    className: 'fragrantica',
    href: fragranticaAddress(p),
    target: '_blank',
    rel: 'noopener',
    innerHTML: '<span>View on Fragrantica</span>' + svg(ICON.open)
  })];
}

// The original a perfume is inspired by, with its photo. Written in the HTML as
// data-inspired="Name | Brand | Fragrantica number", or data-inspired="original"
// for a perfume that isn't based on another one.
function originalLink(p) {
  const { inspired, compared } = p.el.dataset;
  if (inspired?.trim().toLowerCase() === 'original') {
    return [make('p', { className: 'original', innerHTML: `<span class="original-icon">${svg(ICON.spark, 34)}</span><strong>Original creation</strong>` })];
  }
  const [name, brand, number] = (inspired || compared || '').split('|').map(text => text.trim());
  if (!name || !brand || !number) return [];
  return [make('a', {
    className: 'original',
    href: fragranticaAddress({ name, brand, number }),
    target: '_blank',
    rel: 'noopener'
  },
  make('img', { src: `images/${number}.png`, alt: '' }),
  make('span', {},
    make('span', { className: 'original-label', textContent: inspired ? 'Inspired by' : 'Often compared to' }),
    make('strong', { textContent: name }),
    make('span', { className: 'original-brand', textContent: brand })))];
}

function accordIcon(accord, size) {
  if (!Object.hasOwn(ACCORDS, accord)) return [];
  let [hue, icon] = ACCORDS[accord];
  if (icon in ACCORDS) icon = ACCORDS[icon][1];
  const el = make('span', { className: 'accord-icon', innerHTML: svg(icon, size) });
  el.style.setProperty('--hue', hue);
  return [el];
}

// The accords and notes under the bottle
function smellTags(p) {
  const row = (title, className, tags) => tags.length
    ? [make('h3', { textContent: title }), make('p', { className: `tags ${className}` }, ...tags)] : [];
  const rows = [
    ...row('Main accords', 'accords', p.accord.map(a => make('span', { className: 'tag' }, ...accordIcon(a, 18), capital(a)))),
    ...row('Notes', '', p.note.map(n => make('span', { className: 'tag', textContent: capital(n) })))];
  return rows.length ? [make('div', { className: 'smell' }, ...rows)] : [];
}

let perfumes = [];
let current = null;  // the perfume in the large view, if it's open
const showing = () => perfumes.filter(p => !p.el.hidden);

function fillDetail(p) {
  current = p;
  const review = p.review.cloneNode(true);
  byId('detail').replaceChildren(
    make('div', { className: 'stage' }, make('img', { src: p.img.src, alt: `${p.name} bottle`, className: p.img.className })),
    make('div', { className: 'detail-text' },
      make('h2', { id: 'dialog-title', textContent: p.name }),
      make('p', { className: 'house', textContent: p.brand }),
      make('p', { className: 'tags' }, ...verdictTag(p), ...otherTags(p)),
      ...originalLink(p),
      make('h3', { textContent: REVIEW_LABEL }),
      review,
      ...fragranticaLink(p)),
    ...smellTags(p));
  byId('detail').classList.toggle('has-smell', p.accord.length + p.note.length > 0);

  const all = showing();
  const at = all.indexOf(p);
  const step = (id, other, label) => {
    const button = byId(id);
    button.style.visibility = other ? '' : 'hidden';
    if (!other) return;
    button.querySelector('span').textContent = other.name;
    button.setAttribute('aria-label', `${label}: ${other.name}`);
  };
  step('previous', all[at - 1], 'Previous');
  step('next', all[at + 1], 'Next');
  byId('position').textContent = at < 0 ? '' : `${at + 1} of ${all.length}`;
  byId('detail').scrollTop = 0;
}

/* ---------- Motion ---------- */
// Everything below is skipped for visitors who asked for less motion.
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(.2, .7, .2, 1)';

// Moves the cards from where they were to where a filter or layout change puts
// them. With resize, the bottles also grow or shrink into their new size.
function glide(change, resize = false) {
  if (still()) { change(); return; }
  const parts = () => [
    ...showing().map(p => resize ? p.el.querySelector('.panel') : p.el),
    ...[...document.querySelectorAll('.group:not([hidden]) .group-head')]
  ];
  const before = new Map(parts().map(el => [el, el.getBoundingClientRect()]));
  change();
  const moving = parts();
  for (const el of moving) el.getAnimations().forEach(a => a.id === 'glide' && a.cancel());
  const onScreen = r => r.bottom > 0 && r.top < innerHeight;
  // Measure everything first, then animate, so the browser lays out only once
  const after = moving.map(el => el.getBoundingClientRect());
  moving.forEach((el, i) => {
    const from = before.get(el);
    const to = after[i];
    if (!onScreen(to) && !(from && onScreen(from))) return;
    if (!from) {
      el.animate({ opacity: [0, 1] }, { id: 'glide', duration: 220, easing: 'ease-out' });
      return;
    }
    const x = from.left - to.left;
    const y = from.top - to.top;
    const scale = resize && el.classList.contains('panel') ? from.width / to.width : 1;
    if (!x && !y && scale === 1) return;
    el.animate(
      { transformOrigin: ['0 0', '0 0'], transform: [`translate(${x}px, ${y}px) scale(${scale})`, 'none'] },
      { id: 'glide', duration: 320, easing: EASE });
  });
  if (resize) {
    for (const p of showing()) p.el.querySelector('.who').animate({ opacity: [0, 1] }, { duration: 320, easing: 'ease-in' });
  }
}

// Slides the next or previous perfume in from the side it comes from
function slideIn(by) {
  if (still()) return;
  const slide = (selector, distance, duration) => document.querySelector(selector).animate(
    { opacity: [0, 1], transform: [`translateX(${by * distance}px)`, 'none'] }, { duration, easing: EASE });
  slide('.stage img', 72, 320);
  slide('.detail-text', 28, 260);
}

// Grows the bottle from its card into the large view and back, and fades
// between themes, where the browser can do that.
function animate(change) {
  if (still() || !document.startViewTransition) { change(); return Promise.resolve(); }
  return document.startViewTransition(change).finished.catch(() => {});
}

function show(p) {
  if (current === p) return;
  if (current) { fillDetail(p); return; }
  p.img.style.viewTransitionName = 'bottle';
  animate(() => {
    p.img.style.viewTransitionName = '';
    fillDetail(p);
    byId('dialog').showModal();
  });
}

function hide() {
  if (!current) return;
  const p = current;
  current = null;
  animate(() => {
    byId('dialog').close();
    p.button.focus();
    p.img.style.viewTransitionName = 'bottle';
  }).then(() => { p.img.style.viewTransitionName = ''; });
}

// The open perfume is kept in the address (#98689), so it can be shared and
// the back button closes it. Some browsers don't allow that for a page opened
// from a folder. The large view still works there, just without the address.
function setAddress(method, state, url) {
  try { history[method](state, '', url); } catch { /* not allowed here */ }
}

function openDetail(p) {
  setAddress('pushState', { opened: true }, `#${p.id}`);
  show(p);
}

function closeDetail() {
  if (history.state?.opened) { history.back(); return; }
  setAddress('replaceState', null, location.pathname + location.search);
  hide();
}

function stepDetail(by) {
  const all = showing();
  const p = all[all.indexOf(current) + by];
  if (!p) return;
  setAddress('replaceState', history.state, `#${p.id}`);
  show(p);
  slideIn(by);
}

function setUpDetail() {
  const dialog = byId('dialog');
  const followAddress = () => {
    const p = perfumes.find(p => p.id === location.hash.slice(1));
    if (p) show(p); else hide();
  };
  byId('close').onclick = closeDetail;
  byId('previous').onclick = () => stepDetail(-1);
  byId('next').onclick = () => stepDetail(1);
  dialog.addEventListener('cancel', e => { e.preventDefault(); closeDetail(); });
  // Some browsers close it on Escape no matter what
  dialog.addEventListener('close', () => { if (current) { current = null; closeDetail(); } });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') stepDetail(-1);
    if (e.key === 'ArrowRight') stepDetail(1);
  });
  addEventListener('popstate', followAddress);
  followAddress();
}

/* ---------- Filters ---------- */
function buildFilters(groups) {
  const unique = key => [...new Set(perfumes.flatMap(p => p[key]))];
  const uses = accord => perfumes.filter(p => p.accord.includes(accord)).length;
  const filters = [
    { key: 'verdict', label: VERDICT_LABEL, options: Object.entries(VERDICT).filter(([v]) => unique('verdict').includes(v)) },
    { key: 'season', label: 'Season', options: Object.keys(SEASONS).filter(s => unique('season').includes(s)).map(s => [s, capital(s)]) },
    { key: 'tag', label: 'Tags', options: unique('tag').sort().map(t => [t, capital(t)]) },
    // Most common first. Ticking two accords finds perfumes that have both.
    { key: 'accord', label: 'Accords', all: true, options: unique('accord').sort((a, b) => uses(b) - uses(a) || a.localeCompare(b)).map(a => [a, capital(a)]) },
    { key: 'brand', label: 'Brand', options: unique('brand').sort((a, b) => a.localeCompare(b)).map(b => [b, b]) }
  ].filter(f => f.options.length);

  const inputs = [];
  for (const f of filters) {
    f.selected = new Set();
    f.badge = make('span', { className: 'badge' });
    const menu = make('div', { className: `menu ${f.key === 'accord' ? 'two' : f.options.length > 12 ? 'long' : ''}` });
    const button = make('summary', {}, f.label, f.badge, fragment(svg(ICON.down, 16)));
    f.box = make('details', { className: 'filter' }, button, menu);
    for (const [value, text] of f.options) {
      const input = make('input', { type: 'checkbox' });
      const n = make('span', { className: 'n' });
      const label = make('label', { className: 'option' }, input);
      const look = { season: SEASONS, verdict: VERDICT_STYLES }[f.key]?.[value];
      if (look) label.append(make('span', { className: `chip-icon ${look.style}`, innerHTML: svg(look.icon, 18) }));
      if (f.key === 'accord') label.append(...accordIcon(value, 18));
      label.append(make('span', { className: 'option-text', textContent: text }), n);
      input.onchange = () => {
        input.checked ? f.selected.add(value) : f.selected.delete(value);
        glide(update);
      };
      inputs.push({ f, value, input, n, label });
      menu.append(label);
    }
    byId('filters').append(f.box);
  }
  const clear = make('button', { type: 'button', className: 'clear', textContent: 'Clear' });
  byId('result-count').after(clear);

  // One menu open at a time. Clicking elsewhere or pressing Escape closes it.
  const closeMenus = except => filters.forEach(f => { if (f.box !== except) f.box.open = false; });
  document.addEventListener('click', e => closeMenus(e.target.closest('.filter')));
  document.addEventListener('keydown', e => {
    const open = e.key === 'Escape' && filters.find(f => f.box.open);
    if (!open) return;
    closeMenus();
    open.box.querySelector('summary').focus();
  });

  const has = (p, key, value) => [].concat(p[key]).includes(value);
  // Within a filter any ticked option counts, except accords, where all must
  // match. Across filters all must match.
  const matches = (p, except) => filters.every(f =>
    f === except || !f.selected.size || [...f.selected][f.all ? 'every' : 'some'](v => has(p, f.key, v)));

  function update() {
    for (const p of perfumes) p.el.hidden = !matches(p);
    for (const g of groups) {
      const n = g.items.filter(p => !p.el.hidden).length;
      g.section.hidden = !n;
      g.count.textContent = plural(n);
    }
    for (const { f, value, input, n, label } of inputs) {
      const count = perfumes.filter(p => matches(p, f.all ? null : f) && has(p, f.key, value)).length;
      n.textContent = count;
      input.disabled = count === 0 && !input.checked;
      label.classList.toggle('off', input.disabled);
    }
    const active = filters.reduce((sum, f) => sum + f.selected.size, 0);
    const shown = showing().length;
    byId('result-count').textContent = active ? `${shown} of ${perfumes.length}` : '';
    for (const f of filters) {
      f.badge.textContent = f.selected.size || '';
      f.box.classList.toggle('active', f.selected.size > 0);
    }
    clear.hidden = !active;
    byId('no-results').hidden = shown > 0 || !perfumes.length;
  }

  clear.onclick = byId('reset').onclick = () => {
    filters.forEach(f => f.selected.clear());
    inputs.forEach(i => { i.input.checked = false; });
    glide(update);
  };
  for (const id of ['filters', 'layouts']) byId(id).hidden = !perfumes.length;
  update();
}

/* ---------- Line under the title ---------- */
function summary() {
  if (!perfumes.length) return 'Nothing here yet.';
  const total = verdict => perfumes.filter(p => p.verdict === verdict).length;
  // Joins only the parts that aren't zero: "a, b and c"
  const sentence = parts => {
    const used = parts.filter(([n]) => n).map(([n, text]) => `${text} ${n}`);
    const last = used.pop();
    return used.length ? `${used.join(', ')} and ${last}` : last;
  };
  if (PAGE === 'sampling') {
    return `${plural(perfumes.length)} tried. I ${sentence([
      [total('buy'), 'will buy'], [total('skip'), 'will not buy'], [total('undecided'), 'am still deciding on']])}.`;
  }
  if (PAGE === 'wanted') return `${plural(perfumes.length)} on my shopping list.`;
  if (PAGE === 'try') return `${plural(perfumes.length)} I haven't smelled yet.`;
  return `${plural(perfumes.length)} ${PAGE === 'had' ? 'finished or gone' : 'on hand'}. ` +
    `I'd buy ${total('again')} again and skip ${total('skip')}.`;
}

/* ---------- Sampled perfumes on the want to buy page ---------- */
// Browsers don't let a page opened from a folder read another file, so
// want-to-buy.html loads sampling.html unseen and that page sends its list over.
const SHARE = '?share';

function sendWanted() {
  const wanted = [...document.querySelectorAll('.perfume')].filter(el => verdictOf(el) === 'buy');
  parent.postMessage({ wantedPerfumes: wanted.map(el => el.outerHTML) }, '*');
}

function getSampled() {
  return new Promise(resolve => {
    const frame = make('iframe', { src: `sampling.html${SHARE}`, hidden: true });
    const finish = list => {
      clearTimeout(timer);
      removeEventListener('message', receive);
      frame.remove();
      resolve(list);
    };
    const receive = e => {
      if (e.source === frame.contentWindow && Array.isArray(e.data?.wantedPerfumes)) finish(e.data.wantedPerfumes);
    };
    const timer = setTimeout(finish, 5000, null);
    addEventListener('message', receive);
    document.body.append(frame);
  });
}

// Remembers that list, so want to buy can show it straight away next time.
async function refreshSampled() {
  const list = await getSampled();
  if (list) store('sampled', JSON.stringify(list));
  return list;
}

async function start() {
  if (PAGE === 'sampling' && location.search === SHARE) return sendWanted();
  // Tidies the address when someone opens an older link that has .html in it
  if (LIVE && location.pathname.endsWith('.html')) {
    history.replaceState(null, '', short(location.pathname) + location.search + location.hash);
  }
  buildPage();
  slideMenuLine();
  slideContent(document.querySelector('.top'));
  if (PAGE === 'wanted') {
    const saved = store('sampled');
    const list = saved ? JSON.parse(saved) : await refreshSampled() || [];
    for (const html of list) byId('perfumes').append(fragment(html));
  }
  const groups = buildGroups([...document.querySelectorAll('.perfume')].map(buildCard));
  perfumes = groups.flatMap(g => g.items);
  buildFilters(groups);
  byId('summary').textContent = summary();
  slideContent(byId('perfumes'));
  setUpDetail();

  // Once the page is up, check for changes to the sampled list. Want to buy
  // starts again if you've edited it since.
  const saved = store('sampled');
  // It waits for the slide to finish so it can't make that stutter.
  addEventListener('load', () => setTimeout(async () => {
    await refreshSampled();
    if (PAGE === 'wanted' && saved && store('sampled') !== saved) location.reload();
  }, 600));
}

start();
