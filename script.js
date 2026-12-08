(() => {
  'use strict';
  const filters = [...document.querySelectorAll('.filter')];
  const rows = [...document.querySelectorAll('.archive-row')];
  const search = document.querySelector('#project-search');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#no-results');
  let category = 'All';
  function update() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const row of rows) {
      const match = (category === 'All' || row.dataset.category === category) && row.dataset.search.includes(query);
      row.hidden = !match;
      if (match) visible++;
    }
    count.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
    empty.hidden = visible !== 0;
  }
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    update();
  }));
  search.addEventListener('input', update);
  document.querySelector('#year').textContent = String(new Date().getFullYear());
  document.querySelector('#contact-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = `Portfolio inquiry from ${data.get('name')}`;
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')}\nEmail: ${data.get('email')}`;
    window.location.href = `mailto:ruhitshah16@cse.pstu.ac.bd?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
