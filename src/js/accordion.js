export const initAccordion = () => {
  const triggers = Array.from(document.querySelectorAll('[data-accordion-trigger]'));

  triggers.forEach((trigger, index) => {
    const panel = trigger.nextElementSibling;
    const triggerId = `faq-trigger-${index + 1}`;
    const panelId = `faq-panel-${index + 1}`;
    trigger.id = triggerId;
    trigger.setAttribute('aria-controls', panelId);
    panel.id = panelId;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', triggerId);

    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      triggers.forEach((item) => item.setAttribute('aria-expanded', 'false'));
      trigger.setAttribute('aria-expanded', String(!expanded));
    });

    trigger.addEventListener('keydown', (event) => {
      const directions = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (!(event.key in directions)) return;
      event.preventDefault();
      const next = (index + directions[event.key] + triggers.length) % triggers.length;
      triggers[next].focus();
    });
  });
};
