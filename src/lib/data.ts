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
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  type: string;
  points: string[];
};
export type Project = {
  title: string;
  tag: string;
  desc: string;
  stack: string[];
  link?: string;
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
      { value: 4, suffix: "", label: "Expériences pro & stages" },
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
        title: "FriendsTyping",
        tag: "Jeu temps réel",
        desc: "Plateforme de course de frappe multijoueur : duels, compétitions, classements, certifications, thèmes et sons. Frontend Next.js, API NestJS sécurisée.",
        stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "WebSocket"],
        link: "https://github.com/open-tech-stack",
      },
      {
        title: "FestiWish",
        tag: "Web app",
        desc: "Création et partage de cartes de vœux animées via des liens courts, avec modèles, aperçus riches et stockage d'images.",
        stack: ["Next.js", "Tailwind", "Vercel Blob"],
        link: "https://github.com/open-tech-stack",
      },
      {
        title: "Modernisation du péage",
        tag: "Web & mobile",
        desc: "Interfaces web et mobile pour la modernisation du péage, connectées à des APIs Java ; participation aux choix d'architecture.",
        stack: ["Next.js", "TypeScript", "React", "Java API"],
      },
      {
        title: "ONEA — Boues de vidange",
        tag: "Système d'information",
        desc: "Application de gestion des boues de vidange : parcours utilisateurs, tableaux de bord et intégration des services métier.",
        stack: ["React", "TypeScript", "REST"],
      },
      {
        title: "Comptage d'essieux (vision)",
        tag: "Data / IA",
        desc: "Annotation de données pour l'entraînement d'un modèle de comptage d'essieux de véhicules.",
        stack: ["Data annotation", "Computer vision"],
      },
      {
        title: "Open Numeric",
        tag: "Entreprise",
        desc: "Mon activité : développement web, mobile et logiciel, maintenance informatique, imprimantes et photocopieurs, vente de matériel électronique.",
        stack: ["Web", "Mobile", "Maintenance IT"],
        link: "https://opennumeric.com",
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
      { value: 4, suffix: "", label: "Roles & internships" },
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
        title: "FriendsTyping",
        tag: "Real-time game",
        desc: "Multiplayer typing-race platform: duels, competitions, rankings, certifications, themes and sounds. Next.js frontend, hardened NestJS API.",
        stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "WebSocket"],
        link: "https://github.com/open-tech-stack",
      },
      {
        title: "FestiWish",
        tag: "Web app",
        desc: "Create and share animated greeting cards through short links, with templates, rich previews and image storage.",
        stack: ["Next.js", "Tailwind", "Vercel Blob"],
        link: "https://github.com/open-tech-stack",
      },
      {
        title: "Toll modernization",
        tag: "Web & mobile",
        desc: "Web and mobile interfaces for the toll modernization program, wired to Java APIs; contributed to architecture choices.",
        stack: ["Next.js", "TypeScript", "React", "Java API"],
      },
      {
        title: "ONEA — Faecal sludge",
        tag: "Information system",
        desc: "Faecal sludge management application: user journeys, dashboards and business-service integration.",
        stack: ["React", "TypeScript", "REST"],
      },
      {
        title: "Axle counting (vision)",
        tag: "Data / AI",
        desc: "Data annotation to train a vehicle axle-counting model.",
        stack: ["Data annotation", "Computer vision"],
      },
      {
        title: "Open Numeric",
        tag: "Company",
        desc: "My venture: web, mobile and software development, IT maintenance, printers and photocopiers, electronics retail.",
        stack: ["Web", "Mobile", "IT maintenance"],
        link: "https://opennumeric.com",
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
