export type LocaleCode = 'en' | 'nl' | 'de' | 'es';

export type ProjectCategory = 'design' | 'development' | 'both';

export interface ProjectMetric {
  value: string;
  label: Record<LocaleCode, string>;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: ProjectCategory;
  featured?: boolean;
  statusLabel: Record<LocaleCode, string>;
  roleLabel: Record<LocaleCode, string>;
  location: string;
  image: string;
  accentBg: string;
  liveUrl?: string;
  githubUrl?: string;
  summary: Record<LocaleCode, string>;
  challenge: Record<LocaleCode, string>;
  approach: Record<LocaleCode, string>;
  deliverables: string[];
  stack: string[];
  metrics: ProjectMetric[];
}

export interface ExperienceItem {
  id: string;
  role: Record<LocaleCode, string>;
  company: string;
  location: string;
  period: string;
  stack: string[];
  summary: Record<LocaleCode, string>;
  highlights: Record<LocaleCode, string[]>;
}

export interface EducationItem {
  id: string;
  degree: Record<LocaleCode, string>;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  coursework: string[];
  details: Record<LocaleCode, string>;
}

export interface CapabilityItem {
  index: string;
  title: Record<LocaleCode, string>;
  description: Record<LocaleCode, string>;
}

export interface SkillGroup {
  category: Record<LocaleCode, string>;
  items: string[];
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  project: string;
}

export interface GalleryFrame {
  id: string;
  title: string;
  image: string;
  backdropLight: string;
  backdropDark: string;
  projectSlug: string;
}

/**
 * Central content file containing Ritesh's resume, projects, and profile details.
 */
