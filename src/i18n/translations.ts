import type { LocaleCode } from '../data/portfolioContent';

export interface TranslationSchema {
  skipToContent: string;
  nav: {
    work: string;
    about: string;
    resume: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
    navigationLabel: string;
    socialsLabel: string;
    preferencesLabel: string;
  };
  theme: {
    light: string;
    dark: string;
    switchToDark: string;
    switchToLight: string;
  };
  localeLabel: string;
  hero: {
    locatedIn: string;
    scrollPrompt: string;
  };
  intro: {
    manifesto: string;
    subcopy: string;
    aboutButton: string;
  };
  work: {
    recentHeading: string;
    moreWorkButton: string;
    viewCursor: string;
    archiveTitle: string;
    archiveSubtitle: string;
    filterAll: string;
    filterDesign: string;
    filterDevelopment: string;
    viewList: string;
    viewGrid: string;
    columnClient: string;
    columnLocation: string;
    columnServices: string;
    columnYear: string;
    noMatches: string;
  };
  project: {
    backToWork: string;
    role: string;
    client: string;
    year: string;
    location: string;
    visitLive: string;
    viewSource: string;
    challengeHeading: string;
    approachHeading: string;
    deliverablesHeading: string;
    stackHeading: string;
    impactHeading: string;
    nextCaseLabel: string;
  };
  about: {
    heading: string;
    lead: string;
    bioParagraphOne: string;
    bioParagraphTwo: string;
    servicesHeading: string;
    awardsHeading: string;
    educationHeading: string;
    courseworkLabel: string;
    viewResumeCta: string;
  };
  resume: {
    heading: string;
    subtitle: string;
    objectiveHeading: string;
    printButton: string;
    contactButton: string;
    experienceHeading: string;
    projectsHeading: string;
    educationHeading: string;
    courseworkLabel: string;
    skillsHeading: string;
    awardsHeading: string;
  };
  contact: {
    heading: string;
    subtitle: string;
    q1Label: string;
    q1Placeholder: string;
    q2Label: string;
    q2Placeholder: string;
    q3Label: string;
    q3Placeholder: string;
    q4Label: string;
    q4Placeholder: string;
    q5Label: string;
    q5Placeholder: string;
    submitButton: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    validationRequired: string;
    validationEmail: string;
    contactDetailsHeading: string;
    businessDetailsHeading: string;
    localTimeLabel: string;
    socialsHeading: string;
  };
  footer: {
    headlineLine1: string;
    headlineLine2: string;
    ctaButton: string;
    copiedFeedback: string;
    versionLabel: string;
    editionValue: string;
    localTimeLabel: string;
    socialsLabel: string;
  };
  routes: {
    home: string;
    work: string;
    about: string;
    resume: string;
    contact: string;
  };
}

