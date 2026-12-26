'use strict';

const menuButton = document.querySelector('.toggle');
const nav = document.querySelector('#navigatie');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
}
menuButton.addEventListener('click', () => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && !event.target.closest('.top')) setMenu(false);
});
matchMedia('(min-width: 960px)').addEventListener('change', () => setMenu(false));

// De belknoppen bovenaan blijven altijd zichtbaar, los van de gekozen vestiging.
const places = document.querySelectorAll('.switch button');
places.forEach(button => {
  button.addEventListener('click', () => {
    places.forEach(place => {
      const current = place === button;
      place.setAttribute('aria-pressed', String(current));
      document.getElementById(place.getAttribute('aria-controls')).hidden = !current;
    });
  });
});

// Laat alleen nog geldige uitzonderingen uit het gepubliceerde rooster zien.
const schedule = document.querySelector('.special');
const calendar = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit'
});
function holidays() {
  const today = calendar.format(new Date());
  schedule.querySelectorAll('[data-end]').forEach(event => {
    event.hidden = event.dataset.end < today;
  });
  schedule.hidden = !schedule.querySelector('[data-end]:not([hidden])');
}
holidays();
document.addEventListener('visibilitychange', holidays);
window.addEventListener('pageshow', holidays);
window.addEventListener('focus', holidays);