export const PORTFOLIO_PROFILE = {
  firstName: 'Ritesh',
  lastName: 'Choubey',
  fullName: 'Ritesh Choubey',
  brandMark: 'Code by Ritesh',
  rolePrimary: {
    en: 'Java Full-Stack Developer & Designer',
    nl: 'Java Full-Stack Ontwikkelaar & Ontwerper',
    de: 'Java Full-Stack-Entwickler & Designer',
    es: 'Desarrollador Java Full-Stack y Diseñador',
  } as Record<LocaleCode, string>,
  objective: {
    en: 'Third-year B.Tech (IoT) student seeking a Java Full-Stack Software Development Internship. Strong in Java and data structures, building full-stack projects with Spring Boot, PostgreSQL and React, including a deployed civic-tech platform and a real client e-commerce project.',
    nl: 'Derdejaars B.Tech (IoT) student op zoek naar een Java Full-Stack stage. Sterk in Java en datastructuren, met full-stack projecten in Spring Boot, PostgreSQL en React—waaronder een live civic-tech platform en een e-commerce klantproject.',
    de: 'B.Tech-Student (IoT) im dritten Jahr auf der Suche nach einem Java Full-Stack-Praktikum. Stark in Java und Datenstrukturen, mit Projekten in Spring Boot, PostgreSQL und React, darunter eine produktive Civic-Tech-Plattform und ein Kunden-E-Commerce-Projekt.',
    es: 'Estudiante de tercer año de B.Tech (IoT) en busca de prácticas en Desarrollo Full-Stack Java. Sólido en Java y estructuras de datos, construyendo proyectos con Spring Boot, PostgreSQL y React, incluyendo una plataforma cívica desplegada y un e-commerce para cliente real.',
  } as Record<LocaleCode, string>,
  locationCity: 'Bhopal, MP',
  locationCountry: {
    en: 'India',
    nl: 'India',
    de: 'Indien',
    es: 'India',
  } as Record<LocaleCode, string>,
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  email: '7009allthings@gmail.com',
  phone: '+91 9464835265',
  portraitImage: '/src/assets/images/ritesh_hero_portrait_1795734219882.jpg',
  copyrightYear: '2026',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Ritesh7009' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/riteshkumarchoubey/' },
    { label: 'NetaWatch', href: 'https://netawatch.ai.studio' },
    { label: 'KisanSarthi', href: 'https://kisansarthi.ai.studio' },
  ],
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'netawatch',
    title: 'NetaWatch',
    client: 'Civic-Tech Platform (Deployed)',
    year: '2026',
    category: 'development',
    featured: true,
    statusLabel: {
      en: 'Live in Production',
      nl: 'Live in productie',
      de: 'Live in Produktion',
      es: 'En producción',
    },
    roleLabel: {
      en: 'Full-Stack Development',
      nl: 'Full-Stack Ontwikkeling',
      de: 'Full-Stack-Entwicklung',
      es: 'Desarrollo Full-Stack',
    },
    location: 'India · 543 Constituencies',
    image: '/src/assets/images/project_netawatch_civic_1795734221255.jpg',
    accentBg: '#D4CFC7',
    liveUrl: 'https://netawatch.ai.studio',
    githubUrl: 'https://github.com/Ritesh7009/netawatch',
    summary: {
      en: "Full-stack civic-tech platform tracking India's 543 Lok Sabha MPs across financial disclosures, criminal and judicial declarations, parliamentary attendance, dynasty mapping, and constituency GIS data.",
      nl: 'Full-stack civic-tech platform dat alle 543 Indiase Lok Sabha-parlementsleden volgt op financiële gegevens, gerechtelijke verklaringen, aanwezigheid, dynastie-overzichten en GIS-data.',
      de: 'Full-Stack-Civic-Tech-Plattform zur transparenten Darstellung aller 543 indischen Lok-Sabha-Abgeordneten inklusive Finanzen, juristischer Angaben, Anwesenheit und GIS-Daten.',
      es: 'Plataforma cívica full-stack que monitorea a los 543 parlamentarios del Lok Sabha en India: declaraciones financieras, judiciales, asistencia parlamentaria, linajes y datos GIS.',
    },
    challenge: {
      en: 'Public parliamentary records, asset affidavits, judicial filings, and constituency boundary data are scattered across dense government portals—making accountability research slow for everyday citizens.',
      nl: 'Openbare parlementaire dossiers, vermogensopgaven en kiesdistrictdata zijn versnipperd over complexe overheidsportalen, waardoor controle voor burgers lastig is.',
      de: 'Öffentliche Parlamentsdaten, Vermögensangaben und Wahlkreis-Geodaten sind über unübersichtliche Portale verstreut und für Bürger schwer vergleichbar.',
      es: 'Los registros parlamentarios, declaraciones patrimoniales y mapas electorales están dispersos en portales complejos, dificultando la consulta ciudadana.',
    },
    approach: {
      en: 'Designed a Java 17 Spring Boot REST backend backed by PostgreSQL with JWT-based authentication, paired with a fast React 18 + TypeScript + Tailwind CSS frontend built with an AI-assisted workflow and prepared for WebMCP agentic tooling.',
      nl: 'Een Java 17 Spring Boot REST-backend met PostgreSQL en JWT-authenticatie gebouwd, gekoppeld aan een snelle React 18 + TypeScript frontend voorbereid op WebMCP agentic tooling.',
      de: 'Entwicklung eines Java-17-Spring-Boot-REST-Backends mit PostgreSQL und JWT-Authentifizierung sowie eines schnellen React-18-TypeScript-Frontends vorbereitet für WebMCP-Tooling.',
      es: 'Arquitectura de backend REST en Java 17 y Spring Boot con PostgreSQL y autenticación JWT, conectado a un frontend en React 18 + TypeScript preparado para WebMCP.',
    },
    deliverables: ['Spring Boot REST API', 'PostgreSQL Data Modeling', 'JWT Authentication', 'WebMCP-Ready React UI'],
    stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Spring Boot (Java 17)', 'PostgreSQL', 'Maven', 'JWT'],
    metrics: [
      { value: '543', label: { en: 'Lok Sabha MPs Tracked', nl: 'Lok Sabha-leden gevolgd', de: 'Erfasste Abgeordnete', es: 'Diputados monitoreados' } },
      { value: '5', label: { en: 'Accountability Dimensions', nl: 'Transparantie-dimensies', de: 'Transparenz-Dimensionen', es: 'Dimensiones de transparencia' } },
      { value: 'Live', label: { en: 'Production Deployment', nl: 'Productie-implementatie', de: 'Produktiv-Deployment', es: 'Despliegue en producción' } },
    ],
  },
  {
    slug: 'kisansarthi',
    title: 'KisanSarthi',
    client: 'Smart India Hackathon 2026',
    year: '2026',
    category: 'development',
    featured: true,
    statusLabel: {
      en: 'SIH 2026 · SIH26032',
      nl: 'SIH 2026 · SIH26032',
      de: 'SIH 2026 · SIH26032',
      es: 'SIH 2026 · SIH26032',
    },
    roleLabel: {
      en: 'Architecture & Full-Stack',
      nl: 'Architectuur & Full-Stack',
      de: 'Architektur & Full-Stack',
      es: 'Arquitectura y Full-Stack',
    },
    location: 'Smart India Hackathon 2026',
    image: '/src/assets/images/project_kisansarthi_agri_1795734223163.jpg',
    accentBg: '#D8CFC2',
    liveUrl: 'https://kisansarthi.ai.studio',
    githubUrl: 'https://github.com/Ritesh7009/KisanSarthi',
    summary: {
      en: "Farmer-centric procurement system engineered to reduce waiting times at agricultural procurement centers through center comparison by distance and queue, AI slot allocation, and real-time digital tokens.",
      nl: 'Boergericht inkoopsysteem om wachttijden bij inkoopcentra te verkorten via vergelijking op afstand en wachtrij, AI-tijdslottoewijzing en digitale tokens met live updates.',
      de: 'Landwirt-zentriertes Beschaffungssystem zur Verkürzung von Wartezeiten durch Standort- und Warteschlangenvergleich, KI-Slotvergabe und digitale Live-Tokens.',
      es: 'Sistema de acopio centrado en agricultores para reducir tiempos de espera mediante comparación de centros por distancia y fila, asignación de turnos con IA y tokens digitales en vivo.',
    },
    challenge: {
      en: 'During peak harvest windows, farmers frequently wait hours or days at congested procurement centers without visibility into queue depth, travel distance tradeoffs, or expected unloading windows.',
      nl: 'Tijdens piekoogsten wachten boeren vaak uren of dagen bij drukke inkoopcentra zonder zicht op wachtrijen of verwachte lostijden.',
      de: 'Während der Erntesaison warten Landwirte oft stunden- oder tagelang an überlasteten Sammelstellen ohne Echtzeit-Einblick in Warteschlangen.',
      es: 'En temporada alta de cosecha, los agricultores esperan horas en centros congestionados sin visibilidad del tamaño de fila ni horarios de atención.',
    },
    approach: {
      en: 'Architected a Java 17 Spring Boot REST + WebSocket backend with Spring Security, PostgreSQL persistence, Redis for live queue state synchronization, React for real-time farmer dashboards, and a planned Python scikit-learn microservice for congestion prediction.',
      nl: 'Een Java 17 Spring Boot REST + WebSocket backend opgezet met Spring Security, PostgreSQL, Redis voor live wachtrijstatus, React en een Python scikit-learn microservice voor druktevoorspelling.',
      de: 'Entwurf eines Java-17-Spring-Boot-REST- und WebSocket-Backends mit Spring Security, PostgreSQL, Redis für Live-Warteschlangen, React und einem Python-scikit-learn-Microservice.',
      es: 'Arquitectura con Spring Boot REST y WebSockets en Java 17, Spring Security, PostgreSQL, Redis para estado de filas en tiempo real, React y microservicio en Python scikit-learn.',
    },
    deliverables: ['REST + WebSocket Backend', 'Redis Live Queue State', 'Digital Token Flow', 'ML Congestion Prediction Design'],
    stack: ['Java 17', 'Spring Boot', 'WebSocket', 'Spring Security', 'PostgreSQL', 'Redis', 'React', 'Python scikit-learn'],
    metrics: [
      { value: 'SIH26032', label: { en: 'Smart India Hackathon Problem', nl: 'SIH Probleemstelling', de: 'SIH Aufgabenstellung', es: 'Reto Smart India Hackathon' } },
      { value: 'Real-Time', label: { en: 'WebSocket + Redis Queue Sync', nl: 'WebSocket + Redis synchronisatie', de: 'WebSocket + Redis Live-Sync', es: 'Sincronización WebSocket + Redis' } },
      { value: 'AI Slots', label: { en: 'Predicted Wait & Token Routing', nl: 'Voorspelde wachttijd & tokens', de: 'Wartezeitprognose & Tokens', es: 'Turnos y espera predictiva' } },
    ],
  },
  {
    slug: 'nicsys-tea',
    title: 'NICSYS Tea',
    client: 'Client E-Commerce Project',
    year: '2026',
    category: 'both',
    featured: true,
    statusLabel: {
      en: 'Client Commission',
      nl: 'Klantproject',
      de: 'Kundenprojekt',
      es: 'Proyecto de cliente',
    },
    roleLabel: {
      en: 'Design, Branding & E-Commerce',
      nl: 'Ontwerp, Branding & E-Commerce',
      de: 'Design, Branding & E-Commerce',
      es: 'Diseño, Marca y E-Commerce',
    },
    location: 'Direct Client Collaboration',
    image: '/src/assets/images/project_nicsys_tea_1795734223101.jpg',
    accentBg: '#DDD6CC',
    liveUrl: 'https://nicsys.ai.studio',
    summary: {
      en: 'Custom direct-to-consumer e-commerce website featuring seamless order placement and Razorpay checkout integration, paired with hands-on brand identity and packaging direction with the founder.',
      nl: 'Op maat gemaakte e-commercewebsite met bestelproces en Razorpay-betalingen voor een theemerk, inclusief directe samenwerking met de eigenaar aan merkidentiteit en verpakking.',
      de: 'Maßgeschneiderter E-Commerce-Shop mit Bestellabwicklung und Razorpay-Zahlungsintegration für eine Teemarke inklusive Zusammenarbeit an Markenidentität und Verpackung.',
      es: 'Sitio e-commerce a medida con flujo de pedidos e integración de pagos con Razorpay para una marca de té, colaborando directamente con el propietario en identidad y empaque.',
    },
    challenge: {
      en: 'NICSYS Tea needed to transition into direct online sales with a cohesive, memorable brand presence, reliable order tracking, and trusted Indian payment processing.',
      nl: 'NICSYS Tea wilde rechtstreeks online verkopen met een herkenbare merkuitstraling, betrouwbare orderafhandeling en vertrouwde betaalintegratie.',
      de: 'NICSYS Tea benötigte einen direkten Online-Vertriebskanal mit konsistenter Markenästhetik, verlässlichem Bestellfluss und sicherer Zahlungsabwicklung.',
      es: 'NICSYS Tea necesitaba lanzar ventas directas online con una identidad memorable, gestión confiable de pedidos y pasarela de pagos local.',
    },
    approach: {
      en: 'Collaborated directly with the tea brand owner on visual identity and physical packaging direction while engineering a custom backend, storefront order flow, and Razorpay checkout integration.',
      nl: 'Direct samengewerkt met de oprichter aan merkidentiteit en verpakking, gecombineerd met een eigen backend, winkelwagenflow en Razorpay-koppeling.',
      de: 'Direkte Zusammenarbeit mit dem Gründer bei Markenidentität und Verpackung sowie Entwicklung eines eigenen Backends mit Bestellprozess und Razorpay-Checkout.',
      es: 'Trabajo directo con el fundador en identidad visual y empaque, desarrollando un backend personalizado, catálogo de pedidos e integración de pagos Razorpay.',
    },
    deliverables: ['Custom Storefront & Backend', 'Razorpay Payment Integration', 'Brand Identity Direction', 'Packaging Consultation'],
    stack: ['React', 'Custom Backend', 'Razorpay', 'Tailwind CSS', 'Brand Identity'],
    metrics: [
      { value: 'Razorpay', label: { en: 'Integrated Payment Checkout', nl: 'Geïntegreerde betaalkoppeling', de: 'Integrierter Zahlungs-Checkout', es: 'Pasarela de pago integrada' } },
      { value: 'End-to-End', label: { en: 'Brand, Packaging & Web Build', nl: 'Merk, verpakking & web', de: 'Marke, Verpackung & Web', es: 'Marca, empaque y web' } },
      { value: 'Live', label: { en: 'Active Client Storefront', nl: 'Actieve klantwinkel', de: 'Aktiver Kundenshop', es: 'Tienda activa del cliente' } },
    ],
  },
  {
    slug: 'gigidentity',
    title: 'GigIdentity',
    client: 'Algoverse 2024 Finalist',
    year: '2024',
    category: 'both',
    featured: true,
    statusLabel: {
      en: 'Finalist · Microsoft Office, Noida',
      nl: 'Finalist · Microsoft Office, Noida',
      de: 'Finalist · Microsoft Office, Noida',
      es: 'Finalista · Microsoft Office, Noida',
    },
    roleLabel: {
      en: 'Product Design & Engineering',
      nl: 'Productontwerp & Engineering',
      de: 'Produktdesign & Entwicklung',
      es: 'Diseño de Producto e Ingeniería',
    },
    location: 'Microsoft Office, Noida',
    image: '/src/assets/images/project_gigidentity_vessel_1795734224352.jpg',
    accentBg: '#CFD2D6',
    githubUrl: 'https://github.com/Ritesh7009',
    summary: {
      en: 'Digital identity platform enabling gig workers and independent freelancers to organize, verify, and retrieve their professional records through a structured and secure identity layer.',
      nl: 'Digitaal identiteitsplatform waarmee gig-workers en freelancers hun professionele gegevens gestructureerd en veilig kunnen beheren en delen.',
      de: 'Digitale Identitätsplattform für Gig-Worker und Freelancer zur strukturierten, sicheren Verwaltung und Abrufbarkeit beruflicher Nachweise.',
      es: 'Plataforma de identidad digital que permite a trabajadores independientes organizar, gestionar y compartir su historial profesional de forma estructurada y segura.',
    },
    challenge: {
      en: 'Gig workers often lose work history, ratings, and credentials when switching platforms because their professional track record is siloed inside proprietary apps.',
      nl: 'Gig-workers verliezen vaak hun werkhistorie en referenties bij het wisselen van platform doordat gegevens opgesloten zitten in losse apps.',
      de: 'Gig-Worker verlieren beim Plattformwechsel häufig ihre Arbeitshistorie und Nachweise, da Daten in geschlossenen Apps isoliert sind.',
      es: 'Los trabajadores independientes pierden historial y credenciales al cambiar de plataforma debido a silos cerrados.',
    },
    approach: {
      en: 'Designed and prototyped a portable, security-first identity workspace allowing freelancers to structure credentials and present verifiable work summaries cleanly—earning Finalist recognition at Algoverse 2024 hosted at Microsoft Office, Noida.',
      nl: 'Een draagbare, veilige identiteitsomgeving ontworpen en gebouwd waarmee freelancers geverifieerde profielen beheren—finalist bij Algoverse 2024 bij Microsoft Office, Noida.',
      de: 'Konzeption und Prototyp einer portablen, sicheren Identitätslösung für verifizierbare Arbeitsnachweise — Finalist bei Algoverse 2024 im Microsoft Office Noida.',
      es: 'Diseño y prototipo de una identidad portable y segura para presentar credenciales verificables, alcanzando la final en Algoverse 2024 en Microsoft Office, Noida.',
    },
    deliverables: ['Digital Identity Architecture', 'Product UX & Flow', 'Hackathon Prototype', 'Finalist Pitch'],
    stack: ['React', 'JavaScript', 'JWT Concepts', 'REST APIs', 'UI/UX Prototyping'],
    metrics: [
      { value: 'Finalist', label: { en: 'Algoverse 2024 Selection', nl: 'Algoverse 2024 selectie', de: 'Algoverse 2024 Finale', es: 'Finalista Algoverse 2024' } },
      { value: 'Noida', label: { en: 'Presented at Microsoft Office', nl: 'Gepresenteerd bij Microsoft Office', de: 'Präsentiert bei Microsoft Office', es: 'Presentado en Microsoft Office' } },
      { value: 'Portable', label: { en: 'Structured Freelancer Identity', nl: 'Gestructureerde freelancer-ID', de: 'Strukturierte Freelancer-ID', es: 'Identidad profesional portátil' } },
    ],
  },
  {
    slug: 'vessel',
    title: 'Vessel',
    client: 'AI Wellness Concept (In Progress)',
    year: '2026',
    category: 'design',
    featured: false,
    statusLabel: {
      en: 'In Progress · Figma Design',
      nl: 'In ontwikkeling · Figma',
      de: 'In Arbeit · Figma Design',
      es: 'En progreso · Figma',
    },
    roleLabel: {
      en: 'UI/UX & Product Design',
      nl: 'UI/UX & Productontwerp',
      de: 'UI/UX & Produktdesign',
      es: 'Diseño UI/UX y Producto',
    },
    location: 'Figma · Wearable Signals',
    image: '/src/assets/images/project_gigidentity_vessel_1795734224352.jpg',
    accentBg: '#C8CDD2',
    summary: {
      en: 'AI-powered emotional wellness platform designed in Figma that synthesizes wearable biometric signals and behavioral patterns to estimate emotional depletion and deliver personalized recovery interventions.',
      nl: 'AI-gestuurd emotioneel welzijnsplatform ontworpen in Figma dat wearablesignalen en gedragspatronen analyseert voor persoonlijke herstelinterventies.',
      de: 'In Figma entworfenes KI-Wellness-Konzept, das Wearable-Signale und Verhaltensmuster nutzt, um emotionale Erschöpfung frühzeitig zu erkennen.',
      es: 'Plataforma de bienestar emocional con IA diseñada en Figma que utiliza señales de wearables y patrones conductuales para estimar el desgaste emocional y proponer recuperación personalizada.',
    },
    challenge: {
      en: 'Conventional wellness apps rely heavily on manual journaling and generic meditation lists, missing early physiological indicators of burnout.',
      nl: 'Traditionele welzijnsapps leunen op handmatige invoer en generieke oefeningen, waardoor vroege stresssignalen gemist worden.',
      de: 'Klassische Wellness-Apps verlangen manuelle Eingaben und übersehen frühe biometrische Anzeichen emotionaler Überlastung.',
      es: 'Las apps tradicionales dependen del registro manual y pierden señales fisiológicas tempranas de agotamiento.',
    },
    approach: {
      en: 'Crafting a calm, low-friction Figma design system translating wearable telemetry into understandable depletion gauges and timely micro-recovery prompts.',
      nl: 'Een rustig Figma-ontwerpsysteem ontwikkeld dat wearable-data vertaalt naar heldere herstelsignalen en gerichte micro-interventies.',
      de: 'Entwicklung eines ruhigen Figma-Designsystems, das Wearable-Daten in verständliche Belastungsindikatoren und Erholungsimpulse übersetzt.',
      es: 'Creación de un sistema de diseño sereno en Figma que traduce señales de wearables en indicadores claros y rutinas breves de recuperación.',
    },
    deliverables: ['Product Strategy', 'Figma Design System', 'Wearable Signal UX', 'Interactive Prototype'],
    stack: ['Figma', 'UI/UX Design', 'Wearable Signal Flows', 'AI UX Patterns'],
    metrics: [
      { value: 'Figma', label: { en: 'Interactive Design System', nl: 'Interactief ontwerpsysteem', de: 'Interaktives Designsystem', es: 'Sistema de diseño interactivo' } },
      { value: 'Wearable', label: { en: 'Biometric & Behavioral Inputs', nl: 'Biometrische & gedragsdata', de: 'Biometrie- & Verhaltenssignale', es: 'Señales biométricas y de hábito' } },
      { value: 'Active', label: { en: 'Currently Under Development', nl: 'Momenteel in ontwikkeling', de: 'Aktuell in Entwicklung', es: 'Actualmente en desarrollo' } },
    ],
  },
  {
    slug: 'shopaura',
    title: 'ShopAura',
    client: 'Social Fashion Discovery App',
    year: '2025',
    category: 'design',
    featured: false,
    statusLabel: {
      en: 'UI/UX Completed',
      nl: 'UI/UX Afgerond',
      de: 'UI/UX Abgeschlossen',
      es: 'UI/UX Completado',
    },
    roleLabel: {
      en: 'Mobile UI/UX Design',
      nl: 'Mobiel UI/UX-ontwerp',
      de: 'Mobiles UI/UX-Design',
      es: 'Diseño UI/UX Móvil',
    },
    location: 'Mobile Product Design',
    image: '/src/assets/images/project_nicsys_tea_1795734223101.jpg',
    accentBg: '#E1DCD4',
    summary: {
      en: 'Social-driven fashion discovery and shopping app designed to help users identify, match, and purchase viral outfits spotted across social media feeds.',
      nl: 'Shopping-app ontworpen om virale outfits uit sociale media direct te herkennen, matchen en vinden.',
      de: 'Shopping-App-Konzept, mit dem Nutzer virale Outfits aus sozialen Medien schnell finden und direkt vergleichen können.',
      es: 'Aplicación de compras diseñada para ayudar a los usuarios a encontrar y conseguir conjuntos virales vistos en redes sociales.',
    },
    challenge: {
      en: 'Shoppers constantly screenshot outfits on social feeds only to spend time hunting across disconnected stores without knowing exact brand names or item matches.',
      nl: 'Gebruikers maken talloze screenshots van outfits op social media, maar vinden lastig de exacte items terug in losse webshops.',
      de: 'Nutzer speichern ständig Outfit-Screenshots aus sozialen Netzwerken, finden aber selten schnell die passenden Produkte.',
      es: 'Los compradores guardan capturas de conjuntos en redes sociales pero pierden tiempo buscando prendas equivalentes en distintas tiendas.',
    },
    approach: {
      en: 'Completed a full mobile UI/UX flow focused on effortless visual discovery, curated outfit breakdowns, and fast item comparison.',
      nl: 'Een complete mobiele UI/UX-flow ontworpen rond visuele ontdekking, outfit-overzichten en snelle vergelijking.',
      de: 'Vollständiger mobiler UI/UX-Flow mit Fokus auf visuelle Produktsuche, Outfit-Aufschlüsselung und schnellen Vergleich.',
      es: 'Diseño completo de experiencia UI/UX móvil centrado en descubrimiento visual rápido y desglose de prendas.',
    },
    deliverables: ['User Journey Mapping', 'Mobile Wireframes', 'High-Fidelity UI', 'Component Kit'],
    stack: ['Figma', 'Mobile UI/UX', 'Design Systems', 'Prototyping'],
    metrics: [
      { value: '100%', label: { en: 'UI/UX Flows Completed', nl: 'UI/UX-flows afgerond', de: 'UI/UX-Flows fertiggestellt', es: 'Flujos UI/UX completados' } },
      { value: 'Social', label: { en: 'Viral Fit Discovery Workflow', nl: 'Virale outfit-ontdekking', de: 'Virale Outfit-Suche', es: 'Descubrimiento de moda viral' } },
      { value: 'Mobile', label: { en: 'Thumb-First Interaction Design', nl: 'Mobielvriendelijke interactie', de: 'Mobile-First-Interaktion', es: 'Interacción enfocada en móvil' } },
    ],
  },
];

