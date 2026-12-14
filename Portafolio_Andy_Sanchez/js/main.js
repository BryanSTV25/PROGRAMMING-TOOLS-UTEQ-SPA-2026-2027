/* =====================================================================
   PORTAFOLIO · ANDY PAÚL SÁNCHEZ PILALOA
   main.js — interacciones ligeras y accesibles
   ===================================================================== */

"use strict";

/* ---------------------------------------------------------------------
   1. AÑO DINÁMICO EN EL PIE DE PÁGINA
   --------------------------------------------------------------------- */
function establecerAnioActual() {
  const elementoAnio = document.getElementById("anio-actual");
  if (elementoAnio) {
    elementoAnio.textContent = new Date().getFullYear();
  }
}

/* ---------------------------------------------------------------------
   2. MENÚ MÓVIL (hamburguesa)
   --------------------------------------------------------------------- */
function iniciarMenu() {
  const boton = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (!boton || !nav) return;

  const cerrar = () => {
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-label", "Abrir menú de navegación");
    nav.classList.remove("nav--open");
  };

  boton.addEventListener("click", () => {
    const abierto = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", String(!abierto));
    boton.setAttribute("aria-label", abierto ? "Abrir menú de navegación" : "Cerrar menú de navegación");
    nav.classList.toggle("nav--open", !abierto);
  });

  // Cerrar al elegir un enlace
  nav.querySelectorAll(".nav__link").forEach((enlace) => enlace.addEventListener("click", cerrar));

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("nav--open")) {
      cerrar();
      boton.focus();
    }
  });
}

/* ---------------------------------------------------------------------
   3. ENCABEZADO CON SOMBRA AL HACER SCROLL
   (IntersectionObserver: no escucha cada evento de scroll)
   --------------------------------------------------------------------- */
function iniciarEncabezado() {
  const header = document.getElementById("header");
  const hero = document.getElementById("inicio");
  if (!header || !hero || !("IntersectionObserver" in window)) return;

  const centinela = document.createElement("div");
  centinela.setAttribute("aria-hidden", "true");
  centinela.style.cssText = "position:absolute;top:0;height:1px;width:1px;";
  hero.prepend(centinela);

  new IntersectionObserver(([entrada]) => {
    header.classList.toggle("header--scrolled", !entrada.isIntersecting);
  }).observe(centinela);
}

/* ---------------------------------------------------------------------
   4. ENLACE ACTIVO DEL MENÚ SEGÚN LA SECCIÓN VISIBLE
   --------------------------------------------------------------------- */
function iniciarEnlaceActivo() {
  const enlaces = document.querySelectorAll(".nav__link");
  if (!enlaces.length || !("IntersectionObserver" in window)) return;

  const mapa = new Map();
  enlaces.forEach((enlace) => {
    const seccion = document.querySelector(enlace.getAttribute("href"));
    if (seccion) mapa.set(seccion, enlace);
  });

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      enlaces.forEach((e) => {
        e.classList.remove("nav__link--active");
        e.removeAttribute("aria-current");
      });
      const activo = mapa.get(entrada.target);
      activo.classList.add("nav__link--active");
      activo.setAttribute("aria-current", "location");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  mapa.forEach((_, seccion) => observador.observe(seccion));
}

/* ---------------------------------------------------------------------
   5. ANIMACIÓN DE REVELADO AL HACER SCROLL
   --------------------------------------------------------------------- */
function iniciarRevelado() {
  const elementos = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("reveal--visible"));
    return;
  }

  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("reveal--visible");
        obs.unobserve(entrada.target); // se anima solo una vez
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  elementos.forEach((el, i) => {
    // Pequeño escalonado entre elementos hermanos
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    observador.observe(el);
  });
}

/* ---------------------------------------------------------------------
   6. SLIDER ACCESIBLE
   - Se pausa al pasar el cursor o al enfocar con teclado
   - Botón de pausa (WCAG 2.2.2)
   - No avanza solo si el usuario prefiere movimiento reducido
   - Flechas ← → del teclado
   --------------------------------------------------------------------- */
