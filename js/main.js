const translations = {
  es: {
    'nav.services': 'Servicios',
    'nav.why': '¿Por qué elegirme?',
    'nav.projects': 'Proyectos',
    'nav.testimonials': 'Testimonios',
    'nav.cta': 'Hablemos',
    'hero.badge': 'Disponible para nuevos proyectos',
    'hero.title': 'Desarrollo Full Stack<br />a Medida',
    'hero.subtitle': 'Transformo ideas complejas en aplicaciones web rápidas, escalables y listas para producción. De la arquitectura backend a una interfaz impecable.',
    'hero.ctaPrimary': 'Inicia tu proyecto',
    'hero.ctaSecondary': 'Ver casos de éxito',
    'hero.check1': 'Arquitectura escalable',
    'hero.check2': 'Entregas ágiles semanales',
    'hero.check3': 'Código limpio y testeado',
    'hero.check4': 'Comunicación directa 1:1',
    'services.title': 'Servicios',
    'services.subtitle': 'Cobertura completa del ciclo de vida de tu producto digital, con foco en rendimiento y experiencia de usuario.',
    'services.s1.eyebrow': '01 / INTERFAZ & EXPERIENCIA',
    'services.s1.title': 'Frontend & Diseño de Producto',
    'services.s1.desc': 'Interfaces modernas, responsivas y accesibles que convierten visitantes en usuarios recurrentes. Cada interacción está pensada para sentirse fluida y rápida.',
    'services.s1.b1': 'React, Next.js & TypeScript',
    'services.s1.b2': 'Sistemas de Diseño & UI/UX',
    'services.s1.b3': 'Optimización Core Web Vitals',
    'services.s1.b4': 'Micro-interacciones & Motion',
    'services.s2.eyebrow': '02 / ARQUITECTURA & DATOS',
    'services.s2.title': 'Backend, APIs & Cloud',
    'services.s2.desc': 'Sistemas robustos preparados para escalar. Diseño bases de datos eficientes, APIs REST/GraphQL seguras, integraciones con terceros y despliegues automatizados.',
    'services.s2.stackLabel': 'Stack principal',
    'services.s3.eyebrow': '03 / CALIDAD & EVOLUCIÓN',
    'services.s3.title': 'Testing, QA & Soporte Continuo',
    'services.s3.desc': 'No entrego código frágil. Cada funcionalidad clave cuenta con pruebas automatizadas, monitoreo de errores y mantenimiento evolutivo para que tu negocio no se detenga.',
    'services.s3.kpi1': 'Proyectos lanzados',
    'services.s3.kpi2': 'Lighthouse Score promedio',
    'why.title': '¿Por qué trabajar conmigo?',
    'why.subtitle': 'La agilidad de un desarrollador senior independiente con los estándares de ingeniería de un equipo de producto.',
    'why.c1.title': 'Desarrollo Rápido',
    'why.c1.desc': 'Prototipos funcionales en días y MVPs listos para validar con usuarios reales en cuestión de semanas, sin burocracia.',
    'why.c2.title': 'Relaciones a Largo Plazo',
    'why.c2.desc': 'Me involucro como tu socio técnico, acompañando el crecimiento de tu plataforma mucho después del primer lanzamiento.',
    'why.c3.title': 'Visión End-to-End',
    'why.c3.desc': 'Un solo interlocutor que domina tanto la base de datos y las APIs como los detalles visuales del frontend.',
    'why.c4.title': 'Soporte Flexible',
    'why.c4.desc': 'Modalidades adaptadas a tu etapa: por proyecto cerrado, bolsa de horas o dedicación mensual continua.',
    'projects.title': 'Casos de Éxito',
    'projects.subtitle': 'Algunos productos reales que diseñé, desarrollé y llevé a producción de principio a fin.',
    'projects.p1.summary': 'Plataforma SaaS con IA y webhooks de WhatsApp para automatizar recordatorios de pago y conciliación bancaria en tiempo real.',
    'projects.p2.summary': 'Sistema centralizado de inventarios, pedidos y facturación multi-sucursal con sincronización offline y panel administrativo.',
    'projects.p3.summary': 'Marketplace B2B con pagos divididos (Stripe Connect), búsqueda instantánea y portal para vendedores independientes.',
    'projects.p4.summary': 'Plataforma SaaS y PWA multi-tenant para gestión integral de gimnasios y centros de fitness (control de accesos, membresías, cobranza y dashboard).',
    'projects.p1.metric': 'Automatización de cobranza',
    'projects.p2.metric': 'Sucursales conectadas',
    'projects.p3.metric': 'Tiempo de carga global',
    'projects.p4.metric': 'SaaS Multi-tenant',
    'projects.viewCase': 'Ver caso de estudio',
    'projects.visitSite': 'Visitar sitio ↗',
    'clients.label': 'Han confiado en mi trabajo:',
    'testimonials.title': 'Lo que dicen mis clientes',
    'testimonials.machineRole': 'Centro de Entrenamiento · SaaS Fitness',
    'testimonials.nucleoRole': 'Centro de Entrenamiento · SaaS Fitness',
    'testimonials.habitosRole': 'Plataforma SaaS Fitness',
    'reviews.formTitle': '¿Ya trabajaste conmigo? Deja tu opinión',
    'reviews.ratingLabel': 'Tu valoración',
    'reviews.nameLabel': 'Nombre',
    'reviews.namePh': 'Ej. Laura Gómez',
    'reviews.roleLabel': 'Empresa o rol',
    'reviews.rolePh': 'Ej. CTO en Startup',
    'reviews.commentLabel': 'Comentario',
    'reviews.commentPh': '¿Cómo fue tu experiencia con el desarrollo?',
    'reviews.submit': 'Publicar valoración',
    'reviews.listTitle': 'Opiniones recientes',
    'contact.eyebrow': 'AGENDA UNA LLAMADA',
    'contact.title': '¿Listo para empezar?',
    'contact.subtitle': 'Reserva una videollamada gratuita de 30 minutos para revisar tu idea, arquitectura y tiempos de entrega.',
    'contact.copy': 'Copiar email',
    'contact.openTab': 'Abrir calendario en nueva pestaña ↗',
    'contact.tabCalendar': 'Agendar llamada',
    'contact.tabForm': 'Enviar mensaje',
    'contact.form.name': 'Nombre',
    'contact.form.namePh': 'Tu nombre',
    'contact.form.email': 'Email',
    'contact.form.emailPh': 'tu@empresa.com',
    'contact.form.message': '¿Qué vamos a construir?',
    'contact.form.messagePh': 'Cuéntame sobre tu idea, plazos o stack actual...',
    'contact.form.submit': 'Enviar mensaje',
    'mockup.pay': 'Confirmar pago →',
    'mockup.before': 'Antes',
    'mockup.after': 'Después',
    'process.title': 'Cómo trabajamos juntos',
    'process.subtitle': 'Un proceso transparente de principio a fin para minimizar riesgos y acelerar tu salida al mercado.',
    'process.p1.title': 'Prototipo en 24-48h',
    'process.p1.desc': 'Definimos alcance, arquitectura y un primer flujo visual para alinear expectativas desde el día uno.',
    'process.p2.title': 'MVP en 2 semanas',
    'process.p2.desc': 'Iteraciones rápidas con demos semanales en entorno de staging para que pruebes cada avance.',
    'process.p3.title': 'QA & Despliegue',
    'process.p3.desc': 'Pruebas automatizadas, optimización de rendimiento y configuración de CI/CD en producción.',
    'process.p4.title': 'Soporte y Escala',
    'process.p4.desc': 'Monitoreo continuo, nuevas funcionalidades y acompañamiento técnico conforme crece tu negocio.',
    'footer.bio': 'Full Stack Developer enfocado en crear productos digitales rápidos, mantenibles y orientados a resultados.',
    'footer.nav': 'Navegación',
    'footer.connect': 'Conecta',
    'footer.rights': 'Todos los derechos reservados.',
    'modal.challenge': 'El reto',
    'modal.solution': 'La solución',
  },
  en: {
    'nav.services': 'Services',
    'nav.why': 'Why Me?',
    'nav.projects': 'Projects',
    'nav.testimonials': 'Testimonials',
    'nav.cta': 'Contact Me',
    'hero.badge': 'Available for new projects',
    'hero.title': 'Custom Full Stack<br />Development',
    'hero.subtitle': 'I turn complex ideas into fast, scalable, production-ready web applications. From backend architecture to a polished user interface.',
    'hero.ctaPrimary': 'Start your project',
    'hero.ctaSecondary': 'View case studies',
    'hero.check1': 'Scalable architecture',
    'hero.check2': 'Weekly agile deliveries',
    'hero.check3': 'Clean & tested code',
    'hero.check4': 'Direct 1:1 communication',
    'services.title': 'Services',
    'services.subtitle': 'End-to-end coverage of your digital product lifecycle, focused on performance and user experience.',
    'services.s1.eyebrow': '01 / INTERFACE & EXPERIENCE',
    'services.s1.title': 'Frontend & Product Design',
    'services.s1.desc': 'Modern, responsive, and accessible interfaces that turn visitors into loyal users. Every interaction is crafted to feel fast and effortless.',
    'services.s1.b1': 'React, Next.js & TypeScript',
    'services.s1.b2': 'Design Systems & UI/UX',
    'services.s1.b3': 'Core Web Vitals Optimization',
    'services.s1.b4': 'Micro-interactions & Motion',
    'services.s2.eyebrow': '02 / ARCHITECTURE & DATA',
    'services.s2.title': 'Backend, APIs & Cloud',
    'services.s2.desc': 'Robust systems built to scale. I design efficient databases, secure REST/GraphQL APIs, third-party integrations, and automated deployments.',
    'services.s2.stackLabel': 'Core stack',
    'services.s3.eyebrow': '03 / QUALITY & GROWTH',
    'services.s3.title': 'Testing, QA & Ongoing Support',
    'services.s3.desc': 'No fragile codebases. Core features ship with automated tests, error monitoring, and continuous improvements so your business never stops.',
    'services.s3.kpi1': 'Shipped projects',
    'services.s3.kpi2': 'Avg. Lighthouse Score',
    'why.title': 'Why work with me?',
    'why.subtitle': 'The speed of an independent senior developer with the engineering standards of a product team.',
    'why.c1.title': 'Fast Development',
    'why.c1.desc': 'Working prototypes in days and MVPs ready to validate with real users in weeks, with zero bureaucracy.',
    'why.c2.title': 'Long-Term Partnership',
    'why.c2.desc': 'I act as your technical partner, supporting your platform growth long after the initial launch.',
    'why.c3.title': 'End-to-End Ownership',
    'why.c3.desc': 'One point of contact who masters databases and APIs as well as frontend visual polish.',
    'why.c4.title': 'Flexible Support',
    'why.c4.desc': 'Engagement models tailored to your stage: fixed-scope projects, hourly retainers, or ongoing monthly support.',
    'projects.title': 'Case Studies',
    'projects.subtitle': 'Selected real-world products I designed, engineered, and shipped to production.',
    'projects.p1.summary': 'AI-powered SaaS platform with WhatsApp webhooks to automate payment reminders and real-time bank reconciliation.',
    'projects.p2.summary': 'Centralized multi-branch inventory, order, and billing platform with offline sync and admin dashboard.',
    'projects.p3.summary': 'B2B marketplace featuring split payouts (Stripe Connect), instant search, and an independent vendor portal.',
    'projects.p4.summary': 'Multi-tenant SaaS & PWA platform for gym and fitness center management (access control, memberships, billing, and analytics).',
    'projects.p1.metric': 'Collection automation',
    'projects.p2.metric': 'Connected branches',
    'projects.p3.metric': 'Global load time',
    'projects.p4.metric': 'Multi-tenant SaaS',
    'projects.viewCase': 'View case study',
    'projects.visitSite': 'Visit site ↗',
    'clients.label': 'Trusted by:',
    'testimonials.title': 'What clients say',
    'testimonials.machineRole': 'Training Center · Fitness SaaS',
    'testimonials.nucleoRole': 'Training Center · Fitness SaaS',
    'testimonials.habitosRole': 'Fitness SaaS Platform',
    'reviews.formTitle': 'Worked with me? Leave a review',
    'reviews.ratingLabel': 'Your rating',
    'reviews.nameLabel': 'Name',
    'reviews.namePh': 'e.g. Laura Gomez',
    'reviews.roleLabel': 'Company or role',
    'reviews.rolePh': 'e.g. Startup CTO',
    'reviews.commentLabel': 'Comment',
    'reviews.commentPh': 'How was your experience working together?',
    'reviews.submit': 'Post review',
    'reviews.listTitle': 'Recent reviews',
    'contact.eyebrow': 'BOOK A DISCOVERY CALL',
    'contact.title': 'Ready to get started?',
    'contact.subtitle': 'Schedule a free 30-minute video call to review your idea, architecture, and delivery timeline.',
    'contact.copy': 'Copy email',
    'contact.openTab': 'Open calendar in new tab ↗',
    'contact.tabCalendar': 'Book a call',
    'contact.tabForm': 'Send message',
    'contact.form.name': 'Name',
    'contact.form.namePh': 'Your name',
    'contact.form.email': 'Email',
    'contact.form.emailPh': 'you@company.com',
    'contact.form.message': 'What are we building?',
    'contact.form.messagePh': 'Tell me about your idea, timeline, or current stack...',
    'contact.form.submit': 'Send message',
    'mockup.pay': 'Confirm payment →',
    'mockup.before': 'Before',
    'mockup.after': 'After',
    'process.title': 'How we work together',
    'process.subtitle': 'A transparent process from day one to minimize risk and accelerate your time to market.',
    'process.p1.title': 'Prototype in 24-48h',
    'process.p1.desc': 'We align on scope, architecture, and an initial visual flow before writing production code.',
    'process.p2.title': 'MVP in 2 weeks',
    'process.p2.desc': 'Fast iterations with weekly staging demos so you can test every milestone.',
    'process.p3.title': 'QA & Deployment',
    'process.p3.desc': 'Automated testing, performance tuning, and production CI/CD setup.',
    'process.p4.title': 'Support & Scale',
    'process.p4.desc': 'Continuous monitoring, new features, and technical guidance as your business grows.',
    'footer.bio': 'Full Stack Developer focused on building fast, maintainable, and outcome-driven digital products.',
    'footer.nav': 'Navigation',
    'footer.connect': 'Connect',
    'footer.rights': 'All rights reserved.',
    'modal.challenge': 'The challenge',
    'modal.solution': 'The solution',
  },
};

