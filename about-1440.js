// Fallback for engines without typed container-unit division in CSS zoom.
(() => {
  if (CSS.supports('zoom', 'calc(100cqw / 1440px)')) return;
  const frame = document.querySelector('.about-desktop-frame');
  const page = document.querySelector('.about-page');
  if (!frame || !page) return;
  function resize() {
    page.style.setProperty('--about-desktop-scale', String(Math.max(1, Math.min(frame.clientWidth / 1440, 4 / 3))));
  }
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(frame);
  else window.addEventListener('resize', resize);
})();

(() => {
  // Match the moving selection marker on the services and cases orb contents.
  const contents = document.querySelector('.about-contents');
  const marker = contents.querySelector('.about-contents-marker');
  const items = [...contents.querySelectorAll('.about-contents-link')];
  function moveMarker(item, immediate = false) {
    if (!item) return;
    marker.style.transitionDuration = immediate ? '0s' : '';
    marker.style.transform = `translateY(${item.offsetTop}px)`;
    if (immediate) requestAnimationFrame(() => { marker.style.transitionDuration = ''; });
  }
  function selectedItem() { return contents.querySelector('.active') || items[0]; }
  items.forEach(item => {
    item.addEventListener('pointerenter', () => moveMarker(item));
    item.addEventListener('focus', () => moveMarker(item));
    item.addEventListener('click', () => {
      items.forEach(link => link.classList.toggle('active', link === item));
      moveMarker(item);
    });
  });
  contents.addEventListener('pointerleave', () => moveMarker(selectedItem()));
  contents.addEventListener('focusout', event => {
    if (!contents.contains(event.relatedTarget)) moveMarker(selectedItem());
  });
  moveMarker(selectedItem(), true);
  const dialog = document.querySelector('.preview-dialog');
  const messages = {
    brief: ['Бриф проекта', 'Бриф-квиз подключим на следующем этапе. Сейчас работаем над локальным макетом страницы «О нас».'],
    consultation: ['Консультация', 'Сценарий записи на консультацию подключим при интеграции страницы в основной сайт.'],
    plan: ['Шаблон проектного плана', 'Запросите шаблон проектного плана у команды EGGENCY по электронной почте.'],
    document: ['Документы', 'Запросите документ у команды EGGENCY по электронной почте.']
  };
  document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
    const route = {brief:'brief.html', consultation:'consultation.html'}[button.dataset.preview];
    if (route) { location.assign(route); return; }
    const [title, copy] = messages[button.dataset.preview];
    dialog.querySelector('h2').textContent = title;
    dialog.querySelector('p').textContent = copy;
    const link = dialog.querySelector('.document-email') || document.createElement('a');
    link.className = 'document-email';
    link.textContent = 'info@eggency.pro';
    link.href = 'mailto:info@eggency.pro?subject=' + encodeURIComponent(button.textContent.trim());
    dialog.querySelector('p').after(link);
    dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); } });
  const form = document.querySelector('#about-request');
  const status = document.createElement('p');
  status.className = 'form-status';
  status.setAttribute('role', 'status');
  form.append(status);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = String(fields.get('name') || '').trim();
    const phone = String(fields.get('phone') || '').trim();
    const email = String(fields.get('email') || '').trim();
    if (!name || (!phone && !email)) {
      status.textContent = 'Укажите имя и телефон или email.';
      form.elements[!name ? 'name' : 'email'].focus();
      return;
    }
    if (email && !form.elements.email.validity.valid) {
      status.textContent = 'Проверьте адрес email.';
      form.elements.email.focus();
      return;
    }
    status.textContent = 'Запрос подготовлен. ';
    const draft = document.createElement('a');
    draft.className = 'request-email';
    draft.textContent = 'Открыть письмо';
    draft.href = 'mailto:info@eggency.pro?subject=' + encodeURIComponent(String(fields.get('subject') || 'Заявка на проект')) + '&body=' + encodeURIComponent(`Имя: ${name}\nТелефон: ${phone}\nEmail: ${email}`);
    status.append(draft);
  });
})();


