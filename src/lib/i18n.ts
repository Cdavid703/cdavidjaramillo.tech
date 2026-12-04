export type Lang = 'es' | 'en' | 'fr'

// Use [b]text[/b] to mark bold/white inline spans
export const translations = {
  es: {
    nav: { about: 'Sobre mí', projects: 'Proyectos', stack: 'Stack', contact: 'Contacto', hire: 'Contrátame' },
    hero: {
      badge: 'Disponible para freelance y consultoría',
      roles: ['Analista O2C', 'Automatización financiera', 'Desarrollador Python y web', 'Docente de idiomas'],
      tagline: 'Trabajo donde se cruzan [b]las finanzas, las operaciones y el software[/b]. Conozco el proceso Order to Cash desde adentro y construyo las herramientas que lo hacen más rápido y confiable.',
      cta1: 'Ver Proyectos', cta2: 'Contactar',
      stat1: 'Analista O2C desde', stat2: 'La meta de ahorro 2026', stat3: 'Apps conectadas a SAP',
      scroll: 'Scroll',
      langs: [
        { code: 'fr', flag: '🇫🇷', name: 'Français', level: 'C1' },
        { code: 'en', flag: '🇺🇸', name: 'English',  level: 'B2' },
      ],
    },
    about: {
      tag: 'Sobre mí', title: 'Dos mundos que', titleAccent: 'raramente se encuentran',
      p1: '[b]Ingeniero industrial[/b] (2023) y analista de conciliaciones Order to Cash en [b]Amrize (antes Holcim)[/b] desde 2023, con equipos de Canadá y Estados Unidos. Antes trabajé en UPS y en Grupo SURA. Conozco las cuentas por cobrar desde adentro: notas crédito y débito, pagos incompletos, aplicación de pagos, recaudo y disputas.',
      p2: 'Empecé en 2023 con macros de Excel y hoy diseño, construyo y mantengo [b]aplicaciones de escritorio conectadas a SAP[/b] con Python, Flask y SAP GUI Scripting, con pruebas automatizadas y actualización automática. En 2026 mis automatizaciones ahorraron [b]más de 11 veces la meta[/b] del equipo. Uso IA (Claude Code, Codex, Copilot) para construir más rápido sin bajar la calidad.',
      p3: 'Fuera del trabajo construyo productos propios con [b]React, Next.js, React Native, Firebase y Supabase[/b]: una plataforma de domicilios con app móvil, una tienda en línea, el portal de una banda y [b]Jaralingua[/b], la plataforma que uso con mis estudiantes, porque también soy [b]docente de inglés y francés[/b] (francés C1, inglés B2). Estudio Desarrollo de Software en CENSA, donde trabajo con C#, SQL y Kotlin.',
      cards: [
        { title: 'Automatización O2C',  desc: 'Apps de escritorio en Python conectadas a SAP para créditos, disputas y recaudo: hasta −97 % de tiempo por tarea.' },
        { title: 'Apps full stack',     desc: 'Plataformas en producción con React, Next.js, React Native, Firebase y Supabase, desplegadas en mi propio servidor.' },
        { title: 'Datos y reportes',    desc: 'Google Apps Script, pandas, Excel avanzado y Looker Studio para indicadores confiables y auditados.' },
        { title: 'Docencia e idiomas',  desc: 'Docente de inglés en instituciones universitarias y creador de Jaralingua. Trabajo a diario en español, inglés y francés.' },
      ],
    },
    projects: {
      tag: 'Trabajo', title: 'Proyectos en', titleAccent: 'producción',
      subtitle: 'No son proyectos acumulando polvo: son apps reales que usan personas reales, en mis negocios y en la empresa.',
      tabs: { personal: 'Productos propios', work: 'Automatización empresarial' },
      live: 'Sitio en vivo ↗', github: 'GitHub ↗', play: 'Jugar ↗',
      privateNote: 'Herramienta privada · sin enlace público',
      workIntro: 'Herramientas que diseñé, construí y mantengo como analista Order to Cash en una [b]multinacional de materiales de construcción[/b]. Las usan equipos de Canadá y Estados Unidos y en 2026 ahorraron [b]más de 11 veces la meta anual de horas[/b], según un Time Motion Study.',
      workDisclaimer: 'El código y los datos son de la empresa: aquí solo describo qué hace cada herramienta y su impacto en porcentajes.',
      arch: {
        title: 'Arquitectura que repito en cada app',
        steps: [
          'App de escritorio (PyInstaller) con ventana pywebview + Edge WebView2',
          'Interfaz en HTML, JavaScript y CSS',
          'Backend Flask en 127.0.0.1: los datos no salen del computador',
          'SAP GUI Scripting en una sesión propia, sin tocar la del usuario',
          'Reglas de negocio probadas con pytest',
          'Actualización automática desde GitHub Releases',
        ],
      },
      items: {
        delistars: {
          subtitle: 'Plataforma de domicilios · web, API y apps',
          desc: 'Plataforma completa de una cadena de comidas rápidas de Medellín con dos sedes: menú y pedidos, caja, domiciliarios con GPS, turnos, vacantes y panel de administración. Tiene app para iPhone, iPad y Android, pantalla de CarPlay para domiciliarios y app de Apple Watch para seguir el pedido.',
          badge: 'En vivo · App Store y Google Play',
        },
        glowen: {
          subtitle: 'Tienda en línea de cosmética coreana',
          desc: 'Tienda y panel de administración con catálogo, inventario, pedidos, promociones, test de piel «Descubre tu glow» y pagos con Wompi o transferencia. El servidor recalcula cada precio y las reglas de Firestore niegan el acceso directo del cliente.',
          badge: 'Vista previa',
        },
        guardia: {
          subtitle: 'Sitio público y portal de la banda',
          desc: 'Sitio oficial de una banda de música fundada en 1983 y portal privado con 10 roles: integrantes, uniformes, recaudo, asistencia a ensayos por QR, repertorio y partituras, giras y carné digital con QR.',
          badge: 'Proyecto de cliente',
        },
        jaralingua: {
          subtitle: 'Plataforma para aprender inglés y francés',
          desc: 'Cursos de inglés (A1 a B1) y francés con explicaciones, actividades interactivas, juegos, coaches de conversación con voz, listenings con audio generado, evaluación de pronunciación, tareas, exámenes y seguimiento del progreso.',
          badge: 'En vivo y público',
        },
        games: {
          subtitle: 'Toxicómetro · Zungómetro · Memoria',
          desc: 'Juegos sociales para jugar en grupo desde el celular: salas con código o QR, respuestas privadas y resultados al final. Toxicómetro (+18) habla de celos y confianza en pareja; Zungómetro es un juego de humor para hasta 50 personas.',
          badge: 'Jugables aquí',
        },
        assistant: {
          subtitle: 'Asistente personal en el Mac',
          desc: 'Asistente con botones para correo, calendario, pagos y finanzas personales. Usa Claude Code en modo headless, anota movimientos en Google Sheets, crea recordatorios y avisa con voz.',
          badge: 'Uso personal',
        },
        vps: {
          subtitle: 'Utilidad de macOS para administrar servidores',
          desc: 'App nativa que vigila por SSH los servidores de mis proyectos: chequeos de salud, respaldos verificados con SHA-256, copias cifradas a Google Drive, limpieza de Docker y avisos por correo.',
          badge: 'Uso personal',
        },
        charly: {
          subtitle: 'Notas crédito y débito conectadas a SAP',
          desc: 'Genera los formularios de crédito, débito y refacturación uno por uno o en lotes: lee la factura en SAP y en PDF, calcula los impuestos de cada provincia de Canadá (incluido Québec), escribe notas en francés y lleva un tablero de reportes.',
          badge: 'En producción',
          metrics: ['−97 % de tiempo en lotes de refacturación', '−60 % a −80 % por documento individual'],
        },
        disputes: {
          subtitle: 'Investigación automática de pagos incompletos',
          desc: 'Explica por qué un cliente pagó de menos y qué facturas explican un pago. Reconstruye la factura al centavo, prueba hipótesis combinadas con un algoritmo de subset-sum, lee remesas escaneadas con OCR local y prepara la respuesta en francés o inglés.',
          badge: 'En producción',
          metrics: ['91,6 % de efectividad', '−83 % de tiempo por caso', '86 % de los casos en lote'],
        },
        cash: {
          subtitle: 'Reporte de recaudo de principio a fin',
          desc: 'Produce el reporte mensual de recaudo desde la extracción de SAP hasta el archivo final con tablas dinámicas. Reemplazó una macro VBA inestable, se reanuda si se interrumpe y comparte la tabla de clientes del equipo por Google Drive API.',
          badge: 'En producción',
          metrics: ['−81 % de tiempo (de 4 h a 45 min)', '100 % igual al histórico en las pruebas'],
        },
        kpis: {
          subtitle: 'Indicadores diarios de disputas',
          desc: 'Menú en Google Sheets que actualiza los indicadores desde el archivo fuente, reaplica fórmulas y formatos, calcula días hábiles con los festivos de cada país y deja una auditoría de cada corrida.',
          badge: 'En producción',
          metrics: ['−85 % de tiempo por actualización', '0 diferencias en la auditoría de fórmulas'],
        },
        agents: {
          subtitle: 'Agentes de IA para investigaciones',
          desc: 'Espacio de trabajo con Claude Code y skills propias que investiga disputas y deja la respuesta lista. Accede a SAP en solo lectura con una lista blanca de transacciones y corre varias ramas en paralelo sin que se crucen.',
          badge: 'Piloto',
          metrics: ['SAP en solo lectura', 'Reutiliza el motor del analizador'],
        },
      },
    },
    stack: {
      tag: 'Herramientas', title: 'Stack', titleAccent: 'Tecnológico',
      cats: ['Web & Frontend', 'Backend & Automatización', 'Datos & Empresa', 'Formación (CENSA)'],
    },
    resume: {
      tag: 'Currículum', title: 'Descarga mi', titleAccent: 'Hoja de Vida',
      subtitle: 'Selecciona el idioma del CV que deseas descargar.',
      available: 'Disponible', soon: 'Próximamente',
      btn: 'Descargar',
    },
    contact: {
      tag: 'Contacto', title: '¿Trabajamos', titleAccent: 'juntos?',
      subtitle: '¿Buscas a alguien que entienda el problema de negocio y sepa construir la solución? Hablemos.',
      emailBtn: 'Envíame un email ↗',
      whatsappBtn: 'Escríbeme por WhatsApp',
    },
    footer: { built: 'Construido con Next.js y Tailwind CSS.' },
  },

  en: {
    nav: { about: 'About', projects: 'Projects', stack: 'Stack', contact: 'Contact', hire: 'Hire me' },
    hero: {
      badge: 'Available for freelance & consulting',
      roles: ['O2C Analyst', 'Finance Automation', 'Python & Web Developer', 'Language Teacher'],
      tagline: 'I work where [b]finance, operations and software[/b] meet. I know the Order to Cash process from the inside, and I build the tools that make it faster and more reliable.',
      cta1: 'View Projects', cta2: 'Get in touch',
      stat1: 'O2C analyst since', stat2: 'The 2026 savings target', stat3: 'SAP-connected apps',
      scroll: 'Scroll',
      langs: [
        { code: 'fr', flag: '🇫🇷', name: 'Français', level: 'C1' },
        { code: 'en', flag: '🇺🇸', name: 'English',  level: 'B2' },
      ],
    },
    about: {
      tag: 'About me', title: 'Two worlds that', titleAccent: 'rarely meet',
      p1: '[b]Industrial engineer[/b] (2023) and Order to Cash reconciliation analyst at [b]Amrize (formerly Holcim)[/b] since 2023, working with teams in Canada and the US. Before that I worked at UPS and Grupo SURA. I know accounts receivable from the inside: credit and debit memos, short payments, cash application, collections and disputes.',
      p2: 'I started with Excel macros in 2023. Today I design, build and maintain [b]SAP-connected desktop apps[/b] with Python, Flask and SAP GUI Scripting, with automated tests and auto-update. In 2026 my automations saved [b]more than 11 times the team target[/b]. I use AI (Claude Code, Codex, Copilot) to build faster without lowering quality.',
      p3: 'Outside work I build my own products with [b]React, Next.js, React Native, Firebase and Supabase[/b]: a delivery platform with a mobile app, an online store, a band portal and [b]Jaralingua[/b], the platform I use with my students — I am also an [b]English and French teacher[/b] (French C1, English B2). I study Software Development at CENSA, where I work with C#, SQL and Kotlin.',
      cards: [
        { title: 'O2C Automation',        desc: 'Python desktop apps connected to SAP for credits, disputes and cash receipts: up to −97% time per task.' },
        { title: 'Full Stack Apps',       desc: 'Production platforms with React, Next.js, React Native, Firebase and Supabase, deployed on my own server.' },
        { title: 'Data & Reporting',      desc: 'Google Apps Script, pandas, advanced Excel and Looker Studio for reliable, audited KPIs.' },
        { title: 'Teaching & Languages',  desc: 'English teacher at university institutions and creator of Jaralingua. I work daily in Spanish, English and French.' },
      ],
    },
    projects: {
      tag: 'Work', title: 'Projects in', titleAccent: 'production',
      subtitle: 'Not side projects collecting dust — real apps used by real people, in my own ventures and at work.',
      tabs: { personal: 'My products', work: 'Enterprise automation' },
      live: 'Live site ↗', github: 'GitHub ↗', play: 'Play ↗',
      privateNote: 'Private tool · no public link',
      workIntro: 'Tools I designed, built and maintain as an Order to Cash analyst at a [b]multinational building materials company[/b]. Teams in Canada and the US use them, and in 2026 they saved [b]more than 11 times the annual hours target[/b], validated with a Time Motion Study.',
      workDisclaimer: 'The code and data belong to the company: here I only describe what each tool does and its impact in percentages.',
      arch: {
        title: 'The architecture I reuse in every app',
        steps: [
          'Desktop app (PyInstaller) with a pywebview + Edge WebView2 window',
          'UI in HTML, JavaScript and CSS',
          'Flask backend on 127.0.0.1: data never leaves the computer',
          'SAP GUI Scripting in its own session, never the user’s',
          'Business rules covered by pytest',
          'Auto-update from GitHub Releases',
        ],
      },
      items: {
        delistars: {
          subtitle: 'Delivery platform · web, API and apps',
          desc: 'End-to-end platform for a two-location fast food chain in Medellín: menu and ordering, cashier, GPS-tracked drivers, shifts, job openings and an admin panel. Ships as an iPhone, iPad and Android app, with a CarPlay screen for drivers and an Apple Watch app to follow orders.',
          badge: 'Live · App Store & Google Play',
        },
        glowen: {
          subtitle: 'Korean skincare online store',
          desc: 'Store and admin panel with catalog, inventory, orders, promotions, a “find your glow” skin quiz and payments via Wompi or bank transfer. The server recalculates every price and Firestore rules block direct client access.',
          badge: 'Preview',
        },
        guardia: {
          subtitle: 'Public site and member portal for a band',
          desc: 'Official site for a music band founded in 1983, plus a private portal with 10 roles: members, uniforms, dues collection, QR rehearsal attendance, repertoire and sheet music, tours and a digital QR ID card.',
          badge: 'Client project',
        },
        jaralingua: {
          subtitle: 'English and French learning platform',
          desc: 'English (A1 to B1) and French courses with explanations, interactive activities, games, voice conversation coaches, generated listening audio, pronunciation scoring, homework, exams and progress tracking.',
          badge: 'Live & public',
        },
        games: {
          subtitle: 'Toxicómetro · Zungómetro · Memoria',
          desc: 'Social party games played from your phone: rooms joined by code or QR, private answers and results at the end. Toxicómetro (18+) is about jealousy and trust in couples; Zungómetro is a comedy game for up to 50 players.',
          badge: 'Play them here',
        },
        assistant: {
          subtitle: 'Personal assistant on my Mac',
          desc: 'An assistant with one-click actions for email, calendar, bills and personal finance. It runs Claude Code headless, logs transactions in Google Sheets, creates reminders and speaks its alerts.',
          badge: 'Personal use',
        },
        vps: {
          subtitle: 'macOS utility to run my servers',
          desc: 'Native app that watches my project servers over SSH: health checks, SHA-256 verified backups, encrypted copies to Google Drive, Docker cleanup and email alerts.',
          badge: 'Personal use',
        },
        charly: {
          subtitle: 'SAP-connected credit and debit memos',
          desc: 'Builds credit, debit and credit-and-rebill forms one at a time or in batches: reads the invoice from SAP and its PDF, applies each Canadian province’s taxes (Québec included), writes French notes and keeps a reporting dashboard.',
          badge: 'In production',
          metrics: ['−97% time on rebill batches', '−60% to −80% per single document'],
        },
        disputes: {
          subtitle: 'Automated short payment investigation',
          desc: 'Explains why a customer underpaid and which invoices a payment covers. Rebuilds the invoice to the cent, tests combined hypotheses with a subset-sum algorithm, reads scanned remittances with local OCR and drafts the reply in French or English.',
          badge: 'In production',
          metrics: ['91.6% effectiveness', '−83% time per case', '86% of cases in batch'],
        },
        cash: {
          subtitle: 'End-to-end cash receipts report',
          desc: 'Produces the monthly cash receipts report from the SAP extraction to the final pivot-table file. It replaced an unstable VBA macro, resumes after interruptions and shares the team’s customer table through the Google Drive API.',
          badge: 'In production',
          metrics: ['−81% time (4 h to 45 min)', '100% match with history in tests'],
        },
        kpis: {
          subtitle: 'Daily dispute KPIs',
          desc: 'A Google Sheets menu that refreshes the KPIs from the source file, reapplies formulas and formats, counts business days with each country’s holidays and logs an audit of every run.',
          badge: 'In production',
          metrics: ['−85% time per refresh', '0 differences in the formula audit'],
        },
        agents: {
          subtitle: 'AI agents for investigations',
          desc: 'A Claude Code workspace with custom skills that investigates disputes and drafts the answer. It reads SAP in read-only mode through an allowlist of transactions and runs several branches in parallel without collisions.',
          badge: 'Pilot',
          metrics: ['Read-only SAP access', 'Reuses the analyzer engine'],
        },
      },
    },
    stack: {
      tag: 'Tools', title: 'Tech', titleAccent: 'Stack',
      cats: ['Web & Frontend', 'Backend & Automation', 'Data & Enterprise', 'Training (CENSA)'],
    },
    resume: {
      tag: 'Résumé', title: 'Download my', titleAccent: 'Resume',
      subtitle: 'Select the language of the CV you want to download.',
      available: 'Available', soon: 'Coming soon',
      btn: 'Download',
    },
    contact: {
      tag: 'Contact', title: "Let's work", titleAccent: 'together',
      subtitle: "Looking for someone who understands both the business problem and how to build the solution? Let's talk.",
      emailBtn: 'Send me an email ↗',
      whatsappBtn: 'Message me on WhatsApp',
    },
    footer: { built: 'Built with Next.js & Tailwind CSS.' },
  },

  fr: {
    nav: { about: 'À propos', projects: 'Projets', stack: 'Stack', contact: 'Contact', hire: 'Me recruter' },
    hero: {
      badge: 'Disponible pour freelance et consulting',
      roles: ['Analyste O2C', 'Automatisation financière', 'Développeur Python et web', 'Enseignant de langues'],
      tagline: 'Je travaille là où se croisent [b]la finance, les opérations et le logiciel[/b]. Je connais le processus Order to Cash de l\'intérieur et je construis les outils qui le rendent plus rapide et plus fiable.',
      cta1: 'Voir les projets', cta2: 'Me contacter',
      stat1: 'Analyste O2C depuis', stat2: 'L\'objectif d\'économies 2026', stat3: 'Apps connectées à SAP',
      scroll: 'Défiler',
      langs: [
        { code: 'fr', flag: '🇫🇷', name: 'Français', level: 'C1' },
        { code: 'en', flag: '🇺🇸', name: 'English',  level: 'B2' },
      ],
    },
    about: {
      tag: 'À propos', title: 'Deux mondes qui', titleAccent: 'se rencontrent rarement',
      p1: '[b]Ingénieur industriel[/b] (2023) et analyste en rapprochements Order to Cash chez [b]Amrize (anciennement Holcim)[/b] depuis 2023, avec des équipes au Canada et aux États-Unis. Auparavant, j\'ai travaillé chez UPS et Grupo SURA. Je connais les comptes clients de l\'intérieur : notes de crédit et de débit, paiements partiels, affectation des encaissements, recouvrement et litiges.',
      p2: 'J\'ai commencé en 2023 avec des macros Excel. Aujourd\'hui, je conçois, développe et maintiens des [b]applications de bureau connectées à SAP[/b] avec Python, Flask et SAP GUI Scripting, avec tests automatisés et mise à jour automatique. En 2026, mes automatisations ont économisé [b]plus de 11 fois l\'objectif[/b] de l\'équipe. J\'utilise l\'IA (Claude Code, Codex, Copilot) pour aller plus vite sans baisser la qualité.',
      p3: 'En dehors du travail, je crée mes propres produits avec [b]React, Next.js, React Native, Firebase et Supabase[/b] : une plateforme de livraison avec app mobile, une boutique en ligne, le portail d\'un orchestre et [b]Jaralingua[/b], la plateforme que j\'utilise avec mes étudiants — je suis aussi [b]enseignant d\'anglais et de français[/b] (français C1, anglais B2). J\'étudie le développement logiciel au CENSA, où je travaille avec C#, SQL et Kotlin.',
      cards: [
        { title: 'Automatisation O2C',     desc: 'Applications de bureau en Python connectées à SAP pour les crédits, les litiges et les encaissements : jusqu\'à −97 % de temps par tâche.' },
        { title: 'Apps Full Stack',        desc: 'Plateformes en production avec React, Next.js, React Native, Firebase et Supabase, déployées sur mon propre serveur.' },
        { title: 'Données et rapports',    desc: 'Google Apps Script, pandas, Excel avancé et Looker Studio pour des indicateurs fiables et audités.' },
        { title: 'Enseignement et langues', desc: 'Enseignant d\'anglais en établissements universitaires et créateur de Jaralingua. Je travaille chaque jour en espagnol, anglais et français.' },
      ],
    },
    projects: {
      tag: 'Travaux', title: 'Projets en', titleAccent: 'production',
      subtitle: 'Pas des projets qui ramassent la poussière — de vraies apps utilisées par de vraies personnes, dans mes projets et en entreprise.',
      tabs: { personal: 'Mes produits', work: 'Automatisation en entreprise' },
      live: 'Site en direct ↗', github: 'GitHub ↗', play: 'Jouer ↗',
      privateNote: 'Outil privé · sans lien public',
      workIntro: 'Des outils que j’ai conçus, développés et que je maintiens comme analyste Order to Cash dans une [b]multinationale de matériaux de construction[/b]. Des équipes au Canada et aux États-Unis les utilisent et, en 2026, ils ont économisé [b]plus de 11 fois l’objectif annuel d’heures[/b], selon une étude Time Motion.',
      workDisclaimer: 'Le code et les données appartiennent à l’entreprise : je décris seulement ce que fait chaque outil et son impact en pourcentages.',
      arch: {
        title: 'L’architecture que je réutilise dans chaque app',
        steps: [
          'App de bureau (PyInstaller) avec une fenêtre pywebview + Edge WebView2',
          'Interface en HTML, JavaScript et CSS',
          'Backend Flask sur 127.0.0.1 : les données ne quittent pas l’ordinateur',
          'SAP GUI Scripting dans sa propre session, sans toucher celle de l’utilisateur',
          'Règles métier testées avec pytest',
          'Mise à jour automatique depuis GitHub Releases',
        ],
      },
      items: {
        delistars: {
          subtitle: 'Plateforme de livraison · web, API et apps',
          desc: 'Plateforme complète d’une chaîne de restauration rapide de Medellín avec deux points de vente : menu et commandes, caisse, livreurs suivis par GPS, horaires, offres d’emploi et panneau d’administration. App iPhone, iPad et Android, écran CarPlay pour les livreurs et app Apple Watch pour suivre la commande.',
          badge: 'En ligne · App Store et Google Play',
        },
        glowen: {
          subtitle: 'Boutique en ligne de cosmétiques coréens',
          desc: 'Boutique et panneau d’administration avec catalogue, inventaire, commandes, promotions, test de peau « Trouve ton glow » et paiements par Wompi ou virement. Le serveur recalcule chaque prix et les règles Firestore bloquent l’accès direct du client.',
          badge: 'Aperçu',
        },
        guardia: {
          subtitle: 'Site public et portail d’un orchestre',
          desc: 'Site officiel d’un orchestre fondé en 1983 et portail privé avec 10 rôles : membres, uniformes, cotisations, présence aux répétitions par QR, répertoire et partitions, tournées et carte de membre numérique avec QR.',
          badge: 'Projet client',
        },
        jaralingua: {
          subtitle: 'Plateforme pour apprendre l’anglais et le français',
          desc: 'Cours d’anglais (A1 à B1) et de français avec explications, activités interactives, jeux, coachs de conversation à voix, écoutes avec audio généré, évaluation de la prononciation, devoirs, examens et suivi des progrès.',
          badge: 'En direct et public',
        },
        games: {
          subtitle: 'Toxicómetro · Zungómetro · Memoria',
          desc: 'Jeux sociaux à jouer en groupe depuis le téléphone : salles avec code ou QR, réponses privées et résultats à la fin. Toxicómetro (18+) parle de jalousie et de confiance dans le couple ; Zungómetro est un jeu d’humour jusqu’à 50 joueurs.',
          badge: 'À jouer ici',
        },
        assistant: {
          subtitle: 'Assistant personnel sur mon Mac',
          desc: 'Un assistant avec des boutons pour le courriel, l’agenda, les paiements et les finances personnelles. Il utilise Claude Code en mode headless, note les mouvements dans Google Sheets, crée des rappels et annonce les alertes à voix haute.',
          badge: 'Usage personnel',
        },
        vps: {
          subtitle: 'Utilitaire macOS pour gérer mes serveurs',
          desc: 'App native qui surveille par SSH les serveurs de mes projets : contrôles de santé, sauvegardes vérifiées par SHA-256, copies chiffrées vers Google Drive, nettoyage Docker et alertes par courriel.',
          badge: 'Usage personnel',
        },
        charly: {
          subtitle: 'Notes de crédit et de débit connectées à SAP',
          desc: 'Génère les formulaires de crédit, de débit et de refacturation un par un ou en lots : lit la facture dans SAP et en PDF, applique les taxes de chaque province canadienne (Québec inclus), rédige les notes en français et tient un tableau de bord.',
          badge: 'En production',
          metrics: ['−97 % de temps sur les lots de refacturation', '−60 % à −80 % par document'],
        },
        disputes: {
          subtitle: 'Analyse automatique des paiements partiels',
          desc: 'Explique pourquoi un client a payé moins et quelles factures expliquent un paiement. Reconstruit la facture au cent près, teste des hypothèses combinées avec un algorithme de subset-sum, lit les avis de paiement numérisés avec un OCR local et prépare la réponse en français ou en anglais.',
          badge: 'En production',
          metrics: ['91,6 % d’efficacité', '−83 % de temps par cas', '86 % des cas en lot'],
        },
        cash: {
          subtitle: 'Rapport d’encaissements de bout en bout',
          desc: 'Produit le rapport mensuel d’encaissements, de l’extraction SAP au fichier final avec tableaux croisés. Il a remplacé une macro VBA instable, reprend après une interruption et partage la table clients de l’équipe via l’API Google Drive.',
          badge: 'En production',
          metrics: ['−81 % de temps (de 4 h à 45 min)', '100 % identique à l’historique lors des tests'],
        },
        kpis: {
          subtitle: 'Indicateurs quotidiens des litiges',
          desc: 'Un menu Google Sheets qui met à jour les indicateurs depuis le fichier source, réapplique formules et formats, calcule les jours ouvrables avec les jours fériés de chaque pays et garde un audit de chaque exécution.',
          badge: 'En production',
          metrics: ['−85 % de temps par mise à jour', '0 écart dans l’audit des formules'],
        },
        agents: {
          subtitle: 'Agents d’IA pour les enquêtes',
          desc: 'Un espace Claude Code avec des skills sur mesure qui enquête sur les litiges et prépare la réponse. Il lit SAP en lecture seule via une liste blanche de transactions et exécute plusieurs branches en parallèle sans collisions.',
          badge: 'Pilote',
          metrics: ['SAP en lecture seule', 'Réutilise le moteur de l’analyseur'],
        },
      },
    },
    stack: {
      tag: 'Outils', title: 'Stack', titleAccent: 'Technologique',
      cats: ['Web & Frontend', 'Backend & Automatisation', 'Données & Entreprise', 'Formation (CENSA)'],
    },
    resume: {
      tag: 'CV', title: 'Télécharger mon', titleAccent: 'CV',
      subtitle: 'Sélectionnez la langue du CV que vous souhaitez télécharger.',
      available: 'Disponible', soon: 'Bientôt',
      btn: 'Télécharger',
    },
    contact: {
      tag: 'Contact', title: 'Travaillons', titleAccent: 'ensemble',
      subtitle: 'Vous cherchez quelqu\'un qui comprend le problème métier et sait construire la solution ? Parlons-en.',
      emailBtn: 'Envoyez-moi un email ↗',
      whatsappBtn: 'Écrivez-moi sur WhatsApp',
    },
    footer: { built: 'Construit avec Next.js et Tailwind CSS.' },
  },
} as const

export type T = (typeof translations)[Lang]