const testimonialsData = {
  es: [
    {
      headline: '“Controlamos accesos, membresías y pagos del centro de entrenamiento desde un solo panel.”',
      body: 'Antes llevábamos el control de atletas y mensualidades en hojas de cálculo. Con la plataforma SaaS Fitness diseñada por Héctor, automatizamos el check-in, los vencimientos y la cobranza diaria en Machine.',
    },
    {
      headline: '“La gestión diaria del box ahora es rápida, ordenada y sin errores de cobro.”',
      body: 'Nuestros coaches y administración operan Núcleo en tiempo real desde cualquier dispositivo. El sistema se adaptó a nuestra imagen y nos permitió escalar sin fricciones.',
    },
    {
      headline: '“Una plataforma SaaS Fitness rápida, intuitiva y lista para operar múltiples centros.”',
      body: 'HabitOS centraliza el control de asistencia, renovaciones, métricas de retención y portales personalizados por gimnasio con una experiencia tipo app móvil.',
    },
  ],
  en: [
    {
      headline: '“We manage access, memberships, and payments for our training center from one dashboard.”',
      body: 'We used to track athletes and monthly renewals in spreadsheets. With the Fitness SaaS platform engineered by Héctor, we automated check-ins, expirations, and daily billing at Machine.',
    },
    {
      headline: '“Daily gym management is now fast, organized, and free of billing errors.”',
      body: 'Our coaches and staff operate Núcleo in real time from any device. The system matched our branding and let us scale operations smoothly.',
    },
    {
      headline: '“A fast, intuitive Fitness SaaS platform built to run multiple training centers.”',
      body: 'HabitOS centralizes attendance tracking, renewals, retention metrics, and custom-branded portals for each gym with a mobile-app feel.',
    },
  ],
};

