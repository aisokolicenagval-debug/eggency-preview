(() => {
  const panel = document.querySelector('.inquiry');
  const form = panel.querySelector('form');
  const status = panel.querySelector('[role=status]');
  const en = document.documentElement.lang === 'en';
  document.querySelectorAll('[data-inquiry]').forEach(button => button.onclick = () => {
    form.elements.format.value = button.dataset.inquiry;
    status.textContent = '';
    panel.showModal();
    form.elements.name.focus();
  });
  panel.querySelector('.inquiry-close').onclick = () => panel.close();
  function draft() {
    const {format, contact, notes} = form.elements;
    return [panel.querySelector('h2').textContent, format.selectedOptions[0].textContent,
      form.elements.name.value, contact.value, notes.value].join('\n');
  }
  form.onsubmit = e => {
    e.preventDefault();
    location.href = 'mailto:info@eggency.pro?subject=' + encodeURIComponent(panel.querySelector('h2').textContent) + '&body=' + encodeURIComponent(draft());
  };
  form.querySelector('[data-copy]').onclick = async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(draft());
      status.textContent = en ? 'Copied. Send your request to info@eggency.pro.' : 'Скопировано. Отправьте заявку на info@eggency.pro.';
    } catch { status.textContent = draft(); }
  };
})();
