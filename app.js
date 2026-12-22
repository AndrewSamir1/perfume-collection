// Shared by every page. Builds the menu, filters, cards and large view.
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

const svg = (body, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const SUN = '<circle cx="10" cy="10" r="3.6"/><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4"/>';
const ICON = {
  sun: SUN,
  moon: '<path d="M16.8 12.1A7.2 7.2 0 0 1 7.9 3.2a7.2 7.2 0 1 0 8.9 8.9z"/>',
  grid: '<rect x="3" y="3" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="3" width="5.5" height="5.5" rx="1"/><rect x="3" y="11.5" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1"/>',
  list: '<rect x="3" y="3.5" width="4" height="4" rx="1"/><rect x="3" y="12.5" width="4" height="4" rx="1"/><path d="M10.5 5.5H17M10.5 14.5H17"/>',
  down: '<path d="M5 8l5 5 5-5"/>',
  close: '<path d="M4 4l12 12M16 4L4 16"/>',
  open: '<path d="M8 4H4.5A1.5 1.5 0 0 0 3 5.5v10A1.5 1.5 0 0 0 4.5 17h10a1.5 1.5 0 0 0 1.5-1.5V12M11.5 3H17v5.5M17 3l-8 8"/>'
};

const SEASONS = {
  'summer': { style: 'summer', icon: SUN },
  'winter': { style: 'winter', icon: '<path d="M10 1.8v16.4M2.9 5.9l14.2 8.2M17.1 5.9L2.9 14.1M7.8 3.2L10 5.2l2.2-2M7.8 16.8l2.2-2 2.2 2"/>' },
  // Year-round cycle
  'all seasons': { style: 'all-seasons', icon: '<path d="M3 9a7.2 7.2 0 0 1 12.8-3.4L17.4 7.4M17.4 3v4.4H13M17 11a7.2 7.2 0 0 1-12.8 3.4L2.6 12.6M2.6 17v-4.4H7"/>' }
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

/* ---------- Parts every page shares ---------- */
function buildPage() {
  document.body.prepend(fragment(`
    <div class="wrap bar">
      <nav class="pages" aria-label="Pages">
        ${PAGES.map(([id, file, name]) => `<a href="${pageLink(file)}"${id === PAGE ? ' aria-current="page"' : ''}>${name}</a>`).join('')}
      </nav>
      <button type="button" class="icon-button" id="theme"></button>
    </div>`));

  const list = byId('perfumes');
  const main = list.parentElement;
  main.classList.add('wrap', 'layout');
  main.prepend(fragment(`
    <aside class="sidebar" aria-label="Filters">
      <button type="button" class="filter-toggle" id="filter-toggle" aria-expanded="false" aria-controls="filters">
        <span id="filter-toggle-text">Filters</span>${svg(ICON.down, 18)}
      </button>
      <div class="filters" id="filters"></div>
    </aside>
    <section aria-label="Perfumes" id="section">
      <div class="toolbar">
        <p id="result-count" role="status"></p>
        <button type="button" class="text-button" id="clear" hidden>Clear filters</button>
        <div class="switch" role="group" aria-label="Layout">
          <button type="button" data-layout="grid" aria-label="Grid" title="Grid">${svg(ICON.grid)}</button>
          <button type="button" data-layout="list" aria-label="List" title="List">${svg(ICON.list)}</button>
        </div>
      </div>
    </section>`));
  byId('section').append(list, fragment(`
    <div class="no-results" id="no-results" hidden>
      <p>No perfumes match these filters</p>
      <button type="button" class="text-button" id="reset">Show all perfumes</button>
    </div>`));

  document.body.append(fragment(`
    <footer class="wrap">Bottle photos from <a href="https://www.fragrantica.com/">Fragrantica</a></footer>
    <dialog id="dialog" aria-labelledby="dialog-title">
      <button type="button" class="icon-button close" id="close" aria-label="Close">${svg(ICON.close)}</button>
      <div class="detail" id="detail"></div>
    </dialog>`));

  const theme = byId('theme');
  const showTheme = () => {
    const other = settings.get('theme') === 'dark' ? 'light' : 'dark';
    theme.innerHTML = svg(other === 'light' ? ICON.sun : ICON.moon, 22);
    theme.title = `Switch to ${other} theme`;
    theme.setAttribute('aria-label', theme.title);
    theme.onclick = () => { settings.set('theme', other); showTheme(); };
  };
  showTheme();

  const layouts = document.querySelectorAll('.switch button');
  const showLayout = () => layouts.forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.layout === settings.get('layout')));
  layouts.forEach(b => { b.onclick = () => { settings.set('layout', b.dataset.layout); showLayout(); }; });
  showLayout();

  const dialog = byId('dialog');
  byId('close').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

  byId('filter-toggle').onclick = e => {
    const button = e.currentTarget;
    button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
  };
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
  const { tags = '' } = el.dataset;
  const img = el.querySelector('img');
  const title = el.querySelector('h2');
  const house = el.querySelector('.house');
  const review = el.querySelector('.review');
  const allTags = tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean);

  const p = {
    el, img, review,
    verdict: verdictOf(el),
    name: title.textContent.trim(),
    brand: house.textContent.trim(),
    season: allTags.filter(t => t in SEASONS),
    tag: allTags.filter(t => !(t in SEASONS)),
    hasReview: review.textContent.trim() !== ''
  };

  img.classList.toggle('uncut', img.src.includes('fimgs.net'));
  const panel = make('div', { className: 'panel' });
  el.prepend(panel);
  panel.append(img);

  const open = make('button', { type: 'button', textContent: p.name });
  open.onclick = () => showDetail(p);
  title.replaceChildren(open);

  panel.after(make('div', { className: 'who' }, title, house,
    make('p', { className: 'tags' }, ...verdictTag(p), ...otherTags(p))));

  if (!p.hasReview) {
    review.classList.add('empty');
    review.replaceChildren(make('p', { textContent: NO_REVIEW }));
  }
  return p;
}