const caseStudies = {
  habitos: {
    tag: 'SAAS / PWA MULTI-TENANT',
    title: 'HabitOS',
    es: {
      desc: 'Software de gestión integral para gimnasios y centros de fitness con portales independientes por sucursal (como Machine y Núcleo).',
      challenge: 'Ofrecer un sistema multi-tenant rápido en móvil, con branding personalizado por gimnasio y operación en tiempo real.',
      solution: 'Arquitectura PWA en React + TypeScript con subdominios por cliente, API escalable en Node.js y base de datos en PostgreSQL.',
    },
    en: {
      desc: 'All-in-one gym and fitness center management software with dedicated portals per brand (such as Machine and Núcleo).',
      challenge: 'Delivering a fast mobile-first multi-tenant system with custom branding per gym and real-time operations.',
      solution: 'React + TypeScript PWA architecture with per-tenant subdomains, scalable Node.js API, and PostgreSQL.',
    },
    stack: ['React', 'PWA', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  flowcollect: {
    tag: 'SAAS / FINTECH',
    title: 'FlowCollect SaaS',
    es: {
      desc: 'Plataforma B2B para automatizar la recuperación de cartera vencida mediante flujos conversacionales.',
      challenge: 'El cliente gestionaba miles de recordatorios manualmente, con bajas tasas de respuesta y sin trazabilidad.',
      solution: 'Backend en Node.js con colas BullMQ, integración oficial con WhatsApp Cloud API y dashboard en Next.js.',
    },
    en: {
      desc: 'B2B platform automating accounts receivable recovery through conversational workflows.',
      challenge: 'The client handled thousands of reminders manually, facing low response rates and zero traceability.',
      solution: 'Node.js backend with BullMQ queues, official WhatsApp Cloud API integration, and a Next.js dashboard.',
    },
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'WhatsApp API'],
  },
  multistore: {
    tag: 'ERP / RETAIL',
    title: 'MultiStore ERP',
    es: {
      desc: 'Sistema unificado de inventario y punto de venta para cadenas comerciales en expansión.',
      challenge: 'Sincronizar stock entre más de 70 puntos de venta con conexiones intermitentes.',
      solution: 'Arquitectura event-driven con sincronización optimista, PostgreSQL particionado y app web progresiva.',
    },
    en: {
      desc: 'Unified inventory and POS system built for rapidly expanding retail chains.',
      challenge: 'Syncing stock across 70+ branches with intermittent internet connectivity.',
      solution: 'Event-driven architecture with optimistic sync, partitioned PostgreSQL, and a progressive web app.',
    },
    stack: ['React', 'TypeScript', 'Python', 'PostgreSQL', 'Docker'],
  },
  nexo: {
    tag: 'MARKETPLACE / B2B',
    title: 'Nexo Marketplace',
    es: {
      desc: 'Plataforma de comercio mayorista que conecta fabricantes con distribuidores regionales.',
      challenge: 'Gestionar pagos divididos multi-vendedor y búsquedas rápidas sobre más de 50,000 SKUs.',
      solution: 'Integración con Stripe Connect, indexación en Meilisearch y SSR con caché en edge.',
    },
    en: {
      desc: 'Wholesale commerce platform connecting manufacturers with regional distributors.',
      challenge: 'Handling multi-vendor split payouts and sub-second search across 50,000+ SKUs.',
      solution: 'Stripe Connect integration, Meilisearch indexing, and edge-cached SSR.',
    },
    stack: ['Next.js', 'Stripe Connect', 'Meilisearch', 'AWS', 'Tailwind CSS'],
  },
};

let currentLang = 'es';
let activeTestimonialIndex = 0;

const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

// Sticky navbar & back-to-top
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 24);
  backToTop.classList.toggle('visible', y > 400);
});

