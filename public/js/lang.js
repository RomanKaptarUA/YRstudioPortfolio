// Перемикач мови: запам'ятовує вибір на рік і перезавантажує сторінку
document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => {
    document.cookie = `lang=${button.dataset.lang}; path=/; max-age=31536000; SameSite=Lax`;
    location.reload();
  });
});
