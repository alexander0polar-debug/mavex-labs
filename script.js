/* ==========================================================================
   Mavex Labs — Interactividad y Vitrina de App Estrella ESFM Go (Vanilla JS)
   ========================================================================== */

/**
 * CONFIGURACIÓN DE INTEGRACIÓN BACKEND (PENDIENTE)
 * Asigna aquí la URL de tu endpoint (Formspree, API propia o Cloud Function)
 * para activar el envío automático por servidor.
 */
const FORM_ENDPOINT = '';

/**
 * CATÁLOGO DE PRODUCTOS EXTENSIBLE
 * ESFM Go figura como App Estrella; puedes añadir nuevos productos agregando
 * objetos adicionales a este arreglo.
 */
const PRODUCTS_DATA = [
  {
    id: 'esfm-go',
    flagshipLabel: 'App Estrella • Aplicación Educativa Android',
    name: 'ESFM Go',
    status: 'Acceso anticipado — Habilitación directa por contacto',
    icon: 'public/assets/products/esfm-go/icon-esfmgo.png',
    description:
      'Nuestra aplicación estrella diseñada para postulantes a las Escuelas Superiores de Formación de Maestras y Maestros (ESFM) y Unidades Académicas (UA). Integra preparación guiada por áreas oficiales, simulacros cronometrados, laboratorio matemático visual y práctica sin conexión.',
    modules: [
      {
        num: 'MÓDULO 01',
        title: 'Área de Estudio Guiada',
        desc: 'Comprensión Lectora, Razonamiento Lógico con Laboratorio Matemático interactivo, Conocimientos Generales y Habilidades Socioemocionales.'
      },
      {
        num: 'MÓDULO 02',
        title: 'Simulacros de 100 Preguntas',
        desc: 'Evaluaciones cronometradas de 2 horas, 25 preguntas por área, 7 simulacros numerados más examen aleatorio y revisión con sustento didáctico.'
      },
      {
        num: 'MÓDULO 03',
        title: 'Quiz, Flashcards y Minijuegos',
        desc: 'Repaso ágil con retroalimentación inmediata, tarjetas volteables, sopa de letras, cartas de memoria, meta diaria y racha semanal.'
      },
      {
        num: 'MÓDULO 04',
        title: 'Bibliografía y Modo Offline',
        desc: 'Lector integrado con subrayado, marcadores, modo claro/oscuro y funcionamiento completo sin necesidad de conexión a internet.'
      }
    ],
    accessNote:
      'ESFM Go aún no se encuentra publicada en Google Play. Para obtener la aplicación, contáctanos directamente por WhatsApp o mediante el formulario y habilitaremos tu acceso.',
    whatsappText: 'Hola Mavex Labs, deseo solicitar habilitación de acceso para la aplicación ESFM Go.',
    legalLinks: [
      {
        label: 'Política de Privacidad',
        url: 'https://sites.google.com/view/polticadeprivacidadesfmgo/p%C3%A1gina-principal'
      },
      {
        label: 'Términos y Condiciones',
        url: 'https://sites.google.com/view/polticadeprivacidadesfmgo/terminos'
      },
      {
        label: 'Eliminación de Cuenta y Datos',
        url: 'https://sites.google.com/view/polticadeprivacidadesfmgo/eliminar-cuenta'
      }
    ],
    disclaimer:
      'Aviso de independencia institucional: ESFM Go es una aplicación educativa privada e independiente desarrollada por Mavex Labs. No pertenece, no representa ni está afiliada oficialmente al Ministerio de Educación ni a ninguna ESFM o Unidad Académica.',
    tabs: [
      { label: 'Inicio', slide: 0 },
      { label: 'Plan Oficial', slide: 1 },
      { label: 'Estudio', slide: 2 },
      { label: 'Laboratorio', slide: 3 },
      { label: 'Simulacro', slide: 4 },
      { label: 'Quiz', slide: 5 },
      { label: 'Flashcards', slide: 7 },
      { label: 'Minijuegos', slide: 8 }
    ],
    screens: [
      {
        src: 'public/assets/products/esfm-go/screen-inicio.jpg',
        title: 'Panel principal y racha',
        desc: 'Seguimiento del avance global, meta diaria y acceso directo a los módulos.',
        tabSlide: 0
      },
      {
        src: 'public/assets/products/esfm-go/screen-plan-estudio.jpg',
        title: 'Plan de estudio oficial',
        desc: 'Organización clara de los cuatro componentes de evaluación.',
        tabSlide: 1
      },
      {
        src: 'public/assets/products/esfm-go/screen-estudio.jpg',
        title: 'Área de estudio guiada',
        desc: 'Resumen, explicación e idea principal por cada pregunta.',
        tabSlide: 2
      },
      {
        src: 'public/assets/products/esfm-go/screen-laboratorio.jpg',
        title: 'Laboratorio matemático visual',
        desc: 'Resolución paso a paso de series y patrones numéricos.',
        tabSlide: 3
      },
      {
        src: 'public/assets/products/esfm-go/screen-simulacro.jpg',
        title: 'Simulacro cronometrado',
        desc: 'Evaluación de 100 preguntas con temporizador de 2 horas.',
        tabSlide: 4
      },
      {
        src: 'public/assets/products/esfm-go/screen-quiz-correcto.jpg',
        title: 'Sustento didáctico inmediato',
        desc: 'Confirmación instantánea con explicación fundamentada.',
        tabSlide: 5
      },
      {
        src: 'public/assets/products/esfm-go/screen-quiz-feedback.jpg',
        title: 'Retroalimentación educativa',
        desc: 'Corrección inmediata orientada a reforzar el aprendizaje.',
        tabSlide: 5
      },
      {
        src: 'public/assets/products/esfm-go/screen-flashcards.jpg',
        title: 'Flashcards interactivas',
        desc: 'Tarjetas volteables para autoevaluar el dominio de conceptos.',
        tabSlide: 7
      },
      {
        src: 'public/assets/products/esfm-go/screen-sopa-letras.jpg',
        title: 'Sopa de letras temática',
        desc: 'Práctica de vocabulario clave de las lecturas oficiales.',
        tabSlide: 8
      },
      {
        src: 'public/assets/products/esfm-go/screen-cartas.jpg',
        title: 'Cartas volteables',
        desc: 'Minijuego de memoria para fijar conceptos fundamentales.',
        tabSlide: 8
      },
      {
        src: 'public/assets/products/esfm-go/screen-onboarding.jpg',
        title: 'Personalización inicial',
        desc: 'Configuración de perfil y selección de avatar.',
        tabSlide: 0
      }
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initHeroMascotInteraction();
  renderProducts();
  initServiceInquiryButtons();
  initCopyEmail();
  initContactForm();
  initScrollReveal();
});

/* ==================== 1. MODO CLARO / OSCURO ==================== */
function initThemeToggle() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const saved = localStorage.getItem('mavex-clay-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');

  applyTheme(initial);

  toggleBtn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('mavex-clay-theme', next);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    toggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A1821' : '#102D39');
  }
}

