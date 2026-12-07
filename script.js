"use strict";

/**
 * Translations dictionary (English & Italian)
 */
const TRANSLATIONS = {
  en: {
    "page.title": "Elisabetta Maragò — Portfolio",
    "a11y.skip": "Skip to main content",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.journey": "Journey",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "hero.badge": "Carpi (MO), Italy · IT Support & Web Dev",
    "hero.greeting": "Hi, I'm",
    "hero.role": "IT Support & Web Developer",
    "hero.description":
      "6+ years of experience across IT technical support, help desk, and data management. Passionate about technology and web development (HTML, CSS, JavaScript, Node.js).",
    "hero.ctaProjects": "My Projects",
    "hero.ctaContact": "Let's Talk",
    "hero.ctaCv": "Download CV",
    "hero.chipExperience": "Years IT & Data",

    "about.eyebrow": "Get to know me",
    "about.titleLead": "About",
    "about.titleAccent": "Me",
    "about.subtitle": "Help Desk & IT Technical Support / Web Developer",
    "about.p1":
      "With over 6 years of experience spanning customer assistance, IT technical support, and data management, I work daily with management software, databases, networking, and hardware configuration—solving user issues with patience and precision.",
    "about.p2":
      "My passion for technology led me to dive into web development through dedicated training in HTML, CSS, JavaScript, Node.js, and EJS, turning ideas into clean, responsive web interfaces.",
    "about.p3":
      "Outside of tech, I love photography and photo editing—a creative hobby that sharpens my attention to detail. I'm sunny, reliable, goal-oriented, and thrive in collaborative teams.",
    "about.stat1Label": "Experience",
    "about.stat1Value": "6+ Years",
    "about.stat2Label": "Languages",
    "about.stat2Value": "4 Spoken",
    "about.stat3Label": "Web Projects",
    "about.stat3Value": "12 Live",

    "journey.eyebrow": "Background",
    "journey.titleLead": "My",
    "journey.titleAccent": "Journey",
    "journey.expHeading": "Experience",
    "journey.exp1Date": "10/2025 – Present",
    "journey.exp1Title": "Help Desk – Technical Support",
    "journey.exp1B1":
      "End-to-end management of customer support requests, from intake to resolution.",
    "journey.exp1B2": "Installation and configuration of POS systems and printers.",
    "journey.exp1B3": "TCP/IP network troubleshooting, software testing, and bug reporting.",
    "journey.exp2Title": "Data Entry & User Support",
    "journey.exp2B1": "Data entry and verification for e-commerce price monitoring databases.",
    "journey.exp2B2": "Data extraction and quality checks via SQL queries using DBeaver.",
    "journey.exp2B3": "Technical support guiding clients through software applications.",
    "journey.exp3Title": "Front Office Assistant",
    "journey.exp3Org": "Allianz Assicurazioni (2016) · CGIL (2017) · Carpi (MO)",
    "journey.exp3Desc":
      "School-to-work internship focused on client reception, incoming phone support, and document archive management.",
    "journey.eduHeading": "Education",
    "journey.edu1Date": "2024 – Present",
    "journey.edu1Title": "Web Development Training",
    "journey.edu1Org": "Online Courses & Practical Projects",
    "journey.edu1Desc":
      "Hands-on training in HTML, CSS, JavaScript, Node.js, and EJS, building responsive web apps, landing pages, and interactive tools.",
    "journey.edu2Title": "Technical Diploma in Tourism Services",
    "journey.edu2Desc":
      "Strong foundation in communication, organization, customer care, and three foreign languages (English, French, Spanish).",

    "skills.eyebrow": "Capabilities",
    "skills.titleLead": "My",
    "skills.titleAccent": "Skills",
    "skills.techTitle": "Tech Skills",
    "skills.catIt": "IT Support",
    "skills.tcpip": "TCP/IP Networks",
    "skills.pos": "POS & Printers",
    "skills.testing": "Software Testing",
    "skills.catTools": "Tools & Data",
    "skills.catWeb": "Web Development",
    "skills.catData": "Data & Databases",
    "skills.catGraphics": "Graphics & Photo",
    "skills.photography": "Photography",
    "skills.langTitle": "Languages",
    "skills.langIt": "Italian",
    "skills.langNative": "Native",
    "skills.langEn": "English",
    "skills.langFr": "French",
    "skills.langEs": "Spanish",
    "skills.softTitle": "Soft Skills",
    "skills.problemSolving": "Problem Solving",
    "skills.teamwork": "Teamwork",
    "skills.goalOriented": "Goal-Oriented",
    "skills.reliability": "Reliability",
    "skills.flexibility": "Flexibility",
    "skills.timeManagement": "Time Management",
    "skills.creativity": "Creativity",
    "skills.empathy": "Client Empathy",

    "projects.eyebrow": "Selected Work",
    "projects.titleLead": "My",
    "projects.titleAccent": "Projects",
    "projects.lead":
      "Here are some of the web apps, interactive experiments, and landing pages I built while sharpening my front-end skills.",
    "projects.filterAll": "All",
    "projects.filterApps": "JavaScript Apps",
    "projects.filterUi": "Web Design & UI",
    "projects.tagApp": "JavaScript App",
    "projects.tagUi": "Web Design & UI",
    "projects.liveDemo": "Live Demo",
    "projects.visitSite": "Visit Website",
    "projects.viewGithub": "View on GitHub",
    "projects.pPhotography":
      "My personal photography portfolio showcasing curated shots, visual storytelling, and photo editing work.",
    "projects.pForkify":
      "Recipe search and bookmarking web application powered by live API integration.",
    "projects.pBankistApp":
      "Minimalist banking dashboard featuring transfers, loans, and movement tracking.",
    "projects.pBankistWeb":
      "Marketing landing page with tabbed components, lazy loading, and smooth scrolling.",
    "projects.pTodo":
      "Clean task manager to organize, check off, and manage daily to-dos quickly.",
    "projects.pOmnifood":
      "Modern responsive food-delivery landing page built with semantic HTML, CSS Grid, and Flexbox.",
    "projects.pMenu":
      "Dynamic restaurant menu featuring interactive category filtering and item cards.",
    "projects.pDogMeet":
      "Responsive product landing page inspired by TinDog with pricing and testimonials.",
    "projects.pMondrian":
      "Geometric art composition recreated purely with CSS Grid layout techniques.",
    "projects.pGuess":
      "Retro-styled number guessing game with live score tracking and high-score logic.",
    "projects.pLumiAi":
      "AI super-resolution web app (ESRGAN) to upscale photos and videos up to 8× in Ultra HD clarity.",
    "projects.pPigGame":
      "Two-player JavaScript dice game with turn-based scoring, hold strategy, and instant reset.",

    "contact.eyebrow": "Get in touch",
    "contact.titleLead": "Contact",
    "contact.titleAccent": "Me!",
    "contact.lead":
      "Interested in collaborating or have a question about my work? Reach out directly via email or connect with me on LinkedIn and GitHub.",
    "contact.copy": "Copy",
    "contact.copied": "Copied!",

    "footer.madeIn": "Crafted with care in Italy.",
  },

  it: {
    "page.title": "Elisabetta Maragò — Portfolio",
    "a11y.skip": "Vai al contenuto principale",

    "nav.home": "Home",
    "nav.about": "Chi sono",
    "nav.journey": "Percorso",
    "nav.skills": "Competenze",
    "nav.projects": "Progetti",
    "nav.contact": "Contatti",

    "hero.badge": "Carpi (MO), Italia · Supporto IT & Web Dev",
    "hero.greeting": "Ciao, sono",
    "hero.role": "Supporto IT & Web Developer",
    "hero.description":
      "Oltre 6 anni di esperienza tra assistenza clienti, supporto tecnico IT e gestione dati. Appassionata di tecnologia e sviluppo web (HTML, CSS, JavaScript, Node.js).",
    "hero.ctaProjects": "I miei progetti",
    "hero.ctaContact": "Contattami",
    "hero.ctaCv": "Scarica CV",
    "hero.chipExperience": "Anni IT & Dati",

    "about.eyebrow": "Conoscimi meglio",
    "about.titleLead": "Chi",
    "about.titleAccent": "Sono",
    "about.subtitle": "Help Desk & Supporto Tecnico IT / Web Developer",
    "about.p1":
      "Oltre 6 anni di esperienza tra assistenza clienti, supporto tecnico IT e gestione dati. Lavoro ogni giorno con software gestionali, database, reti e configurazione di dispositivi, risolvendo i problemi degli utenti con pazienza e precisione.",
    "about.p2":
      "La passione per la tecnologia mi ha portata ad approfondire lo sviluppo web con corsi di formazione in HTML, CSS, JavaScript, Node.js ed EJS, realizzando interfacce web pulite e responsive.",
    "about.p3":
      "Nel tempo libero amo la fotografia e il fotoritocco, una passione che affina la mia cura per i dettagli. Sono una persona solare e affidabile, orientata all'obiettivo e a mio agio nel lavoro di squadra.",
    "about.stat1Label": "Esperienza",
    "about.stat1Value": "6+ Anni",
    "about.stat2Label": "Lingue",
    "about.stat2Value": "4 Lingue",
    "about.stat3Label": "Progetti Web",
    "about.stat3Value": "12 Online",

    "journey.eyebrow": "Formazione ed esperienza",
    "journey.titleLead": "Il mio",
    "journey.titleAccent": "Percorso",
    "journey.expHeading": "Esperienza",
    "journey.exp1Date": "10/2025 – Oggi",
    "journey.exp1Title": "Help Desk – Assistenza Tecnica",
    "journey.exp1B1":
      "Gestione delle richieste di assistenza dei clienti, dalla presa in carico alla risoluzione.",
    "journey.exp1B2": "Installazione e configurazione di casse e stampanti.",
    "journey.exp1B3":
      "Analisi e risoluzione di problemi di rete (protocollo TCP/IP), test software e segnalazione anomalie.",
    "journey.exp2Title": "Data Entry & Supporto Utenti",
    "journey.exp2B1":
      "Inserimento e verifica dati nei database di monitoraggio prezzi sui principali siti e-commerce.",
    "journey.exp2B2": "Estrazione e controllo dei dati tramite query SQL con DBeaver.",
    "journey.exp2B3": "Supporto tecnico ai clienti nell'utilizzo dei software applicativi.",
    "journey.exp3Title": "Addetta Front Office",
    "journey.exp3Org": "Allianz Assicurazioni (2016) · CGIL (2017) · Carpi (MO)",
    "journey.exp3Desc":
      "Alternanza scuola-lavoro dedicata ad accoglienza clienti, gestione telefonate in entrata e riordino dell'archivio documentale.",
    "journey.eduHeading": "Formazione",
    "journey.edu1Date": "2024 – Oggi",
    "journey.edu1Title": "Corsi di formazione in Sviluppo Web",
    "journey.edu1Org": "Corsi Online e Progetti Pratici",
    "journey.edu1Desc":
      "Formazione pratica su HTML, CSS, JavaScript, Node.js ed EJS con realizzazione di web app responsive, landing page e strumenti interattivi.",
    "journey.edu2Title": "Diploma Tecnico dei Servizi Turistici",
    "journey.edu2Desc":
      "Solida preparazione in comunicazione, organizzazione, gestione clienti e tre lingue straniere (inglese, francese e spagnolo).",

    "skills.eyebrow": "Competenze e lingue",
    "skills.titleLead": "Le mie",
    "skills.titleAccent": "Competenze",
    "skills.techTitle": "Competenze Tecniche",
    "skills.catIt": "Supporto IT",
    "skills.tcpip": "Reti TCP/IP",
    "skills.pos": "Casse e stampanti",
    "skills.testing": "Test software",
    "skills.catTools": "Strumenti & Dati",
    "skills.catWeb": "Sviluppo Web",
    "skills.catData": "Dati & Database",
    "skills.catGraphics": "Grafica & Foto",
    "skills.photography": "Fotografia",
    "skills.langTitle": "Lingue",
    "skills.langIt": "Italiano",
    "skills.langNative": "Madrelingua",
    "skills.langEn": "Inglese",
    "skills.langFr": "Francese",
    "skills.langEs": "Spagnolo",
    "skills.softTitle": "Soft Skills",
    "skills.problemSolving": "Problem solving",
    "skills.teamwork": "Lavoro in team",
    "skills.goalOriented": "Orientamento all'obiettivo",
    "skills.reliability": "Affidabilità",
    "skills.flexibility": "Flessibilità",
    "skills.timeManagement": "Gestione dei tempi",
    "skills.creativity": "Creatività",
    "skills.empathy": "Empatia con il cliente",

    "projects.eyebrow": "Lavori selezionati",
    "projects.titleLead": "I miei",
    "projects.titleAccent": "Progetti",
    "projects.lead":
      "Ecco alcuni dei progetti web, esperimenti interattivi e landing page che ho realizzato per affinare le mie competenze front-end.",
    "projects.filterAll": "Tutti",
    "projects.filterApps": "App JavaScript",
    "projects.filterUi": "Web Design & UI",
    "projects.tagApp": "App JavaScript",
    "projects.tagUi": "Web Design & UI",
    "projects.liveDemo": "Apri Demo",
    "projects.visitSite": "Visita il Sito",
    "projects.viewGithub": "Vedi su GitHub",
    "projects.pPhotography":
      "Il mio portfolio fotografico personale dedicato ai miei scatti, allo storytelling visivo e al fotoritocco.",
    "projects.pForkify":
      "Web app per cercare e salvare ricette con integrazione live tramite API.",
    "projects.pBankistApp":
      "Dashboard bancaria minimalista con bonifici, prestiti e monitoraggio movimenti.",
    "projects.pBankistWeb":
      "Landing page promozionale con tab interattive, lazy loading e scroll fluido.",
    "projects.pTodo":
      "Task manager semplice e pulito per organizzare e spuntare le attività quotidiane.",
    "projects.pOmnifood":
      "Landing page moderna e responsive per un servizio di food delivery realizzata con HTML semantico, CSS Grid e Flexbox.",
    "projects.pMenu":
      "Menu ristorante dinamico con filtri interattivi per categoria e schede piatto.",
    "projects.pDogMeet":
      "Landing page responsive ispirata a TinDog con piani tariffari e recensioni.",
    "projects.pMondrian":
      "Composizione artistica geometrica ricreata interamente con CSS Grid.",
    "projects.pGuess":
      "Gioco retrò in stile arcade per indovinare il numero con punteggio e record.",
    "projects.pLumiAi":
      "Web app di AI Super Resolution (ESRGAN) per potenziare foto e video fino a 8× con nitidezza Ultra HD.",
    "projects.pPigGame":
      "Gioco di dadi JavaScript per due giocatori con gestione dei turni, punteggi parziali e strategia.",

    "contact.eyebrow": "Restiamo in contatto",
    "contact.titleLead": "Contattami",
    "contact.titleAccent": "ora!",
    "contact.lead":
      "Vuoi collaborare o hai una domanda sui miei progetti? Scrivimi direttamente via email oppure collegati con me su LinkedIn e GitHub.",
    "contact.copy": "Copia",
    "contact.copied": "Copiata!",

    "footer.madeIn": "Realizzato con cura in Italia.",
  },
};

