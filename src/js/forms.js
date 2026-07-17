export const initPlaceholderForms = () => {
  document.querySelectorAll('[data-placeholder-form]').forEach((form) => {
    const error = form.querySelector('[data-form-error]');
    const result = form.querySelector('[data-form-result]');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const required = Array.from(form.querySelectorAll('[required]'));
      const incomplete = required.some((field) => !field.value.trim());
      const email = form.querySelector('input[type="email"]');
      const invalidEmail = email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      const honeypot = data.get('website');
      if (incomplete || invalidEmail || honeypot) {
        if (error) {
          error.textContent = invalidEmail ? 'Enter a valid email address.' : 'Complete the required fields to continue.';
          error.classList.remove('hidden');
        }
        return;
      }
      error?.classList.add('hidden');
      result.textContent = form.dataset.resultMessage;
      result.classList.remove('hidden');
      form.querySelector('button[type="submit"]').disabled = true;
    });
  });
};

export const initResourceSearch = () => {
  const search = document.querySelector('[data-resource-search]');
  const cards = Array.from(document.querySelectorAll('[data-resource-card]'));
  const count = document.querySelector('[data-resource-count]');
  const empty = document.querySelector('[data-resource-empty]');
  if (!search || !cards.length) return;
  const update = () => {
    const term = search.value.trim().toLowerCase();
    const visible = cards.filter((card) => {
      const matches = card.textContent.toLowerCase().includes(term);
      card.classList.toggle('hidden', !matches);
      return matches;
    });
    count.textContent = `${visible.length} placeholder resource${visible.length === 1 ? '' : 's'} shown`;
    empty.classList.toggle('hidden', visible.length !== 0);
  };
  search.addEventListener('input', update);
  update();
};