// One deliberate entrance per element, using the existing page imagery and type.
// Without JavaScript or with reduced motion, the original composition stays visible.
(async () => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const reducedMotion = window.eggencyMotion || matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return;
  await document.fonts.ready;
  if (reducedMotion.matches) return;

  const about = document.querySelector('#about');
  const competencies = document.querySelector('#competencies');
  // Keep the photograph and all text printed on its paper under the same reveal mask.
  const paper = about.querySelector('.about-analysis-card');
  ['1352', '1353', '1356'].forEach(id => paper.append(about.querySelector('.node-3118-' + id)));

  const ease = 'cubic-bezier(.16, 1, .3, 1)';
  const animations = new Map();
  const triggers = new Map();
  let observer;
  function finish(element) {
    const animation = animations.get(element);
    if (!animation) return;
    // Commit the final frame before releasing the animation effect.
    // This also avoids a compositing flash when clip masks are removed.
    animation.finish();
    if (element.getClientRects().length && animation.commitStyles) animation.commitStyles();
    else {
      const final = animation.effect.getKeyframes().at(-1);
      for (const key of ['opacity','transform','clipPath']) if (key in final) element.style[key] = final[key];
    }
    animation.onfinish = null;
    animation.cancel();
    animations.delete(element);
    element.dataset.revealState = 'visible';
    const trigger = triggers.get(element);
    if (trigger) { observer?.unobserve(trigger); trigger.remove(); triggers.delete(element); }
  }
  function prepare(element, kind, delay = 0, triggerElement = element) {
    if (!element || !element.getClientRects().length) return;
    const frames = {
      photo: [
        { opacity: 0, clipPath: 'inset(0 0 100% 0)', transform: 'translateY(18px) scale(1.025)' },
        { opacity: 1, clipPath: 'inset(0 0 0% 0)', transform: 'translateY(0px) scale(1)' }
      ],
      title: [
        { opacity: 0, clipPath: 'inset(0 0 100% 0)', transform: 'translateY(16px)' },
        { opacity: 1, clipPath: 'inset(-10% -2% -15% -2%)', transform: 'translateY(0px)' }
      ],
      label: [
        { opacity: 1, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, clipPath: 'inset(0 0% 0 0)' }
      ],
      copy: [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0px)' }],
      card: [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0px)' }],
      word: [{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0px)' }],
      rule: [{ opacity: 0, transform: 'scaleX(0)' }, { opacity: 1, transform: 'scaleX(1)' }]
    };
    // Observe an untouched box: a fully clipped picture has no intersection of its own.
    const trigger = document.createElement('span');
    trigger.className = 'motion-trigger';
    trigger.setAttribute('aria-hidden', 'true');
    trigger.style.cssText = `position:absolute;left:${triggerElement.offsetLeft}px;top:${triggerElement.offsetTop}px;width:${triggerElement.offsetWidth}px;height:${Math.max(1, triggerElement.offsetHeight)}px;visibility:hidden;pointer-events:none`;
    trigger.motionTarget = element;
    trigger.motionSource = triggerElement;
    element.parentNode.insertBefore(trigger, element.nextSibling);
    triggers.set(element, trigger);
    element.dataset.scrollReveal = kind;
    element.dataset.revealState = 'pending';
    const duration = kind === 'photo' ? 1100 : kind === 'title' ? 900 : kind === 'word' ? 550 : 800;
    const animation = element.animate(frames[kind], { duration, delay, easing: ease, fill: 'both' });
    animation.pause();
    animation.currentTime = 0;
    animation.onfinish = () => finish(element);
    animations.set(element, animation);
  }
  document.querySelectorAll('.section-plaque').forEach(plaque => prepare(plaque, 'label'));
  ['1334', '1347', '1350'].forEach(id => prepare(about.querySelector('.node-3118-' + id), 'title', 90));
  ['1349', '1364', '1365', '1366'].forEach((id, index) => prepare(about.querySelector('.node-3118-' + id), 'photo', index % 2 * 100));
  prepare(paper, 'photo');
  about.querySelectorAll('.about-fine-print').forEach(element => {
    if (!paper.contains(element)) prepare(element, 'copy', 140);
  });
  ['1357', '1358', '1359', '1360', '1361', '1362', '1363'].forEach((id, index) => prepare(paper.querySelector('.node-3118-' + id), 'word', 380 + index * 60));
  prepare(competencies.querySelector('.node-3118-1418'), 'title');
  const cardDelays = { '1384': 0, '1405': 120, '1391': 0, '1411': 120, '1398': 0 };
  Object.entries(cardDelays).forEach(([id, delay]) => prepare(competencies.querySelector('.node-3118-' + id), 'card', delay));
  ['1372', '1373'].forEach(id => prepare(competencies.querySelector('.node-3118-' + id), 'rule'));

  // Start all six benefit rows together, then reveal them in their reading order.
  const benefitRows = [...document.querySelector('.node-3781-1039').children];
  benefitRows.forEach((row, index) => prepare(row, 'copy', index * 140, benefitRows[0]));

  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target.motionTarget;
      const animation = animations.get(element);
      if (!animation || element.dataset.revealState !== 'pending') return;
      element.dataset.revealState = 'revealing';
      animation.play();
      observer.unobserve(entry.target);
      entry.target.remove();
      triggers.delete(element);
    });
  }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  animations.forEach((_, element) => observer.observe(triggers.get(element)));
  window.addEventListener('resize', () => requestAnimationFrame(() => {
    triggers.forEach(trigger => {
      const source = trigger.motionSource;
      Object.assign(trigger.style, { left: `${source.offsetLeft}px`, top: `${source.offsetTop}px`, width: `${source.offsetWidth}px`, height: `${Math.max(1, source.offsetHeight)}px` });
    });
  }));
  function finishAll() { observer.disconnect(); [...animations.keys()].forEach(finish); }
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) finishAll(); });
  window.addEventListener('beforeprint', finishAll);
  window.addEventListener('pageshow', event => { if (event.persisted) finishAll(); });
})().catch(() => {
  // A failed enhancement must never leave the source text or images hidden.
  document.querySelectorAll('.motion-trigger').forEach(element => element.remove());
  document.querySelectorAll('[data-scroll-reveal]').forEach(element => {
    element.getAnimations().forEach(animation => animation.cancel());
    element.dataset.revealState = 'visible';
  });
});


