const video = document.querySelector('.hero-video');
const mobile = matchMedia('(max-aspect-ratio: 1/1)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function updateVideo() {
  const format = mobile.matches ? 'mobile' : 'desktop';
  video.poster = `../assets/home/poster-${format}.jpg`;
  if (video.dataset.format !== format) {
    video.pause();
    video.classList.remove('is-ready');
    video.removeAttribute('src');
    video.dataset.format = format;
    if (!reducedMotion.matches) {
      video.src = `../assets/home/hero-${format}.mp4`;
      video.load();
    }
  }
  if (reducedMotion.matches) {
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.classList.remove('is-ready');
  } else {
    if (!video.getAttribute('src')) { video.src = `../assets/home/hero-${format}.mp4`; video.load(); }
    video.muted = true;
    if (!document.hidden) video.play().catch(() => {});
  }
}
video.addEventListener('playing', () => video.classList.add('is-ready'));
video.addEventListener('error', () => video.classList.remove('is-ready'));
mobile.addEventListener('change', updateVideo);
reducedMotion.addEventListener('change', updateVideo);
document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); else updateVideo(); });
updateVideo();
