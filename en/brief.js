(() => {
  const form = document.querySelector("#briefForm");
  const intro = document.querySelector("#briefIntro");
  const screens = Array.from(document.querySelectorAll(".screen"));
  const statusMessage = document.querySelector("#statusMessage");
  const en = document.documentElement.lang === 'en';
  form.querySelector('.screen-nav--final').after(statusMessage);
  const landingMode = true;
  let currentScreen = 0;

  if (landingMode) {
    form.hidden = false;
    form.classList.add("is-landing");
    screens.forEach((screen) => {
      screen.hidden = false;
      screen.classList.add("is-active");
      screen.setAttribute("aria-hidden", "false");
    });
  }

  const showIntro = () => {
    form.hidden = true;
    intro.hidden = false;
    intro.setAttribute("aria-hidden", "false");
    statusMessage.textContent = "";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    intro.querySelector("h1")?.focus({ preventScroll: true });
  };

  const startBrief = () => {
    if (landingMode) {
      screens[0].scrollIntoView({ behavior: window.eggencyMotion?.matches ? 'instant' : 'smooth', block: "start" });
      return;
    }

    intro.hidden = true;
    intro.setAttribute("aria-hidden", "true");
    form.hidden = false;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    screens[currentScreen].querySelector("h1, h2")?.focus({ preventScroll: true });
  };

  document.querySelectorAll("[data-start-brief]").forEach((button) => {
    button.addEventListener("click", startBrief);
  });

  const clearError = (container) => {
    container.classList.remove("is-invalid");
    container.removeAttribute("aria-invalid");
  };

  const validateScreen = (screen) => {
    let valid = true;
    let firstInvalid = null;

    screen.querySelectorAll(".field").forEach((field) => {
      const control = field.querySelector("input[required], textarea[required]");
      if (!control) return;

      const controlValid = control.checkValidity() && control.value.trim() !== "";
      field.classList.toggle("is-invalid", !controlValid);

      if (!controlValid) {
        field.setAttribute("aria-invalid", "true");
        valid = false;
        firstInvalid ||= control;
      } else {
        clearError(field);
      }
    });

    screen.querySelectorAll("[data-required-group]").forEach((group) => {
      const choices = Array.from(group.querySelectorAll('input[type="radio"], input[type="checkbox"]'));
      const hasChoice = choices.some((choice) => choice.checked);
      const revealedOther = group.querySelector(".other-input:not([hidden])");
      const hasOtherValue = !revealedOther || revealedOther.value.trim() !== "";
      const groupValid = hasChoice && hasOtherValue;

      group.classList.toggle("is-invalid", !groupValid);

      if (!groupValid) {
        group.setAttribute("aria-invalid", "true");
        valid = false;
        firstInvalid ||= revealedOther || choices[0];
      } else {
        clearError(group);
      }
    });

    if (!valid && firstInvalid) {
      statusMessage.textContent = "Please complete the required fields.";
      firstInvalid.focus();
      firstInvalid.scrollIntoView({ block: "center", inline: "nearest" });
    } else {
      statusMessage.textContent = "";
    }

    return valid;
  };

  const showScreen = (index) => {
    if (index < 0 || index >= screens.length || index === currentScreen) return;

    screens.forEach((screen, screenIndex) => {
      const isActive = screenIndex === index;
      screen.hidden = !isActive;
      screen.classList.toggle("is-active", isActive);
      screen.setAttribute("aria-hidden", String(!isActive));
    });

    currentScreen = index;
    statusMessage.textContent = "";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const heading = screens[currentScreen].querySelector("h1, h2, [aria-label]");
    if (heading instanceof HTMLElement) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  };

  form.addEventListener("click", (event) => {
    const startButton = event.target.closest("[data-start]");
    if (startButton) {
      window.scrollTo({ top: 0, left: 0, behavior: window.eggencyMotion?.matches ? 'instant' : 'smooth' });
      return;
    }

    if (landingMode) return;

    const nextButton = event.target.closest("[data-next]");
    const backButton = event.target.closest("[data-back]");

    if (nextButton) {
      const activeScreen = screens[currentScreen];
      if (validateScreen(activeScreen)) showScreen(currentScreen + 1);
    }

    if (backButton) {
      if (currentScreen === 0) showIntro();
      else showScreen(currentScreen - 1);
    }
  });

  form.addEventListener("change", (event) => {
    const control = event.target;
    if (!(control instanceof HTMLInputElement)) return;

    const group = control.closest(".question-group");
    if (group) clearError(group);

    if (control.name === "personal_data_consent") {
      control.closest(".consent")?.classList.remove("is-invalid");
      statusMessage.textContent = "";
    }

    if (control.type === "radio") {
      form.querySelectorAll(`input[type="radio"][name="${CSS.escape(control.name)}"][data-other-toggle]`).forEach((toggle) => {
        const input = document.getElementById(toggle.dataset.otherToggle);
        if (!input) return;
        const shouldShow = toggle.checked;
        input.hidden = !shouldShow;
        input.required = shouldShow;
        if (!shouldShow) input.value = "";
      });
    }

    if (control.type === "checkbox" && control.dataset.otherToggle) {
      const input = document.getElementById(control.dataset.otherToggle);
      if (!input) return;
      input.hidden = !control.checked;
      input.required = control.checked;
      if (!control.checked) input.value = "";
      if (control.checked) input.focus({ preventScroll: true });
    }
  });

  form.addEventListener("input", (event) => {
    const field = event.target.closest(".field");
    const group = event.target.closest(".question-group");
    if (field) clearError(field);
    if (group) clearError(group);
    statusMessage.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const consent = form.querySelector('[name="personal_data_consent"]');
    const consentLabel = consent.closest(".consent");

    for (const screen of screens) {
      if (!validateScreen(screen)) return;
    }
    if (!consent.checked) {
      consentLabel.classList.add("is-invalid");
      statusMessage.textContent = "Please confirm your consent to the processing of your personal data.";
      consent.focus();
      return;
    }

    consentLabel.classList.remove("is-invalid");
    const answers = new Map();
    for (const control of form.querySelectorAll('input,textarea')) {
      if (control.hidden || !control.value.trim()) continue;
      const choice = ['checkbox','radio'].includes(control.type);
      if (choice && !control.checked) continue;
      const field = control.closest('.field,fieldset');
      const label = field?.querySelector('.field__label,legend')?.textContent || control.closest('label')?.textContent || control.name;
      const key = label.replace(/\s+/g,' ').replace(/\s*\*\s*$/, '').trim();
      const value = choice && control.value === 'other' ? control.closest('label').innerText : control.value;
      answers.set(key, [...(answers.get(key) || []), value.trim()]);
    }
    const body = [...answers].map(([key, values]) => key + '\n' + values.join(', ')).join('\n\n');
    const subject = (en ? 'Project brief — ' : 'Бриф — ') + form.elements.company.value.trim();
    const url = 'mailto:info@eggency.pro?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const fits = url.length <= 1900;
    statusMessage.textContent = fits
      ? (en ? 'Your brief is ready. Open a draft and send it to info@eggency.pro.' : 'Бриф готов. Откройте письмо и отправьте его на info@eggency.pro.')
      : (en ? 'Download your brief and attach it to an email to info@eggency.pro.' : 'Скачайте бриф и приложите его к письму на info@eggency.pro.');
    const download = document.createElement('a');
    download.download = 'EGGENCY-brief.txt';
    download.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('\uFEFF' + body);
    download.textContent = en ? 'Save as TXT' : 'Скачать TXT';
    const draft = document.createElement('a');
    draft.textContent = en ? 'Open email draft' : 'Open email draft';
    draft.href = fits ? url : url.split('&body=')[0];
    statusMessage.append(document.createElement('br'), ...(fits ? [draft,download] : [download,draft]));
    statusMessage.scrollIntoView({block:'center'});
  });
})();
