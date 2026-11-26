// Мобильное меню
const nav = document.getElementById('main-nav');
const toggle = document.getElementById('nav-toggle');
toggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  toggle.setAttribute('aria-label', nav.classList.contains('open') ? 'Закрыть меню' : 'Открыть меню');
});

// Фильтр навыков
const filter = document.getElementById('skill-filter');
filter.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  filter.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const cat = btn.dataset.filter;
  document.querySelectorAll('.skill-block').forEach(block => {
    block.style.display = (cat === 'all' || block.dataset.cat === cat) ? '' : 'none';
  });
});

// Появление карточек при скролле
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('visible');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.card').forEach(c => io.observe(c));

// Тема: единый ключ 'portfolio-theme' для всех страниц
const html = document.documentElement;
const btnTheme = document.getElementById('theme-toggle');

function isSystemDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function readSaved() {
  try { return localStorage.getItem('portfolio-theme') || null; } catch (e) { return null; }
}

function applyTheme(mode) {
  if (mode === 'dark' || (mode === null && isSystemDark())) {
    html.classList.add('dark-theme');
    if (btnTheme) btnTheme.textContent = '☼';
  } else {
    html.classList.remove('dark-theme');
    if (btnTheme) btnTheme.textContent = '☾';
  }
}

// Старт
applyTheme(readSaved());

// Переключение
if (btnTheme) {
  btnTheme.addEventListener('click', () => {
    const nowDark = html.classList.contains('dark-theme');
    const next = nowDark ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', next); } catch (e) {}
    applyTheme(next);
  });
}

// Смена системной темы при открытой странице (если явного выбора нет)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (!readSaved()) applyTheme(null);
});