/* ---------- Large view ---------- */
// Fragrantica finds a perfume by the number at the end of the address, which is
// also the photo's file name. The brand and name are only there to be readable.
function fragranticaLink(p) {
  const number = p.img.src.match(/(\d+)\.\w+$/)?.[1];
  if (!number) return [];
  const slug = text => encodeURIComponent(text.replace(/[^\p{L}\p{N}]+/gu, '-'));
  const link = make('a', {
    className: 'fragrantica',
    href: `https://www.fragrantica.com/perfume/${slug(p.brand)}/${slug(p.name)}-${number}.html`,
    target: '_blank',
    rel: 'noopener',
    innerHTML: '<span><strong>View on Fragrantica</strong><span>Notes, ratings and other reviews</span></span>' + svg(ICON.open)
  });
  return [link];
}

function showDetail(p) {
  const img = make('img', { src: p.img.src, alt: `${p.name} bottle`, className: p.img.className });
  const panel = make('div', { className: 'panel' }, img);

  const list = make('dl');
  if (Object.keys(VERDICT).length) {
    const verdict = verdictTag(p);
    list.append(make('dt', { textContent: VERDICT_LABEL }), make('dd', {}, ...(verdict.length ? verdict : ['Undecided'])));
  }
  if (p.season.length || p.tag.length) {
    list.append(make('dt', { textContent: 'Tags' }), make('dd', { className: 'tags' }, ...otherTags(p)));
  }

  const review = p.review.cloneNode(true);
  byId('detail').replaceChildren(panel, make('div', { className: 'detail-text' },
    make('h2', { id: 'dialog-title', textContent: p.name }),
    make('p', { className: 'house', textContent: p.brand }),
    ...(list.children.length ? [list] : []),
    make('h3', { textContent: REVIEW_LABEL }),
    review,
    ...fragranticaLink(p)
  ));
  byId('dialog').showModal();
  byId('dialog').scrollTop = 0;
}

