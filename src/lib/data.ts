export type Lang = "fr" | "en";

export const profile = {
  name: "Nestor COMPAORE",
  first: "Nestor",
  last: "COMPAORE",
  email: "tech00.02in@gmail.com",
  location: "Ouagadougou, Burkina Faso",
  github: "https://github.com/open-tech-stack",
  site: "https://opennumeric.com",
  photo: "/images/profile.jpg",
  cutout: "/images/profile-cutout.webp",
  phones: ["+226 61 78 03 91", "+226 65 03 37 42"],
  whatsapp: "22661780391",
  cv: { fr: "/cv/Nestor-COMPAORE-CV-FR.pdf", en: "/cv/Nestor-COMPAORE-CV-EN.pdf" },
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  type: string;
  points: string[];
};
export type Project = {
  slug: string;
  title: string;
  tag: string;
  desc: string;
  long: string;
  stack: string[];
  github?: string;
  live?: string;
  /** real screenshots (public path). When empty, 3 illustrative UI mockups are generated. */
  screens: string[];
  private?: boolean;
};
export type SkillGroup = { title: string; items: string[] };

export type Content = {
  role: string;
  roles: string[];
  hello: string;
  tagline: string;
  about: string[];
  status: string;
  stats: { value: number; suffix: string; label: string }[];
  experience: Experience[];
  education: { title: string; school: string; period: string }[];
  skills: SkillGroup[];
  levels: { name: string; value: number }[];
  strengths: string[];
  languages: { name: string; level: string }[];
  projects: Project[];
  faq: { q: string; a: string }[];
  venture: { title: string; text: string; items: string[] };
};

