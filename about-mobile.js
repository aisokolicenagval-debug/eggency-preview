// Mobile controls enhance the existing content rather than maintaining a second page.
(() => {
  const mobile = matchMedia('(max-width:1100px)');
  const reduced = window.eggencyMotion || matchMedia('(prefers-reduced-motion:reduce)');
  const behavior = () => reduced.matches ? 'instant' : 'smooth';

  function pagination(container, count, label, select) {
    const buttons = Array.from({ length: count }, (_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `${label} ${index + 1} из ${count}`);
      button.addEventListener('click', () => select(index));
      container.append(button);
      return button;
    });
    return index => buttons.forEach((button, position) => {
      button.setAttribute('aria-current', String(position === index));
    });
  }

  // Decide once per gesture: vertical motion stays native, horizontal motion is local.
  // A non-passive touchmove prevents the document from following diagonal swipes on iOS.
  function horizontalGesture(element, handlers, enabled = mobile) {
    let gesture = null;
    element.addEventListener('touchstart', event => {
      if (!enabled.matches || event.touches.length !== 1) return;
      const touch = event.touches[0];
      gesture = { x: touch.clientX, y: touch.clientY, dx: 0, axis: null, started: performance.now() };
    }, { passive: true });
    element.addEventListener('touchmove', event => {
      if (!gesture) return;
      if (event.touches.length !== 1) {
        if (gesture.axis === 'x') handlers.cancel?.();
        gesture = null;
        return;
      }
      const touch = event.touches[0];
      const dx = touch.clientX - gesture.x, dy = touch.clientY - gesture.y;
      if (!gesture.axis && Math.max(Math.abs(dx),Math.abs(dy)) >= 8) {
        gesture.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (gesture.axis === 'x') handlers.start?.();
      }
      if (gesture.axis !== 'x') return;
      if (event.cancelable) event.preventDefault();
      gesture.dx = dx;
      handlers.move?.(dx);
    }, { passive: false });
    element.addEventListener('touchend', event => {
      if (!gesture) return;
      const completed = gesture;
      gesture = null;
      if (completed.axis !== 'x') return;
      if (event.cancelable) event.preventDefault();
      handlers.end(completed.dx, Math.max(1, performance.now() - completed.started));
    }, { passive: false });
    element.addEventListener('touchcancel', () => {
      if (gesture?.axis === 'x') handlers.cancel?.();
      gesture = null;
    }, { passive: true });
  }

  function scrollCarousel(track, slides, controls, label, initial = 0) {
    // On tablets both rows are visible and remain keyboard accessible.
    const cards = matchMedia('(width < 600px)');
    let active = initial;
    let scrollTimer;
    let width = 0;
    let dragging = false;
    let dragStart = 0;
    let dragIndex = initial;
    const update = pagination(controls, slides.length, label, index => select(index));
    function mark(index) {
      active = index;
      update(active);
      track.dataset.mobileSlide = String(active + 1);
      slides.forEach((slide, position) => { slide.inert = cards.matches && position !== active; });
    }
    function select(index, instant = false) {
      if (!cards.matches) return;
      index = Math.max(0, Math.min(slides.length - 1, index));
      mark(index);
      track.scrollTo({ left: slides[index].offsetLeft, behavior: instant ? 'instant' : behavior() });
    }
    track.addEventListener('scroll', () => {
      if (!cards.matches || dragging) return;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (!dragging) mark(nearestSlide());
      }, 100);
    }, { passive: true });
    function nearestSlide() {
      return slides.reduce((best, slide, index) => Math.abs(slide.offsetLeft - track.scrollLeft) < Math.abs(slides[best].offsetLeft - track.scrollLeft) ? index : best, 0);
    }
    function finishDrag(index) {
      dragging = false;
      track.classList.remove('is-swiping');
      select(index);
    }
    horizontalGesture(track, {
      start() {
        dragging = true;
        clearTimeout(scrollTimer);
        dragStart = track.scrollLeft;
        dragIndex = nearestSlide();
        track.classList.add('is-swiping');
        track.scrollTo({ left: dragStart, behavior: 'instant' });
      },
      move(dx) { track.scrollLeft = dragStart - dx; },
      end(dx, elapsed) {
        const moved = Math.abs(dx) >= Math.min(60,track.clientWidth * .18) || (Math.abs(dx) >= 24 && Math.abs(dx) / elapsed > .35);
        finishDrag(dragIndex + (moved ? dx < 0 ? 1 : -1 : 0));
      },
      cancel() { finishDrag(dragIndex); }
    }, cards);
    track.addEventListener('keydown', event => {
      if (!cards.matches || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      select(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : active + (event.key === 'ArrowRight' ? 1 : -1));
    });
    function layout() {
      clearTimeout(scrollTimer);
      dragging = false;
      track.classList.remove('is-swiping');
      if (cards.matches) {
        // Reserve one stable height so changing a specialist never moves the page or its dots.
        if (track.matches('#team > div')) track.style.setProperty('--mobile-slide-height', `${Math.ceil(Math.max(...slides.map(slide => slide.offsetHeight)))}px`);
        select(active, true);
      }
      else { slides.forEach(slide => { slide.inert = false; }); track.scrollLeft = 0; }
    }
    cards.addEventListener('change', layout);
    new ResizeObserver(entries => {
      const next = entries[0].contentRect.width;
      if (Math.abs(next - width) > .5) { width = next; layout(); }
    }).observe(track);
    document.fonts.ready.then(layout);
    update(active);
  }

  const competencyTrack = document.querySelector('.competency-track');
  scrollCarousel(competencyTrack, [...competencyTrack.querySelectorAll('.competency-card')], document.querySelector('[data-pagination="competencies"]'), 'Компетенция');
  const teamTrack = document.querySelector('#team > .node-3118-1793');
  scrollCarousel(teamTrack, [...teamTrack.children], document.querySelector('[data-pagination="team"]'), 'Специалист', 2);

  function swipe(element, previous, next) {
    horizontalGesture(element, {
      end(dx) { if (Math.abs(dx) > 45) (dx < 0 ? next : previous)(); }
    });
  }

  const board = document.querySelector('.clients-board');
  const clientNames = ['april','johnnie','goodwife','magsm','bybit','bosch','kogan','rudn','questroom','nurburgring','neurogaming','thermo','pray'];
  const clients = clientNames.map(name => board.querySelector(`[data-client="${name}"]`));
  let clientPage = 0;
  const starts = [0, 6, 7];
  const clientDots = pagination(document.querySelector('[data-pagination="clients"]'), starts.length, 'Группа клиентов', selectClients);
  function selectClients(index) {
    clientPage = (index + starts.length) % starts.length;
    clients.forEach((client, position) => {
      const selected = position >= starts[clientPage] && position < starts[clientPage] + 6;
      client.classList.toggle('is-mobile-client', selected);
      client.style.setProperty('--mobile-client-order', String(position));
    });
    board.dataset.mobileReady = 'true';
    clientDots(clientPage);
  }
  selectClients(0);
  swipe(board, () => selectClients(clientPage - 1), () => selectClients(clientPage + 1));

  const cases = document.querySelector('#cases');
  const slides = [...cases.querySelectorAll('.case-slide')];
  const counter = cases.querySelector('.mobile-case-counter');
  function countCase() {
    const active = slides.findIndex(slide => slide.classList.contains('is-active'));
    counter.innerHTML = `<span>${active + 1}</span> / ${slides.length}`;
  }
  new MutationObserver(countCase).observe(cases, { attributes: true, attributeFilter: ['data-active-case'] });
  countCase();
  swipe(cases.querySelector('.cases-stage'), () => cases.querySelector('.cases-prev').click(), () => cases.querySelector('.cases-next').click());

  const tiles = [...document.querySelectorAll('.expertise-tile:not(.expertise-cases)')];
  const tileLabels = tiles.map(tile => tile.getAttribute('aria-label'));
  function tileMode() {
    tiles.forEach((tile, index) => {
      tile.setAttribute('aria-label', mobile.matches ? `${tile.querySelector('.expertise-tile-label').textContent.replace(/\s+/g,' ')} — перейти к кейсам` : tileLabels[index]);
    });
  }
  tiles.forEach(tile => tile.addEventListener('click', () => {
    if (mobile.matches) location.hash = 'cases';
  }));
  mobile.addEventListener('change', tileMode);
  tileMode();

  const map = document.querySelector('.map-viewport');
  const mapContent = map.querySelector('.node-3781-1054');
  const sizeMap = () => { mapContent.style.setProperty('--about-map-scale', String(map.clientWidth / 953)); };
  new ResizeObserver(sizeMap).observe(map);
  sizeMap();
})();
