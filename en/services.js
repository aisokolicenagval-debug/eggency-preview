const serviceAssets = '../assets/services/';
const services = [{"id": "brand-audit", "image": "7407e42de15d20d6732f632eb02eedd8-b8dead5ab4.png", "position": "52% center", "title": "Brand audit", "menu": "Brand audit", "summary": "Find out what your brand needs next, especially if you’re already trading or have launched an MVP.", "description": "We start with a conversation about your goals. Then we review your brand strategy, identity, product range, marketing channels and digital tools alongside those of your competitors. We use your financial data to prioritize the work and draw up a project plan. We can also estimate costs and help you find suppliers.", "items": ["Discovery session and data collection", "Competitor review", "Brand strategy review", "Identity, packaging and product design", "Product range", "Marketing strategy", "Advertising channels", "Financial analysis", "Project plan", "Cost estimates and supplier search"]}, {"id": "brand-platform", "image": "7407e42de15d20d6732f632eb02eedd8-198c18f02c.png", "position": "52% center", "title": "Brand strategy", "menu": "Brand strategy", "summary": "Define who you’re building for and why they would choose your brand.", "description": "We study your market, business model and competitors to identify your audience and what sets your offer apart. We develop the brand name, mission and central idea, then map out the first product range. A mood board gives that range a visual direction. A financial model and project plan show what it will take to launch.", "items": ["Business model", "Competitor research", "Naming", "Brand and product positioning", "Audience profiles", "Mission, core idea and brand values", "Initial product range", "Product mood board", "Financial model", "Project plan and supplier selection"]}, {"id": "identity", "image": "7407e42de15d20d6732f632eb02eedd8-dc3a5d4468.png", "position": "48% center", "title": "Visual identity", "menu": "Visual identity", "summary": "From a first logo to a complete set of brand guidelines.", "description": "We look at the visual conventions in your market and agree on a design brief. We then develop a concept, logo, color palette, typography and imagery. We show how the identity works across digital and printed materials and give your team practical guidelines for using it consistently.", "items": ["Competitor research", "Design brief", "Creative direction", "Logo", "Visual identity system", "Art direction and imagery", "Applications across formats", "Usage guidelines", "Brand book"]}, {"id": "marketing", "image": "7407e42de15d20d6732f632eb02eedd8-75c6eac279.jpg", "position": "center 42%", "title": "Marketing strategy", "menu": "Marketing strategy", "summary": "A marketing and PR plan that connects your sales channels with the way customers discover and buy your products.", "description": "We map the customer journey and agree on what to measure at each step. We identify relevant publications, creators and advertising channels, then develop campaign ideas and a schedule. The plan covers media outreach, paid advertising, social media and email, with a budget for each activity.", "items": ["Brand touchpoints", "Customer journey and metrics", "PR strategy", "Media list", "Influencer partnerships", "Additional channels", "Paid search and social ads", "Social media and email strategy", "Campaign ideas and brand activations", "Communications calendar", "Cost estimates and budget"]}, {"id": "product", "image": "7407e42de15d20d6732f632eb02eedd8-760221d78f.png", "position": "51% center", "title": "Product development", "menu": "Product design & production", "summary": "Practical support from the first product range through production.", "description": "We help you decide what to make, find manufacturing partners and prepare specifications they can use. We review progress against the brief and advise you during production. We also develop packaging, product presentations and a catalog structure for your online store.", "items": ["Product range planning", "Manufacturer shortlist", "Specifications and production oversight", "Product presentations", "Manufacturing advice", "Online catalog structure", "Packaging design"]}, {"id": "web", "image": "7407e42de15d20d6732f632eb02eedd8-b5e396e3c4.png", "position": "center 42%", "title": "Websites", "menu": "Website design & development", "summary": "Website planning, design and development, from first brief to launch.", "description": "We plan the site around the tasks visitors need to complete, whether that’s booking a service, comparing products or placing an order. We map the pages, prototype key interactions and design responsive layouts. We then build, test and launch the site, from a single campaign page to an online marketplace.", "items": ["Landing pages", "Small business websites", "Corporate websites", "Online stores", "Marketplaces", "Service websites", "Custom web experiences"]}, {"id": "content", "image": "7407e42de15d20d6732f632eb02eedd8-fd70f14a47.png", "position": "52% center", "title": "Content & promotion", "menu": "Content & promotion", "summary": "Reach customers through search, social media, email and messaging apps.", "description": "We define your channel mix, plan campaigns and build a publishing calendar. We forecast the return on marketing spend and set up reporting for each channel. We run search and social ads, manage content and SEO, and connect email with messaging apps. For B2B teams we can focus campaigns on specific companies.", "items": ["Marketing strategy", "Campaign schedule", "Content calendar", "Marketing ROI model", "Paid search", "Targeted ads", "Social media management", "Search engine optimization", "Email marketing", "Messaging integrations", "Account-based marketing", "Analytics"]}, {"id": "investment", "image": "7407e42de15d20d6732f632eb02eedd8-10c781de41.png", "position": "52% center", "title": "Investor materials", "menu": "Investor materials", "summary": "Give investors, partners and prospective buyers a clear view of your business.", "description": "We organize your project documents and develop a business plan, a marketing plan and an interactive financial model. We tailor pitch decks to different conversations and turn the strategy into a roadmap. Where useful, we also design a visual identity and launch a basic website to test demand.", "items": ["Business plan", "Marketing plan", "Pitch decks", "Financial model", "Roadmap", "Visual identity", "Website MVP"]}, {"id": "development", "image": "7407e42de15d20d6732f632eb02eedd8-d4d614e507.png", "position": "50% center", "title": "Software development", "menu": "Software development", "summary": "Custom software for commerce, internal operations and customer-facing products.", "description": "We build commerce platforms with Next.js, React, Node.js and Medusa, and prototype apps with Next.js or Webflow and Wized. Our work also covers large corporate portals, AI applications and Solidity smart contracts. For mobile products, we use React Native with back ends built in Node.js, Ruby or Go and APIs such as GraphQL.", "items": ["E-commerce platforms", "No-code development", "App prototypes and MVPs", "Corporate portals", "AI applications", "Web3 applications", "Mobile apps"]}, {"id": "franchising", "image": "7407e42de15d20d6732f632eb02eedd8-736da7b2b1.png", "position": "50% center", "title": "Franchising", "menu": "Franchising", "summary": "Prepare a franchise offer and give new partners a practical guide to running the business.", "description": "We review how the business can expand and document its methods, technology and intellectual property. We develop the financial model and pitch materials, then turn your operating practices into manuals and training resources. A shared knowledge base and reporting tools help you onboard franchisees and track performance.", "items": ["Business model", "Franchise concept", "Financial model", "Partner presentations", "Brand guidelines", "Operations manual", "Knowledge base", "Franchisee training", "Performance reporting"]}];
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
        <aside class="service-slide__aside" aria-label="Services navigation">
          <h3>Contents</h3>
          <nav class="service-slide__nav">${navigation(service.id)}</nav>
          <a class="service-cta" href="mailto:info@eggency.pro?subject=${encodeURIComponent(service.title)}"><span class="service-dots" aria-hidden="true"></span>Get in touch<span class="service-dots" aria-hidden="true"></span></a>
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
