// Кнопка «Обговорити проєкт» відкриває вікно з вибором. Без JavaScript вона веде просто в Telegram.
const dialog = document.querySelector('.discuss');

document.querySelector('.cta').addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  dialog.showModal();
});
dialog.querySelector('.discuss__close').addEventListener('click', () => dialog.close());

// Натискання повз вікно закриває його
dialog.addEventListener('pointerdown', (event) => {
  if (event.target === dialog) dialog.close();
});
