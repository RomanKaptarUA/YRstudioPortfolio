// Контакти в кутку: мишею відкриваються наведенням (CSS), а натисканням на телефоні й з клавіатури тут
const contact = document.querySelector('.contact');
const button = contact.querySelector('.contact__button');

function toggle(open) {
  contact.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', open);
}

button.addEventListener('click', () => toggle(!contact.classList.contains('is-open')));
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
