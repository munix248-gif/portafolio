/* ==========================================================
   Portafolio · Carlos Muñiz
   Interacciones: menú móvil, tema, sección activa, animaciones,
   modales de casos de estudio y validación del formulario.
   ========================================================== */
'use strict';

/* Si configuras Formspree (https://formspree.io), cambia TU_ID en el atributo
   action del formulario. Mientras no lo hagas, el formulario abrirá el
   cliente de correo con el mensaje ya escrito. */
const CORREO_CONTACTO = 'munix248@gmail.com';

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initTheme();
  initActiveSection();
  initReveal();
  initModals();
  initContactForm();
  document.getElementById('year').textContent = new Date().getFullYear();
});

/* ---------- Menú móvil ---------- */
function initMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };

  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', () => setOpen(false));
}

/* ---------- Modo claro / oscuro ---------- */
function initTheme() {
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (media.matches ? 'dark' : 'light');

  const updateLabel = () => {
    btn.setAttribute('aria-label', current() === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  };

  btn.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('tema', next); } catch (e) { /* almacenamiento no disponible */ }
    updateLabel();
  });
  media.addEventListener('change', updateLabel);
  updateLabel();
}

/* ---------- Resaltar la sección visible en el menú ---------- */
function initActiveSection() {
  const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!('IntersectionObserver' in window) || !sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        const active = a.getAttribute('href') === `#${entry.target.id}`;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach((s) => observer.observe(s));
}

/* ---------- Aparición suave al hacer scroll ---------- */
function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  const items = document.querySelectorAll('.section-head, .skill-group, .project, .timeline li, .cert-list li, .contact-form, .contact-links');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });

  items.forEach((el) => { el.classList.add('reveal'); observer.observe(el); });
}

/* ---------- Modales de casos de estudio ---------- */
function initModals() {
  document.querySelectorAll('[data-modal]').forEach((btn) => {
    const dialog = document.getElementById(btn.dataset.modal);
    if (!dialog || typeof dialog.showModal !== 'function') return;
    btn.addEventListener('click', () => {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    });
  });

  document.querySelectorAll('dialog.modal').forEach((dialog) => {
    dialog.querySelector('.modal-close')?.addEventListener('click', () => dialog.close());
    // Cerrar al hacer clic fuera del contenido
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
  });
}

/* ---------- Formulario de contacto ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('button[type="submit"]');
  const mensaje = form.elements.mensaje;
  const contador = document.getElementById('mensaje-count');

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    nombre: (v) => {
      if (!v) return 'Escribe tu nombre.';
      if (v.length < 3) return 'El nombre debe tener al menos 3 caracteres.';
      if (!/^[\p{L} .'-]+$/u.test(v)) return 'El nombre solo puede contener letras y espacios.';
      return '';
    },
    email: (v) => {
      if (!v) return 'Escribe tu correo electrónico.';
      if (!EMAIL_RE.test(v)) return 'Escribe un correo válido, por ejemplo nombre@empresa.com.';
      return '';
    },
    asunto: (v) => (v ? '' : 'Selecciona un asunto.'),
    mensaje: (v) => {
      if (!v) return 'Escribe tu mensaje.';
      if (v.length < 20) return `El mensaje debe tener al menos 20 caracteres (llevas ${v.length}).`;
      if (v.length > 1000) return 'El mensaje no puede superar 1000 caracteres.';
      return '';
    },
  };

  const validateField = (name) => {
    const field = form.elements[name];
    const error = rules[name](field.value.trim());
    field.setAttribute('aria-invalid', error ? 'true' : 'false');
    document.getElementById(`${name}-error`).textContent = error;
    return !error;
  };

  // Validar al salir del campo y corregir mientras se escribe
  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener('blur', () => validateField(name));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(name);
    });
  });

  mensaje.addEventListener('input', () => { contador.textContent = `${mensaje.value.length} / 1000`; });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    const results = Object.keys(rules).map(validateField);
    if (results.includes(false)) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      status.classList.add('err');
      status.textContent = 'Revisa los campos marcados.';
      return;
    }
    if (form.elements._gotcha.value) return; // bot detectado

    const data = new FormData(form);

    // Sin Formspree configurado: abrir el cliente de correo
    if (form.action.includes('TU_ID')) {
      const body = `${data.get('mensaje')}\n\n— ${data.get('nombre')} (${data.get('email')})`;
      window.location.href = `mailto:${CORREO_CONTACTO}?subject=${encodeURIComponent(data.get('asunto'))}&body=${encodeURIComponent(body)}`;
      status.classList.add('ok');
      status.textContent = 'Se abrió tu aplicación de correo con el mensaje listo para enviar.';
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Enviando…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      contador.textContent = '0 / 1000';
      status.classList.add('ok');
      status.textContent = '¡Gracias! Tu mensaje se envió correctamente.';
    } catch (err) {
      status.classList.add('err');
      status.textContent = `No se pudo enviar. Escríbeme directamente a ${CORREO_CONTACTO}.`;
    } finally {
      submit.disabled = false;
      submit.textContent = 'Enviar mensaje';
    }
  });
}