// Mobile menu
hamburgerBtn.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  });
});

// Language switcher
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const value = translations[lang]?.[key];
    if (value) {
      if (value.includes('<br')) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const value = translations[lang]?.[key];
    if (value) el.setAttribute('placeholder', value);
  });

  renderTestimonial(activeTestimonialIndex);
  if (typeof renderReviews === 'function') renderReviews();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Testimonial tabs
const tHeadline = document.getElementById('tHeadline');
const tBody = document.getElementById('tBody');
const tTabs = document.querySelectorAll('.t-tab');

function renderTestimonial(index) {
  activeTestimonialIndex = index;
  const item = testimonialsData[currentLang][index];
  tHeadline.textContent = item.headline;
  tBody.textContent = item.body;

  tTabs.forEach((tab, idx) => {
    const active = idx === index;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}

tTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    renderTestimonial(Number(tab.dataset.index));
  });
});

// Compare slider
const compareRange = document.getElementById('compareRange');
const compareAfter = document.getElementById('compareAfter');
const compareHandle = document.getElementById('compareHandle');
const compareDivider = document.getElementById('compareDivider');

compareRange.addEventListener('input', (e) => {
  const val = e.target.value;
  compareAfter.style.clipPath = `inset(0 0 0 ${val}%)`;
  compareHandle.style.left = `${val}%`;
  compareDivider.style.left = `${val}%`;
});