// Reveal the white surface and dark lettering with the same left-to-right mask.
(() => {
  document.querySelectorAll('#trust .trust-row').forEach(row => {
    const fill = document.createElement('div');
    fill.className = 'trust-hover-fill';
    fill.setAttribute('aria-hidden', 'true');
    const content = document.createElement('div');
    content.className = 'trust-hover-content';
    row.querySelectorAll(':scope > .figma-text').forEach(text => {
      const copy = text.cloneNode(true);
      if (copy.classList.contains('trust-copy')) copy.classList.add('trust-hover-copy');
      copy.classList.remove('trust-copy', 'trust-number');
      content.append(copy);
    });
    fill.append(content);
    row.append(fill);
  });
})();

// Keep the right-hand photograph next to the text while its four steps pass the reading line.
(() => {
  const section = document.querySelector('#trust');
  if (!section) return;
  const rows = [...section.querySelectorAll('.trust-row')];
  const images = [...section.querySelectorAll('.trust-image')];
  const visual = section.querySelector('.trust-visual');
  if (rows.length !== 4 || images.length !== rows.length || !visual) return;
  let active = -1;
  let frame = null;
  function update() {
    frame = null;
    const bounds = section.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    const scale = matchMedia('(max-width: 1100px)').matches ? 1 : bounds.width / 1440;
    const readingLine = Math.max(144 * scale, Math.min(innerHeight * .42, 380 * scale));
    let next = 0;
    rows.forEach((row, index) => { if (row.getBoundingClientRect().top <= readingLine) next = index; });
    if (next === active) return;
    active = next;
    rows.forEach((row, index) => {
      row.classList.toggle('is-active', index === active);
      if (index === active) row.setAttribute('aria-current', 'step');
      else row.removeAttribute('aria-current');
    });
    images.forEach((image, index) => {
      image.classList.toggle('is-active', index === active);
      image.setAttribute('aria-hidden', String(index !== active));
    });
    visual.dataset.activeItem = String(active + 1);
  }
  function schedule() { if (frame === null) frame = requestAnimationFrame(update); }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  document.fonts.ready.then(schedule);
  schedule();
})();


