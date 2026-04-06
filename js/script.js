/**
 * MR. PATITAS - INTERACTIVE ENGINE v5.1
 * Motor interactivo optimizado para animaciones y scroll fluido
 */

class AppController {

constructor() {

this.nav = document.querySelector('.header-nav');
this.body = document.body;

this.init();

}

init() {

// Scroll navbar
window.addEventListener('scroll', () => this.handleScroll());

// Detectar toque en pantalla
window.addEventListener('touchstart', (e) => this.processInput(e), { passive: true });

// Limpiar efectos
window.addEventListener('touchend', () => this.clearFeedback());

console.log("🐾 Engine Mr. Patitas cargado correctamente.");

}

handleScroll() {

if (window.scrollY > 80) {

this.nav.classList.add('scrolled');

} else {

this.nav.classList.remove('scrolled');

}

}

processInput(event) {

// Evitar que interfiera con links o botones
if (event.target.closest('a') || event.target.closest('button')) return;

Array.from(event.touches).forEach(touch => {

this.createPaw(touch.pageX, touch.pageY);

});

if (event.touches.length >= 3) {

console.warn("Modo diagnóstico activado (3 dedos detectados).");

}

}

createPaw(x, y) {

const paw = document.createElement('div');

paw.className = 'paw-particle';

paw.innerHTML = '🐾';

paw.style.left = `${x}px`;
paw.style.top = `${y}px`;

const randomRot = Math.floor(Math.random() * 40) - 20;

paw.style.transform = `translate(-50%, -50%) rotate(${randomRot}deg)`;

this.body.appendChild(paw);

// eliminar huella después de la animación
setTimeout(() => {

paw.remove();

}, 900);

}
clearFeedback() {

// espacio para futuras funciones

}

}

// iniciar app
document.addEventListener('DOMContentLoaded', () => {

new AppController();

});