let currentLang = "en";

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitcher();
  initThemeToggle();
  initMobileMenu();
  initHeaderBehavior();
  initScrollSpy();
  initScrollReveal();
  initProjectFilters();
  initCopyEmail();
  initFooterYear();
});

/* ==========================================================================
   1. LANGUAGE SWITCHER (EN / IT)
   ========================================================================== */
function initLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-switch__btn");
  if (!buttons.length) return;

  const savedLang = localStorage.getItem("portfolio-lang");
  const initialLang = savedLang === "it" || savedLang === "en" ? savedLang : "en";

  const applyLanguage = (lang) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang;

    document.documentElement.lang = lang;
    if (dict["page.title"]) {
      document.title = dict["page.title"];
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    buttons.forEach((btn) => {
      const isSelected = btn.dataset.lang === lang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    localStorage.setItem("portfolio-lang", lang);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang);
      }
    });
  });

  applyLanguage(initialLang);
}

/* ==========================================================================
   2. THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const updateLabel = (theme) => {
    toggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  };

  updateLabel(document.documentElement.getAttribute("data-theme") || "light");

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateLabel(next);
  });
}

/* ==========================================================================
   3. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!menuBtn || !nav) return;

  const setOpen = (isOpen) => {
    nav.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  };

  menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  nav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      setOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && nav.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/* ==========================================================================
   4. SMART STICKY HEADER
   ========================================================================== */
