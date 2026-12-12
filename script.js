/* ==========================================================================
   MAVEX Labs & ESFM Go — Interactividad (Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initScreenshotCarousel();
  initServiceQuoteButtons();
  initCopyEmail();
  initContactForm();
});

/* ==================== 1. MODO CLARO / MODO OSCURO ==================== */
function initThemeToggle() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('mavex-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  applyTheme(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('mavex-theme', next);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    toggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0D1829' : '#18A8F0');
    }
  }
}

/* ==================== 2. MENÚ MÓVIL ACCESIBLE ==================== */
function initMobileNav() {
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const navbar = document.getElementById('navbar');
  if (!hamburger || !navLinks) return;

  const closeMenu = () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Abrir menú de navegación');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') && navbar && !navbar.contains(e.target)) {
      closeMenu();
    }
  });
}

/* ==================== 3. SCROLL SPY EN NAVBAR ==================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-link');

  const onScroll = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==================== 4. APARICIÓN PROGRESIVA AL SCROLL ==================== */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* ==================== 5. CARRUSEL INTERACTIVO DE CAPTURAS ==================== */
function initScreenshotCarousel() {
  const track = document.getElementById('carouselTrack');
  const viewport = document.getElementById('carouselViewport');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsWrap = document.getElementById('carouselDots');
  const tabs = document.querySelectorAll('.showcase-tabs .tab-pill');

  const counterEl = document.getElementById('slideCounter');
  const moduleEl = document.getElementById('slideModuleTag');
  const titleEl = document.getElementById('slideTitle');
  const descEl = document.getElementById('slideDesc');

  if (!track || !viewport || !dotsWrap) return;

  const slidesData = [
    {
      module: 'Inicio y Progreso',
      title: 'Panel Principal y Racha Semanal',
      desc: 'Consulta tu porcentaje de avance global ESFM, controla tu meta diaria y retoma directamente tu última lección.',
      tabSlide: 0
    },
    {
      module: 'Plan Oficial ESFM',
      title: 'Cuatro Componentes de Evaluación',
      desc: 'Organización clara de Comprensión Lectora, Razonamiento Lógico, Conocimientos Generales y Habilidades Socioemocionales.',
      tabSlide: 1
    },
    {
      module: 'Área de Estudio',
      title: 'Estudio Guiado con Sustento',
      desc: 'Cada pregunta presenta resumen, explicación teórica e idea principal para consolidar la comprensión del tema.',
      tabSlide: 2
    },
    {
      module: 'Laboratorio Matemático',
      title: 'Resolución Visual Paso a Paso',
      desc: 'Analiza series, patrones y problemas numéricos observando cada etapa del procedimiento de forma interactiva.',
      tabSlide: 3
    },
    {
      module: 'Simulacros de Examen',
      title: 'Evaluación Cronometrada de 100 Preguntas',
      desc: 'Simulación con temporizador de 2 horas, 25 preguntas por componente y navegación directa entre ítems.',
      tabSlide: 4
    },
    {
      module: 'Quiz Rápido',
      title: 'Verificación Inmediata de Respuestas',
      desc: 'Confirmación instantánea acompañada del fundamento académico que explica por qué la alternativa es correcta.',
      tabSlide: 5
    },
    {
      module: 'Quiz Rápido',
      title: 'Corrección Pedagógica al Instante',
      desc: 'Ante un error, la aplicación indica la respuesta correcta y detalla el razonamiento para reforzar el aprendizaje.',
      tabSlide: 5
    },
    {
      module: 'Flashcards',
      title: 'Tarjetas de Repaso Activo',
      desc: 'Evalúa tu retención volteando cada tarjeta y clasificando tu dominio entre "Falta" o "Bien".',
      tabSlide: 7
    },
    {
      module: 'Minijuegos Educativos',
      title: 'Sopa de Letras Temática',
      desc: 'Refuerza terminología clave de las lecturas oficiales mediante ejercicios breves con pistas integradas.',
      tabSlide: 8
    },
    {
      module: 'Minijuegos Educativos',
      title: 'Cartas Volteables de Memoria',
      desc: 'Actividad de emparejamiento diseñada para afianzar conceptos fundamentales en sesiones cortas.',
      tabSlide: 8
    },
    {
      module: 'Configuración',
      title: 'Personalización de Perfil y Meta',
      desc: 'Registra tu nombre, selecciona tu ESFM o Unidad Académica objetivo y elige el avatar de tu preferencia.',
      tabSlide: 0
    }
  ];

  const total = slidesData.length;
  let current = 0;

  dotsWrap.innerHTML = '';
  slidesData.forEach((item, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', `Ver captura ${idx + 1}: ${item.title}`);
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll('.carousel-dot');

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;

    const data = slidesData[current];
    if (counterEl) counterEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (moduleEl) moduleEl.textContent = data.module;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;

    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', String(i === current));
    });

    tabs.forEach((tab) => {
      const target = Number(tab.getAttribute('data-slide'));
      const isMatch = target === data.tabSlide;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
  }

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = Number(tab.getAttribute('data-slide'));
      goTo(target);
    });
  });

  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(current + 1);
    }
  });

  let startX = 0;
  let isDragging = false;

  viewport.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) {
      goTo(diff < 0 ? current + 1 : current - 1);
    }
  });

  viewport.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    isDragging = true;
  });

  window.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 45) {
      goTo(diff < 0 ? current + 1 : current - 1);
    }
  });

  goTo(0);
}

