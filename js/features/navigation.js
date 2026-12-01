const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const compactLayout = window.matchMedia('(max-width: 940px)');
const siteHeader = document.querySelector('.site-header');

if (siteHeader) {
  const scrollIdleDelay = 1400;
  let scrollIdleTimer;

  function updateHeader() {
    clearTimeout(scrollIdleTimer);

    if (window.scrollY <= 12) {
      delete siteHeader.dataset.scrollState;
      return;
    }

    siteHeader.dataset.scrollState = 'scrolling';
    scrollIdleTimer = setTimeout(() => {
      siteHeader.dataset.scrollState = 'idle';
    }, scrollIdleDelay);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('pageshow', updateHeader);
  updateHeader();
}

function setMenu(open) {
  navigation.hidden = compactLayout.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
}

if (menu && navigation) {
  menu.hidden = false;
  setMenu(false);
  compactLayout.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', () => setMenu(navigation.hidden));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}