/* ==================== 2. MENÚ MÓVIL ACCESIBLE ==================== */
function initMobileNav() {
  const btn = document.getElementById('hamburgerBtn');
  const links = document.getElementById('navLinks');
  const navbar = document.getElementById('navbar');
  if (!btn || !links) return;

  const close = () => {
    btn.classList.remove('open');
    links.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', (e) => {
    if (links.classList.contains('open') && navbar && !navbar.contains(e.target)) close();
  });
}

/* ==================== 3. SCROLL SPY ==================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  const update = () => {
    const pos = window.scrollY + 140;
    sections.forEach((sec) => {
      const id = sec.getAttribute('id');
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ==================== 4. INTERACCIÓN CON LA MASCOTA ==================== */
function initHeroMascotInteraction() {
  const btn = document.getElementById('heroMascotBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.classList.remove('bounce');
    void btn.offsetWidth;
    btn.classList.add('bounce');
  });
}

/* ==================== 5. RENDER VITRINA APP ESTRELLA ESFM GO ==================== */
function renderProducts() {
  const container = document.getElementById('productsContainer');
  if (!container) return;

  PRODUCTS_DATA.forEach((prod) => {
    const card = document.createElement('article');
    card.className = 'clay-card flagship-panel reveal';

    const waUrl = `https://wa.me/59176845895?text=${encodeURIComponent(prod.whatsappText || '')}`;
    const slidesHtml = prod.screens
      .map((s) => `<div class="carousel-slide"><img src="${s.src}" alt="${prod.name} — ${s.title}" loading="lazy"></div>`)
      .join('');

    const tabsHtml = (prod.tabs || [])
      .map((t, i) => `<button type="button" class="module-tab-btn ${i === 0 ? 'active' : ''}" data-slide="${t.slide}">${t.label}</button>`)
      .join('');

    const modulesHtml = (prod.modules || [])
      .map(
        (m) => `
          <div class="esfm-module-card">
            <span class="mono-num">${m.num}</span>
            <h4>${m.title}</h4>
            <p>${m.desc}</p>
          </div>
        `
      )
      .join('');

    const legalHtml = (prod.legalLinks || [])
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)
      .join('');

    card.innerHTML = `
      <div class="flagship-top">
        <div class="product-details">
          <div class="product-header-row">
            <img src="${prod.icon}" alt="Ícono oficial de ${prod.name}" class="product-app-icon" width="78" height="78" loading="lazy">
            <div>
              <div class="product-meta-line">${prod.flagshipLabel}</div>
              <h3 class="product-name">${prod.name}</h3>
              ${prod.status ? `<div class="product-status-line">${prod.status}</div>` : ''}
            </div>
          </div>

          <p class="product-desc">${prod.description}</p>

          <div class="access-card-blue">
            <strong>Solicita tu acceso a ${prod.name}</strong>
            <p>${prod.accessNote}</p>
          </div>

          <div class="product-cta-row">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-clay btn-clay-primary">
              Solicitar acceso por WhatsApp
            </a>
            <button type="button" class="btn-clay btn-clay-secondary request-access-btn" data-subject="Solicitud de acceso a ${prod.name}">
              Solicitar desde formulario
            </button>
          </div>

          ${legalHtml ? `<div class="product-legal-row">${legalHtml}</div>` : ''}
        </div>

        <div class="product-phone-area">
          ${tabsHtml ? `<div class="module-tabs" role="tablist" aria-label="Módulos de ${prod.name}">${tabsHtml}</div>` : ''}
          <div class="phone-carousel-row">
            <button type="button" class="clay-icon-btn prod-prev" aria-label="Captura anterior">‹</button>
            <div class="phone-clay-frame prod-viewport" tabindex="0" aria-label="Capturas reales de ${prod.name}">
              <div class="phone-screen-wrap">
                <div class="carousel-track prod-track">${slidesHtml}</div>
              </div>
            </div>
            <button type="button" class="clay-icon-btn prod-next" aria-label="Captura siguiente">›</button>
          </div>
          <div class="carousel-caption-box" aria-live="polite">
            <strong class="prod-slide-title"></strong>
            <span class="prod-slide-desc"></span>
          </div>
          <div class="carousel-dots prod-dots"></div>
        </div>
      </div>

      ${modulesHtml ? `<div class="esfm-modules-grid">${modulesHtml}</div>` : ''}
      ${prod.disclaimer ? `<p class="product-disclaimer">${prod.disclaimer}</p>` : ''}
    `;

    container.appendChild(card);
    bindProductCarousel(card, prod.screens);
  });

  container.querySelectorAll('.request-access-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillContactSubject(btn.getAttribute('data-subject'));
    });
  });
}