function iniciarSlider() {
  const slider = document.getElementById("slider");
  if (!slider) return;

  const track = document.getElementById("slider-track");
  const slides = slider.querySelectorAll(".slider__slide");
  const puntos = slider.querySelectorAll(".slider__dot");
  const btnPrev = document.getElementById("slider-prev");
  const btnNext = document.getElementById("slider-next");
  const btnPausa = document.getElementById("slider-pause");

  const INTERVALO = 6000;
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let actual = 0;
  let temporizador = null;
  let pausadoPorUsuario = reducirMovimiento;

  function mostrar(indice) {
    actual = (indice + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const activo = i === actual;
      slide.classList.toggle("slider__slide--active", activo);
      slide.setAttribute("aria-hidden", String(!activo));
      if (activo) slide.removeAttribute("inert"); else slide.setAttribute("inert", "");
    });
    puntos.forEach((punto, i) => {
      const activo = i === actual;
      punto.classList.toggle("slider__dot--active", activo);
      if (activo) punto.setAttribute("aria-current", "true"); else punto.removeAttribute("aria-current");
    });
  }

  function iniciar() {
    if (pausadoPorUsuario || temporizador) return;
    track.setAttribute("aria-live", "off");
    temporizador = setInterval(() => mostrar(actual + 1), INTERVALO);
  }

  function detener() {
    clearInterval(temporizador);
    temporizador = null;
    track.setAttribute("aria-live", "polite"); // anuncia cambios manuales
  }

  function actualizarBotonPausa() {
    const icono = btnPausa.querySelector("i");
    icono.className = pausadoPorUsuario ? "fa-solid fa-play" : "fa-solid fa-pause";
    btnPausa.setAttribute("aria-label", pausadoPorUsuario ? "Reanudar presentación automática" : "Pausar presentación automática");
  }

  btnPrev.addEventListener("click", () => mostrar(actual - 1));
  btnNext.addEventListener("click", () => mostrar(actual + 1));
  puntos.forEach((punto, i) => punto.addEventListener("click", () => mostrar(i)));

  btnPausa.addEventListener("click", () => {
    pausadoPorUsuario = !pausadoPorUsuario;
    actualizarBotonPausa();
    pausadoPorUsuario ? detener() : iniciar();
  });

  slider.addEventListener("mouseenter", detener);
  slider.addEventListener("mouseleave", iniciar);
  slider.addEventListener("focusin", detener);
  slider.addEventListener("focusout", (e) => {
    if (!slider.contains(e.relatedTarget)) iniciar();
  });

  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  });

  // Pausa si la pestaña no está visible (ahorra batería/CPU)
  document.addEventListener("visibilitychange", () => {
    document.hidden ? detener() : iniciar();
  });

  mostrar(0);
  actualizarBotonPausa();
  iniciar();
}

/* ---------------------------------------------------------------------
   7. TAMAÑO DE TEXTO (A− / A / A+) — se recuerda entre visitas
   --------------------------------------------------------------------- */
function iniciarTamanoTexto() {
  const botones = document.querySelectorAll("[data-font]");
  if (!botones.length) return;

  const MIN = 0.9;
  const MAX = 1.4;
  const PASO = 0.1;
  const raiz = document.documentElement;

  let escala = 1;
  try {
    escala = parseFloat(localStorage.getItem("escala-texto")) || 1;
  } catch (e) { /* almacenamiento no disponible */ }

  function aplicar() {
    escala = Math.min(MAX, Math.max(MIN, Math.round(escala * 10) / 10));
    raiz.style.setProperty("--font-scale", escala);
    try { localStorage.setItem("escala-texto", escala); } catch (e) { /* sin almacenamiento */ }
  }

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const accion = boton.dataset.font;
      if (accion === "up") escala += PASO;
      if (accion === "down") escala -= PASO;
      if (accion === "reset") escala = 1;
      aplicar();
    });
  });

  aplicar();
}

/* ---------------------------------------------------------------------
   INICIO
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  establecerAnioActual();
  iniciarMenu();
  iniciarEncabezado();
  iniciarEnlaceActivo();
  iniciarRevelado();
  iniciarSlider();
  iniciarTamanoTexto();
});
