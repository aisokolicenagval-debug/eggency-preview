// Some browsers report reduced motion/data. Others only reject muted playback.
(() => {
  const root = document.documentElement;
  const motion = window.eggencyMotion = new EventTarget();
  const preferences = ['(prefers-reduced-motion: reduce)', '(prefers-reduced-data: reduce)', '(update: slow)']
    .map(query => matchMedia(query));
  const connection = navigator.connection;
  let blocked = false;
  const key = 'eggency-autoplay-blocked';
  try {
    blocked = sessionStorage.getItem(key) === '1' &&
      performance.getEntriesByType('navigation')[0]?.type !== 'reload';
  } catch { /* Storage is optional. */ }
  function update() {
    const still = blocked || Boolean(connection?.saveData) || preferences.some(media => media.matches);
    if (still === motion.matches) return;
    motion.matches = still;
    root.toggleAttribute('data-still', still);
    motion.dispatchEvent(new Event('change'));
  }
  function setBlocked(value) {
    blocked = value;
    try {
      if (value) sessionStorage.setItem(key, '1');
      else sessionStorage.removeItem(key);
    } catch { /* The current page still works in private browsing. */ }
    update();
  }
  motion.rejected = error => {
    if (error?.name === 'NotAllowedError') setBlocked(true);
  };
  for (const media of preferences) media.addEventListener('change', update);
  connection?.addEventListener('change', update);
  if (blocked) update();
  else setBlocked(false);

  // Recheck the policy after returning from the system settings.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && blocked) setBlocked(false);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      try { blocked = sessionStorage.getItem(key) === '1'; } catch {}
      update();
    }
  });

  // Keep the original still visible until a video is actually playing.
  document.addEventListener('DOMContentLoaded', () => {
    const visible = new Set();
    function sync(host) {
      let clip = host.querySelector('video');
      if (motion.matches || document.hidden || !visible.has(host)) {
        if (!clip) return;
        clip.pause();
        if (motion.matches) {
          clip.removeAttribute('src');
          clip.load();
          clip.remove();
        }
        return;
      }
      if (!clip) {
        clip = document.createElement('video');
        clip.muted = clip.defaultMuted = clip.playsInline = clip.loop = true;
        clip.setAttribute('aria-hidden', 'true');
        clip.tabIndex = -1;
        clip.addEventListener('playing', () => clip.classList.add('is-ready'));
        for (const name of ['pause','error','waiting']) {
          clip.addEventListener(name, () => clip.classList.remove('is-ready'));
        }
        clip.src = host.dataset.ambient;
        host.append(clip);
      }
      if (clip.paused) clip.play().catch(motion.rejected);
    }
    const hosts = document.querySelectorAll('[data-ambient]');
    if (!hosts.length || !window.IntersectionObserver) return;
    const watcher = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
        sync(target);
      }
    });
    hosts.forEach(el => watcher.observe(el));
    motion.addEventListener('change', () => hosts.forEach(sync));
    document.addEventListener('visibilitychange', () => visible.forEach(sync));
  });
})();
