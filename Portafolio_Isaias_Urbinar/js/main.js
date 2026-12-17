// Año dinámico
document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil
const toggle = document.querySelector('.nav__toggle'), menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); } });

// Slider accesible (sin autoplay)
(() => {
  const track = document.querySelector('.slider__track'), slides = track.children, dots = document.querySelector('.slider__dots');
  let i = 0;
  [...slides].forEach((_, n) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'slider__dot'; b.setAttribute('aria-label', 'Ir a la diapositiva ' + (n + 1));
    b.addEventListener('click', () => go(n)); dots.appendChild(b);
  });
  function go(n) {
    i = (n + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-100 * i) + '%)';
    [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === i));
  }
  document.querySelector('[data-slider="prev"]').addEventListener('click', () => go(i - 1));
  document.querySelector('[data-slider="next"]').addEventListener('click', () => go(i + 1));
  go(0);
})();
