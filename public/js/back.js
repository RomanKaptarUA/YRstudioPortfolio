// «Назад» повертає туди, звідки прийшли (наприклад, у розділ 3D).
// Якщо сторінку відкрили напряму, посилання веде у вкладку проєкту.
document.querySelector('.back').addEventListener('click', (event) => {
  const sameSite = document.referrer.startsWith(`${location.origin}/`);
  if (!sameSite || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  history.back();
});