function bindProductCarousel(root, screens) {
  const track = root.querySelector('.prod-track');
  const viewport = root.querySelector('.prod-viewport');
  const prev = root.querySelector('.prod-prev');
  const next = root.querySelector('.prod-next');
  const dotsWrap = root.querySelector('.prod-dots');
  const tabBtns = root.querySelectorAll('.module-tab-btn');
  const titleEl = root.querySelector('.prod-slide-title');
  const descEl = root.querySelector('.prod-slide-desc');

  let current = 0;
  const total = screens.length;

  screens.forEach((s, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', `Pantalla ${idx + 1}: ${s.title}`);
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll('.carousel-dot');

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    titleEl.textContent = `${String(current + 1).padStart(2, '0')}/${String(total).padStart(2, '0')} — ${screens[current].title}`;
    descEl.textContent = screens[current].desc;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    tabBtns.forEach((tb) => {
      tb.classList.toggle('active', Number(tb.getAttribute('data-slide')) === screens[current].tabSlide);
    });
  }

  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));

  tabBtns.forEach((tb) => {
    tb.addEventListener('click', () => goTo(Number(tb.getAttribute('data-slide'))));
  });

  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  let startX = 0;
  viewport.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  viewport.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 36) goTo(diff < 0 ? current + 1 : current - 1);
  });

  goTo(0);
}