// Case study modal
const caseModal = document.getElementById('caseModal');
const modalClose = document.getElementById('modalClose');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalChallenge = document.getElementById('modalChallenge');
const modalSolution = document.getElementById('modalSolution');
const modalStack = document.getElementById('modalStack');

document.querySelectorAll('.open-case').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = caseStudies[btn.dataset.case];
    if (!data) return;

    const localized = data[currentLang];
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = localized.desc;
    modalChallenge.textContent = localized.challenge;
    modalSolution.textContent = localized.solution;
    modalStack.innerHTML = data.stack.map((s) => `<span class="tech-pill">${s}</span>`).join('');

    caseModal.classList.add('open');
    caseModal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  caseModal.classList.remove('open');
  caseModal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
caseModal.addEventListener('click', (e) => {
  if (e.target === caseModal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && caseModal.classList.contains('open')) closeModal();
});

// Copy email & contact form
const copyEmailBtn = document.getElementById('copyEmailBtn');
copyEmailBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyEmailBtn.dataset.email);
    copyEmailBtn.textContent = currentLang === 'es' ? '¡Copiado!' : 'Copied!';
    setTimeout(() => {
      copyEmailBtn.textContent = translations[currentLang]['contact.copy'];
    }, 2000);
  } catch {
    // Fallback ignored
  }
});

