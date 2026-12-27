// М'яке світло, що йде за курсором
const light = document.querySelector('.backdrop__cursor');
const mouse = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
let frame = 0;

addEventListener('pointermove', (event) => {
  if (!mouse.matches || event.pointerType !== 'mouse' || frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    light.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    light.style.opacity = 1;
  });
});
document.documentElement.addEventListener('pointerleave', () => { light.style.opacity = 0; });
