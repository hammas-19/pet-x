import { getFocusableElements, trapFocus } from './utils.js';

export const initNavigation = () => {
  const header = document.querySelector('[data-header]');
  const menuButton = document.querySelector('[data-menu-open]');
  const drawer = document.querySelector('[data-drawer]');
  const overlay = document.querySelector('[data-drawer-overlay]');
  const closeButton = document.querySelector('[data-menu-close]');
  let opener = null;

  const updateHeader = () => header.classList.toggle('header-scrolled', window.scrollY > 20);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    opener?.focus();
  };

  const openDrawer = () => {
    opener = menuButton;
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    menuButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    closeButton.focus();
  };

  menuButton.addEventListener('click', openDrawer);
  closeButton.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', (event) => {
    if (!drawer.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeDrawer();
    trapFocus(event, drawer);
  });

  return { closeDrawer };
};
