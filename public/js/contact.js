// Контакти в кутку: мишею відкриваються наведенням (CSS), а натисканням на телефоні й з клавіатури тут
const contact = document.querySelector('.contact');
const button = contact.querySelector('.contact__button');

function toggle(open) {
  contact.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', open);
}

button.addEventListener('click', () => toggle(!contact.classList.contains('is-open')));
// Напис унизу сторінки відкриває ту саму панель. На телефоні вона вгорі, тому прокручуємо туди
document.querySelector('.reach button').addEventListener('click', () => {
  toggle(true);
  button.focus({ preventScroll: true });
  if (getComputedStyle(contact).position === 'absolute') {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  }
});
document.addEventListener('pointerdown', (event) => {
  if (!contact.contains(event.target)) toggle(false);
});
contact.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !contact.contains(event.relatedTarget)) toggle(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !contact.classList.contains('is-open')) return;
  toggle(false);
  button.focus();
});
