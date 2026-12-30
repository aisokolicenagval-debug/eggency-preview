const serviceAssets = 'assets/services/';

const services = [
  {
    id: 'brand-audit',
    menu: 'Анализ бренда',
    title: 'Анализ бренда',
    summary: 'Базовая услуга агентства для понимания потребности вашего проекта в тех или иных услугах. Как правило необходима для действующих проектов и проектов прошедших этап MVP',
    description: 'Базовая услуга агентства направлена на выявление потребностей ваших проектов, особенно после этапа MVP. Мы проводим брифинг с заказчиком, анализируем наличие основных документов и digital инфраструктуры, а также осуществляем конкурентный анализ. Изучаем бренд-платформу, фирменный стиль, товарную матрицу, маркетинговую стратегию и рекламные инструменты. Финансовый анализ сводит все необходимые данные, а проектный план помогает выявить приоритетные задачи. Также по запросу составляем смету работ и ищем подрядчиков.',
    items: ['Брифование и сбор данных','Базовый конкурентный анализ проекта','Изучение Бренд платформы проекта','Изучение фир стиля, дизайна упаковки и продукции проекта','Товарная матрица проекта','Изучение маркетинговой стратегии проекта','Анализ рекламных инструментов','Финансовый анализ проекта','Проработка проектного плана','Смета работ и поиск подрядчиков'],
    image: '7407e42de15d20d6732f632eb02eedd8-b8dead5ab4.png',
    position: '52% center'
  },
  {
    id: 'brand-platform', menu: 'Бренд платформа', title: 'Бренд платформа', summary: 'Фундаментальный этап работы над проектом',
    description: 'Создание бренд-платформы — это основа успешного бизнеса. Она включает анализ бизнес-модели и конкурентов, что помогает выявить уникальное торговое предложение и определить целевую аудиторию проекта. Нейминг и формулировка миссии укрепляют идентичность бренда, а BIG IDEA и ДНК задают его стратегическое направление. Базовая товарная матрица и мудборд визуализируют ассортимент, в то время как финансовая модель и проектный план обеспечивают реализацию стратегии. Итоговый документ является фундамент дальнейшей работы над проектом.',
    items: ['Бизнес модель','Базовый конкурентный анализ','Нейминг','Выявление УТП бренда и его продукции','Определение ЦА бренда','Миссия, BIG IDEA, ДНК бренда','Базовая товарная матрица','Мудборд согласно товарной матрицы','Базовая финансовая модель бренда','Проектный план и подбор подрядчиков'],
    image: '7407e42de15d20d6732f632eb02eedd8-198c18f02c.png', position: '52% center'
  },
  {
    id: 'identity', menu: 'Фирменный стиль', title: 'Фирменный стиль', summary: 'Базовая айдентика, гайдлайн, брендбук',
    description: 'Фирменный стиль — важный аспект для формирования узнаваемости и доверия к бизнесу. Анализ конкурентов в области дизайна помогает выявить уникальные черты, а техническое задание и общая концепция определяют стратегию разработки. Логотип и айдентика формируют визуальный облик компании, в то время как визуально-ассоциативный ряд устанавливает эмоциональную связь с клиентами. Разработка гайдлайна и брендбука обеспечивает удобство использования айдентики при работе со всеми дизайн-подрядчиками, что позволяет сэкономить время работы и, в свою очередь, снизить расходы.',
    items: ['Анализ конкурентов','Техническое задание','Общая концепция','Логотип','Айдентика','Визуально-ассоциативный ряд','Адаптация айдентики под носители','Гайдлайн','Брендбук'],
    image: '7407e42de15d20d6732f632eb02eedd8-dc3a5d4468.png', position: '48% center'
  },
  {
    id: 'marketing', menu: 'Маркетинговая стратегия', title: 'Маркетинговая стратегия', summary: 'Маркетинговая стратегия + PR-стратегия. Документ описывающий работу над концепцией продвижения и каналами сбыта продукции.',
    description: 'Маркетинговая стратегия — это общий план действий компании, направленный на привлечение потребителей и конвертацию их в клиентов. Ключевыми компонентами стратегии являются ценностное предложение компании, ключевые сообщения, а также информация о характеристиках целевых потребителей и другие данные о рынке. Документ служит важным путеводителем для всех подрядчиков по реализации рекламных компаний и является генеральным планом действий, который позволяет координировать усилия всей команды в контексте приоритетов и эффективности использования бюджета, разработать маркетингово-коммуникационный план, расписать смету и бюджет проекта.',
    items: ['Эко-система бренда','CJM и метрики','PR-стратегия','Список СМИ / Медиалист для публикаций','Инфлюенс-маркетинг','Альтернативные каналы коммуникации','Реклама (таргетинг/контекст)','SMM, Email стратегия','Креативные идеи и маркетинговые активации','Маркетингово-коммуникационный план','Смета и бюджет проекта'],
    image: '7407e42de15d20d6732f632eb02eedd8-75c6eac279.jpg', position: 'center 42%'
  },
  {
    id: 'product', menu: 'Продукт и его производство', title: 'Разработка продукта', summary: 'Консалтинг и участие в разработке продукта и его производства',
    description: 'Комплексные услуги по консалтингу и сопровождению на всех этапах разработки и производства продукта. Мы создаем единую базу данных с информацией о ваших продуктах, осуществляем поиск и отбор подрядчиков для концепт-дизайна, прототипирования и 3D-визуализации, разрабатываем технические задания и контролируем их выполнение. Мы также подготавливаем презентационные документы, обеспечиваем контроль за производственными процессами с акцентом на цифровизацию, курируем разработку упаковки под ключ и создаем документацию для маркетинга и веб-сайта. Наша задача минимизировать риски и оптимизировать финансовые и временные затраты.',
    items: ['Формирование товарной матрицы','Формирование базы подрядчиков','Разработка ТЗ и контроль выполнения','Презентация продукции','Консалтинг по ходу производства','Товарная матрица для сайта','Разработка упаковки продукции'],
    image: '7407e42de15d20d6732f632eb02eedd8-760221d78f.png', position: '51% center'
  },
  {
    id: 'web', menu: 'Разработка web-сайта под ключ', title: 'Web разработка', summary: 'Разработка веб-сайтов под ключ',
    description: 'Мы предлагаем услуги по разработке веб-сайтов под ключ с акцентом на индивидуальный подход и оригинальный дизайн. Мы уделяем особое внимание каждому проекту, что позволяет нам создавать уникальные продукты, выделяющиеся на фоне конкурентов. Мы не практикуем потокового производства, и каждый сайт разрабатывается с учетом ваших конкретных потребностей и целей, что гарантирует высокое качество и оригинальность. Мы стремимся сделать ваше присутствие в интернете не только функциональным, но и запоминающимся.',
    items: ['Landing page (лендинг)','Сайт-визитка','Корпоративный сайт','Интернет-магазин','Маркетплейс','Сайт услуг','Эксклюзивный сайт'],
    image: '7407e42de15d20d6732f632eb02eedd8-b5e396e3c4.png', position: 'center 42%'
  },
  {
    id: 'content', menu: 'Контент', title: 'Продвижение', summary: 'Интернет-продвижение продукта на рынке в различных каналах коммуникации с клиентом',
    description: 'Продвижение продукта включает разработку маркетинговой стратегии, позволяющей определить концепцию продвижения и каналы сбыта, а также создание плана рекламных активностей с бюджетированием и таймлайном. Мы разрабатываем контент-план для постинга в соцсетях, рассчитываем финансовую модель (ROMI) и показатели эффективности рекламных каналов. Включаем контекстную рекламу в Yandex и Google, таргетированную рекламу на MyTarget и Meta Ads, SMM на платформах Facebook, Instagram, TikTok и других. Также предоставляем SEO-продвижение и email-маркетинг с использованием популярных сервисов. Реализуем омниканальные коммуникации через интеграцию мессенджеров и применяем Account-Based Marketing для B2B сегмента. Кроме того, обеспечиваем настройку инструментов аналитики для мониторинга результатов.',
    items: ['Маркетинговая стратегия','План рекламных активностей','Контент план','Финансовая модель (ROMI)','Контекстная реклама','Таргетированная реклама','SMM','SEO продвижение','Email-маркетинг','Омниканальные коммуникации','Account-Based Marketing','Аналитика'],
    image: '7407e42de15d20d6732f632eb02eedd8-fd70f14a47.png', position: '52% center'
  },
  {
    id: 'investment', menu: 'Инвестиционная упаковка', title: 'Инвестиционная упаковка', summary: 'Все то, с чем взаимодействует ваш потенциальный инвестор, фонд, партнер или покупатель бизнеса. Структурирование и законченное оформление комплекта документации по вашему проекту.',
    description: 'Мы предлагаем комплексную услугу по структурированию проектной документации, включая создание бизнес-плана и маркетингового плана, подготовку комплектов презентаций для различных сценариев, разработку интерактивной финансовой модели, визуализацию стратегии в виде дорожной карты, создание упрощенной версии веб-сайта (MVP) для сбора аналитических данных и разработку фирменного стиля, включая логотип и дизайн. Эти материалы помогают представить проект инвесторам, партнерам и покупателям.',
    items: ['Бизнес-план','Маркетинговый план','Комплект презентаций','Финансовая модель','Дорожная карта','Фирменный стиль','MVP сайта'],
    image: '7407e42de15d20d6732f632eb02eedd8-10c781de41.png', position: '52% center'
  },
  {
    id: 'development', menu: 'Разработка', title: 'Разработка', summary: 'Разработка проектов любой сложности',
    description: 'Разработка проектов любой сложности в сфере e-commerce с использованием Next.js, React, Node.js и Medusa.js, а также быструю no-code разработку маркетинговых страниц и интернет-магазинов на Webflow, Tilda, Shopify и WordPress. Мы создаем MVP приложения на Next.js и Webflow + Wized, разрабатываем корпоративные порталы с большим объемом контента и приложения на основе AI. Также реализуем Web3 приложения на смарт-контрактах с использованием Solidity и мобильные приложения на стеке React Native, Node.js, Ruby, Go и GraphQL.',
    items: ['E-commerce','No-code разработка','MVP приложения','Корпоративные порталы','Приложения на основе AI','Web3 приложения','Мобильные приложения'],
    image: '7407e42de15d20d6732f632eb02eedd8-d4d614e507.png', position: '50% center'
  },
  {
    id: 'franchising', menu: 'Франчайзинг', title: 'Франчайзинг', summary: 'Подготовка франчайзингового пакета',
    description: 'Услуга по подготовке франчайзингового пакета включает разработку детализированной бизнес-модели, описывающей концепцию масштабируемости проекта, и создание концепции франчайзинга с документами, раскрывающими ноу-хау, технологии и права компании. Важно также сформировать финансовую модель для развития франчайзинга, подготовить презентации проекта для франчайзи и партнеров, а также брендбук и бизнесбук с необходимой информацией. Кроме того, мы создаем инфопортал для единой базы знаний и разрабатываем систему трансфера знаний для эффективной передачи информации франчайзи, а также систему управления и контроля для учета показателей их деятельности.',
    items: ['Бизнес-модель','Концепция франчайзинга','Финансовая модель','Презентации проекта','Брендбук','Бизнесбук','Инфопортал','Система трансфера знаний','Система управления и контроля'],
    image: '7407e42de15d20d6732f632eb02eedd8-736da7b2b1.png', position: '50% center'
  }
];