/* ==================== 6. SERVICIOS -> PRESELECCIÓN EN CONTACTO ==================== */
function initServiceInquiryButtons() {
  document.querySelectorAll('.service-link-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillContactSubject(btn.getAttribute('data-subject'));
    });
  });
}

function prefillContactSubject(subjectText) {
  const input = document.getElementById('contactSubject');
  const section = document.getElementById('contacto');
  if (input && subjectText) {
    input.value = subjectText;
    input.classList.remove('invalid');
    const err = document.getElementById('errorSubject');
    if (err) err.textContent = '';
  }
  if (section) section.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => input?.focus({ preventScroll: true }), 500);
}

/* ==================== 7. COPIAR CORREO ==================== */
function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const btnText = document.getElementById('copyBtnText');
  const toast = document.getElementById('copyToast');
  const email = 'mavex.technology.labs@gmail.com';
  if (!btn || !toast) return;

  let timer;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      if (btnText) btnText.textContent = 'Copiado';
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (btnText) btnText.textContent = 'Copiar';
        toast.classList.remove('show');
      }, 2600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

/* ==================== 8. FORMULARIO PREPARADO PARA BACKEND ==================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameEl = document.getElementById('contactName');
  const emailEl = document.getElementById('contactEmail');
  const subjectEl = document.getElementById('contactSubject');
  const msgEl = document.getElementById('contactMessage');

  const feedback = document.getElementById('formFeedback');
  const feedbackText = document.getElementById('feedbackText');
  const waBtn = document.getElementById('whatsappSendBtn');
  const mailBtn = document.getElementById('mailtoSendBtn');
  const resetBtn = document.getElementById('resetFormBtn');

  const setErr = (el, id, text) => {
    const target = document.getElementById(id);
    if (target) target.textContent = text;
    el.classList.toggle('invalid', Boolean(text));
  };

  [
    [nameEl, 'errorName'],
    [emailEl, 'errorEmail'],
    [subjectEl, 'errorSubject'],
    [msgEl, 'errorMessage']
  ].forEach(([el, id]) => el?.addEventListener('input', () => setErr(el, id, '')));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const subject = subjectEl.value.trim();
    const message = msgEl.value.trim();

    let ok = true;
    if (name.length < 2) { setErr(nameEl, 'errorName', 'Ingresa tu nombre.'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr(emailEl, 'errorEmail', 'Ingresa un correo electrónico válido.'); ok = false; }
    if (subject.length < 3) { setErr(subjectEl, 'errorSubject', 'Indica un asunto.'); ok = false; }
    if (message.length < 10) { setErr(msgEl, 'errorMessage', 'Escribe un mensaje de al menos 10 caracteres.'); ok = false; }
    if (!ok) return;

    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message })
        });
        if (res.ok) {
          feedbackText.textContent = 'Tu mensaje fue enviado correctamente al servidor de Mavex Labs.';
          feedback.hidden = false;
          return;
        }
      } catch {
        // Fallback a canales directos
      }
    }

    const composed =
      `Hola Mavex Labs,\n\n` +
      `Nombre: ${name}\n` +
      `Correo: ${email}\n` +
      `Asunto: ${subject}\n\n` +
      `Mensaje:\n${message}`;

    waBtn.href = `https://wa.me/59176845895?text=${encodeURIComponent(composed)}`;
    mailBtn.href = `mailto:mavex.technology.labs@gmail.com?subject=${encodeURIComponent('[Mavex Labs] ' + subject)}&body=${encodeURIComponent(composed)}`;

    feedbackText.textContent =
      'El formulario aún no tiene un servidor backend conectado. Selecciona uno de los canales directos de Mavex Labs para enviar tu mensaje ahora mismo:';
    feedback.hidden = false;
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    feedback.hidden = true;
    nameEl.focus();
  });
}

/* ==================== 9. SCROLL REVEAL ==================== */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  els.forEach((el) => obs.observe(el));
}
