// Наведення на вкладку висуває її проєкти справа, а без наведення вони ховаються.
// Після натискання відкривається сторінка вкладки, де проєкти залишаються на екрані.
const menu = document.querySelector('.menu');
const panels = [...document.querySelectorAll('.panel')];
const pinned = document.querySelector('.panel.is-shown')?.dataset.panel ?? '';
let shown = pinned;
let opening = false;

function show(slug) {
  if (slug === shown || opening) return;
  shown = slug;
  for (const panel of panels) {
    const next = panel.dataset.panel === slug;
    panel.classList.remove('is-pinned');
    if (!next && panel.classList.contains('is-shown')) {
      panel.classList.add('is-leaving');
      Promise.allSettled(panel.getAnimations().map((a) => a.finished)).then(() => {
        panel.classList.remove('is-leaving');
      });
    }
    if (next) panel.classList.remove('is-leaving');
    panel.classList.toggle('is-shown', next);
  }
}

for (const link of menu.querySelectorAll('a')) {
  const { slug } = link.dataset;
  link.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') show(slug);
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) show(slug);
  });
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    show(slug);
    opening = true; // сторінка вже відкривається, проєкти не ховаємо
  });
}
menu.addEventListener('pointerleave', () => show(pinned));
menu.addEventListener('focusout', (event) => {
  if (!menu.contains(event.relatedTarget)) show(pinned);
});
addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  opening = false;
  show(pinned);
});