function initHeaderBehavior() {
  const header = document.getElementById("site-header");
  const nav = document.getElementById("primary-nav");
  if (!header) return;

  let lastScrollY = Math.max(window.scrollY, 0);
  const SCROLL_THRESHOLD = 10;

  const onScroll = () => {
    const currentScrollY = Math.max(window.scrollY, 0);
    const isMenuOpen = nav && nav.classList.contains("is-open");

    header.classList.toggle("is-scrolled", currentScrollY > 24);

    if (isMenuOpen || currentScrollY < 120) {
      header.classList.remove("is-hidden");
      lastScrollY = currentScrollY;
      return;
    }

    const delta = currentScrollY - lastScrollY;
    if (Math.abs(delta) < SCROLL_THRESHOLD) return;

    header.classList.toggle("is-hidden", delta > 0);
    lastScrollY = currentScrollY;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   5. ACTIVE NAVIGATION SCROLL SPY
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const linkById = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute("href")?.replace("#", "");
    if (id) linkById.set(id, link);
  });

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => link.classList.remove("active"));
    const targetLink = linkById.get(sectionId);
    if (targetLink) targetLink.classList.add("active");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   6. SCROLL REVEAL & SKILL BAR ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   7. PROJECT CATEGORY FILTERS
   ========================================================================== */
function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      buttons.forEach((item) => {
        const isSelected = item === btn;
        item.classList.toggle("active", isSelected);
        item.setAttribute("aria-selected", String(isSelected));
      });

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-filtered-out", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* ==========================================================================
   8. COPY EMAIL BUTTON
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email");
  if (!copyBtn) return;

  let resetTimer;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const tempInput = document.createElement("textarea");
      tempInput.value = email;
      tempInput.setAttribute("readonly", "");
      tempInput.style.position = "absolute";
      tempInput.style.left = "-9999px";
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    copyBtn.textContent = dict["contact.copied"] || "Copied!";
    copyBtn.classList.add("is-copied");

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      const latestDict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      copyBtn.textContent = latestDict["contact.copy"] || "Copy";
      copyBtn.classList.remove("is-copied");
    }, 2000);
  });
}

/* ==========================================================================
   9. FOOTER YEAR
   ========================================================================== */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
