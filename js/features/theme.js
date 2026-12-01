const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

if (themeToggle) {
  let savedTheme;
  try {
    savedTheme = localStorage.getItem('sylvarion-theme');
  } catch {
    // The toggle still works for this page when browser storage is unavailable.
  }

  function applyTheme(theme) {
    const light = theme === 'light';
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(light));
    themeColor?.setAttribute('content', light ? '#f1f5fb' : '#10141d');
  }

  applyTheme(savedTheme === 'light' ? 'light' : 'dark');
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
    try {
      localStorage.setItem('sylvarion-theme', theme);
    } catch {
      // Keep the selected theme for the current page.
    }
  });
}
