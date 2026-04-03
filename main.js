/* =========================================================
   Importadora El Caserito — JavaScript Compartido
   ========================================================= */

'use strict';

// ─── Configuración global ──────────────────────────────────
const WA_NUMBER = '56983731288';
const WA_BASE   = `https://wa.me/${WA_NUMBER}`;

// ─── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initProductGallery();
    initFAQAccordion();
    markActiveNavLink();
});

// ─── Menú mobile ──────────────────────────────────────────
function initMobileMenu() {
    const btn  = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
        const isOpen = menu.classList.contains('open');
        menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(!isOpen));

        const icon = btn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = isOpen ? 'menu' : 'close';
    });

    // Cerrar al hacer click en un link del menú
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
            const icon = btn.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'menu';
        });
    });

    // Cerrar al hacer click fuera
    document.addEventListener('click', (e) => {
        if (!btn.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
            const icon = btn.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'menu';
        }
    });
}

// ─── Galería de imágenes (página producto) ─────────────────
function initProductGallery() {
    const mainImg = document.getElementById('main-product-image');
    const thumbs  = document.querySelectorAll('.product-thumb');
    if (!mainImg || !thumbs.length) return;

    // Marcar el primer thumb como activo
    if (thumbs[0]) thumbs[0].classList.add('active');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const img = thumb.querySelector('img');
            if (!img) return;

            // Actualizar imagen principal
            mainImg.src = img.src;
            mainImg.alt = img.alt;

            // Actualizar estado activo
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });
}

// ─── FAQ Accordion (fallback JS para <details> no soportado) ─
function initFAQAccordion() {
    // Los <details>/<summary> son nativos del navegador.
    // Este bloque solo añade animación adicional si queremos.
    document.querySelectorAll('details').forEach(detail => {
        detail.addEventListener('toggle', () => {
            const icon = detail.querySelector('.expand-icon');
            if (icon) {
                icon.style.transform = detail.open ? 'rotate(180deg)' : '';
            }
        });
    });
}

// ─── Marca el link activo en la nav ───────────────────────
function markActiveNavLink() {
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';

    document.querySelectorAll('nav a[data-page]').forEach(link => {
        const page = link.getAttribute('data-page');
        if (
            (page === 'home'          && (filename === 'index.html' || filename === '')) ||
            (page === 'catalogo'      && filename === 'catalogo.html') ||
            (page === 'como-comprar'  && filename === 'como-comprar.html') ||
            (page === 'contacto'      && filename === 'contacto.html')
        ) {
            link.classList.add('!text-primary', 'font-bold', 'border-b-2', 'border-secondary-fixed');
            link.classList.remove('text-slate-600');
        }
    });
}

// ─── WhatsApp helpers (usados en botones inline) ───────────
function openWhatsApp(mensaje) {
    const url = mensaje
        ? `${WA_BASE}?text=${encodeURIComponent(mensaje)}`
        : WA_BASE;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function consultarProducto(nombre, sku) {
    const msg = `Hola, me interesa el producto "${nombre}" (SKU: ${sku}). ¿Tienen disponibilidad y cuál es el precio mayorista?`;
    openWhatsApp(msg);
}

function cotizarGeneral() {
    const msg = 'Hola, quisiera cotizar productos del catálogo para mi negocio. ¿Podrían ayudarme?';
    openWhatsApp(msg);
}

// Exponer funciones al scope global (para uso desde onclick en HTML)
window.openWhatsApp    = openWhatsApp;
window.consultarProducto = consultarProducto;
window.cotizarGeneral  = cotizarGeneral;