// Sliding tiles: one adjacent empty cell per move, with the title and cases link reserved.
(() => {
  const board = document.querySelector('.expertise-board');
  if (!board) return;
  const controls = [...board.querySelectorAll('.expertise-tile')];
  const tiles = controls.filter(tile => !tile.classList.contains('expertise-cases'));
  const positions = new Map(controls.map(tile => [tile, { col: Number(tile.dataset.col), row: Number(tile.dataset.row), moves: 0 }]));
  const reserved = new Set(['3:2', '4:2']);
  const directions = [[1,0], [0,1], [-1,0], [0,-1]];
  const reduced = window.eggencyMotion || matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = matchMedia('(hover: hover)');
  let busy = false;
  let lastPointer = null;
  function move(tile, keyboard = false) {
    if (matchMedia('(max-width: 1100px)').matches) return false;
    if (busy) return false;
    const current = positions.get(tile);
    const occupied = new Set([...positions.values()].map(p => `${p.col}:${p.row}`));
    const start = (tiles.indexOf(tile) + current.moves) % directions.length;
    let next = null;
    for (let i = 0; i < directions.length; i++) {
      const [dc, dr] = directions[(start + i) % directions.length];
      const col = current.col + dc, row = current.row + dr;
      const key = `${col}:${row}`;
      if (col >= 0 && col < 8 && row >= 0 && row < 5 && !occupied.has(key) && !reserved.has(key)) { next = { col, row, moves: current.moves + 1 }; break; }
    }
    if (!next) return false;
    busy = true;
    positions.set(tile, next);
    tile.dataset.col = String(next.col); tile.dataset.row = String(next.row);
    tile.dataset.moves = String(next.moves); tile.dataset.moving = 'true';
    tile.style.setProperty('--tile-x', `${next.col * 180}px`);
    tile.style.setProperty('--tile-y', `${next.row * 180}px`);
    if (keyboard) board.querySelector('.expertise-status').textContent = `Плитка «${tile.querySelector('.expertise-tile-label').textContent.replace(/\s+/g, ' ')}» перемещена.`;
    setTimeout(() => { delete tile.dataset.moving; busy = false; }, reduced.matches ? 0 : 480);
    return true;
  }
  tiles.forEach(tile => {
    tile.addEventListener('pointerenter', event => {
      if (!canHover.matches || reduced.matches || event.pointerType === 'touch' || busy) return;
      const point = { x: event.clientX, y: event.clientY };
      // A tile sliding under a stationary pointer must not set off another move.
      if (lastPointer && Math.hypot(point.x - lastPointer.x, point.y - lastPointer.y) < 8) return;
      if (move(tile)) lastPointer = point;
    });
    tile.addEventListener('click', () => move(tile, true));
  });
  board.addEventListener('pointerleave', () => { lastPointer = null; });
})();

