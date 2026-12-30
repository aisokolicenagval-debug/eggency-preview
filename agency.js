(() => {
  const button = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.agency-menu');
  const content = [...document.body.children].filter(node => !node.matches('header, nav, dialog, script'));
  let previousOverflow = '';
  function setMenu(open, restoreFocus = false) {
    if (open) previousOverflow = document.body.style.overflow;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    menu.classList.toggle('is-open', open);
    menu.inert = !open;
    content.forEach(node => { node.inert = open; });
    document.body.classList.toggle('agency-menu-open', open);
    document.body.style.overflow = open ? 'hidden' : previousOverflow;
    if (open) requestAnimationFrame(() => { if (menu.classList.contains('is-open')) menu.querySelector('a').focus({preventScroll: true}); });
    else if (restoreFocus) button.focus({preventScroll: true});
  }
  button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('pointerdown', event => {
    if (menu.classList.contains('is-open') && !menu.contains(event.target) && !button.contains(event.target)) setMenu(false, true);
  });
  document.addEventListener('keydown', event => {
    if (!menu.classList.contains('is-open')) return;
    if (event.key === 'Escape') { event.preventDefault(); setMenu(false, true); }
    if (event.key === 'Tab') {
      const items = [button, ...menu.querySelectorAll('a')];
      const index = items.indexOf(document.activeElement);
      event.preventDefault();
      items[(index + (event.shiftKey ? items.length - 1 : 1)) % items.length].focus();
    }
  });
  // Back/forward cache can restore a page with the menu still open.
  window.addEventListener('pageshow', event => { if (event.persisted) setMenu(false); });
  const dialog = document.querySelector('.agency-document-dialog');
  const titles = {presentation: 'Презентация EGGENCY', personal: 'Обработка персональных данных', privacy: 'Политика конфиденциальности'};
  document.querySelectorAll('[data-document]').forEach(trigger => trigger.addEventListener('click', event => {
    event.preventDefault();
    const title = titles[trigger.dataset.document];
    document.querySelector('#agency-document-title').textContent = title;
    document.querySelector('#agency-document-request').href = `mailto:info@eggency.pro?subject=${encodeURIComponent(title)}`;
    dialog.showModal();
  }));
  document.querySelector('.agency-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  function fitServices() {
    const main = document.querySelector('.services-page main');
    if (!main) return;
    const wide = matchMedia('(min-width: 1600px)').matches;
    const width = wide ? 1920 : 1440;
    const height = wide ? 1080 : 810;
    // Keep the entire service composition inside short laptop windows too.
    const fitWidth = document.documentElement.clientWidth / width;
    const fitHeight = Math.max(.72, innerHeight / height);
    const scale = innerWidth <= 700 ? 1 : Math.min(1, fitWidth, fitHeight);
    main.style.setProperty('--service-canvas', width + 'px');
    main.style.setProperty('--service-height', height + 'px');
    main.style.setProperty('--agency-service-scale', scale);
  }
  fitServices();
  window.addEventListener('resize', fitServices);
})();
