(() => {
  const video = document.querySelector('.hero-video');
  const portrait = matchMedia('(max-aspect-ratio: 1/1)');
  const motion = window.eggencyMotion;
  if (!motion) return;
  let generation = 0;
  let watchdog;
  function showStill() {
    video.classList.remove('is-ready');
  }
  function release() {
    generation++;
    clearTimeout(watchdog);
    showStill();
    video.pause();
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  }
  function update() {
    if (motion.matches) return release();
    if (document.hidden) {
      video.pause();
      return;
    }
    const format = portrait.matches ? 'mobile' : 'desktop';
    if (video.dataset.format !== format) release();
    if (!video.hasAttribute('src')) {
      video.dataset.format = format;
      video.src = `../assets/home/hero-${format}.mp4`;
    }
    const attempt = ++generation;
    video.muted = true;
    clearTimeout(watchdog);
    watchdog = setTimeout(() => {
      if (generation === attempt && !video.classList.contains('is-ready')) release();
    }, 8000);
    video.play().catch(error => {
      if (attempt !== generation || document.hidden) return;
      motion.rejected(error);
      if (!motion.matches) release();
    });
  }
  video.addEventListener('playing', () => {
    if (motion.matches || video.paused) return;
    clearTimeout(watchdog);
    video.classList.add('is-ready');
  });
  for (const event of ['pause', 'waiting', 'error', 'emptied']) video.addEventListener(event, showStill);
  portrait.addEventListener('change', update);
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', event => { if (event.persisted) update(); });
  update();
})();
