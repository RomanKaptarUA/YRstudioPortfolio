// Перемикач мови: вибір зберігається на рік і важливіший за країну та мову браузера
document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => {
    document.cookie = `language=${button.dataset.lang}; path=/; max-age=31536000; SameSite=Lax`;
    location.reload();
  });
});
