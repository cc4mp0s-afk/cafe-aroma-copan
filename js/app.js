// Este archivo se usa en las 4 páginas. Cada bloque revisa primero
// si su elemento existe, porque no todas las páginas tienen todo.

// =========================================
// 1. MENÚ HAMBURGUESA (móvil)
// =========================================
const btnMenu = document.getElementById('btnMenu');
const nav = document.getElementById('navPrincipal');

btnMenu.addEventListener('click', () => {
  const abierto = nav.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', abierto);
});


// =========================================
// 2. SIDEBAR PLEGABLE (se recuerda con localStorage)
// =========================================
const sidebar = document.querySelector('.sidebar');
const sidebarToogler = document.querySelector('.sidebar_toogler');

if (localStorage.getItem('sidebar') === 'collapsed') {
  sidebar.classList.add('collapsed');
}

sidebarToogler.addEventListener('click', () => {
  const plegado = sidebar.classList.toggle('collapsed');
  localStorage.setItem('sidebar', plegado ? 'collapsed' : 'abierto');
  sidebarToogler.setAttribute('aria-label', plegado ? 'Expandir barra lateral' : 'Plegar barra lateral');
});


// =========================================
// 3. TEMA CLARO / OSCURO (se recuerda con localStorage)
// =========================================
const btnTema = document.getElementById('btnTema');
const iconoTema = btnTema.querySelector('.nav_icon');
const textoTema = btnTema.querySelector('.nav_label');

function aplicarTema(tema) {
  const oscuro = tema === 'oscuro';
  document.body.classList.toggle('oscuro', oscuro);
  iconoTema.textContent = oscuro ? 'light_mode' : 'dark_mode';
  textoTema.textContent = oscuro ? 'Tema claro' : 'Tema oscuro';
  btnTema.setAttribute('aria-label', oscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
}

aplicarTema(localStorage.getItem('tema'));

btnTema.addEventListener('click', () => {
  const nuevoTema = document.body.classList.contains('oscuro') ? 'claro' : 'oscuro';
  localStorage.setItem('tema', nuevoTema);
  aplicarTema(nuevoTema);
});


// =========================================
// 4. FILTRADO DEL MENÚ (solo en menu.html)
// =========================================
const botonesFiltro = document.querySelectorAll('.filtro');
const productos = document.querySelectorAll('.producto');

botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => {
    const filtro = boton.dataset.filtro;

    botonesFiltro.forEach((b) => {
      b.classList.remove('activo');
      b.setAttribute('aria-pressed', false);
    });
    boton.classList.add('activo');
    boton.setAttribute('aria-pressed', true);

    productos.forEach((producto) => {
      const coincide = filtro === 'todos' || producto.dataset.categoria === filtro;
      producto.classList.toggle('oculto', !coincide);
    });
  });
});


// =========================================
// 5. VENTANA MODAL DE LA GALERÍA (solo en galeria.html)
// =========================================
const modal = document.getElementById('modal');

if (modal) {
  const modalImg = document.getElementById('modalImg');
  const modalTexto = document.getElementById('modalTexto');

  document.querySelectorAll('.galeria img').forEach((img) => {
    img.tabIndex = 0; // Permite abrir la imagen con el teclado
    const abrir = () => {
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalTexto.textContent = img.alt;
      modal.showModal(); // <dialog> nativo: también se cierra con Esc
    };
    img.addEventListener('click', abrir);
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') abrir();
    });
  });

  document.getElementById('modalCerrar').addEventListener('click', () => modal.close());

  // Cerrar al hacer clic en el fondo oscuro
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
}


// =========================================
// 6. VALIDACIÓN DEL FORMULARIO (solo en contacto.html)
// =========================================
const form = document.getElementById('formContacto');

if (form) {
  const exito = document.getElementById('exito');

  // Cada campo con su regla: devuelve el mensaje de error o '' si está bien
  const reglas = {
    nombre: (valor) => {
      if (valor === '') return 'El nombre es obligatorio.';
      if (/[0-9]/.test(valor)) return 'El nombre no debe tener números.';
      if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/.test(valor)) return 'El nombre no debe tener caracteres como @#$/.';
      if (valor.length < 3) return 'El nombre debe tener al menos 3 letras.';
      return '';
    },
    correo: (valor) => {
      if (valor === '') return 'El correo es obligatorio.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return 'Escribe un correo válido, por ejemplo: ana@gmail.com';
      return '';
    },
    telefono: (valor) => {
      if (valor === '') return 'El teléfono es obligatorio.';
      if (!/^[0-9]{4}-?[0-9]{4}$/.test(valor)) return 'El teléfono debe tener 8 dígitos, por ejemplo: 9999-9999';
      return '';
    },
    mensaje: (valor) => {
      if (valor === '') return 'El mensaje es obligatorio.';
      if (valor.length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
      return '';
    },
  };

  // Valida un campo, muestra su error y devuelve true si está bien
  function validarCampo(id) {
    const input = document.getElementById(id);
    const spanError = document.getElementById('error-' + id);
    const error = reglas[id](input.value.trim());

    spanError.textContent = error;
    input.classList.toggle('invalido', error !== '');
    input.setAttribute('aria-invalid', error !== '');
    return error === '';
  }

  // Validar mientras el usuario escribe
  Object.keys(reglas).forEach((id) => {
    document.getElementById(id).addEventListener('input', () => validarCampo(id));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    exito.textContent = '';

    // map (no every) para que se muestren TODOS los errores a la vez
    const todoBien = Object.keys(reglas).map(validarCampo).every(Boolean);

    if (todoBien) {
      exito.textContent = '¡Gracias! Te responderemos pronto.';
      form.reset();
    }
  });
}
