(() => {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;
  button.hidden = false;
  const sync = () => button.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
  sync();
  button.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('xinyi-theme', theme); } catch (e) {}
    sync();
  });
})();