export const content: Record<Lang, Content> = {
  fr: {
    role: "Ingénieur Logiciel & Data",
    roles: ["Développeur Full-Stack", "Data Scientist en devenir", "Sécurité des données", "Architecte logiciel"],
    hello: "Bonjour, je suis",
    tagline:
      "Je conçois des applications web et mobiles robustes, rapides et élégantes — de l'interface aux données, avec la sécurité en ligne de mire.",
    about: [
      "Ingénieur logiciel et développeur Full-Stack, je suis actuellement développeur Frontend chez ATEC Burkina Faso, où je travaille sur la modernisation du péage (web & mobile) et sur le projet ONEA de gestion des boues de vidange.",
      "J'ai également une expérience en architecture, planification et études de faisabilité des systèmes d'information chez Synergie / Orange Burkina Faso. Je poursuis un Master 1 en Data Science (UJKZ / IFOAD) pour évoluer vers la data (analyse, applications orientées données) et la sécurité des données et des systèmes d'information.",
      "Rigoureux, curieux et attaché à la valeur livrée : j'aime comprendre le besoin, choisir la bonne architecture, puis livrer proprement.",
    ],
    status: "Disponible pour de nouvelles missions",
    stats: [
      { value: 2, suffix: "+", label: "Années d'expérience" },
      { value: 6, suffix: "", label: "Langages maîtrisés" },
      { value: 15, suffix: "+", label: "Frameworks & outils" },
      { value: 2022, suffix: "", label: "Open Numeric fondée" },
    ],
    experience: [
      {
        role: "Développeur Frontend",
        org: "ATEC Burkina Faso",
        period: "Juil. 2025 — Aujourd'hui",
        type: "CDI / Mission",
        points: [
          "Conception et développement des interfaces des projets de modernisation du péage (web & mobile) et ONEA (gestion des boues de vidange).",
          "Développement en Next.js / React / TypeScript, intégration des APIs métier en Java.",
          "Contribution à l'architecture et aux choix techniques ; annotation de données pour un modèle de comptage d'essieux de véhicules.",
        ],
      },
      {
        role: "Architecture, planification & études de projets",
        org: "Synergie / Orange Burkina Faso",
        period: "Juil. 2024 — Juil. 2025",
        type: "Contrat",
        points: [
          "Élaboration d'architectures techniques et études de faisabilité.",
          "Rédaction de cahiers des charges, rapports d'étude, documents d'analyse, COVAL / CI.",
          "Suivi de projets informatiques.",
        ],
      },
      {
        role: "Stagiaire développeur web / assistant informatique",
        org: "Noticom Holding",
        period: "Avr. — Juin 2024",
        type: "Stage",
        points: ["Tests et amélioration des performances d'applications.", "Collaboration avec les équipes métier."],
      },
      {
        role: "Stagiaire développeur web / assistant informatique",
        org: "ANAM",
        period: "Juil. — Oct. 2023",
        type: "Stage",
        points: [
          "Recueil des besoins utilisateurs.",
          "Développement d'une application de visualisation des sorties de modèles de précision.",
        ],
      },
    ],
    education: [
      { title: "Master 1 Data Science (en cours)", school: "UJKZ / IFOAD", period: "En cours" },
      { title: "Licence Pro Informatique — MIAGE", school: "IBAM / UJKZ", period: "2023" },
      { title: "Baccalauréat scientifique, série D", school: "Lycée Bogodogo de Ouagadougou", period: "2020" },
    ],
    skills: [
      { title: "Langages", items: ["JavaScript / TypeScript", "Python", "Java", "Rust", "R", "SQL"] },
      { title: "Front-end & mobile", items: ["Next.js", "React", "Angular", "React Native", "Ionic", "Flutter", "SwiftUI"] },
      { title: "Back-end", items: ["Node.js (Express, NestJS)", "Django", "FastAPI", "Spring Boot", "Actix Web", "Rocket"] },
      { title: "Data", items: ["Bases SQL", "Modélisation de données", "Analyse (Python, R)"] },
      { title: "Outils & pratiques", items: ["Git / GitHub", "Docker", "Postman", "REST", "CI/CD", "Architecture logicielle", "Gestion de projet IT"] },
    ],
    levels: [
      { name: "TypeScript / React / Next.js", value: 92 },
      { name: "Node.js / NestJS", value: 86 },
      { name: "Python / Data", value: 80 },
      { name: "Java / Spring Boot", value: 72 },
      { name: "Architecture & études", value: 84 },
      { name: "Rust", value: 60 },
    ],
    strengths: ["Adaptabilité", "Polyvalence web / mobile / back-end", "Sens de l'UX / UI", "Autonomie & proactivité", "Communication"],
    languages: [
      { name: "Français", level: "Courant" },
      { name: "Anglais", level: "Intermédiaire" },
    ],
    projects: [
      {
        slug: "friendstyping",
        title: "FriendsTyping",
        tag: "Jeu temps réel",
        desc: "Plateforme de course de frappe multijoueur : duels, compétitions, classements, certifications, 60 thèmes et sons.",
        long: "Application complète de dactylographie : test de frappe avec minuteur réaliste, duels contre des amis ou des joueurs aléatoires, compétitions programmées avec rappels, classements, certifications (Bronze à Platine), 60 thèmes FR/EN, thèmes clair/sombre, sons et musiques. Frontend Next.js, API NestJS + Prisma + PostgreSQL sécurisée (JWT, rate-limit).",
        stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "WebSocket"], github: "https://github.com/open-tech-stack/friends-typing", live: "https://friends-typing.vercel.app",
        screens: ["/projects/friendstyping/1.webp", "/projects/friendstyping/2.webp", "/projects/friendstyping/3.webp", "/projects/friendstyping/4.webp"],
      },
      {
        slug: "festiwish",
        title: "FestiWish",
        tag: "Web app",
        desc: "Création et partage de cartes de vœux animées via liens courts, avec modèles et aperçus riches.",
        long: "Application web pour composer des cartes de vœux animées (20+ modèles), les partager par lien court ou WhatsApp avec aperçu riche, révéler l'identité de l'expéditeur à la demande, stockage d'images sur Vercel Blob. Interface responsive et soignée.",
        stack: ["Next.js", "Tailwind", "Vercel Blob"], github: "https://github.com/open-tech-stack/festiwish", live: "https://festiwish.opennumeric.com",
        screens: [],
      },
      {
        slug: "open-numeric",
        title: "Open Numeric",
        tag: "Entreprise",
        desc: "Mon activité : développement web, mobile et logiciel, maintenance informatique et matériel.",
        long: "Site vitrine et services de ma structure Open Numeric (Somgandé, Ouagadougou) : développement web, mobile et logiciel, maintenance informatique, imprimantes et photocopieurs, vente de matériel électronique.",
        stack: ["Next.js", "TypeScript", "Vercel"], github: "https://github.com/open-tech-stack/open-numeric", live: "https://opennumeric.com",
        screens: [],
      },
      {
        slug: "peage",
        title: "Modernisation du péage",
        tag: "Web & mobile",
        desc: "Interfaces web et mobile pour la modernisation du péage, connectées à des APIs Java.",
        long: "Projet client (ATEC Burkina Faso) : conception et développement des interfaces web et mobile du système modernisé de péage, intégration des APIs métier Java, contribution à l'architecture et aux choix techniques. Code privé.",
        stack: ["Next.js", "TypeScript", "React", "Java API"],
        screens: [], private: true,
      },
      {
        slug: "onea",
        title: "ONEA — Boues de vidange",
        tag: "Système d'information",
        desc: "Application de gestion des boues de vidange : parcours, tableaux de bord et services métier.",
        long: "Projet client (ATEC Burkina Faso) pour l'ONEA : interfaces de suivi et de gestion des boues de vidange, tableaux de bord, intégration des services métier. Code privé.",
        stack: ["React", "TypeScript", "REST"],
        screens: [], private: true,
      },
      {
        slug: "axles",
        title: "Comptage d'essieux (vision)",
        tag: "Data / IA",
        desc: "Annotation de données pour l'entraînement d'un modèle de comptage d'essieux de véhicules.",
        long: "Contribution à la préparation des données d'un modèle de vision par ordinateur destiné à compter les essieux des véhicules (annotation, contrôle qualité des jeux de données). Projet client, données privées.",
        stack: ["Data annotation", "Computer vision"],
        screens: [], private: true,
      },
    ],
    faq: [
      { q: "Sur quels types de projets travaillez-vous ?", a: "Applications web et mobiles, plateformes métier, tableaux de bord, APIs, ainsi que des études d'architecture et de faisabilité." },
      { q: "Quelles technologies utilisez-vous au quotidien ?", a: "Next.js, React et TypeScript côté interface ; Node.js / NestJS, Python ou Java côté serveur ; Docker, Git et CI/CD pour la livraison." },
      { q: "Travaillez-vous à distance ?", a: "Oui. Je suis basé à Ouagadougou et je collabore volontiers à distance avec des équipes et des clients à l'international." },
      { q: "Comment démarrer une collaboration ?", a: "Écrivez-moi par e-mail avec votre besoin : nous cadrons ensemble le périmètre, les délais et l'architecture avant de commencer." },
    ],
    venture: {
      title: "Open Numeric",
      text: "Fondée en 2022 à Ouagadougou (Somgandé), Open Numeric propose des services numériques et du matériel informatique.",
      items: ["Développement web, mobile et logiciel", "Vente de matériel électronique", "Maintenance informatique", "Imprimantes & photocopieurs"],
    },
  },
  en: {
    role: "Software & Data Engineer",
    roles: ["Full-Stack Developer", "Aspiring Data Scientist", "Data Security", "Software Architect"],
    hello: "Hi, I'm",
    tagline:
      "I build robust, fast and elegant web and mobile applications — from the interface to the data, with security always in mind.",
    about: [
      "Software engineer and Full-Stack developer, currently Frontend Developer at ATEC Burkina Faso, working on the toll modernization project (web & mobile) and on ONEA's faecal sludge management project.",
      "I also have experience in IT architecture, planning and feasibility studies at Synergie / Orange Burkina Faso. I am pursuing a Master 1 in Data Science (UJKZ / IFOAD) to grow towards data (analysis, data-driven applications) and data & information-systems security.",
      "Rigorous, curious and focused on delivered value: I like to understand the need, choose the right architecture, then ship cleanly.",
    ],
    status: "Available for new missions",
    stats: [
      { value: 2, suffix: "+", label: "Years of experience" },
      { value: 6, suffix: "", label: "Programming languages" },
      { value: 15, suffix: "+", label: "Frameworks & tools" },
      { value: 2022, suffix: "", label: "Open Numeric founded" },
    ],
    experience: [
      {
        role: "Frontend Developer",
        org: "ATEC Burkina Faso",
        period: "Jul 2025 — Present",
        type: "Full-time",
        points: [
          "Designed and built the UIs of the toll modernization (web & mobile) and ONEA (faecal sludge management) projects.",
          "Next.js / React / TypeScript development, integrated with Java business APIs.",
          "Contributed to architecture and technical choices; data annotation for a vehicle axle-counting model.",
        ],
      },
      {
        role: "Architecture, planning & project studies",
        org: "Synergie / Orange Burkina Faso",
        period: "Jul 2024 — Jul 2025",
        type: "Contract",
        points: [
          "Produced technical architectures and feasibility studies.",
          "Wrote specifications, study reports, analysis documents, COVAL / CI.",
          "Monitored IT projects.",
        ],
      },
      {
        role: "Web developer intern / IT assistant",
        org: "Noticom Holding",
        period: "Apr — Jun 2024",
        type: "Internship",
        points: ["Testing and performance improvement of applications.", "Worked alongside business teams."],
      },
      {
        role: "Web developer intern / IT assistant",
        org: "ANAM",
        period: "Jul — Oct 2023",
        type: "Internship",
        points: ["Gathered user requirements.", "Built an application visualizing the outputs of precision models."],
      },
    ],
    education: [
      { title: "Master 1 Data Science (in progress)", school: "UJKZ / IFOAD", period: "In progress" },
      { title: "Professional Bachelor in Computer Science — MIAGE", school: "IBAM / UJKZ", period: "2023" },
      { title: "Scientific Baccalaureate, series D", school: "Lycée Bogodogo de Ouagadougou", period: "2020" },
    ],
    skills: [
      { title: "Languages", items: ["JavaScript / TypeScript", "Python", "Java", "Rust", "R", "SQL"] },
      { title: "Front-end & mobile", items: ["Next.js", "React", "Angular", "React Native", "Ionic", "Flutter", "SwiftUI"] },
      { title: "Back-end", items: ["Node.js (Express, NestJS)", "Django", "FastAPI", "Spring Boot", "Actix Web", "Rocket"] },
      { title: "Data", items: ["SQL databases", "Data modeling", "Analysis (Python, R)"] },
      { title: "Tools & practices", items: ["Git / GitHub", "Docker", "Postman", "REST", "CI/CD", "Software architecture", "IT project management"] },
    ],
    levels: [
      { name: "TypeScript / React / Next.js", value: 92 },
      { name: "Node.js / NestJS", value: 86 },
      { name: "Python / Data", value: 80 },
      { name: "Java / Spring Boot", value: 72 },
      { name: "Architecture & studies", value: 84 },
      { name: "Rust", value: 60 },
    ],
    strengths: ["Adaptability", "Versatility across web / mobile / back-end", "UX / UI sense", "Autonomy & proactivity", "Communication"],
    languages: [
      { name: "French", level: "Fluent" },
      { name: "English", level: "Intermediate" },
    ],
    projects: [
      {
        slug: "friendstyping",
        title: "FriendsTyping",
        tag: "Real-time game",
        desc: "Multiplayer typing-race platform: duels, competitions, rankings, certifications, 60 themes and sounds.",
        long: "Complete typing app: realistic-timer typing test, duels against friends or random players, scheduled competitions with reminders, leaderboards, certifications (Bronze to Platinum), 60 FR/EN themes, light/dark modes, sounds and music. Next.js frontend, hardened NestJS + Prisma + PostgreSQL API (JWT, rate limiting).",
        stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "WebSocket"], github: "https://github.com/open-tech-stack/friends-typing", live: "https://friends-typing.vercel.app",
        screens: ["/projects/friendstyping/1.webp", "/projects/friendstyping/2.webp", "/projects/friendstyping/3.webp", "/projects/friendstyping/4.webp"],
      },
      {
        slug: "festiwish",
        title: "FestiWish",
        tag: "Web app",
        desc: "Create and share animated greeting cards via short links, with templates and rich previews.",
        long: "Web app to compose animated greeting cards (20+ templates), share them by short link or WhatsApp with a rich preview, reveal the sender's identity on demand, image storage on Vercel Blob. Polished responsive UI.",
        stack: ["Next.js", "Tailwind", "Vercel Blob"], github: "https://github.com/open-tech-stack/festiwish", live: "https://festiwish.opennumeric.com",
        screens: [],
      },
      {
        slug: "open-numeric",
        title: "Open Numeric",
        tag: "Company",
        desc: "My venture: web, mobile and software development, IT maintenance and hardware.",
        long: "Showcase and services site of my company Open Numeric (Somgandé, Ouagadougou): web, mobile and software development, IT maintenance, printers and photocopiers, electronics retail.",
        stack: ["Next.js", "TypeScript", "Vercel"], github: "https://github.com/open-tech-stack/open-numeric", live: "https://opennumeric.com",
        screens: [],
      },
      {
        slug: "peage",
        title: "Toll modernization",
        tag: "Web & mobile",
        desc: "Web and mobile interfaces for the toll modernization program, wired to Java APIs.",
        long: "Client project (ATEC Burkina Faso): design and development of the web and mobile interfaces of the modernized toll system, integration of Java business APIs, contribution to architecture and technical choices. Private code.",
        stack: ["Next.js", "TypeScript", "React", "Java API"],
        screens: [], private: true,
      },
      {
        slug: "onea",
        title: "ONEA — Faecal sludge",
        tag: "Information system",
        desc: "Faecal sludge management app: user journeys, dashboards and business services.",
        long: "Client project (ATEC Burkina Faso) for ONEA: tracking and management interfaces for faecal sludge, dashboards, business-service integration. Private code.",
        stack: ["React", "TypeScript", "REST"],
        screens: [], private: true,
      },
      {
        slug: "axles",
        title: "Axle counting (vision)",
        tag: "Data / AI",
        desc: "Data annotation to train a vehicle axle-counting model.",
        long: "Contribution to preparing data for a computer-vision model that counts vehicle axles (annotation, dataset quality control). Client project, private data.",
        stack: ["Data annotation", "Computer vision"],
        screens: [], private: true,
      },
    ],
    faq: [
      { q: "What kind of projects do you work on?", a: "Web and mobile applications, business platforms, dashboards, APIs, plus architecture and feasibility studies." },
      { q: "Which technologies do you use daily?", a: "Next.js, React and TypeScript on the interface side; Node.js / NestJS, Python or Java on the server; Docker, Git and CI/CD for delivery." },
      { q: "Do you work remotely?", a: "Yes. I'm based in Ouagadougou and happily collaborate remotely with international teams and clients." },
      { q: "How do we start working together?", a: "Email me your need: we frame the scope, timeline and architecture together before starting." },
    ],
    venture: {
      title: "Open Numeric",
      text: "Founded in 2022 in Ouagadougou (Somgandé), Open Numeric offers digital services and IT hardware.",
      items: ["Web, mobile and software development", "Electronics retail", "IT maintenance", "Printers & photocopiers"],
    },
  },
};