const navigation = current => `<span class="service-nav-marker" data-selection-marker aria-hidden="true"></span>${services.map(service =>
  `<a class="${service.id === current ? 'active' : ''}" href="#service-${service.id}">${service.menu}</a>`
).join('')}`;

document.querySelector('.services-hero__index').innerHTML = '<span class="service-index-marker" data-selection-marker aria-hidden="true"></span>' + services.map((service, index) =>
  `<a class="${index === 6 ? 'active' : ''}" href="#service-${service.id}"><span>${service.menu}</span><small>${String(index + 1).padStart(3, '0')}</small></a>`
).join('');

document.querySelector('#services-list').innerHTML = services.map((service, index) => `
  <section class="service-slide${index === 0 ? ' is-active' : ''}" id="service-${service.id}" data-service="${service.id}" data-index="${index}" aria-labelledby="title-${service.id}" aria-hidden="${index === 0 ? 'false' : 'true'}">
    <button class="service-mobile-toggle" type="button" aria-expanded="${index === 0 ? 'true' : 'false'}" aria-controls="mobile-content-${service.id}">${service.menu}</button>
    <div class="service-mobile-panel" id="mobile-content-${service.id}">
      <div class="service-mobile-panel__inner">
        <div class="service-slide__titlebar">
          <h2 id="title-${service.id}">[ ${service.title} ]</h2>
          <span class="service-slide__number">${index + 1}/10</span>
        </div>
        <div class="service-slide__copy">
          ${service.summary ? `<p class="service-slide__summary">${service.summary}</p>` : ''}
          <p class="service-slide__description">${service.description}</p>
        </div>
        <ul class="service-slide__contents">${service.items.map(item => `<li>${item}</li>`).join('')}</ul>
        <figure class="service-slide__media" style="--media-position:${service.position}">
          <img src="${serviceAssets}${service.image}" alt="" loading="${index < 2 ? 'eager' : 'lazy'}">
        </figure>
        <aside class="service-slide__aside" aria-label="Навигация по услугам">
          <h3>Содержание</h3>
          <nav class="service-slide__nav">${navigation(service.id)}</nav>
          <a class="service-cta" href="mailto:info@eggency.pro?subject=${encodeURIComponent(service.title)}"><span class="service-dots" aria-hidden="true"></span>Отправить запрос<span class="service-dots" aria-hidden="true"></span></a>
        </aside>
      </div>
    </div>
  </section>
`).join('');