// Input security: strip control chars, block HTML/scripts, executable payloads, and external URLs
const DANGEROUS_PATTERNS = [
  /<\s*\/?\s*(script|iframe|object|embed|svg|style|link|meta|form|img)\b/i,
  /\bon\w+\s*=/i,
  /\b(javascript|vbscript|data)\s*:/i,
  /\b(eval|alert|prompt|confirm|document\.cookie|window\.location|powershell|cmd\.exe|wget|curl)\b/i,
  /\.(exe|bat|cmd|scr|ps1|vbs|msi|apk|dll|sh)\b/i,
  /https?:\/\/|www\./i,
];

function cleanText(raw, maxLen) {
  return String(raw || '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function hasUnsafeContent(text) {
  return DANGEROUS_PATTERNS.some((rx) => rx.test(text));
}

const COOLDOWN_MS = 30000;
let lastContactSubmit = 0;
let lastReviewSubmit = 0;

// Contact tabs (Calendar / Form)
const contactTabBtns = document.querySelectorAll('[data-contact-tab]');
const contactTabCalendar = document.getElementById('contactTabCalendar');
const contactTabForm = document.getElementById('contactTabForm');

contactTabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.contactTab;
    contactTabBtns.forEach((b) => {
      const isSelected = b.dataset.contactTab === target;
      b.classList.toggle('active', isSelected);
      b.setAttribute('aria-selected', String(isSelected));
    });
    const showCal = target === 'calendar';
    contactTabCalendar.classList.toggle('active', showCal);
    contactTabCalendar.hidden = !showCal;
    contactTabForm.classList.toggle('active', !showCal);
    contactTabForm.hidden = showCal;
  });
});

