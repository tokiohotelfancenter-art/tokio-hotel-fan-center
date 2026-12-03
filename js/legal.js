// pages légales : langue (fr / en) et e-mail de contact pris dans config.js
(function () {
  let lang = 'fr';
  try { lang = (localStorage.getItem('thfc-lang') || '').replace(/"/g, '') || ''; } catch (e) { /* rien */ }
  if (!lang) lang = (navigator.language || 'fr').slice(0, 2);
  const show = (l) => document.querySelectorAll('section[lang]').forEach((s) => s.classList.toggle('on', s.lang === l));
  show(lang === 'fr' ? 'fr' : 'en');
  document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); show(a.dataset.lang); }));
  const mail = String((window.FAN_CENTER || {}).contact || '').trim();
  document.querySelectorAll('.contact').forEach((el) => {
    if (mail) { const a = document.createElement('a'); a.href = 'mailto:' + mail; a.textContent = mail; el.replaceChildren(a); }
  });
})();