export const TRANSLATIONS: Record<LocaleCode, TranslationSchema> = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      work: 'Work',
      about: 'About',
      resume: 'Resume',
      contact: 'Contact',
      cta: 'Get in touch',
      menu: 'Menu',
      close: 'Close',
      navigationLabel: 'Navigation',
      socialsLabel: 'Socials',
      preferencesLabel: 'Appearance & Language',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
    },
    localeLabel: 'Language',
    hero: {
      locatedIn: 'Located in',
      scrollPrompt: 'Scroll to explore',
    },
    intro: {
      manifesto: 'Building resilient Java full-stack platforms and crisp digital products—from civic transparency tools to real client e-commerce.',
      subcopy: 'Third-year B.Tech (IoT) student strong in Java, data structures, Spring Boot, PostgreSQL, and React—currently seeking a Java Full-Stack Software Development Internship.',
      aboutButton: 'About me',
    },
    work: {
      recentHeading: 'Selected work',
      moreWorkButton: 'All projects',
      viewCursor: 'View',
      archiveTitle: 'Engineering practical full-stack & product experiences',
      archiveSubtitle: 'Deployed civic-tech platforms, hackathon architectures, client commerce builds, and UI/UX product concepts.',
      filterAll: 'All',
      filterDesign: 'Design & UI/UX',
      filterDevelopment: 'Full-Stack Dev',
      viewList: 'List',
      viewGrid: 'Grid',
      columnClient: 'Project',
      columnLocation: 'Context',
      columnServices: 'Focus',
      columnYear: 'Year',
      noMatches: 'No projects match this filter yet.',
    },
    project: {
      backToWork: 'All projects',
      role: 'Focus',
      client: 'Context',
      year: 'Year',
      location: 'Scope',
      visitLive: 'Live site',
      viewSource: 'GitHub repo',
      challengeHeading: 'The Challenge',
      approachHeading: 'The Architecture & Approach',
      deliverablesHeading: 'Deliverables',
      stackHeading: 'Tech Stack',
      impactHeading: 'Project Highlights',
      nextCaseLabel: 'Next project',
    },
    about: {
      heading: 'Engineering thoughtful software with Java, Spring Boot & React',
      lead: 'Third-year B.Tech (IoT) student at Samrat Ashok Technological Institute, Vidisha, based in Bhopal, Madhya Pradesh.',
      bioParagraphOne: 'I focus on writing clean, dependable Java backend services and pairing them with responsive React interfaces. My work spans NetaWatch—a deployed civic-tech platform tracking India’s 543 Lok Sabha MPs—KisanSarthi for Smart India Hackathon 2026, and NICSYS Tea, a direct client e-commerce build with Razorpay integration.',
      bioParagraphTwo: 'Alongside full-stack engineering, I care deeply about product design and usability—prototyping interfaces in Figma for projects like Vessel and ShopAura, and competing in 5+ hackathons including reaching the finals of Algoverse 2024 at Microsoft Office, Noida.',
      servicesHeading: 'What I build',
      awardsHeading: 'Achievements & hackathons',
      educationHeading: 'Education & coursework',
      courseworkLabel: 'Relevant coursework',
      viewResumeCta: 'View full resume',
    },
    resume: {
      heading: 'Curriculum Vitae',
      subtitle: 'B.Tech (IoT) undergraduate seeking a Java Full-Stack Software Development Internship. Structured cleanly for review and PDF print export.',
      objectiveHeading: 'Objective',
      printButton: 'Print / Save PDF',
      contactButton: 'Get in touch',
      experienceHeading: 'Experience',
      projectsHeading: 'Key Projects',
      educationHeading: 'Education',
      courseworkLabel: 'Relevant coursework',
      skillsHeading: 'Technical Skills',
      awardsHeading: 'Achievements & Activities',
    },
    contact: {
      heading: "Let's build something together",
      subtitle: 'Open to Java Full-Stack Software Development Internships, freelance builds, and collaborative engineering opportunities.',
      q1Label: "What's your name?",
      q1Placeholder: 'Priya Sharma *',
      q2Label: "What's your email?",
      q2Placeholder: 'priya@company.com *',
      q3Label: "What's the name of your team or company?",
      q3Placeholder: 'Engineering Team / Startup',
      q4Label: 'What opportunity or project are you reaching out about?',
      q4Placeholder: 'Java Full-Stack Internship, Spring Boot + React Project...',
      q5Label: 'Your message',
      q5Placeholder: 'Hello Ritesh, we would love to discuss... *',
      submitButton: 'Send it',
      successTitle: 'Message received',
      successBody: 'Thank you for reaching out. Your note has been captured—feel free to also email me directly at 7009allthings@gmail.com.',
      sendAnother: 'Send another message',
      validationRequired: 'Please complete your name, email, and message before sending.',
      validationEmail: 'Please enter a valid email address.',
      contactDetailsHeading: 'Contact details',
      businessDetailsHeading: 'Location & availability',
      localTimeLabel: 'Local time',
      socialsHeading: 'Links',
    },
    footer: {
      headlineLine1: "Let's work",
      headlineLine2: 'together',
      ctaButton: 'Get in touch',
      copiedFeedback: 'Copied to clipboard',
      versionLabel: 'Version',
      editionValue: '2026 © Ritesh',
      localTimeLabel: 'Local time',
      socialsLabel: 'Links',
    },
    routes: {
      home: 'Home',
      work: 'Work',
      about: 'About',
      resume: 'Resume',
      contact: 'Contact',
    },
  },
  nl: {
    skipToContent: 'Ga direct naar de hoofdinhoud',
    nav: {
      work: 'Projecten',
      about: 'Over mij',
      resume: 'CV',
      contact: 'Contact',
      cta: 'Neem contact op',
      menu: 'Menu',
      close: 'Sluiten',
      navigationLabel: 'Navigatie',
      socialsLabel: 'Links',
      preferencesLabel: 'Weergave & Taal',
    },
    theme: {
      light: 'Licht',
      dark: 'Donker',
      switchToDark: 'Schakel naar donkere modus',
      switchToLight: 'Schakel naar lichte modus',
    },
    localeLabel: 'Taal',
    hero: {
      locatedIn: 'Gevestigd in',
      scrollPrompt: 'Scroll om te ontdekken',
    },
    intro: {
      manifesto: 'Het bouwen van robuuste Java full-stack platforms en heldere digitale producten—van civic-tech tot e-commerce voor echte klanten.',
      subcopy: 'Derdejaars B.Tech (IoT) student sterk in Java, datastructuren, Spring Boot, PostgreSQL en React—op zoek naar een Java Full-Stack stage.',
      aboutButton: 'Over mij',
    },
    work: {
      recentHeading: 'Uitgelicht werk',
      moreWorkButton: 'Alle projecten',
      viewCursor: 'Bekijk',
      archiveTitle: 'Praktische full-stack en productervaringen',
      archiveSubtitle: 'Live civic-tech platforms, hackathon-architecturen, e-commerce klantprojecten en UI/UX-concepten.',
      filterAll: 'Alles',
      filterDesign: 'Ontwerp & UI/UX',
      filterDevelopment: 'Full-Stack Dev',
      viewList: 'Lijst',
      viewGrid: 'Raster',
      columnClient: 'Project',
      columnLocation: 'Context',
      columnServices: 'Focus',
      columnYear: 'Jaar',
      noMatches: 'Geen projecten gevonden voor dit filter.',
    },
    project: {
      backToWork: 'Alle projecten',
      role: 'Focus',
      client: 'Context',
      year: 'Jaar',
      location: 'Bereik',
      visitLive: 'Live website',
      viewSource: 'GitHub-repo',
      challengeHeading: 'De Uitdaging',
      approachHeading: 'Architectuur & Aanpak',
      deliverablesHeading: 'Oplevering',
      stackHeading: 'Tech Stack',
      impactHeading: 'Hoogtepunten',
      nextCaseLabel: 'Volgend project',
    },
    about: {
      heading: 'Doordachte software bouwen met Java, Spring Boot & React',
      lead: 'Derdejaars B.Tech (IoT) student aan het Samrat Ashok Technological Institute, Vidisha, vanuit Bhopal, Madhya Pradesh.',
      bioParagraphOne: 'Ik richt mij op het schrijven van betrouwbare Java-backends gekoppeld aan responsieve React-interfaces. Mijn werk omvat NetaWatch voor 543 Indiase parlementsleden, KisanSarthi voor Smart India Hackathon 2026 en NICSYS Tea met Razorpay-betalingen.',
      bioParagraphTwo: 'Naast full-stack engineering ontwerp ik gebruikersgerichte interfaces in Figma voor projecten als Vessel en ShopAura, en nam ik deel aan meer dan 5 hackathons waaronder de finale van Algoverse 2024 bij Microsoft Office, Noida.',
      servicesHeading: 'Wat ik bouw',
      awardsHeading: 'Prestaties & hackathons',
      educationHeading: 'Opleiding & vakken',
      courseworkLabel: 'Relevante vakken',
      viewResumeCta: 'Bekijk volledig CV',
    },
    resume: {
      heading: 'Curriculum Vitae',
      subtitle: 'B.Tech (IoT) student op zoek naar een Java Full-Stack Software Development stage. Overzichtelijk en direct printbaar als PDF.',
      objectiveHeading: 'Doelstelling',
      printButton: 'Print / Opslaan als PDF',
      contactButton: 'Neem contact op',
      experienceHeading: 'Ervaring',
      projectsHeading: 'Belangrijkste Projecten',
      educationHeading: 'Opleiding',
      courseworkLabel: 'Relevante vakken',
      skillsHeading: 'Technische Vaardigheden',
      awardsHeading: 'Prestaties & Activiteiten',
    },
    contact: {
      heading: 'Laten we samen iets bouwen',
      subtitle: 'Beschikbaar voor Java Full-Stack stages, freelance opdrachten en samenwerkingen.',
      q1Label: 'Wat is je naam?',
      q1Placeholder: 'Sanne de Vries *',
      q2Label: 'Wat is je e-mailadres?',
      q2Placeholder: 'sanne@bedrijf.nl *',
      q3Label: 'Wat is de naam van je team of bedrijf?',
      q3Placeholder: 'Engineering Team',
      q4Label: 'Over welke stage of welk project neem je contact op?',
      q4Placeholder: 'Java Full-Stack stage, Spring Boot + React project...',
      q5Label: 'Je bericht',
      q5Placeholder: 'Hallo Ritesh, we bespreken graag... *',
      submitButton: 'Verstuur',
      successTitle: 'Bericht ontvangen',
      successBody: 'Bedankt voor je bericht. Je kunt mij ook direct mailen op 7009allthings@gmail.com.',
      sendAnother: 'Nog een bericht sturen',
      validationRequired: 'Vul je naam, e-mailadres en bericht in voordat je verstuurt.',
      validationEmail: 'Voer een geldig e-mailadres in.',
      contactDetailsHeading: 'Contactgegevens',
      businessDetailsHeading: 'Locatie & beschikbaarheid',
      localTimeLabel: 'Lokale tijd',
      socialsHeading: 'Links',
    },
    footer: {
      headlineLine1: 'Laten we',
      headlineLine2: 'samenwerken',
      ctaButton: 'Neem contact op',
      copiedFeedback: 'Gekopieerd naar klembord',
      versionLabel: 'Versie',
      editionValue: '2026 © Ritesh',
      localTimeLabel: 'Lokale tijd',
      socialsLabel: 'Links',
    },
    routes: {
      home: 'Home',
      work: 'Projecten',
      about: 'Over mij',
      resume: 'CV',
      contact: 'Contact',
    },
  },
  de: {
    skipToContent: 'Zum Hauptinhalt springen',
    nav: {
      work: 'Projekte',
      about: 'Über mich',
      resume: 'Lebenslauf',
      contact: 'Kontakt',
      cta: 'Kontakt aufnehmen',
      menu: 'Menü',
      close: 'Schließen',
      navigationLabel: 'Navigation',
      socialsLabel: 'Links',
      preferencesLabel: 'Darstellung & Sprache',
    },
    theme: {
      light: 'Hell',
      dark: 'Dunkel',
      switchToDark: 'Zum Dunkelmodus wechseln',
      switchToLight: 'Zum Hellmodus wechseln',
    },
    localeLabel: 'Sprache',
    hero: {
      locatedIn: 'Ansässig in',
      scrollPrompt: 'Scrollen zum Entdecken',
    },
    intro: {
      manifesto: 'Entwicklung stabiler Java-Full-Stack-Plattformen und klarer digitaler Produkte—von Civic-Tech bis Kunden-E-Commerce.',
      subcopy: 'B.Tech-Student (IoT) im dritten Jahr mit Stärke in Java, Datenstrukturen, Spring Boot, PostgreSQL und React—auf der Suche nach einem Java Full-Stack-Praktikum.',
      aboutButton: 'Über mich',
    },
    work: {
      recentHeading: 'Ausgewählte Projekte',
      moreWorkButton: 'Alle Projekte',
      viewCursor: 'Ansehen',
      archiveTitle: 'Praxisnahe Full-Stack- und Produkterlebnisse',
      archiveSubtitle: 'Produktiv laufende Civic-Tech-Plattformen, Hackathon-Architekturen, Kunden-Shops und UI/UX-Konzepte.',
      filterAll: 'Alle',
      filterDesign: 'Design & UI/UX',
      filterDevelopment: 'Full-Stack Dev',
      viewList: 'Liste',
      viewGrid: 'Raster',
      columnClient: 'Projekt',
      columnLocation: 'Kontext',
      columnServices: 'Fokus',
      columnYear: 'Jahr',
      noMatches: 'Keine Projekte für diesen Filter gefunden.',
    },
    project: {
      backToWork: 'Alle Projekte',
      role: 'Fokus',
      client: 'Kontext',
      year: 'Jahr',
      location: 'Umfang',
      visitLive: 'Live-Website',
      viewSource: 'GitHub-Repo',
      challengeHeading: 'Die Herausforderung',
      approachHeading: 'Architektur & Ansatz',
      deliverablesHeading: 'Ergebnisse',
      stackHeading: 'Tech-Stack',
      impactHeading: 'Highlights',
      nextCaseLabel: 'Nächstes Projekt',
    },
    about: {
      heading: 'Durchdachte Software mit Java, Spring Boot & React',
      lead: 'B.Tech-Student (IoT) im dritten Jahr am Samrat Ashok Technological Institute, Vidisha, mit Wohnsitz in Bhopal, Madhya Pradesh.',
      bioParagraphOne: 'Ich entwickle saubere Java-Backends mit Spring Boot und PostgreSQL sowie schnelle React-Oberflächen. Zu meinen Projekten zählen NetaWatch für 543 indische Abgeordnete, KisanSarthi für den Smart India Hackathon 2026 und NICSYS Tea mit Razorpay-Checkout.',
      bioParagraphTwo: 'Neben Full-Stack-Engineering gestalte ich Produkt-Interfaces in Figma (Vessel, ShopAura) und habe an über 5 Hackathons teilgenommen, darunter als Finalist bei Algoverse 2024 im Microsoft Office Noida.',
      servicesHeading: 'Was ich entwickle',
      awardsHeading: 'Erfolge & Hackathons',
      educationHeading: 'Studium & Kurse',
      courseworkLabel: 'Relevante Kurse',
      viewResumeCta: 'Lebenslauf ansehen',
    },
    resume: {
      heading: 'Lebenslauf',
      subtitle: 'B.Tech-Student (IoT) auf der Suche nach einem Java Full-Stack-Praktikum. Übersichtlich strukturiert und druckbereit.',
      objectiveHeading: 'Zielsetzung',
      printButton: 'Drucken / Als PDF speichern',
      contactButton: 'Kontakt aufnehmen',
      experienceHeading: 'Erfahrung',
      projectsHeading: 'Wichtige Projekte',
      educationHeading: 'Ausbildung',
      courseworkLabel: 'Relevante Kurse',
      skillsHeading: 'Technische Fähigkeiten',
      awardsHeading: 'Erfolge & Aktivitäten',
    },
    contact: {
      heading: 'Lassen Sie uns gemeinsam bauen',
      subtitle: 'Offen für Java Full-Stack-Praktika, Kundenprojekte und spannende Engineering-Teams.',
      q1Label: 'Wie heißen Sie?',
      q1Placeholder: 'Clara Weber *',
      q2Label: 'Wie lautet Ihre E-Mail-Adresse?',
      q2Placeholder: 'clara@unternehmen.de *',
      q3Label: 'Wie heißt Ihr Unternehmen oder Team?',
      q3Placeholder: 'Engineering Team',
      q4Label: 'Worum geht es bei Ihrer Anfrage?',
      q4Placeholder: 'Java Full-Stack Praktikum, Spring Boot + React Projekt...',
      q5Label: 'Ihre Nachricht',
      q5Placeholder: 'Hallo Ritesh, wir möchten gerne sprechen über... *',
      submitButton: 'Absenden',
      successTitle: 'Nachricht erhalten',
      successBody: 'Vielen Dank für Ihre Nachricht. Sie erreichen mich auch direkt unter 7009allthings@gmail.com.',
      sendAnother: 'Weitere Nachricht senden',
      validationRequired: 'Bitte füllen Sie Name, E-Mail-Adresse und Nachricht aus.',
      validationEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      contactDetailsHeading: 'Kontaktdaten',
      businessDetailsHeading: 'Standort & Verfügbarkeit',
      localTimeLabel: 'Ortszeit',
      socialsHeading: 'Links',
    },
    footer: {
      headlineLine1: 'Lassen Sie uns',
      headlineLine2: 'zusammenarbeiten',
      ctaButton: 'Kontakt aufnehmen',
      copiedFeedback: 'In Zwischenablage kopiert',
      versionLabel: 'Version',
      editionValue: '2026 © Ritesh',
      localTimeLabel: 'Ortszeit',
      socialsLabel: 'Links',
    },
    routes: {
      home: 'Start',
      work: 'Projekte',
      about: 'Über mich',
      resume: 'Lebenslauf',
      contact: 'Kontakt',
    },
  },
  es: {
    skipToContent: 'Saltar al contenido principal',
    nav: {
      work: 'Proyectos',
      about: 'Sobre mí',
      resume: 'Currículum',
      contact: 'Contacto',
      cta: 'Contactar',
      menu: 'Menú',
      close: 'Cerrar',
      navigationLabel: 'Navegación',
      socialsLabel: 'Enlaces',
      preferencesLabel: 'Apariencia e Idioma',
    },
    theme: {
      light: 'Claro',
      dark: 'Oscuro',
      switchToDark: 'Cambiar a modo oscuro',
      switchToLight: 'Cambiar a modo claro',
    },
    localeLabel: 'Idioma',
    hero: {
      locatedIn: 'Ubicado en',
      scrollPrompt: 'Desplaza para explorar',
    },
    intro: {
      manifesto: 'Construyendo plataformas Java full-stack sólidas y productos digitales claros—desde tecnología cívica hasta e-commerce para clientes reales.',
      subcopy: 'Estudiante de tercer año de B.Tech (IoT) fuerte en Java, estructuras de datos, Spring Boot, PostgreSQL y React—buscando prácticas en Desarrollo Java Full-Stack.',
      aboutButton: 'Sobre mí',
    },
    work: {
      recentHeading: 'Proyectos destacados',
      moreWorkButton: 'Todos los proyectos',
      viewCursor: 'Ver',
      archiveTitle: 'Ingeniería full-stack y experiencias de producto',
      archiveSubtitle: 'Plataformas cívicas en producción, arquitecturas de hackathon, e-commerce para clientes y diseños UI/UX.',
      filterAll: 'Todos',
      filterDesign: 'Diseño y UI/UX',
      filterDevelopment: 'Desarrollo Full-Stack',
      viewList: 'Lista',
      viewGrid: 'Cuadrícula',
      columnClient: 'Proyecto',
      columnLocation: 'Contexto',
      columnServices: 'Enfoque',
      columnYear: 'Año',
      noMatches: 'Aún no hay proyectos para este filtro.',
    },
    project: {
      backToWork: 'Todos los proyectos',
      role: 'Enfoque',
      client: 'Contexto',
      year: 'Año',
      location: 'Alcance',
      visitLive: 'Sitio en vivo',
      viewSource: 'Repo GitHub',
      challengeHeading: 'El Desafío',
      approachHeading: 'Arquitectura y Enfoque',
      deliverablesHeading: 'Entregables',
      stackHeading: 'Tecnologías',
      impactHeading: 'Aspectos Clave',
      nextCaseLabel: 'Siguiente proyecto',
    },
    about: {
      heading: 'Software bien diseñado con Java, Spring Boot y React',
      lead: 'Estudiante de tercer año de B.Tech (IoT) en Samrat Ashok Technological Institute, Vidisha, radicado en Bhopal, Madhya Pradesh.',
      bioParagraphOne: 'Me especializo en servicios backend con Java, Spring Boot y PostgreSQL combinados con interfaces rápidas en React. Entre mis proyectos destacan NetaWatch para 543 parlamentarios en India, KisanSarthi para Smart India Hackathon 2026 y NICSYS Tea con pagos Razorpay.',
      bioParagraphTwo: 'Además de la ingeniería full-stack, diseño productos en Figma como Vessel y ShopAura, y he participado en más de 5 hackathons, siendo finalista en Algoverse 2024 en Microsoft Office, Noida.',
      servicesHeading: 'Qué construyo',
      awardsHeading: 'Logros y hackathons',
      educationHeading: 'Educación y asignaturas',
      courseworkLabel: 'Asignaturas relevantes',
      viewResumeCta: 'Ver currículum completo',
    },
    resume: {
      heading: 'Currículum Vitae',
      subtitle: 'Estudiante de B.Tech (IoT) en busca de prácticas de Desarrollo Full-Stack Java. Estructurado para consulta rápida e impresión en PDF.',
      objectiveHeading: 'Objetivo',
      printButton: 'Imprimir / Guardar PDF',
      contactButton: 'Contactar',
      experienceHeading: 'Experiencia',
      projectsHeading: 'Proyectos Clave',
      educationHeading: 'Educación',
      courseworkLabel: 'Asignaturas relevantes',
      skillsHeading: 'Habilidades Técnicas',
      awardsHeading: 'Logros y Actividades',
    },
    contact: {
      heading: 'Construyamos algo juntos',
      subtitle: 'Disponible para prácticas de Desarrollo Full-Stack Java, proyectos para clientes y equipos de ingeniería.',
      q1Label: '¿Cuál es tu nombre?',
      q1Placeholder: 'Sofía Martínez *',
      q2Label: '¿Cuál es tu correo electrónico?',
      q2Placeholder: 'sofia@empresa.com *',
      q3Label: '¿Cuál es el nombre de tu empresa o equipo?',
      q3Placeholder: 'Equipo de Ingeniería',
      q4Label: '¿Sobre qué oportunidad o proyecto me escribes?',
      q4Placeholder: 'Prácticas Java Full-Stack, proyecto Spring Boot + React...',
      q5Label: 'Tu mensaje',
      q5Placeholder: 'Hola Ritesh, nos gustaría conversar sobre... *',
      submitButton: 'Enviar',
      successTitle: 'Mensaje recibido',
      successBody: 'Gracias por escribir. También puedes contactarme directamente en 7009allthings@gmail.com.',
      sendAnother: 'Enviar otro mensaje',
      validationRequired: 'Por favor completa tu nombre, correo electrónico y mensaje.',
      validationEmail: 'Por favor introduce un correo electrónico válido.',
      contactDetailsHeading: 'Datos de contacto',
      businessDetailsHeading: 'Ubicación y disponibilidad',
      localTimeLabel: 'Hora local',
      socialsHeading: 'Enlaces',
    },
    footer: {
      headlineLine1: 'Trabajemos',
      headlineLine2: 'juntos',
      ctaButton: 'Contactar',
      copiedFeedback: 'Copiado al portapapeles',
      versionLabel: 'Versión',
      editionValue: '2026 © Ritesh',
      localTimeLabel: 'Hora local',
      socialsLabel: 'Enlaces',
    },
    routes: {
      home: 'Inicio',
      work: 'Proyectos',
      about: 'Sobre mí',
      resume: 'Currículum',
      contact: 'Contacto',
    },
  },
};

export const SUPPORTED_LOCALES: { code: LocaleCode; label: string; nativeName: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'nl', label: 'NL', nativeName: 'Nederlands' },
  { code: 'de', label: 'DE', nativeName: 'Deutsch' },
  { code: 'es', label: 'ES', nativeName: 'Español' },
];
