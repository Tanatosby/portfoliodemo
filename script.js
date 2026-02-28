(function () {
  'use strict';

  // ----- Idiomas -----
  var TRANSLATIONS = {
    es: {
      nav: { inicio: 'Inicio', sobre: 'Sobre mí', habilidades: 'Habilidades', experiencia: 'Experiencia', proyectos: 'Proyectos', contacto: 'Contacto' },
      hero: {
        subtitle: 'Python Developer | Software Engineer',
        location: 'Perú – Open to Remote',
        summary: 'Desarrollador Python con sólida formación en ingeniería y experiencia en desarrollo de software, análisis de datos y docencia universitaria. Especializado en Python, SQL, JavaScript y tecnologías web.',
        contactar: 'Contactar'
      },
      about: {
        title: 'Sobre mí',
        text: 'Ingeniero con experiencia liderando equipos de software y coordinando proyectos de punta a punta. He trabajado como CTO, profesor de programación y fundador de proyectos tecnológicos. Enfoque en algoritmos, resolución de problemas y fundamentos de IA, con gran capacidad de aprendizaje y adaptación en entornos profesionales y remotos.',
        li1: 'Ingeniería Mecánico-Eléctrica, Universidad de Piura',
        li2: 'Maestría en Ingeniería de Software (en curso)',
        li3: 'Maestría en Sistemas Electrónicos (en curso)',
        li4: 'Inglés: Intermedio–Avanzado (lectura y comunicación técnica)'
      },
      skills: {
        title: 'Habilidades técnicas',
        s1_title: 'Lenguajes', s1_text: 'Python, SQL, JavaScript, C# (básico)',
        s2_title: 'Web', s2_text: 'HTML, CSS',
        s3_title: 'Software y datos', s3_text: 'Desarrollo de software, análisis de datos, algoritmos, resolución de problemas',
        s4_title: 'IA y analítica', s4_text: 'Fundamentos de Machine Learning, LSTM (nivel académico)',
        s5_title: 'Herramientas', s5_text: 'Git, AWS (básico), sistemas ERP (Banner – nivel funcional)',
        btn_show: 'Ver resumen', btn_hide: 'Ver todas las habilidades'
      },
      exp: {
        title: 'Experiencia profesional',
        j1_title: 'Profesor de Ciencias de la Computación / Programación',
        j1_place: 'Universidad de Piura – Perú', j1_date: 'Marzo 2022 – Diciembre 2024',
        j1_li1: 'Enseñanza de Python, SQL, JavaScript, HTML y CSS a estudiantes de pregrado',
        j1_li2: 'Diseño de ejercicios, tareas y proyectos prácticos',
        j1_li3: 'Mentoría en fundamentos de desarrollo de software',
        j2_title: 'CTO / Software Team Lead',
        j2_place: 'TEDI Perú', j2_date: 'Enero 2020 – Junio 2022',
        j2_li1: 'Liderazgo de equipos de desarrollo de software',
        j2_li2: 'Arquitectura de sistemas y decisiones técnicas',
        j2_li3: 'Coordinación de desarrolladores, plazos y entregas',
        j3_title: 'Fundador / Líder de Proyectos de Software',
        j3_place: 'Artify Perú', j3_date: 'Febrero 2021 – Octubre 2023',
        j3_li1: 'Desarrollo de soluciones basadas en software',
        j3_li2: 'Python y SQL para lógica backend y datos',
        j3_li3: 'Coordinación y entrega de proyectos de punta a punta',
        btn_expand: 'Expandir / contraer experiencia', btn_expand_only: 'Expandir experiencia', btn_collapse: 'Contraer experiencia'
      },
      proj: {
        title: 'Proyectos recientes',
        p1_title: 'Plataforma de ejercicios de programación',
        p1_desc: 'Material y ejercicios para la enseñanza de Python, SQL y JavaScript en la Universidad de Piura. Incluye proyectos prácticos y guías de algoritmos.',
        p1_tech: 'Python, SQL, JavaScript, HTML/CSS',
        p2_title: 'Arquitectura y mejora de plataforma',
        p2_desc: 'Liderazgo técnico en TEDI Perú: definición de arquitectura, mejoras de rendimiento y coordinación de equipos para resultados de negocio.',
        p2_tech: 'Arquitectura de software, liderazgo técnico',
        p3_title: 'Soluciones software end-to-end',
        p3_desc: 'Desarrollo de soluciones con Python y SQL en Artify Perú: backend, manejo de datos y coordinación con clientes y equipos en entornos remotos.',
        p3_tech: 'Python, SQL, coordinación de proyectos',
        vermas: 'Ver más'
      },
      contact: { title: 'Contacto', copy_email: 'Copiar email' },
      footer: { text: 'Hecho con HTML, CSS y JavaScript.' },
      modal: { close: 'Cerrar', period: 'Período' },
      toast: { copied: 'Email copiado al portapapeles' },
      lang: { switchToEn: 'Switch to English', switchToEs: 'Cambiar a español', en: 'EN', es: 'ES' },
      theme: { toLight: 'Cambiar a modo claro', toDark: 'Cambiar a modo oscuro' },
      aria: { menuOpen: 'Abrir menú', menuClose: 'Cerrar menú' }
    },
    en: {
      nav: { inicio: 'Home', sobre: 'About', habilidades: 'Skills', experiencia: 'Experience', proyectos: 'Projects', contacto: 'Contact' },
      hero: {
        subtitle: 'Python Developer | Software Engineer',
        location: 'Peru – Open to Remote',
        summary: 'Python Developer focused on software, data, and AI, with an engineering background and experience in application development, data analysis, and university teaching. Specialized in Python, SQL, JavaScript, and technologies for ML and web.',
        contactar: 'Contact'
      },
      about: {
        title: 'About me',
        text: 'Engineer with experience leading software teams and coordinating end-to-end projects. I have worked as CTO, programming instructor, and founder of tech projects. Focus on algorithms, problem-solving, and AI fundamentals, with strong learning ability and adaptation in professional and remote environments.',
        li1: 'Bachelor’s degree in Mechanical-Electrical Engineering, Universidad de Piura',
        li2: 'Master’s studies in Software Engineering (in progress)',
        li3: 'Master’s studies in Electronic Systems (in progress)',
        li4: 'English: Intermediate–Advanced (technical reading and communication)'
      },
      skills: {
        title: 'Technical skills',
        s1_title: 'Languages', s1_text: 'Python, SQL, JavaScript, C# (basic)',
        s2_title: 'Web', s2_text: 'HTML, CSS',
        s3_title: 'Software & data', s3_text: 'Software development, data analysis, algorithms, problem solving',
        s4_title: 'AI & analytics', s4_text: 'Machine Learning fundamentals, LSTM (academic level)',
        s5_title: 'Tools', s5_text: 'Git, AWS (basic), ERP systems (Banner – functional level)',
        btn_show: 'View summary', btn_hide: 'View all skills'
      },
      exp: {
        title: 'Professional experience',
        j1_title: 'Professor of Computer Science / Programming',
        j1_place: 'Universidad de Piura – Peru', j1_date: 'March 2022 – December 2024',
        j1_li1: 'Taught Python, SQL, JavaScript, HTML and CSS to undergraduate students',
        j1_li2: 'Designed programming exercises, assignments and practical projects',
        j1_li3: 'Mentored students in software development fundamentals',
        j2_title: 'CTO / Software Team Lead',
        j2_place: 'TEDI Peru', j2_date: 'January 2020 – June 2022',
        j2_li1: 'Led software development teams',
        j2_li2: 'Defined system architecture and technical decisions',
        j2_li3: 'Coordinated developers, timelines and deliverables',
        j3_title: 'Founder / Software Projects Lead',
        j3_place: 'Artify Peru', j3_date: 'February 2021 – October 2023',
        j3_li1: 'Led development of software-based solutions',
        j3_li2: 'Worked with Python and SQL for backend logic and data handling',
        j3_li3: 'Managed end-to-end project coordination and delivery',
        btn_expand: 'Expand / collapse experience', btn_expand_only: 'Expand experience', btn_collapse: 'Collapse experience'
      },
      proj: {
        title: 'Recent projects',
        p1_title: 'Programming exercises platform',
        p1_desc: 'Materials and exercises for teaching Python, SQL and JavaScript at Universidad de Piura. Includes practical projects and algorithm guides.',
        p1_tech: 'Python, SQL, JavaScript, HTML/CSS',
        p2_title: 'Platform architecture and improvement',
        p2_desc: 'Technical leadership at TEDI Peru: architecture definition, performance improvements and team coordination for business outcomes.',
        p2_tech: 'Software architecture, technical leadership',
        p3_title: 'End-to-end software solutions',
        p3_desc: 'Development of solutions with Python and SQL at Artify Peru: backend, data handling and coordination with clients and teams in remote environments.',
        p3_tech: 'Python, SQL, project coordination',
        vermas: 'View more'
      },
      contact: { title: 'Contact', copy_email: 'Copy email' },
      footer: { text: 'Made with HTML, CSS and JavaScript.' },
      modal: { close: 'Close', period: 'Period' },
      toast: { copied: 'Email copied to clipboard' },
      lang: { switchToEn: 'Switch to English', switchToEs: 'Switch to Spanish', en: 'EN', es: 'ES' },
      theme: { toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
      aria: { menuOpen: 'Open menu', menuClose: 'Close menu' }
    }
  };

  var currentLang = (function () {
    try {
      var saved = localStorage.getItem('portfolioLang');
      return saved === 'en' || saved === 'es' ? saved : 'es';
    } catch (e) {
      return 'es';
    }
  })();

  function getTranslation(key) {
    var parts = key.split('.');
    var o = TRANSLATIONS[currentLang];
    for (var i = 0; i < parts.length; i++) {
      o = o && o[parts[i]];
    }
    return o != null ? String(o) : '';
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('portfolioLang', currentLang); } catch (e) {}

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var t = getTranslation(key);
      if (t) el.textContent = t;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var t = getTranslation(key);
      if (t) el.setAttribute('aria-label', t);
    });

    var langBtn = document.getElementById('langBtn');
    if (langBtn) {
      langBtn.textContent = currentLang === 'es' ? 'EN' : 'ES';
      langBtn.setAttribute('aria-label', currentLang === 'es' ? TRANSLATIONS.es.lang.switchToEn : TRANSLATIONS.en.lang.switchToEs);
      langBtn.setAttribute('title', currentLang === 'es' ? 'English' : 'Español');
    }

    var navToggle = document.getElementById('navToggle');
    if (navToggle) {
      var menuKey = document.querySelector('.nav-links.is-open') ? 'aria.menuClose' : 'aria.menuOpen';
      navToggle.setAttribute('aria-label', getTranslation(menuKey));
    }

    var btnToggleSkills = document.getElementById('btnToggleSkills');
    var skillsGrid = document.querySelector('.skills-grid');
    if (btnToggleSkills && skillsGrid) {
      btnToggleSkills.textContent = skillsGrid.classList.contains('is-collapsed') ? getTranslation('skills.btn_hide') : getTranslation('skills.btn_show');
    }
    var btnExpandTimeline = document.getElementById('btnExpandTimeline');
    var timeline = document.querySelector('.timeline');
    if (btnExpandTimeline && timeline) {
      btnExpandTimeline.textContent = timeline.classList.contains('is-collapsed') ? getTranslation('exp.btn_expand_only') : getTranslation('exp.btn_collapse');
    }

    var themeLabel = document.querySelector('.theme-toggle');
    if (themeLabel) {
      var isLight = document.documentElement.getAttribute('data-theme') === 'light';
      themeLabel.setAttribute('aria-label', isLight ? getTranslation('theme.toDark') : getTranslation('theme.toLight'));
    }
  }

  var langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      currentLang = currentLang === 'es' ? 'en' : 'es';
      applyLanguage();
    });
  }

  // ----- Tema claro/oscuro (toggle sol/luna) -----
  var THEME_KEY = 'portfolioTheme';
  var themeCheck = document.getElementById('themeCheck');
  var themeToggleLabel = document.querySelector('.theme-toggle');

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch (e) {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : '');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    if (themeCheck) {
      themeCheck.checked = theme === 'light';
    }
    if (themeToggleLabel) {
      themeToggleLabel.setAttribute('aria-label', theme === 'light' ? getTranslation('theme.toDark') : getTranslation('theme.toLight'));
    }
  }

  if (themeCheck) {
    var initialTheme = getSavedTheme();
    applyTheme(initialTheme);

    themeCheck.addEventListener('change', function () {
      var next = themeCheck.checked ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // ----- Año actual en el footer -----
  var yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- Menú móvil (toggle) -----
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-label', navLinks.classList.contains('is-open') ? getTranslation('aria.menuClose') : getTranslation('aria.menuOpen'));
    });

    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
      });
    });
  }

  // ----- Botón "Ver resumen" en habilidades -----
  var btnToggleSkills = document.getElementById('btnToggleSkills');
  var skillsGrid = document.querySelector('.skills-grid');

  if (btnToggleSkills && skillsGrid) {
    btnToggleSkills.addEventListener('click', function () {
      skillsGrid.classList.toggle('is-collapsed');
      btnToggleSkills.textContent = skillsGrid.classList.contains('is-collapsed')
        ? getTranslation('skills.btn_hide')
        : getTranslation('skills.btn_show');
    });
    skillsGrid.classList.add('is-collapsed');
  }

  // ----- Botón "Expandir / contraer" experiencia -----
  var btnExpandTimeline = document.getElementById('btnExpandTimeline');
  var timeline = document.querySelector('.timeline');

  if (btnExpandTimeline && timeline) {
    btnExpandTimeline.addEventListener('click', function () {
      timeline.classList.toggle('is-collapsed');
      btnExpandTimeline.textContent = timeline.classList.contains('is-collapsed')
        ? getTranslation('exp.btn_expand_only')
        : getTranslation('exp.btn_collapse');
    });
    timeline.classList.add('is-collapsed');
  }

  // ----- Modal de proyectos -----
  var projectModal = document.getElementById('projectModal');
  var projectModalBody = document.getElementById('projectModalBody');
  var modalClose = document.getElementById('modalClose');

  var projectDetails = {
    es: {
      1: { title: 'Plataforma de ejercicios de programación', description: 'Material y ejercicios para la enseñanza de Python, SQL y JavaScript en la Universidad de Piura. Incluye proyectos prácticos y guías de algoritmos y resolución de problemas.', tech: 'Python, SQL, JavaScript, HTML/CSS', period: '2022 – 2024' },
      2: { title: 'Arquitectura y mejora de plataforma', description: 'Liderazgo técnico en TEDI Perú: definición de arquitectura de sistemas, mejoras de rendimiento y coordinación de equipos para resultados de negocio.', tech: 'Arquitectura de software, liderazgo técnico', period: '2020 – 2022' },
      3: { title: 'Soluciones software end-to-end', description: 'Desarrollo de soluciones con Python y SQL en Artify Perú: backend, manejo de datos y coordinación con clientes y equipos en entornos remotos.', tech: 'Python, SQL, coordinación de proyectos', period: '2021 – 2023' }
    },
    en: {
      1: { title: 'Programming exercises platform', description: 'Materials and exercises for teaching Python, SQL and JavaScript at Universidad de Piura. Includes practical projects and problem-solving guides.', tech: 'Python, SQL, JavaScript, HTML/CSS', period: '2022 – 2024' },
      2: { title: 'Platform architecture and improvement', description: 'Technical leadership at TEDI Peru: system architecture definition, performance improvements and team coordination for business outcomes.', tech: 'Software architecture, technical leadership', period: '2020 – 2022' },
      3: { title: 'End-to-end software solutions', description: 'Development of solutions with Python and SQL at Artify Peru: backend, data handling and coordination with clients and teams in remote environments.', tech: 'Python, SQL, project coordination', period: '2021 – 2023' }
    }
  };

  function openProjectModal(projectId) {
    var data = projectDetails[currentLang] && projectDetails[currentLang][projectId];
    if (!data || !projectModalBody) return;
    var periodLabel = getTranslation('modal.period');
    projectModalBody.innerHTML =
      '<h3 style="margin:0 0 0.75rem">' + escapeHtml(data.title) + '</h3>' +
      '<p style="margin:0 0 0.5rem;color:var(--color-text-muted)">' + escapeHtml(data.description) + '</p>' +
      '<p style="margin:0 0 0.25rem;font-family:var(--font-mono);font-size:0.85rem;color:var(--color-accent)">' + escapeHtml(data.tech) + '</p>' +
      '<p style="margin:0;font-size:0.85rem;color:var(--color-text-muted)">' + escapeHtml(periodLabel) + ': ' + escapeHtml(data.period) + '</p>';
    projectModal.setAttribute('aria-hidden', 'false');
    projectModal.classList.add('is-open');
  }

  function closeProjectModal() {
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', function (e) {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.querySelectorAll('.project-detail-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = this.getAttribute('data-project');
      if (id) openProjectModal(id);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('is-open')) {
      closeProjectModal();
    }
  });

  // ----- Copiar email -----
  var btnCopyEmail = document.getElementById('btnCopyEmail');
  var email = 'pedro.gabriel.rotta@gmail.com';

  if (btnCopyEmail) {
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);

    btnCopyEmail.addEventListener('click', function () {
      toast.textContent = getTranslation('toast.copied');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          toast.classList.add('is-visible');
          setTimeout(function () {
            toast.classList.remove('is-visible');
          }, 2500);
        });
      } else {
        var input = document.createElement('input');
        input.value = email;
        input.setAttribute('readonly', '');
        document.body.appendChild(input);
        input.select();
        try {
          document.execCommand('copy');
          toast.classList.add('is-visible');
          setTimeout(function () {
            toast.classList.remove('is-visible');
          }, 2500);
        } catch (err) {}
        document.body.removeChild(input);
      }
    });
  }

  applyLanguage();
})();