const heroVideo = document.querySelector('.services-hero__orb');
const hero = document.querySelector('.services-hero');
const heroObserver = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) heroVideo.play().catch(() => {});
  else heroVideo.pause();
  hero.classList.toggle('is-leaving', !entry.isIntersecting);
}, { threshold: .2 });
heroObserver.observe(hero);

const servicesDeck = document.querySelector('#services-list');
const serviceSlides = [...document.querySelectorAll('.service-slide')];
const selectionNavs = [document.querySelector('.services-hero__index'), ...document.querySelectorAll('.service-slide__nav')];
let activeService = 0;
let wheelLocked = false;
let wheelAccumulator = 0;
let wheelResetTimer;

function attachSelectionMarker(nav) {
  const marker = nav.querySelector('[data-selection-marker]');
  const links = [...nav.querySelectorAll('a')];
  const move = (link, immediate = false) => {
    if (!link) return;
    marker.style.transitionDuration = immediate ? '0s' : '';
    marker.style.transform = `translateY(${link.offsetTop}px)`;
    if (immediate) requestAnimationFrame(() => { marker.style.transitionDuration = ''; });
  };
  nav.moveSelectionMarker = move;
  links.forEach(link => {
    link.addEventListener('pointerenter', () => move(link));
    link.addEventListener('focus', () => move(link));
  });
  nav.addEventListener('pointerleave', () => move(nav.querySelector('a.active')));
  nav.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget)) move(nav.querySelector('a.active'));
  });
  move(nav.querySelector('a.active'), true);
}

