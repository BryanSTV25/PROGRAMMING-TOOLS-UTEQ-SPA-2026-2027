# Portafolio profesional — Iván Andrés Villamarín

Sitio estático bilingüe para presentar el perfil, la formación, los proyectos y las habilidades de Iván Andrés Villamarín. La versión en español es la página principal; también está disponible en inglés.

## Diseño y tecnologías

- Inspiración visual en un perfil de GitHub: navegación por secciones, tarjetas y etiquetas técnicas.
- Ilustración SVG original de cubos de colores, solo decorativa.
- Fondo cósmico SVG decorativo para toda la página: la variante estática se muestra inicialmente y el botón accesible permite activar o pausar la animación. Los archivos portrait encuadran la escena en pantallas verticales. Las estrellas, constelaciones, cubos y partículas se generan en el SVG con la semilla fija `0x5eedc0de`.
- Foto de perfil en WebP de 400 y 800 píxeles, recortada y exportada sin metadatos.
- HTML5, CSS3 y JavaScript vanilla; sin frameworks, dependencias de ejecución ni paso de compilación.
- Tema claro/oscuro, diseño responsive, opciones de impresión y correo ensamblado con JavaScript con alternativa accesible `<noscript>`.
- Consideraciones de accesibilidad alineadas con WCAG 2.2 AA.

## Estructura

```tex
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
│   ├── cosmic-bg.svg
│   ├── cosmic-bg-static.svg
│   ├── cosmic-bg-portrait.svg
│   ├── cosmic-bg-static-portrait.svg
  |-- avatar-400.webp
│   ├── avatar-800.webp
│   ├── favicon.svg
│   ├── og-card.png
│   └── og-card.svg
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

### Despliegue continuo desde Gi

1. En [Netlify](https://app.netlify.com/), selecciona **Add new site** > **Import from Git** y elige el repositorio.
2. Para importar un repositorio de GitHub, Netlify necesita autorización de administrador para acceder/configurar el repositorio. Si no eres propietario o administrador, crea un fork bajo una cuenta u organización que controles y despliega ese fork.
3. Configura **Base directory** como `portafolio_profesional_ivanVillamarin`.
4. Deja **Build command** vacío y establece **Publish directory** en `.`. La ruta es relativa al directorio base.
5. [netlify.toml](./netlify.toml) está en el directorio base del sitio y declara `command = ""` y `publish = "."`; no requiere paso de compilación.

### Despliegue manual (drag and drop)

En Netlify, abre **Deploys** del sitio y usa el área **Deploy manually** para arrastrar y soltar el contenido publicado de `portafolio_profesional_ivanVillamarin` (por ejemplo, `index.html`, `en/`, `css/`, `js/` y `assets/`). No arrastres el repositorio completo ni una carpeta contenedora adicional: `index.html` debe quedar en la raíz del deploy. Esta opción no conecta Git ni ejecuta el build de `netlify.toml`; para publicar actualizaciones, vuelve a cargar el contenido. Configura las cabeceras de seguridad también en los ajustes del sitio de Netlify o mediante un archivo `_headers` en el contenido que subas.

## 🔗 Vista en vivo / Live site

URL pendiente de definir: **https://NOMBRE-DEL-SITIO.netlify.app**

Cuando se defina el nombre del sitio, realiza una única sustitución global de `https://NOMBRE-DEL-SITIO.netlify.app` por la URL real en las páginas HTML y este README. Los bloques de metadatos están marcados `TODO-URL`.

- Español: [index.html](./index.html)
- English: [en/index.html](./en/index.html)

## English

### Overview

A bilingual static portfolio presenting Iván Andrés Villamarín's profile, education, projects, and skills. Spanish is the default page; an English version is available.

### Design and technology

- GitHub profile-inspired layout with section navigation, cards, and technical tags.
- Original decorative SVG cube illustration.
- Decorative cosmic SVG background across the page. The static variant is the default; an accessible button lets visitors activate or pause animation. Portrait variants keep the scene framed on tall screens. Stars, constellations, cubes, and particles are generated in the SVG with the fixed seed `0x5eedc0de`.
- Profile photo in 400 and 800 pixel WebP variants, cropped and exported without metadata.
- HTML5, CSS3, and vanilla JavaScript; no frameworks, runtime dependencies, or build step.
- Light/dark theme, responsive layout, print styles, and JavaScript-assembled email links with an accessible `<noscript>` fallback.
- Accessibility considerations aligned with WCAG 2.2 AA.

### Local use

Open `index.html` in a browser or run `npx serve .` from this folder. The English page is at `en/index.html`.

### Deploy to Netlify

#### Continuous deployment from Gi

1. In [Netlify](https://app.netlify.com/), choose **Add new site** > **Import from Git** and select the repository.
2. Importing a GitHub repository requires administrator authorization to access/configure it. If you do not own or administer the repository, create a fork under an account or organization you control and deploy that fork.
3. Set **Base directory** to `portafolio_profesional_ivanVillamarin`.
4. Leave **Build command** empty and set **Publish directory** to `.` (relative to the base directory).
5. [netlify.toml](./netlify.toml) is inside the site's base directory and declares `command = ""` and `publish = "."`; no build step is needed.

#### Manual deployment (drag and drop)

In the site's **Deploys** page, use **Deploy manually** to drag and drop the published contents of `portafolio_profesional_ivanVillamarin` (for example, `index.html`, `en/`, `css/`, `js/`, and `assets/`). Do not upload the entire repository or an extra parent directory; `index.html` must be at the deployment root. This does not connect Git or run the `netlify.toml` build; upload the content again for future updates. Configure security headers in the Netlify site settings as well, or provide a `_headers` file in the uploaded content.

### 🔗 Live site

URL pending: **https://NOMBRE-DEL-SITIO.netlify.app**

Once the site name is known, perform one global replacement of `https://NOMBRE-DEL-SITIO.netlify.app` with the real URL in both HTML pages and this README. The metadata blocks are marked `TODO-URL`.

- Spanish: [index.html](./index.html)
- English: [en/index.html](./en/index.html)

## Accesibilidad / Accessibility

El sitio incluye enlace para saltar al contenido, HTML semántico, foco visible, soporte para teclado, preferencia de movimiento reducido, contraste comprobable en ambos temas y diseño adaptable al zoom.

The site includes a skip link, semantic HTML, visible focus, keyboard support, reduced-motion handling, contrast checks for both themes, and a layout that adapts to zoom.

## Autoría / Author

Iván Andrés Villamarín.
