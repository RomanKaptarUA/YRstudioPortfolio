// Телефон: решта робіт на головній відкривається кнопкою. Без JavaScript видно всі роботи.
const others = document.querySelector('.others');

// Після повернення з проєкту список залишається відкритим
if (!sessionStorage.getItem('more')) others.classList.add('is-short');

others.querySelector('.more').addEventListener('click', () => {
  others.classList.remove('is-short');
  sessionStorage.setItem('more', '1');
  others.querySelector('h3 a').focus({ preventScroll: true });
});