export const ui = {
  fr: {
    nav: { about: "À propos", skills: "Compétences", projects: "Réalisations", experience: "Parcours", contact: "Contact" },
    hire: "Me contacter",
    work: "Voir mes réalisations",
    cv: "Parcours",
    aboutTitle: "À propos",
    skillsTitle: "Compétences",
    projectsTitle: "Réalisations",
    projectsSoon: "D'autres réalisations arrivent bientôt.",
    expTitle: "Parcours professionnel",
    eduTitle: "Formation",
    faqTitle: "Questions fréquentes",
    contactTitle: "Travaillons ensemble",
    contactText: "Un projet, une idée, une mission ? Parlons-en.",
    refs: "Références disponibles sur demande (ATEC Burkina Faso, Orange Burkina Faso).",
    strengths: "Atouts",
    languages: "Langues",
    template: "Modèle",
    theme: "Thème",
    language: "Langue",
    next: "Modèle suivant",
    prev: "Modèle précédent",
    chooseTemplate: "Choisir un modèle",
    light: "Clair",
    dark: "Sombre",
    blue: "Bleu",
    scroll: "Défiler",
    madeWith: "Conçu avec Next.js & Three.js",
    rights: "Tous droits réservés",
    open: "Ouvrir",
    location: "Localisation",
    email: "E-mail",
    details: "Voir les détails",
    liveDemo: "Voir le site",
    sourceCode: "Code source GitHub",
    privateProject: "Projet client — code privé",
    screens: "Écrans de l'application",
    illustrative: "Aperçu illustratif",
    discuss: "Discuter de ce projet",
    all: "Tous",
    close: "Fermer",
    menu: "Menu",
    cvDownload: "Télécharger mon CV",
    cvFr: "CV en français",
    cvEn: "CV en anglais",
    whatsapp: "WhatsApp",
    phone: "Téléphone",
    sendWa: "Envoyer sur WhatsApp",
    sendMail: "Envoyer par e-mail",
    yourName: "Votre nom",
    yourMsg: "Votre message",
    subject: "Sujet",
    subjects: ["Projet web / mobile", "Mission / emploi", "Collaboration", "Autre"],
    palette: "Rechercher une action…",
    paletteHint: "Rechercher",
    noResult: "Aucun résultat",
    groupNav: "Navigation",
    groupTemplates: "Modèles",
    groupSettings: "Réglages",
    groupActions: "Actions",
    groupProjects: "Réalisations",
    copied: "Copié !",
    copy: "Copier",
  },
  en: {
    nav: { about: "About", skills: "Skills", projects: "Work", experience: "Journey", contact: "Contact" },
    hire: "Get in touch",
    work: "See my work",
    cv: "Journey",
    aboutTitle: "About",
    skillsTitle: "Skills",
    projectsTitle: "Selected work",
    projectsSoon: "More projects are coming soon.",
    expTitle: "Professional journey",
    eduTitle: "Education",
    faqTitle: "Frequently asked questions",
    contactTitle: "Let's work together",
    contactText: "A project, an idea, a mission? Let's talk.",
    refs: "References available on request (ATEC Burkina Faso, Orange Burkina Faso).",
    strengths: "Strengths",
    languages: "Languages",
    template: "Template",
    theme: "Theme",
    language: "Language",
    next: "Next template",
    prev: "Previous template",
    chooseTemplate: "Choose a template",
    light: "Light",
    dark: "Dark",
    blue: "Blue",
    scroll: "Scroll",
    madeWith: "Built with Next.js & Three.js",
    rights: "All rights reserved",
    open: "Open",
    location: "Location",
    email: "Email",
    details: "View details",
    liveDemo: "Visit site",
    sourceCode: "Source code on GitHub",
    privateProject: "Client project — private code",
    screens: "App screens",
    illustrative: "Illustrative preview",
    discuss: "Discuss this project",
    all: "All",
    close: "Close",
    menu: "Menu",
    cvDownload: "Download my CV",
    cvFr: "CV in French",
    cvEn: "CV in English",
    whatsapp: "WhatsApp",
    phone: "Phone",
    sendWa: "Send on WhatsApp",
    sendMail: "Send by email",
    yourName: "Your name",
    yourMsg: "Your message",
    subject: "Subject",
    subjects: ["Web / mobile project", "Mission / job", "Collaboration", "Other"],
    palette: "Search an action…",
    paletteHint: "Search",
    noResult: "No result",
    groupNav: "Navigation",
    groupTemplates: "Templates",
    groupSettings: "Settings",
    groupActions: "Actions",
    groupProjects: "Projects",
    copied: "Copied!",
    copy: "Copy",
  },
};