// Loop through the countries whenever the map is visible; hover temporarily takes over.
(() => {
  const section = document.querySelector('#geography');
  if (!section) return;
  const targets = [...section.querySelectorAll('[data-map-country]')];
  const countries = [...section.querySelectorAll('.geography-map-country')].map(country => country.dataset.mapCountry);
  const reducedMotion = window.eggencyMotion || matchMedia('(prefers-reduced-motion: reduce)');
  let hovered = null;
  let focused = null;
  let automaticCountry = null;
  let touched = null;
  let touchTimer = null;
  let timer = null;
  let visible = false;
  let printing = false;
  let index = 0;
  function countryOf(target) {
    return target instanceof Element ? target.closest('[data-map-country]')?.dataset.mapCountry ?? null : null;
  }
  function update() {
    const active = hovered || focused || touched || automaticCountry;
    targets.forEach(target => target.classList.toggle('is-active', target.dataset.mapCountry === active));
  }
  function canRun() {
    return visible && !hovered && !focused && !touched && !document.hidden && !reducedMotion.matches && !printing;
  }
  function next() {
    timer = null;
    if (!canRun()) { sync(); return; }
    automaticCountry = countries[index];
    index = (index + 1) % countries.length;
    update();
    timer = setTimeout(next, 520);
  }
  function sync() {
    if (!canRun()) {
      clearTimeout(timer);
      timer = null;
      automaticCountry = null;
      section.dataset.mapIntro = reducedMotion.matches ? 'skipped' : hovered || focused || touched ? 'paused' : 'waiting';
    } else {
      section.dataset.mapIntro = 'running';
      if (timer === null) timer = setTimeout(next, 450);
    }
    update();
  }
  section.addEventListener('pointerover', event => {
    hovered = countryOf(event.target);
    sync();
  });
  section.addEventListener('pointerout', event => { hovered = countryOf(event.relatedTarget); sync(); });
  section.addEventListener('pointerleave', () => { hovered = null; sync(); });
  section.addEventListener('focusin', event => {
    focused = event.target.matches(':focus-visible') ? countryOf(event.target) : null;
    sync();
  });
  section.addEventListener('focusout', () => { focused = null; sync(); });
  section.addEventListener('click', event => {
    if (!matchMedia('(pointer: coarse)').matches && event.pointerType !== 'touch') return;
    const country = countryOf(event.target);
    if (!country) return;
    clearTimeout(touchTimer);
    touched = country;
    sync();
    touchTimer = setTimeout(() => { touched = null; sync(); }, 1600);
  });

  section.dataset.mapIntro = 'pending';
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const entry = entries[0];
      visible = entry.isIntersecting && entry.intersectionRatio >= .55;
      if (!visible) { index = 0; hovered = null; touched = null; clearTimeout(touchTimer); }
      sync();
    }, { threshold: [0, .55], rootMargin: '0px 0px -5% 0px' });
    observer.observe(section.querySelector('.node-3781-1054'));
  } else { visible = true; }
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('beforeprint', () => { printing = true; sync(); });
  window.addEventListener('afterprint', () => { printing = false; sync(); });
  sync();
})();

// Two larger groups travel one cell, then return in reverse order.
(() => {
  const section = document.querySelector('#clients');
  if (!section || !Element.prototype.animate || !('IntersectionObserver' in window)) return;
  const reduced = window.eggencyMotion || matchMedia('(prefers-reduced-motion: reduce)');
  const groups = [
    [['april',1,0], ['bybit',-1,0], ['goodwife',1,0], ['johnnie',0,1], ['kogan',1,0], ['rudn',0,1]],
    [['questroom',0,-1], ['nurburgring',-1,0], ['neurogaming',1,0], ['bosch',0,1], ['thermo',-1,0], ['magsm',1,0], ['pray',1,0]]
  ];
  const animations = [];
  const duration = 12000;
  const travel = 1150;
  const ease = 'cubic-bezier(.35,0,.65,1)';
  const departures = Array.from({ length: groups.length * 2 }, (_, index) => 1000 + index * 2700);
  groups.forEach((group, index) => group.forEach(([name, dx, dy]) => {
    const tile = section.querySelector(`[data-client="${name}"]`);
    if (!tile) return;
    const away = `translate(${dx * 180}px,${dy * 180.55}px)`;
    const home = 'translate(0px,0px)';
    const departure = departures[index];
    const returning = departures[departures.length - 1 - index];
    const animation = tile.animate([
      { transform: home, offset: 0 },
      { transform: home, offset: departure / duration, easing: ease },
      { transform: away, offset: (departure + travel) / duration },
      { transform: away, offset: returning / duration, easing: ease },
      { transform: home, offset: (returning + travel) / duration },
      { transform: home, offset: 1 }
    ], { duration, iterations: Infinity, easing: 'linear', fill: 'both' });
    animation.pause();
    animation.currentTime = 0;
    animations.push(animation);
  }));
  let visible = false;
  let hovered = section.matches(':hover');
  let printing = false;
  let landingTimer = null;
  function sync() {
    clearTimeout(landingTimer);
    const available = visible && !document.hidden && !reduced.matches && !printing && !matchMedia('(max-width: 1100px)').matches;
    const inspecting = hovered || section.contains(document.activeElement);
    const time = Number(animations[0]?.currentTime) || 0;
    const phase = time % duration;
    const departure = departures.find(start => phase >= start && phase < start + travel);
    const settling = available && inspecting && departure !== undefined;
    const running = available && (!inspecting || settling);
    animations.forEach(animation => {
      if (running) animation.play();
      else {
        animation.pause();
        if (reduced.matches || printing) animation.currentTime = 0;
      }
    });
    section.dataset.clientsMotion = reduced.matches ? 'static' : settling ? 'settling' : running ? 'running' : 'paused';
    if (settling) {
      const landing = time - phase + departure + travel;
      landingTimer = setTimeout(() => {
        animations.forEach(animation => { animation.pause(); animation.currentTime = landing; });
        section.dataset.clientsMotion = 'paused';
      }, landing - time);
    }
  }
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .2;
    sync();
  }, { threshold: [0, .2] });
  observer.observe(section);
  section.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') { hovered = true; sync(); } });
  section.addEventListener('pointerleave', () => { hovered = false; sync(); });
  section.addEventListener('focusin', sync);
  section.addEventListener('focusout', () => queueMicrotask(sync));
  window.addEventListener('resize', sync);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  window.addEventListener('beforeprint', () => { printing = true; sync(); });
  window.addEventListener('afterprint', () => { printing = false; sync(); });
  sync();
})();