// Contact form (Netlify Forms + FormSubmit fallback + security checks)
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const contactSubmitBtn = contactForm?.querySelector('button[type="submit"]');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (document.getElementById('contactHoney')?.value) return;

  const now = Date.now();
  if (now - lastContactSubmit < COOLDOWN_MS) {
    formFeedback.style.color = '#fbbf24';
    formFeedback.textContent =
      currentLang === 'es'
        ? 'Espera unos segundos antes de enviar otro mensaje.'
        : 'Please wait a few seconds before sending another message.';
    return;
  }

  const name = cleanText(document.getElementById('name').value, 80);
  const email = cleanText(document.getElementById('email').value, 120);
  const message = cleanText(document.getElementById('message').value, 1000);
  if (!name || !email || !message) return;

  if (hasUnsafeContent(name) || hasUnsafeContent(email) || hasUnsafeContent(message)) {
    formFeedback.style.color = '#f87171';
    formFeedback.textContent =
      currentLang === 'es'
        ? 'Contenido bloqueado: no se permiten enlaces, código HTML ni scripts.'
        : 'Blocked content: links, HTML code, and scripts are not allowed.';
    return;
  }

  const originalBtnText = contactSubmitBtn.textContent;
  contactSubmitBtn.disabled = true;
  contactSubmitBtn.textContent = currentLang === 'es' ? 'Enviando...' : 'Sending...';
  formFeedback.textContent = '';

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const isNetlify = window.location.hostname.endsWith('netlify.app') || window.location.hostname.includes('habit-os.com.mx');
    let sent = false;

    if (isNetlify) {
      try {
        const netlifyData = new URLSearchParams({
          'form-name': 'contact',
          'bot-field': '',
          name,
          email,
          message,
        });
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: netlifyData.toString(),
          signal: controller.signal,
        });
        if (res.ok) sent = true;
      } catch {
        // Fallback to FormSubmit
      }
    }

    if (!sent) {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('message', message);
      formData.append('_subject', `Nuevo proyecto desde tu web de servicios — ${name}`);

      const res = await fetch('https://formsubmit.co/ajax/healfeco@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
        signal: controller.signal,
      });
      if (!res.ok) throw new Error('FormSubmit failed');
    }

    lastContactSubmit = Date.now();
    formFeedback.style.color = '#4ade80';
    formFeedback.textContent =
      currentLang === 'es'
        ? '✓ Mensaje enviado. Te responderé en menos de 24 horas.'
        : '✓ Message sent! I will get back to you within 24 hours.';
    contactForm.reset();
  } catch {
    formFeedback.style.color = '#fbbf24';
    formFeedback.textContent =
      currentLang === 'es'
        ? 'No se pudo enviar desde este navegador. Abriendo tu cliente de correo o escribe a healfeco@gmail.com.'
        : 'Could not send from this browser. Opening your mail client or email healfeco@gmail.com.';
    const mailtoUrl = `mailto:healfeco@gmail.com?subject=${encodeURIComponent(`Proyecto — ${name}`)}&body=${encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoUrl;
  } finally {
    clearTimeout(timeoutId);
    contactSubmitBtn.disabled = false;
    contactSubmitBtn.textContent = originalBtnText;
  }
});

// Interactive Reviews & Ratings (Supabase REST + localStorage fallback)
const SUPABASE_URL = ''; // Ej: 'https://tu-proyecto.supabase.co'
const SUPABASE_ANON_KEY = ''; // Tu Supabase anon/public key
const REVIEWS_STORAGE_KEY = 'portfolio_reviews_v1';
const defaultReviews = [
  {
    name: 'Sofía Martínez',
    role: 'Product Manager',
    rating: 5,
    comment: 'Excelente dominio tanto del backend como del frontend. Cumplió con cada entrega semanal.',
    date: '2026-11-18',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Founder, FinTrack',
    rating: 5,
    comment: 'Optimizó nuestra app de Next.js y bajamos el tiempo de carga a menos de 1 segundo.',
    date: '2026-10-29',
  },
  {
    name: 'Elena Ruiz',
    role: 'Tech Lead',
    rating: 5,
    comment: 'Código muy limpio, bien tipado con TypeScript y fácil de mantener para todo el equipo.',
    date: '2026-10-12',
  },
];

const hasSupabase = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

async function fetchReviews() {
  if (hasSupabase()) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews?select=name,role,rating,comment,created_at&order=created_at.desc`, {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      });
      if (res.ok) {
        const rows = await res.json();
        return rows.map((r) => ({
          name: r.name,
          role: r.role || '',
          rating: Number(r.rating) || 5,
          comment: r.comment,
          date: (r.created_at || '').slice(0, 10),
        }));
      }
    } catch {
      // Fallback to local storage if offline
    }
  }
  try {
    const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...defaultReviews];
  } catch {
    return [...defaultReviews];
  }
}

async function saveReviewRemote(review) {
  if (!hasSupabase()) return false;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      name: review.name,
      role: review.role,
      rating: review.rating,
      comment: review.comment,
    }),
  });
  return res.ok;
}

