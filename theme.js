(function() {
  const THEME_KEY = 'portfolio-theme';
  const DARK_CLASS = 'dark-theme';
  const html = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');

  function applyTheme(mode) {
    if (mode === 'dark') {
      html.classList.add(DARK_CLASS);
      if (toggleBtn) toggleBtn.textContent = '☼';
    } else {
      html.classList.remove(DARK_CLASS);
      if (toggleBtn) toggleBtn.textContent = '☾';
    }
  }

  function getSavedTheme() {
    return localStorage.getItem(THEME_KEY);
  }

  function isSystemDark() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function initTheme() {
    let mode = getSavedTheme();
    if (!mode) {
      mode = isSystemDark() ? 'dark' : 'light';
    }
    applyTheme(mode);
  }

  function toggleTheme() {
    const current = html.classList.contains(DARK_CLASS) ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    applyTheme(next);
  }

  document.addEventListener('DOMContentLoaded', initTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
})();