selectionNavs.forEach(attachSelectionMarker);

function fitServiceTitles() {
  const wide = window.matchMedia('(min-width: 1600px)').matches;
  document.querySelectorAll('.service-slide__titlebar').forEach(bar => {
    const title = bar.querySelector('h2');
    const maxWidth = wide ? 550 : 488;
    let size = wide ? 30 : 22.268;
    title.style.setProperty('--title-size', `${size}px`);
    title.style.maxWidth = 'none';
    while (title.scrollWidth > maxWidth && size > (wide ? 22 : 17)) {
      size -= .25;
      title.style.setProperty('--title-size', `${size}px`);
    }
    title.style.maxWidth = '';
  });
}

document.fonts.ready.then(fitServiceTitles);
window.addEventListener('resize', fitServiceTitles);

function activateService(index, updateHash = true) {
  const next = Math.max(0, Math.min(serviceSlides.length - 1, index));
  const mobile = window.matchMedia('(max-width: 1100px), (max-height: 600px)').matches;
  activeService = next;
  serviceSlides.forEach((slide, slideIndex) => {
    const active = slideIndex === next;
    slide.classList.toggle('is-active', active);
    slide.setAttribute('aria-hidden', mobile ? 'false' : String(!active));
    slide.querySelector('.service-mobile-toggle').setAttribute('aria-expanded', String(active));
  });
  document.querySelectorAll('.service-slide__nav a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#service-${services[next].id}`);
  });
  document.querySelectorAll('.services-hero__index a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#service-${services[next].id}`);
  });
  selectionNavs.forEach(nav => nav.moveSelectionMarker(nav.querySelector('a.active')));
  if (updateHash) history.replaceState(null, '', `#service-${services[next].id}`);
}