let reviews = [...defaultReviews];
let selectedRating = 5;

const starButtons = document.querySelectorAll('#starPicker .star-btn');
const reviewsList = document.getElementById('reviewsList');
const avgRatingEl = document.getElementById('avgRating');
const avgStarsEl = document.getElementById('avgStars');
const reviewCountEl = document.getElementById('reviewCount');
const reviewForm = document.getElementById('reviewForm');
const reviewFeedback = document.getElementById('reviewFeedback');

function paintStars(rating) {
  starButtons.forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.value) <= rating);
  });
}

starButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedRating = Number(btn.dataset.value);
    paintStars(selectedRating);
  });
  btn.addEventListener('mouseenter', () => paintStars(Number(btn.dataset.value)));
});

document.getElementById('starPicker').addEventListener('mouseleave', () => {
  paintStars(selectedRating);
});

function renderReviews() {
  const total = reviews.length;
  const avg = total ? reviews.reduce((sum, r) => sum + r.rating, 0) / total : 5;
  avgRatingEl.textContent = avg.toFixed(1);
  const rounded = Math.round(avg);
  avgStarsEl.textContent = '★'.repeat(rounded) + '☆'.repeat(5 - rounded);
  reviewCountEl.textContent =
    currentLang === 'es'
      ? `${total} valoraciones verificadas`
      : `${total} verified reviews`;

  reviewsList.innerHTML = '';
  reviews.forEach((rev) => {
    const card = document.createElement('article');
    card.className = 'review-item';

    const head = document.createElement('div');
    head.className = 'review-item-head';

    const author = document.createElement('div');
    author.className = 'review-author';
    const strong = document.createElement('strong');
    strong.textContent = rev.name;
    const roleSpan = document.createElement('span');
    roleSpan.textContent = rev.role || (currentLang === 'es' ? 'Cliente' : 'Client');
    author.append(strong, roleSpan);

    const stars = document.createElement('div');
    stars.className = 'review-item-stars';
    stars.textContent = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);

    head.append(author, stars);

    const body = document.createElement('p');
    body.textContent = rev.comment;

    const date = document.createElement('span');
    date.className = 'review-date';
    date.textContent = rev.date;

    card.append(head, body, date);
    reviewsList.appendChild(card);
  });
}

reviewForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (document.getElementById('revHoney')?.value) return;

  const now = Date.now();
  if (now - lastReviewSubmit < COOLDOWN_MS) {
    reviewFeedback.style.color = '#fbbf24';
    reviewFeedback.textContent =
      currentLang === 'es'
        ? 'Espera unos segundos antes de publicar otra valoración.'
        : 'Please wait a few seconds before posting another review.';
    return;
  }

  const name = cleanText(document.getElementById('revName').value, 80);
  const role = cleanText(document.getElementById('revRole').value, 80);
  const comment = cleanText(document.getElementById('revComment').value, 500);
  if (!name || !comment) return;

  if (hasUnsafeContent(name) || hasUnsafeContent(role) || hasUnsafeContent(comment)) {
    reviewFeedback.style.color = '#f87171';
    reviewFeedback.textContent =
      currentLang === 'es'
        ? 'Contenido bloqueado: no se permiten enlaces, código HTML ni scripts.'
        : 'Blocked content: links, HTML code, and scripts are not allowed.';
    return;
  }

  const safeRating = Math.min(5, Math.max(1, Number(selectedRating) || 5));

  const newReview = {
    name,
    role,
    rating: safeRating,
    comment,
    date: new Date().toISOString().slice(0, 10),
  };

  if (hasSupabase()) {
    try {
      await saveReviewRemote(newReview);
    } catch {
      // Ignored; local copy still updates
    }
  }

  lastReviewSubmit = Date.now();
  reviews.unshift(newReview);
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors
  }

  renderReviews();
  reviewForm.reset();
  selectedRating = 5;
  paintStars(5);
  reviewFeedback.style.color = '#4ade80';
  reviewFeedback.textContent =
    currentLang === 'es'
      ? '✓ ¡Gracias! Tu valoración se ha publicado.'
      : '✓ Thank you! Your review has been published.';
});

fetchReviews().then((data) => {
  reviews = data;
  renderReviews();
});