export const GALLERY_ROW_ONE: GalleryFrame[] = [
  {
    id: 'g1',
    title: 'NetaWatch — Civic-Tech Platform',
    image: '/src/assets/images/project_netawatch_civic_1795734221255.jpg',
    backdropLight: '#E3E0DB',
    backdropDark: '#1E2024',
    projectSlug: 'netawatch',
  },
  {
    id: 'g2',
    title: 'KisanSarthi — Procurement System',
    image: '/src/assets/images/project_kisansarthi_agri_1795734223163.jpg',
    backdropLight: '#DED8CE',
    backdropDark: '#1B1C1E',
    projectSlug: 'kisansarthi',
  },
  {
    id: 'g3',
    title: 'NICSYS Tea — Brand & E-Commerce',
    image: '/src/assets/images/project_nicsys_tea_1795734223101.jpg',
    backdropLight: '#E5DFD7',
    backdropDark: '#23211E',
    projectSlug: 'nicsys-tea',
  },
  {
    id: 'g4',
    title: 'GigIdentity — Digital Identity',
    image: '/src/assets/images/project_gigidentity_vessel_1795734224352.jpg',
    backdropLight: '#D8DCE0',
    backdropDark: '#1A1C20',
    projectSlug: 'gigidentity',
  },
];

export const GALLERY_ROW_TWO: GalleryFrame[] = [
  {
    id: 'g5',
    title: 'Vessel — AI Emotional Wellness',
    image: '/src/assets/images/project_gigidentity_vessel_1795734224352.jpg',
    backdropLight: '#D9DCE0',
    backdropDark: '#1C1E22',
    projectSlug: 'vessel',
  },
  {
    id: 'g6',
    title: 'ShopAura — Viral Fashion UI/UX',
    image: '/src/assets/images/project_nicsys_tea_1795734223101.jpg',
    backdropLight: '#E7E2DC',
    backdropDark: '#22211F',
    projectSlug: 'shopaura',
  },
  {
    id: 'g7',
    title: 'NetaWatch — 543 MP Data & GIS',
    image: '/src/assets/images/project_netawatch_civic_1795734221255.jpg',
    backdropLight: '#E1DDD6',
    backdropDark: '#1D1F23',
    projectSlug: 'netawatch',
  },
  {
    id: 'g8',
    title: 'KisanSarthi — Live Queue Tokens',
    image: '/src/assets/images/project_kisansarthi_agri_1795734223163.jpg',
    backdropLight: '#DFD9CF',
    backdropDark: '#181A1E',
    projectSlug: 'kisansarthi',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: {
      en: 'Java & Backend Systems',
      nl: 'Java & Backend-systemen',
      de: 'Java & Backend-Systeme',
      es: 'Java y Sistemas Backend',
    },
    description: {
      en: 'Designing clean REST APIs and real-time WebSocket architectures in Java 17 and Spring Boot backed by PostgreSQL, Redis, Maven, and JWT authentication.',
      nl: 'Het ontwerpen van REST API’s en realtime WebSocket-architecturen in Java 17 en Spring Boot met PostgreSQL, Redis, Maven en JWT-authenticatie.',
      de: 'Entwicklung sauberer REST-APIs und Echtzeit-WebSocket-Architekturen mit Java 17, Spring Boot, PostgreSQL, Redis, Maven und JWT-Authentifizierung.',
      es: 'Diseño de APIs REST y arquitecturas WebSocket en tiempo real con Java 17 y Spring Boot respaldadas por PostgreSQL, Redis, Maven y JWT.',
    },
  },
  {
    index: '02',
    title: {
      en: 'React & Interactive UI',
      nl: 'React & Interactieve UI',
      de: 'React & Interaktive UI',
      es: 'React e Interfaces Interactivas',
    },
    description: {
      en: 'Building responsive, accessible React and TypeScript interfaces with Tailwind CSS, crisp Framer Motion choreography, and clean Figma-to-code fidelity.',
      nl: 'Het bouwen van responsieve, toegankelijke React- en TypeScript-interfaces met Tailwind CSS, vloeiende animaties en sterke Figma-naar-code vertaling.',
      de: 'Entwicklung responsiver, barrierefreier React- und TypeScript-Oberflächen mit Tailwind CSS, flüssigen Animationen und hoher Figma-Treue.',
      es: 'Construcción de interfaces responsivas y accesibles en React y TypeScript con Tailwind CSS, Framer Motion y fidelidad desde Figma.',
    },
  },
  {
    index: '03',
    title: {
      en: 'End-to-End Delivery',
      nl: 'End-to-End Oplevering',
      de: 'End-to-End-Umsetzung',
      es: 'Entrega Integral',
    },
    description: {
      en: 'Taking real products from problem discovery and database schema design through payment integration, brand collaboration, and live production deployment.',
      nl: 'Van probleemverkenning en databasemodellering tot betaalintegratie, merksamenwerking en live productie-implementatie.',
      de: 'Von der Problemanalyse und Datenbankmodellierung über Zahlungsintegration und Markenarbeit bis zum Live-Deployment.',
      es: 'Desde el análisis del problema y modelado de bases de datos hasta integración de pagos, marca y despliegue en producción.',
    },
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-3skill',
    role: {
      en: 'Full Stack Developer Intern',
      nl: 'Full Stack Developer Stagiair',
      de: 'Full-Stack-Entwickler (Praktikant)',
      es: 'Pasante de Desarrollo Full-Stack',
    },
    company: '3skill',
    location: 'Remote',
    period: 'Nov 2025 — Jan 2026',
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'JWT'],
    summary: {
      en: 'Contributed to full-stack development across frontend and backend tasks during a two-month remote engineering internship.',
      nl: 'Bijgedragen aan full-stack ontwikkeling over zowel frontend- als backendtaken tijdens een remote stage van twee maanden.',
      de: 'Mitwirkung an Full-Stack-Aufgaben im Frontend und Backend während eines zweimonatigen Remote-Praktikums.',
      es: 'Contribución al desarrollo full-stack en tareas de frontend y backend durante una pasantía remota de dos meses.',
    },
    highlights: {
      en: [
        'Built responsive frontend components and interactive flows using HTML, CSS, JavaScript, and React.',
        'Integrated JWT-based authentication workflows and connected client views to backend API endpoints.',
        'Collaborated remotely in iterative sprint cycles to deliver clean, maintainable features on schedule.',
      ],
      nl: [
        'Responsieve frontend-componenten en interactieve flows gebouwd met HTML, CSS, JavaScript en React.',
        'JWT-authenticatie geïntegreerd en clientweergaven gekoppeld aan backend API-endpoints.',
        'Remote samengewerkt in korte sprints voor stabiele, onderhoudbare functionaliteit.',
      ],
      de: [
        'Entwicklung responsiver Frontend-Komponenten mit HTML, CSS, JavaScript und React.',
        'Integration von JWT-Authentifizierungsabläufen und Anbindung an Backend-APIs.',
        'Remote-Zusammenarbeit in iterativen Entwicklungszyklen für wartbare Features.',
      ],
      es: [
        'Desarrollo de componentes responsivos y flujos interactivos con HTML, CSS, JavaScript y React.',
        'Integración de autenticación basada en JWT y conexión con endpoints del backend.',
        'Colaboración remota en ciclos iterativos entregando funcionalidades mantenibles a tiempo.',
      ],
    },
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-sati',
    degree: {
      en: 'B.Tech, Internet of Things (IoT)',
      nl: 'B.Tech, Internet of Things (IoT)',
      de: 'B.Tech, Internet of Things (IoT)',
      es: 'B.Tech, Internet de las Cosas (IoT)',
    },
    institution: 'Samrat Ashok Technological Institute (SATI)',
    location: 'Vidisha, Madhya Pradesh',
    period: '2024 — 2028',
    gpa: 'CGPA: 7.3',
    coursework: [
      'DBMS',
      'Operating Systems for IoT',
      'AI & ML',
      'Foundation of Data Science',
      'Ad-hoc & Sensor Networks',
      'Microprocessor & Microcontroller',
      'Communication Systems',
    ],
    details: {
      en: 'Third-year undergraduate student focusing on Java full-stack engineering, data structures, relational databases, and connected systems.',
      nl: 'Derdejaars bachelorstudent met focus op Java full-stack engineering, datastructuren, relationele databases en IoT-systemen.',
      de: 'Student im dritten Studienjahr mit Schwerpunkt auf Java-Full-Stack-Entwicklung, Datenstrukturen, relationalen Datenbanken und IoT.',
      es: 'Estudiante de tercer año enfocado en ingeniería full-stack con Java, estructuras de datos, bases de datos relacionales y sistemas conectados.',
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: {
      en: 'Languages & Core CS',
      nl: 'Talen & Informatica',
      de: 'Sprachen & Informatik',
      es: 'Lenguajes y Fundamentos',
    },
    items: ['Java', 'SQL', 'JavaScript / TypeScript', 'Data Structures & Algorithms', 'Object-Oriented Programming (OOP)', 'DBMS'],
  },
  {
    category: {
      en: 'Backend & Databases',
      nl: 'Backend & Databases',
      de: 'Backend & Datenbanken',
      es: 'Backend y Bases de Datos',
    },
    items: ['Spring Boot (REST APIs)', 'Spring Security & JWT', 'Maven', 'PostgreSQL', 'WebSocket & Redis (Architecture)', 'Razorpay Integration'],
  },
  {
    category: {
      en: 'Frontend & Tools',
      nl: 'Frontend & Tools',
      de: 'Frontend & Werkzeuge',
      es: 'Frontend y Herramientas',
    },
    items: ['React 18', 'Tailwind CSS', 'Vite & Framer Motion', 'Figma UI/UX', 'Git & GitHub', 'IntelliJ IDEA / DBeaver / Ubuntu Linux'],
  },
];

export const AWARDS_LIST: AwardItem[] = [
  {
    year: '2026',
    title: 'Participant, Smart India Hackathon 2026 (SIH26032)',
    organization: 'Smart India Hackathon',
    project: 'KisanSarthi',
  },
  {
    year: '2024',
    title: 'Finalist, Algoverse 2024',
    organization: 'Microsoft Office, Noida',
    project: 'GigIdentity',
  },
  {
    year: '2024 — 2026',
    title: '5+ Hackathons Participated',
    organization: 'National & Collegiate Hackathons',
    project: 'Full-Stack & Product Prototyping',
  },
];