// Featured-case carousel: the lower ribbon always shows the four following projects.
(() => {
  const section = document.querySelector('#cases');
  if (!section) return;
  const slides = [...section.querySelectorAll('.case-slide')];
  const templates = [...section.querySelectorAll('.case-preview-template')];
  const track = section.querySelector('.cases-preview-track');
  const controls = section.querySelector('.cases-controls');
  const status = section.querySelector('.cases-status');
  if (slides.length < 2 || slides.length !== templates.length || !track || !controls) return;
  const reduced = window.eggencyMotion || matchMedia('(prefers-reduced-motion: reduce)');
  const count = slides.length;
  const step = 298.5 + 16.166;
  let active = 0;
  let pending = null;
  let busy = false;
  let visible = false;
  let ready = false;
  let timer = null;
  let nextChangeAt = null;
  let ribbonAnimation = null;
  let printing = false;
  const wrap = index => (index % count + count) % count;

  function renderRibbon(start, length = 5) {
    const fragment = document.createDocumentFragment();
    for (let position = 0; position < length; position++) {
      const index = wrap(start + position);
      const button = templates[index].content.firstElementChild.cloneNode(true);
      if (position >= 4) { button.tabIndex = -1; button.setAttribute('aria-hidden', 'true'); }
      fragment.append(button);
    }
    track.replaceChildren(fragment);
  }
  function schedule() {
    clearTimeout(timer);
    const available = ready && visible && !document.hidden && !printing && !reduced.matches;
    if (!available) nextChangeAt = null;
    section.dataset.casesAutoplay = available ? 'running' : 'paused';
    if (available && !busy && !pending) {
      if (nextChangeAt === null) nextChangeAt = performance.now() + 2000;
      timer = setTimeout(() => select(active + 1), Math.max(0, nextChangeAt - performance.now()));
    }
  }
  // Only the current cover and its neighbors need to be decoded immediately.
  function loadCover(index) {
    const image = slides[wrap(index)].querySelector('.case-cover');
    if (image.dataset.src) {
      image.src = image.dataset.src;
      delete image.dataset.src;
    }
    return image;
  }
  function showSlide(index, manual) {
    loadCover(index);
    loadCover(index - 1);
    loadCover(index + 1);
    slides.forEach((slide, position) => {
      const selected = position === index;
      slide.classList.toggle('is-active', selected);
      slide.setAttribute('aria-hidden', String(!selected));
      slide.inert = !selected;
    });
    section.dataset.activeCase = slides[index].dataset.caseId;
    if (manual) status.textContent = `${index + 1} из ${count}: ${slides[index].dataset.caseName}`;
  }
  async function select(index, manual = false, keyboard = false) {
    index = wrap(index);
    if (busy) { pending = { index, manual, keyboard }; return; }
    if (index === active) { schedule(); return; }
    clearTimeout(timer);
    // Include the transition in the two-second cadence; manual choices restart it.
    nextChangeAt = performance.now() + 2000;
    busy = true;
    section.dataset.casesState = 'transitioning';
    section.dataset.casesAutoplay = 'paused';
    let distance = wrap(index - active);
    if (distance > Math.floor(count / 2)) distance -= count;
    const backwards = distance < 0;
    const amount = Math.abs(distance);
    const first = active + 1;
    renderRibbon(backwards ? first - amount : first, 4 + amount);
    const from = backwards ? -amount * step : 0;
    const to = backwards ? 0 : -amount * step;
    active = index;
    showSlide(active, manual);
    try {
      if (!reduced.matches && track.animate) {
        ribbonAnimation = track.animate([
          { transform: `translateX(${from}px)` },
          { transform: `translateX(${to}px)` }
        ], { duration: 550, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
        await ribbonAnimation.finished;
      }
    } catch (_) {
      // A reduced-motion change can finish the ribbon while preserving the chosen slide.
    } finally {
      ribbonAnimation?.cancel();
      ribbonAnimation = null;
      renderRibbon(active + 1);
      busy = false;
      section.dataset.casesState = 'idle';
      if (keyboard) slides[active].focus({ preventScroll: true });
      const next = pending;
      pending = null;
      if (next && next.index !== active) select(next.index, next.manual, next.keyboard);
      else schedule();
    }
  }
  function navigate(direction) { select((pending?.index ?? active) + direction, true); }
  section.querySelector('.cases-prev').addEventListener('click', () => navigate(-1));
  section.querySelector('.cases-next').addEventListener('click', () => navigate(1));
  track.addEventListener('click', event => {
    const button = event.target.closest('.case-preview');
    if (button) select(Number(button.dataset.caseIndex), true, event.detail === 0);
  });
  section.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      navigate(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => {
    if (reduced.matches) ribbonAnimation?.finish();
    schedule();
  });
  window.addEventListener('beforeprint', () => { printing = true; ribbonAnimation?.finish(); schedule(); });
  window.addEventListener('afterprint', () => { printing = false; schedule(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .25;
      schedule();
    }, { threshold: [0, .25] });
    observer.observe(section);
  } else { visible = true; }
  showSlide(0, false);
  renderRibbon(1);
  section.dataset.casesState = 'idle';
  Promise.all([0,1].map(index => loadCover(index).decode?.().catch(() => {}) ?? Promise.resolve())).then(() => {
    ready = true;
    schedule();
  });
})();

// Highlight whole process rows on entry, without tracking the pointer coordinates.
(() => {
  const list = document.querySelector('#process .process-list');
  if (!list) return;
  const rows = [...list.querySelectorAll(':scope > .process-row')];
  if (!rows.length) return;
  const fallback = rows[1] || rows[0];
  let hovered = null;
  let focused = null;
  function move(row) {
    if (!row) row = fallback;
    rows.forEach(item => item.classList.toggle('is-active', item === row));
    list.dataset.processActive = String(rows.indexOf(row) + 1);
  }
  rows.forEach(row => row.addEventListener('pointerenter', () => { hovered = row; move(row); }));
  rows.forEach(row => row.addEventListener('click', () => { if (matchMedia('(max-width: 1100px)').matches) { focused = row; move(row); } }));
  list.addEventListener('pointerleave', () => { hovered = null; move(focused || fallback); });
  list.addEventListener('focusin', event => {
    focused = event.target.closest('.process-row');
    if (rows.includes(focused)) move(focused);
  });
  list.addEventListener('focusout', event => {
    focused = event.relatedTarget instanceof Element ? event.relatedTarget.closest('.process-row') : null;
    if (!rows.includes(focused)) focused = null;
    move(focused || hovered || fallback);
  });
  move(fallback);
  list.dataset.processReady = 'true';
})();
