(() => {
  const frame = document.querySelector('.about-desktop-frame');
  if (frame) {
    const fit = () => frame.style.setProperty('--about-tablet-scale', String(frame.clientWidth / 1440));
    fit();
    new ResizeObserver(fit).observe(frame);
  }
  const alternate = document.querySelector('.language a');
  function syncSection() { alternate.hash = location.hash; }
  syncSection();
  window.addEventListener('hashchange', syncSection);
  alternate.addEventListener('click', syncSection);
  const dialog = document.querySelector('#decks');
  if (!dialog) return;
  document.querySelector('[data-deck]').addEventListener('click', () => dialog.showModal());
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
})();
