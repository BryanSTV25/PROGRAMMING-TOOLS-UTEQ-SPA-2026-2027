# Portafolio profesional — Iván Andrés Villamarín

Sitio estático bilingüe para presentar el perfil, la formación, los proyectos y las habilidades de Iván Andrés Villamarín. La versión en español es la página principal; también está disponible en inglés.

## Diseño y tecnologías

- Inspiración visual en un perfil de GitHub: navegación por secciones, tarjetas y etiquetas técnicas.
- Ilustración SVG original de cubos de colores, solo decorativa.
- HTML5, CSS3 y JavaScript vanilla; sin frameworks, dependencias de ejecución ni paso de compilación.
- Tema claro/oscuro, diseño responsive, opciones de impresión y correo ensamblado con JavaScript con alternativa accesible `<noscript>`.
- Consideraciones de accesibilidad alineadas con WCAG 2.2 AA.

## Estructura

```text
portafolio_profesional_ivanVillamarin/
├── index.html
├── en/
│   └── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── cube-art.svg
│   └── favicon.svg
├── netlify.toml
└── README.md
```

## Ejecución local

Abre `index.html` directamente en un navegador o ejecuta un servidor estático desde esta carpeta:

```sh
npx serve .
```

La página en inglés está en `en/index.html`.

## Despliegue en Netlify

1. En [Netlify](https://app.netlify.com/), selecciona **Add new site** > **Import from Git** y elige este repositorio.
2. Configura **Base directory** como `portafolio_profesional_ivanVillamarin`.
3. Configura **Publish directory** como `portafolio_profesional_ivanVillamarin` y deja vacío el comando de build.
4. El archivo `netlify.toml` de esta carpeta usa `publish = "."`, relativo al directorio base. Si la interfaz de Netlify resuelve la carpeta base antes de aplicar esta configuración, conserva la publicación desde el directorio raíz de esta carpeta.

## 🔗 Vista en vivo / Live site

URL pendiente de definir: **`<PENDIENTE: https://NOMBRE-DEL-SITIO.netlify.app>`**

- Español: [index.html](./index.html)
- English: [en/index.html](./en/index.html)

## English

### Overview

A bilingual static portfolio presenting Iván Andrés Villamarín's profile, education, projects, and skills. Spanish is the default page; an English version is available.

### Design and technology

- GitHub profile-inspired layout with section navigation, cards, and technical tags.
- Original decorative SVG cube illustration.
- HTML5, CSS3, and vanilla JavaScript; no frameworks, runtime dependencies, or build step.
- Light/dark theme, responsive layout, print styles, and JavaScript-assembled email links with an accessible `<noscript>` fallback.
- Accessibility considerations aligned with WCAG 2.2 AA.

### Local use

Open `index.html` in a browser or run `npx serve .` from this folder. The English page is at `en/index.html`.

### Deploy to Netlify

In [Netlify](https://app.netlify.com/), choose **Add new site** > **Import from Git**, select this repository, and set both **Base directory** and **Publish directory** to `portafolio_profesional_ivanVillamarin`. Leave the build command empty. The `netlify.toml` file in this folder sets `publish = "."` relative to the base directory; if Netlify resolves the base before applying this setting, publish from this folder's root.

### 🔗 Live site

URL pending: **`<PENDIENTE: https://NOMBRE-DEL-SITIO.netlify.app>`**

- Spanish: [index.html](./index.html)
- English: [en/index.html](./en/index.html)

## Accesibilidad / Accessibility

El sitio incluye enlace para saltar al contenido, HTML semántico, foco visible, soporte para teclado, preferencia de movimiento reducido, contraste comprobable en ambos temas y diseño adaptable al zoom.

The site includes a skip link, semantic HTML, visible focus, keyboard support, reduced-motion handling, contrast checks for both themes, and a layout that adapts to zoom.

## Autoría / Author

Iván Andrés Villamarín.
