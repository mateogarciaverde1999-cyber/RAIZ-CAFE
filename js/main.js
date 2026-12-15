// ==========================================================
// Café Raíz — interacciones del sitio
// ==========================================================
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Animaciones al hacer scroll (AOS) ----------
  if (window.AOS) {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 80, disable: reduceMotion });
  }

  // ---------- Navbar: se compacta al bajar y se oculta / reaparece ----------
  const cabecera = document.querySelector('.cabecera-sitio');
  const menu = document.getElementById('menuPrincipal');

  if (cabecera) {
    let ultimoY = window.scrollY;

    const actualizarCabecera = () => {
      const y = window.scrollY;
      const menuAbierto = menu && menu.classList.contains('show');

      cabecera.classList.toggle('cabecera-sitio--compacta', y > 40);

      if (!menuAbierto && y > 320 && y > ultimoY + 4) {
        cabecera.classList.add('cabecera-sitio--oculta');
      } else if (y < ultimoY - 4 || y <= 320) {
        cabecera.classList.remove('cabecera-sitio--oculta');
      }

      ultimoY = y;
    };

    window.addEventListener('scroll', actualizarCabecera, { passive: true });

    actualizarCabecera();
  }

  // ---------- Estado del local: abierto / cerrado (hora de Buenos Aires) ----------
  const horarios = {
    0: [9, 21], // domingo
    1: [8, 20],
    2: [8, 20],
    3: [8, 20],
    4: [8, 20],
    5: [8, 20],
    6: [9, 21], // sábado
  };
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  const ahoraEnBuenosAires = () => {
    const partes = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Argentina/Buenos_Aires',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(new Date());
    const valor = (tipo) => partes.find((p) => p.type === tipo).value;
    return { dia: dias[valor('weekday')], hora: Number(valor('hour')) + Number(valor('minute')) / 60 };
  };

  const textoEstado = () => {
    const { dia, hora } = ahoraEnBuenosAires();
    const [abre, cierra] = horarios[dia];

    if (hora >= abre && hora < cierra) {
      return { abierto: true, texto: `Abierto ahora · cierra ${cierra} h` };
    }
    if (hora < abre) {
      return { abierto: false, texto: `Cerrado · abre hoy a las ${abre} h` };
    }
    const manana = horarios[(dia + 1) % 7][0];
    return { abierto: false, texto: `Cerrado · abre mañana a las ${manana} h` };
  };

  const pintarEstado = () => {
    const estado = textoEstado();
    document.querySelectorAll('[data-estado-local]').forEach((el) => {
      el.classList.toggle('estado-local--abierto', estado.abierto);
      el.classList.toggle('estado-local--cerrado', !estado.abierto);
      const texto = el.querySelector('.estado-local__texto');
      if (texto) texto.textContent = estado.texto;
    });
  };

  if (document.querySelector('[data-estado-local]')) {
    pintarEstado();
    setInterval(pintarEstado, 60000);
  }

  // ---------- Transición suave entre páginas ----------
  const esEnlaceInterno = (enlace, evento) => {
    if (evento.defaultPrevented || evento.button !== 0) return false;
    if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return false;
    if (enlace.target && enlace.target !== '_self') return false;
    if (enlace.hasAttribute('download') || enlace.dataset.bsToggle) return false;
    const url = new URL(enlace.href, location.href);
    if (url.origin !== location.origin) return false;
    if (url.pathname === location.pathname && url.hash) return false;
    return true;
  };

  if (!reduceMotion) {
    document.addEventListener('click', (evento) => {
      const enlace = evento.target.closest('a[href]');
      if (!enlace || !esEnlaceInterno(enlace, evento)) return;
      evento.preventDefault();
      document.documentElement.classList.add('saliendo');
      setTimeout(() => { window.location.href = enlace.href; }, 280);
    });

    // Al volver con el botón "atrás" la página puede venir de caché
    window.addEventListener('pageshow', (evento) => {
      if (evento.persisted) document.documentElement.classList.remove('saliendo');
    });
  }

  // ---------- Visor de fotos de la galería (modal de Bootstrap) ----------
  const visor = document.getElementById('visor');

  if (visor && window.bootstrap) {
    const items = [...document.querySelectorAll('.mosaico__item')];
    const imagen = visor.querySelector('.visor__imagen');
    const titulo = visor.querySelector('.visor__titulo');
    const contador = visor.querySelector('.visor__contador');
    const modal = bootstrap.Modal.getOrCreateInstance(visor);
    let actual = 0;

    const mostrar = (indice) => {
      actual = (indice + items.length) % items.length;
      const foto = items[actual].querySelector('img');
      imagen.classList.remove('visor__imagen--visible');
      imagen.src = foto.dataset.grande;
      imagen.alt = foto.alt;
      titulo.textContent = items[actual].querySelector('figcaption').textContent;
      contador.textContent = `${actual + 1} / ${items.length}`;
    };

    imagen.addEventListener('load', () => imagen.classList.add('visor__imagen--visible'));

    items.forEach((item, indice) => {
      const abrir = () => {
        mostrar(indice);
        modal.show();
      };
      item.addEventListener('click', abrir);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          abrir();
        }
      });
    });

    visor.querySelector('.visor__nav--anterior').addEventListener('click', () => mostrar(actual - 1));
    visor.querySelector('.visor__nav--siguiente').addEventListener('click', () => mostrar(actual + 1));

    visor.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') mostrar(actual - 1);
      if (e.key === 'ArrowRight') mostrar(actual + 1);
    });

    // Deslizar con el dedo en celulares
    let inicioX = null;
    visor.addEventListener('touchstart', (e) => { inicioX = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener('touchend', (e) => {
      if (inicioX === null) return;
      const dx = e.changedTouches[0].clientX - inicioX;
      if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
      inicioX = null;
    });
  }

  // ---------- Formulario de contacto con validación de Bootstrap ----------
  const form = document.getElementById('formContacto');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        form.querySelector(':invalid').focus();
        return;
      }
      form.reset();
      form.classList.remove('was-validated');
      document.getElementById('mensajeOk').classList.remove('d-none');
    });
  }
})();
