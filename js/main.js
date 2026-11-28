(() => {
  const root = document.body;
  const language = document.getElementById('language');
  const theme = document.getElementById('theme');
  const copy = document.getElementById('copy');
  let lang = 'en';
  const translated = [...document.querySelectorAll('[data-it]')];
  const translatedLabels = [...document.querySelectorAll('[data-it-aria-label]')];
  const translatedAlt = [...document.querySelectorAll('[data-it-alt]')];
  translated.forEach(el => { el.dataset.en = el.innerHTML; });
  translatedLabels.forEach(el => { el.dataset.enAriaLabel = el.getAttribute('aria-label'); });
  translatedAlt.forEach(el => { el.dataset.enAlt = el.getAttribute('alt'); });
  const storage = { get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }, set(key, value) { try { localStorage.setItem(key, value); } catch (_) {} } };
  function applyTheme(value) {
    root.dataset.theme = value;
    const next = value === 'dark' ? 'light' : 'dark';
    theme.setAttribute('aria-label', lang === 'it' ? `Passa al tema ${next === 'dark' ? 'scuro' : 'chiaro'}` : `Switch to ${next} theme`);
  }
  applyTheme(storage.get('zamprolab-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  language.addEventListener('click', () => {
    lang = lang === 'en' ? 'it' : 'en';
    translated.forEach(el => { el.innerHTML = lang === 'it' ? el.dataset.it : el.dataset.en; });
    translatedLabels.forEach(el => el.setAttribute('aria-label', lang === 'it' ? el.dataset.itAriaLabel : el.dataset.enAriaLabel));
    translatedAlt.forEach(el => el.setAttribute('alt', lang === 'it' ? el.dataset.itAlt : el.dataset.enAlt));
    document.documentElement.lang = lang;
    document.title = lang === 'it' ? 'ZamproLab — Ambiente di sviluppo Lua integrato per ESP32' : 'ZamproLab — Embedded Lua IDE for ESP32';
    language.setAttribute('aria-label', lang === 'it' ? 'Passa alla lingua inglese' : 'Change language to Italian');
    applyTheme(root.dataset.theme);
  });
  theme.addEventListener('click', () => { const value = root.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(value); storage.set('zamprolab-theme', value); });
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(document.getElementById('sample').textContent); copy.textContent = lang === 'it' ? 'Copiato' : 'Copied'; setTimeout(() => { copy.textContent = lang === 'it' ? 'Copia' : 'Copy'; }, 1800); }
    catch (_) { copy.textContent = lang === 'it' ? 'Copia manualmente' : 'Copy manually'; }
  });
  const navigation = document.querySelector('.navigation');
  const compact = matchMedia('(max-width: 950px)');
  function syncNavigation() { navigation.open = !compact.matches; }
  syncNavigation();
  compact.addEventListener('change', syncNavigation);
  document.querySelectorAll('.navigation a').forEach(a => a.addEventListener('click', () => { if (compact.matches) navigation.open = false; }));
})();
