// Este código agrega un evento a los botones para mostrar una alerta de qué el producto fue agregado al carrito
//Solo es la alerta no agrega nada al carrito. Simuliación básicamente.
// Botón agregar al carrito
const botones = document.querySelectorAll('.btn2');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    alert('Herramienta agregada al carrito');
  });
});

// Botón de música
const botonMusica = document.getElementById('pone-la-musica');
const audio = document.getElementById('audio');

if (botonMusica && audio) {
    botonMusica.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            botonMusica.textContent = '⏸';
        } else {
            audio.pause();
            botonMusica.textContent = '▶';
        }
    });
}

// Modal ayuda
const ayudaBtn = document.getElementById('ayudaBtn');
const modal = document.getElementById('modalAyuda');
const cerrarModal = document.getElementById('cerrarModal');

if (ayudaBtn && modal) {
    ayudaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'flex';
    });
}

if (cerrarModal && modal) {
    cerrarModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// Menú hamburguesa
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
}

// Submenú categorías en móvil
const categoriaToggle = document.querySelector('.categoria-toggle');
const submenu = document.querySelector('.submenu-categorias');

if (categoriaToggle && submenu) {
    categoriaToggle.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            e.preventDefault();
            submenu.classList.toggle('active');
        }
    });
}