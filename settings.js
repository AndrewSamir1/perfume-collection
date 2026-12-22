// Remembers the theme and layout. Runs before the page is drawn so it doesn't flash.
// To change what new visitors see first, edit these two defaults.
const DEFAULTS = {
  theme: 'dark',    // dark | light
  layout: 'grid'    // grid | list
};

const settings = {
  get(key) {
    return document.documentElement.dataset[key];
  },
  set(key, value) {
    document.documentElement.dataset[key] = value;
    try { localStorage.setItem(`perfumes-${key}`, value); } catch { /* storage is turned off */ }
  }
};

for (const [key, fallback] of Object.entries(DEFAULTS)) {
  let saved = null;
  try { saved = localStorage.getItem(`perfumes-${key}`); } catch { /* storage is turned off */ }
  document.documentElement.dataset[key] = saved || fallback;
}
