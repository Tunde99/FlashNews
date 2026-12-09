const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }));
}

const dateTarget = document.querySelector('#today-date');
if (dateTarget) dateTarget.textContent = new Intl.DateTimeFormat('en-NG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
const yearTarget = document.querySelector('#year');
if (yearTarget) yearTarget.textContent = new Date().getFullYear();

const grid = document.querySelector('#article-grid');
if (grid) {
  const cards = [...grid.querySelectorAll('.article-card')];
  const search = document.querySelector('#story-search');
  const chips = [...document.querySelectorAll('[data-filter]')];
  const count = document.querySelector('.results-count');
  const empty = document.querySelector('.empty-state');
  let category = 'all';
  function filterStories() {
    const query = search.value.trim().toLocaleLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const matches = (category === 'all' || card.dataset.category === category) && (!query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase().includes(query));
      card.hidden = !matches;
      if (matches) shown++;
    });
    count.textContent = `${shown} ${shown === 1 ? 'story' : 'stories'}`;
    empty.hidden = shown > 0;
  }
  chips.forEach(chip => chip.addEventListener('click', () => {
    category = chip.dataset.filter;
    chips.forEach(item => { const active = item === chip; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    filterStories();
  }));
  search.addEventListener('input', filterStories);
  filterStories();
}

const newsletter = document.querySelector('#newsletter-form');
if (newsletter) newsletter.addEventListener('submit', event => {
  event.preventDefault();
  newsletter.querySelector('.form-message').textContent = 'Thanks for your interest. Newsletter sign-up is a demo and is not connected to a mailing list yet.';
  newsletter.reset();
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const subject = encodeURIComponent(`[FlashNews.ng] ${fields.get('topic')}`);
  const body = encodeURIComponent(`From: ${fields.get('name')} (${fields.get('email')})\n\n${fields.get('message')}`);
  window.location.href = `mailto:hello@flashnews.ng?subject=${subject}&body=${body}`;
});