export type TemplateId = "aurora" | "glass" | "neon" | "bento" | "terminal" | "soft";
export const templates: { id: TemplateId; name: string; tag: Record<Lang, string>; swatch: [string, string] }[] = [
  { id: "aurora", name: "Aurora", tag: { fr: "Pro & chaleureux", en: "Pro & warm" }, swatch: ["#0b1020", "#ff8a2b"] },
  { id: "glass", name: "Glass", tag: { fr: "Verre futuriste", en: "Futuristic glass" }, swatch: ["#04101c", "#22e0ff"] },
  { id: "neon", name: "Neon", tag: { fr: "Galaxie néon", en: "Neon galaxy" }, swatch: ["#08041a", "#7c5cff"] },
  { id: "bento", name: "Bento", tag: { fr: "Grille éditoriale", en: "Editorial grid" }, swatch: ["#0b0b0b", "#ffd60a"] },
  { id: "terminal", name: "Terminal", tag: { fr: "Code & données", en: "Code & data" }, swatch: ["#05080a", "#34f5a0"] },
  { id: "soft", name: "Soft", tag: { fr: "Doux & minimal", en: "Soft & minimal" }, swatch: ["#f2effb", "#7c4dff"] },
];
export type ThemeId = "dark" | "light" | "blue";
export const themes: ThemeId[] = ["dark", "light", "blue"];
