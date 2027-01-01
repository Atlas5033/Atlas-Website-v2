(() => {
  const button = document.querySelector('.mobile-menu-button');
  const nav = document.getElementById('main-navigation');
  if (!button || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  button.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });

  function closeOutside(event) {
    if (nav.classList.contains('is-open') &&
        !nav.contains(event.target) && !button.contains(event.target)) {
      setOpen(false);
    }
  }

  document.addEventListener('focusin', closeOutside);
  document.addEventListener('pointerdown', closeOutside);
  window.addEventListener('blur', () => setOpen(false));
  window.matchMedia('(max-width: 1100px)').addEventListener('change', () => setOpen(false));
})();
