# ☕ Café Raíz — Proyecto final Coderhouse

Sitio web estático de 5 páginas para **Café Raíz**, una cafetería de especialidad ficticia en Palermo, Buenos Aires, con una estética **minimal nórdica**: blancos cálidos, grises piedra, tipografía fina y mucho espacio.

🔗 **Sitio desplegado en Vercel:** https://raiz-cafe-kappa.vercel.app/

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: hero, beneficios, productos destacados, el local y llamado a la acción |
| `pages/menu.html` | Menú: tarjetas destacadas y carta con pestañas (Bootstrap Tabs) |
| `pages/nosotros.html` | Historia (línea de tiempo) y equipo |
| `pages/galeria.html` | Mosaico de fotos con visor ampliado (Bootstrap Modal) y carrusel |
| `pages/contacto.html` | Datos de contacto, formulario con validación, mapa y FAQ (Bootstrap Accordion) |

## Tecnologías

- HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`)
- SCSS con arquitectura de partials, compilado con Dart Sass
- Bootstrap 5.3 (navbar responsiva con menú hamburguesa, grilla, tabs, carrusel, accordion)
- AOS (Animate On Scroll) y Animate.css
- JavaScript propio (`js/main.js`) para las interacciones
- Google Fonts: Inter Tight (títulos), Inter (texto) e Instrument Serif (acentos en itálica)

## Estructura

```
├── index.html
├── 404.html          → página de error con el mismo diseño (extra, no forma parte de las 5)
├── sitemap.xml / robots.txt
├── pages/            → menu, nosotros, galeria, contacto
├── assets/
│   ├── img/          → fotos en WebP (480/960/1600 px), imagen para compartir y logo SVG
│   └── icons/        → íconos SVG
├── scss/
│   ├── main.scss     → solo @use de los partials
│   ├── abstracts/    → _variables, _mixins, _extends (+ _index con @forward)
│   ├── base/         → _reset, _typography, _animations, _accesibilidad
│   ├── layout/       → _navbar, _footer, _sections
│   ├── components/   → _buttons, _hero, _marquee, _cards, _forms, _estado, _visor
│   └── pages/        → _home, _menu, _nosotros, _galeria, _contacto, _error
├── styles/
│   └── main.css      → CSS compilado
└── js/
    └── main.js       → interacciones del sitio
```

## Requisitos cumplidos

- **SEO:** cada HTML tiene `<title>`, `meta description` y `meta keywords` únicos; todas las imágenes tienen `alt`.
- **SCSS:** variables, nesting, mixins con parámetros (`respond`, `flex`, `grilla`, `boton`, `etiqueta`, `zoom-imagen`, `proporcion`), `@extend` de placeholders (`%imagen-cubrir`, `%titulo-display`, `%linea-superior`, `%reset-lista`, `%boton-base`), `@each`/`@for` y partials. `main.scss` contiene solo `@use`.
- **Responsive:** mobile-first con media queries propias (mixin `respond`), sin scroll horizontal de 320 px a escritorio.
- **Animaciones nativas:** `@keyframes` (`subir`, `revelar-imagen`, `acercar`, `desplazar` para la cinta de texto) y `transition` en navbar, botones, tarjetas, fotos del equipo, galería y acordeón.
- **Animaciones con librería:** AOS en las secciones y Animate.css en los banners de las páginas internas.

## Extras

- **Navbar inteligente:** se compacta al bajar, se oculta al hacer scroll hacia abajo y reaparece al subir.
- **Abierto / Cerrado en vivo:** calcula el estado del local con la hora de Buenos Aires.
- **Visor de fotos:** la galería se abre en un modal con flechas, teclado (← →, Esc) y gesto de deslizar en celulares.
- **Transición entre páginas:** fundido suave al navegar (se desactiva si el sistema pide reducir movimiento).
- **Rendimiento:** imágenes WebP con `srcset`/`sizes`, así cada dispositivo descarga solo el tamaño que necesita; carga diferida (`loading="lazy"`) y medidas fijas para evitar saltos de diseño.
- **SEO y compartir:** Open Graph y Twitter Card (vista previa al compartir el link), URL canónica, datos estructurados schema.org (`CafeOrCoffeeShop`), `sitemap.xml` y `robots.txt`.
- **Accesibilidad:** enlace "Saltar al contenido", foco visible, textos alternativos y respeto por `prefers-reduced-motion`.

## Desarrollo local

```bash
npm install
npm run sass:build   # compila scss/main.scss → styles/main.css
npm run sass:watch   # compila al guardar
```

## Créditos

Fotografías de [Unsplash](https://unsplash.com) (licencia Unsplash, uso libre). Los nombres, precios y datos del local son ficticios.
