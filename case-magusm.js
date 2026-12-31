document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const track = gallery.querySelector('.gallery-track');
  const slides = [...gallery.querySelectorAll('.gallery-slide')];
  const dotsRoot = gallery.querySelector('.gallery-dots');
  const previous = gallery.querySelector('.gallery-arrow--prev');
  const next = gallery.querySelector('.gallery-arrow--next');
  let current = 0;
  let pointerStart = null;
  const clips = [...track.querySelectorAll('video')];
  const reduced = window.eggencyMotion || matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let swiped = false;

  function play(clip) {
    if (!clip.hasAttribute('src')) clip.src = clip.dataset.src;
    clip.muted = true;
    clip.play().catch(error => {
      if (clip.dataset.intent !== 'play') window.eggencyMotion?.rejected(error);
      if (clip.paused) clip.parentElement.classList.remove('playing');
    });
  }

  function syncPlayback() {
    for (const clip of clips) {
      const active = clip.parentElement === slides[current];
      clip.nextElementSibling.tabIndex = active ? 0 : -1;
      if (!active || !visible || document.hidden) {
        clip.pause();
        if (!active && clip.readyState > 0) clip.currentTime = 0;
      } else if (clip.dataset.intent === 'play' ||
                 (!clip.dataset.intent && !reduced.matches && !navigator.connection?.saveData)) {
        play(clip);
      } else clip.pause();
    }
  }

  if (clips.length) {
    for (const clip of clips) {
      const toggle = clip.nextElementSibling;
      function indicate() {
        clip.parentElement.classList.toggle('playing', !clip.paused);
        toggle.setAttribute('aria-label', (clip.paused ? 'Воспроизвести' : 'Приостановить') + ' · ' + toggle.dataset.caption);
      }
      clip.addEventListener('playing', indicate);
      clip.addEventListener('pause', indicate);
      toggle.addEventListener('click', event => {
        if ((swiped && event.detail) || clip.parentElement !== slides[current]) return;
        clip.dataset.intent = clip.paused ? 'play' : 'pause';
        if (clip.paused) play(clip);
        else clip.pause();
      });
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .18;
      syncPlayback();
    }, {threshold:[0,.18]}).observe(gallery.querySelector('.gallery-viewport'));
    document.addEventListener('visibilitychange', syncPlayback);
    reduced.addEventListener('change', () => {
      if (reduced.matches) {
        for (const clip of clips) if (clip.dataset.intent === 'play') delete clip.dataset.intent;
      }
      syncPlayback();
    });
  }

  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    const clip = slides[index].querySelector('video');
    dot.setAttribute('aria-label', clip ? 'Видео · ' + clip.getAttribute('aria-label') : `Показать кадр ${index + 1}`);
    dot.addEventListener('click', () => show(index));
    dotsRoot.append(dot);
  });

  const dots = [...dotsRoot.children];
  const viewport = gallery.querySelector('.gallery-viewport');
  const wrap = index => (index + slides.length) % slides.length;
  let animation;
  reduced.addEventListener('change', () => { if (reduced.matches) animation?.cancel(); });

  // Keep the neighbours on either side at the loop boundary, without cloning videos.
  function show(index, offset = 0) {
    animation?.cancel();
    const from = current;
    current = wrap(index);
    const step = current === wrap(from + 1) ? 1 : current === wrap(from - 1) ? -1 : 0;
    if (from !== current && slides[from].contains(document.activeElement)) {
      gallery.focus({preventScroll:true});
    }
    dots.forEach((dot, i) => {
      slides[i].style.order = i === current ? 1 : i === wrap(current - 1) ? 0 : i === wrap(current + 1) ? 2 : 3;
      slides[i].setAttribute('aria-hidden', String(i !== current));
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
    syncPlayback();
    track.style.transform = 'translateX(-100%)';
    if (!reduced.matches && (step || offset)) {
      animation = track.animate([
        {transform: `translateX(calc(${(step - 1) * 100}% + ${offset}px))`},
        {transform: 'translateX(-100%)'}
      ], {duration:step ? 320 : 190, easing:'cubic-bezier(.22,.74,.24,1)'});
    }
  }

  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  gallery.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const target = {ArrowLeft:current-1, ArrowRight:current+1, Home:0, End:slides.length-1}[event.key];
    if (!Number.isInteger(target)) return;
    event.preventDefault();
    show(target);
    if (dotsRoot.contains(event.target)) dots[current].focus({preventScroll:true});
  });

  // One horizontal scroll burst (including inertia) advances one slide.
  let wheelTime = -Infinity, wheelDistance = 0, wheelUsed = false;
  viewport.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || pointerStart) return;
    const x = event.deltaX || (event.shiftKey ? event.deltaY : 0);
    if (!x || (!event.shiftKey && Math.abs(x) < 1.4 * Math.abs(event.deltaY))) return;
    if (event.cancelable) event.preventDefault();
    const dx = x * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1);
    const now = performance.now();
    if (now - wheelTime > 170 || (dx * wheelDistance < 0 && Math.abs(dx) >= 8)) {
      wheelDistance = 0;
      wheelUsed = false;
    }
    wheelTime = now;
    if (wheelUsed) return;
    wheelDistance += dx;
    if (Math.abs(wheelDistance) >= 26) {
      wheelUsed = true;
      show(current + Math.sign(wheelDistance));
    }
  }, {passive:false});

  track.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    swiped = false;
    pointerStart = {id:event.pointerId, x:event.clientX, y:event.clientY, time:event.timeStamp, offset:0};
    event.target.setPointerCapture(event.pointerId);
  });
  track.addEventListener('pointermove', event => {
    if (pointerStart?.id !== event.pointerId) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    if (!swiped && (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(dy))) return;
    swiped = true;
    animation?.cancel();
    const width = viewport.clientWidth;
    pointerStart.offset = Math.max(-width, Math.min(width, dx));
    track.classList.add('is-dragging');
    track.style.transform = `translateX(calc(-100% + ${pointerStart.offset}px))`;
  });
  function release(event) {
    if (pointerStart?.id !== event.pointerId) return;
    const {offset,time} = pointerStart;
    pointerStart = null;
    track.classList.remove('is-dragging');
    if (!swiped) return;
    const threshold = event.timeStamp - time < 250 ? 22 : Math.min(60, viewport.clientWidth * .12);
    const move = event.type === 'pointerup' && Math.abs(offset) >= threshold;
    show(move ? current - Math.sign(offset) : current, offset);
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) track.addEventListener(type, release);
  show(0);
});

document.querySelectorAll('.service-card').forEach((card, index) => {
  const heading = card.querySelector('h3');
  const content = card.querySelector('ul');
  if (!heading || !content) return;

  const label = heading.textContent.trim();
  const button = document.createElement('button');
  const contentId = `service-content-${index + 1}`;
  button.type = 'button';
  button.className = 'service-toggle';
  button.textContent = label;
  button.setAttribute('aria-controls', contentId);
  content.id = contentId;
  heading.replaceChildren(button);

  const setOpen = open => {
    card.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  };

  setOpen(index === 0);
  button.addEventListener('click', () => {
    if (!window.matchMedia('(max-width: 700px)').matches) return;
    setOpen(!card.classList.contains('is-open'));
  });
});
