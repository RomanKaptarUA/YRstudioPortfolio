// Перемикач мови: вибір діє до закриття браузера, далі знову англійська
document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => {
    document.cookie = `language=${button.dataset.lang}; path=/; SameSite=Lax`;
    location.reload();
  });
});