/* ==================== 6. COTIZAR SERVICIO -> PRESELECCIÓN ==================== */
function initServiceQuoteButtons() {
  const buttons = document.querySelectorAll('.quote-service-btn');
  const serviceSelect = document.getElementById('contactService');
  const contactSection = document.getElementById('contacto');
  if (!serviceSelect || !contactSection) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.getAttribute('data-service');
      if (chosen) {
        serviceSelect.value = chosen;
        serviceSelect.classList.remove('invalid', 'select-pulse');
        const err = document.getElementById('errorService');
        if (err) err.textContent = '';
        void serviceSelect.offsetWidth;
        serviceSelect.classList.add('select-pulse');
      }
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => serviceSelect.focus({ preventScroll: true }), 550);
    });
  });
}

/* ==================== 7. COPIAR CORREO AL PORTAPAPELES ==================== */
function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const btnText = document.getElementById('copyBtnText');
  const toast = document.getElementById('copyToast');
  const email = 'mavex.technology.labs@gmail.com';
  if (!btn || !toast) return;

  let timer;
  btn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      if (btnText) btnText.textContent = 'Copiado';
      toast.classList.add('show');

      clearTimeout(timer);
      timer = setTimeout(() => {
        if (btnText) btnText.textContent = 'Copiar correo';
        toast.classList.remove('show');
      }, 2800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

/* ==================== 8. VALIDACIÓN Y ENVÍO DEL FORMULARIO ==================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const serviceInput = document.getElementById('contactService');
  const messageInput = document.getElementById('contactMessage');

  const feedbackBox = document.getElementById('formFeedback');
  const feedbackText = document.getElementById('feedbackText');
  const mailtoBtn = document.getElementById('mailtoActionBtn');
  const resetBtn = document.getElementById('resetFormBtn');

  const setError = (input, errorId, msg) => {
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = msg;
    input.classList.toggle('invalid', Boolean(msg));
  };

  [
    [nameInput, 'errorName'],
    [emailInput, 'errorEmail'],
    [serviceInput, 'errorService'],
    [messageInput, 'errorMessage']
  ].forEach(([el, errId]) => {
    el?.addEventListener('input', () => setError(el, errId, ''));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const service = serviceInput.value.trim();
    const message = messageInput.value.trim();

    let isValid = true;

    if (name.length < 2) {
      setError(nameInput, 'errorName', 'Ingresa tu nombre completo.');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(emailInput, 'errorEmail', 'Ingresa un correo electrónico válido.');
      isValid = false;
    }

    if (!service) {
      setError(serviceInput, 'errorService', 'Selecciona un servicio o motivo de consulta.');
      isValid = false;
    }

    if (message.length < 10) {
      setError(messageInput, 'errorMessage', 'Escribe un mensaje de al menos 10 caracteres.');
      isValid = false;
    }

    if (!isValid) return;

    const subject = `[MAVEX Labs] ${service} — ${name}`;
    const body =
      `Estimado equipo de MAVEX Labs:\n\n` +
      `Nombre: ${name}\n` +
      `Correo: ${email}\n` +
      `Servicio de interés: ${service}\n\n` +
      `Mensaje:\n${message}\n`;

    const mailtoHref = `mailto:mavex.technology.labs@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (mailtoBtn) mailtoBtn.setAttribute('href', mailtoHref);
    if (feedbackText) {
      feedbackText.textContent = `Tu solicitud sobre "${service}" está lista para enviarse a mavex.technology.labs@gmail.com.`;
    }
    if (feedbackBox) {
      feedbackBox.hidden = false;
      feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    if (feedbackBox) feedbackBox.hidden = true;
    nameInput?.focus();
  });
}
