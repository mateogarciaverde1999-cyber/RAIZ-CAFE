# ☕ Café Raíz — Proyecto final Coderhouse

Sitio web estático de 5 páginas para **Café Raíz**, una cafetería de especialidad ficticia en Palermo, Buenos Aires, con una estética **minimal nórdica**: blancos cálidos, grises piedra, tipografía fina y mucho espacio.

🔗 **Sitio desplegado en Vercel:** https://raiz-cafe-kappa.vercel.app/

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: hero, beneficios, productos destacados, el local y llamado a la acción |
| `pages/menu.html` | Menú: tarjetas destacadas y carta con pestañas (Bootstrap Tabs) |
| `pages/nosotros.html` | Historia (línea de tiempo) y equipo |
| `pages/galeria.html` | Carrusel de Bootstrap y galería de imágenes |
| `pages/contacto.html` | Datos de contacto, formulario con validación, mapa y FAQ (Bootstrap Accordion) |

## Tecnologías

- HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`)
- SCSS con arquitectura de partials, compilado con Dart Sass
- Bootstrap 5.3 (navbar responsiva con menú hamburguesa, grilla, tabs, carrusel, accordion)
- AOS (Animate On Scroll) y Animate.css
- Google Fonts: Inter Tight (títulos), Inter (texto) e Instrument Serif (acentos en itálica)

## Estructura

```
├── index.html
├── pages/            → menu, nosotros, galeria, contacto
├── assets/
│   ├── img/          → fotografías (JPG optimizados) y logo SVG
│   └── icons/        → íconos SVG
├── scss/
│   ├── main.scss     → solo @use de los partials
│   ├── abstracts/    → _variables, _mixins, _extends (+ _index con @forward)
│   ├── base/         → _reset, _typography, _animations
│   ├── layout/       → _navbar, _footer, _sections
│   ├── components/   → _buttons, _hero, _marquee, _cards, _forms
│   └── pages/        → _home, _menu, _nosotros, _galeria, _contacto
└── styles/
    └── main.css      → CSS compilado
```

## Requisitos cumplidos

- **SEO:** cada HTML tiene `<title>`, `meta description` y `meta keywords` únicos; todas las imágenes tienen `alt`.
- **SCSS:** variables, nesting, mixins con parámetros (`respond`, `flex`, `grilla`, `boton`, `etiqueta`, `zoom-imagen`, `proporcion`), `@extend` de placeholders (`%imagen-cubrir`, `%titulo-display`, `%linea-superior`, `%reset-lista`, `%boton-base`), `@each`/`@for` y partials. `main.scss` contiene solo `@use`.
- **Responsive:** mobile-first con media queries propias (mixin `respond`), sin scroll horizontal de 320 px a escritorio.
- **Animaciones nativas:** `@keyframes` (`subir`, `revelar-imagen`, `acercar`, `desplazar` para la cinta de texto) y `transition` en navbar, botones, tarjetas, fotos del equipo, galería y acordeón.
- **Animaciones con librería:** AOS en las secciones y Animate.css en los banners de las páginas internas.

## Desarrollo local

```bash
npm install
npm run sass:build   # compila scss/main.scss → styles/main.css
npm run sass:watch   # compila al guardar
```

## Créditos

Fotografías de [Unsplash](https://unsplash.com) (licencia Unsplash, uso libre). Los nombres, precios y datos del local son ficticios.