function deckIsActive() {
  if (window.matchMedia('(max-width: 1100px), (max-height: 600px)').matches) return false;
  const rect = servicesDeck.getBoundingClientRect();
  return Math.abs(rect.top) < Math.min(80, innerHeight * .1) && rect.bottom > innerHeight * .9;
}

document.addEventListener('click', event => {
  const toggle = event.target.closest('.service-mobile-toggle');
  if (toggle) {
    const slide = toggle.closest('.service-slide');
    const index = Number(slide.dataset.index);
    if (slide.classList.contains('is-active')) {
      slide.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
      history.replaceState(null, '', '#services-list');
    } else {
      activateService(index);
      // The panel above collapses when a new one opens. Keep the chosen heading visible.
      toggle.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    return;
  }
  const link = event.target.closest('a[href^="#service-"]');
  if (!link) return;
  const index = services.findIndex(service => `#service-${service.id}` === link.getAttribute('href'));
  if (index < 0) return;
  event.preventDefault();
  activateService(index);
  servicesDeck.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

window.addEventListener('wheel', event => {
  if (document.body.classList.contains('agency-menu-open') || !deckIsActive() || Math.abs(event.deltaY) < 8) return;
  const direction = Math.sign(event.deltaY);
  if ((activeService === 0 && direction < 0) || (activeService === serviceSlides.length - 1 && direction > 0)) {
    wheelAccumulator = 0;
    return;
  }
  event.preventDefault();
  if (wheelLocked) {
    return;
  }
  if (wheelAccumulator && Math.sign(wheelAccumulator) !== direction) wheelAccumulator = 0;
  wheelAccumulator += event.deltaY;
  window.clearTimeout(wheelResetTimer);
  wheelResetTimer = window.setTimeout(() => { wheelAccumulator = 0; }, 140);
  if (Math.abs(wheelAccumulator) < 28) return;
  const next = activeService + direction;
  wheelAccumulator = 0;
  wheelLocked = true;
  activateService(next);
  window.setTimeout(() => { wheelLocked = false; }, 460);
}, { passive: false });

window.addEventListener('keydown', event => {
  if (document.body.classList.contains('agency-menu-open') || !deckIsActive()) return;
  if (!['ArrowDown','ArrowUp','PageDown','PageUp'].includes(event.key)) return;
  const direction = event.key === 'ArrowDown' || event.key === 'PageDown' ? 1 : -1;
  const next = activeService + direction;
  if (next < 0 || next >= serviceSlides.length) return;
  event.preventDefault();
  activateService(next);
});

const initialService = services.findIndex(service => location.hash === `#service-${service.id}`);
if (initialService >= 0) activateService(initialService, false);
else activateService(activeService, false);

window.addEventListener('resize', () => {
  const mobile = window.matchMedia('(max-width: 1100px), (max-height: 600px)').matches;
  if (!mobile || serviceSlides.some(slide => slide.classList.contains('is-active'))) {
    activateService(activeService, false);
  }
});