/* ---------- Filters ---------- */
function buildFilters(perfumes) {
  const unique = key => [...new Set(perfumes.flatMap(p => p[key]))];
  const groups = [
    { key: 'brand', label: 'Brand', options: unique('brand').sort((a, b) => a.localeCompare(b)).map(b => [b, b]) },
    { key: 'verdict', label: VERDICT_LABEL, options: Object.entries(VERDICT) },
    { key: 'season', label: 'Season', options: Object.keys(SEASONS).filter(s => unique('season').includes(s)).map(s => [s, capital(s)]) },
    { key: 'tag', label: 'Tags', options: unique('tag').sort().map(t => [t, capital(t)]) }
  ].filter(g => g.options.length);

  const inputs = [];
  for (const g of groups) {
    g.selected = new Set();
    const set = make('fieldset', {}, make('legend', { textContent: g.label }));
    for (const [value, text] of g.options) {
      const input = make('input', { type: 'checkbox' });
      const n = make('span', { className: 'n' });
      const label = make('label', { className: 'option' }, input);
      const look = { season: SEASONS, verdict: VERDICT_STYLES }[g.key]?.[value];
      if (look) label.append(make('span', { className: `option-icon ${look.style}`, innerHTML: svg(look.icon, 18) }));
      label.append(make('span', { className: 'label', textContent: text }), n);
      input.onchange = () => {
        input.checked ? g.selected.add(value) : g.selected.delete(value);
        update();
      };
      inputs.push({ g, value, input, n, label });
      set.append(label);
    }
    byId('filters').append(set);
  }

  const has = (p, key, value) => [].concat(p[key]).includes(value);
  // Within a group any ticked option counts. Across groups all must match.
  const matches = (p, skipGroup) => groups.every(g =>
    g === skipGroup || !g.selected.size || [...g.selected].some(v => has(p, g.key, v)));

  function update() {
    let shown = 0;
    for (const p of perfumes) {
      const visible = matches(p);
      p.el.hidden = !visible;
      shown += visible;
    }
    for (const { g, value, input, n, label } of inputs) {
      const count = perfumes.filter(p => matches(p, g) && has(p, g.key, value)).length;
      n.textContent = count;
      input.disabled = count === 0 && !input.checked;
      label.classList.toggle('off', input.disabled);
    }
    const active = groups.reduce((sum, g) => sum + g.selected.size, 0);
    byId('result-count').textContent = active ? `${shown} of ${plural(perfumes.length)}` : plural(shown);
    byId('filter-toggle-text').textContent = active ? `Filters (${active})` : 'Filters';
    byId('clear').hidden = !active || !shown;
    byId('no-results').hidden = shown > 0 || !perfumes.length;
  }

  byId('clear').onclick = byId('reset').onclick = () => {
    groups.forEach(g => g.selected.clear());
    inputs.forEach(i => { i.input.checked = false; });
    update();
  };
  document.querySelector('.sidebar').hidden = !perfumes.length;
  document.querySelector('.toolbar').hidden = !perfumes.length;
  update();
}

/* ---------- Line under the title ---------- */
function summary(perfumes) {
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
    const timer = setTimeout(finish, 5000, []);
    addEventListener('message', receive);
    document.body.append(frame);
  });
}

async function start() {
  if (PAGE === 'sampling' && location.search === SHARE) return sendWanted();
  // Tidies the address when someone opens an older link that has .html in it
  if (LIVE && location.pathname.endsWith('.html')) {
    history.replaceState(null, '', short(location.pathname) + location.search + location.hash);
  }
  buildPage();
  if (PAGE === 'wanted') {
    for (const html of await getSampled()) byId('perfumes').append(fragment(html));
  }
  const perfumes = [...document.querySelectorAll('.perfume')].map(buildCard);
  buildFilters(perfumes);
  byId('summary').textContent = summary(perfumes);
}

start();
