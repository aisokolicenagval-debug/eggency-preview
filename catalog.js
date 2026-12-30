const cards = [...document.querySelectorAll('.project-card')];
const more = document.querySelector('#load-more');
const filters = document.querySelector('.filters');
const toggle = filters.querySelector('.filters-toggle');
const mobile = matchMedia('(max-width: 700px)');
const active = { industry: 'all', service: 'all' };
let limit = 2;

function render() {
  let matches = 0;
  cards.forEach(card => {
    const visible = (active.industry === 'all' || card.dataset.industries.split(' ').includes(active.industry))
      && (active.service === 'all' || card.dataset.services.split(' ').includes(active.service));
    card.hidden = !visible;
    card.classList.toggle('mobile-hidden', visible && matches >= limit);
    if (visible) matches++;
  });
  document.querySelector('#empty-state').hidden = matches > 0;
  more.hidden = !mobile.matches || matches <= limit;
  history.replaceState({ active, limit }, '');
}
if (history.state?.active) {
  Object.assign(active, history.state.active);
  limit = history.state.limit;
}
filters.querySelectorAll('[data-filter-group]').forEach(group => {
  const name = group.dataset.filterGroup;
  function paint() {
    group.querySelectorAll('button').forEach(button => {
      const current = active[name] === button.dataset.filter;
      button.classList.toggle('active', current);
      button.setAttribute('aria-pressed', String(current));
    });
  }
  group.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    active[name] = button.dataset.filter;
    limit = 2;
    paint();
    render();
  });
  paint();
});
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(!filters.classList.toggle('collapsed')));
});
more.addEventListener('click', () => {
  limit += 4;
  render();
});
function layout() {
  if (mobile.matches) {
    filters.classList.remove('collapsed');
    toggle.setAttribute('aria-expanded', 'true');
  }
  filters.querySelectorAll('details').forEach(item => { item.open = !mobile.matches; });
  render();
}
mobile.addEventListener('change', layout);
layout();
