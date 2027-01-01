import type { Dictionary } from "./en";

const ca: Dictionary = {
  meta: {
    title: "David Pol Sánchez · Tech Lead, agents d'IA i software factories",
    description:
      "David Pol Sánchez, Tech Lead i Senior Consultant a Barcelona. Més de 8 anys passant del QA i l'automatització de proves al CI/CD, les plataformes i els agents d'IA: software factories i harness d'agents.",
  },
  nav: {
    home: "Inici",
    about: "Sobre mi",
    blog: "Blog",
    photos: "Fotos",
    language: "Idioma",
    openMenu: "Obrir el menú",
    closeMenu: "Tancar el menú",
  },
  hero: {
    greeting: "Hola, sóc en David Pol Sánchez!",
    titleLine1: "Creo projectes de programari",
    titleLine2: "centrats en el producte",
    titleAccent: "i en l'experiència d'usuari.",
    typewriterLead: "Faig servir la tecnologia",
    typewriter: [
      "per connectar empreses amb usuaris.",
      "per construir eines útils.",
      "per millorar com afecta les persones.",
      "per estar a prop de la gent que estimem.",
    ],
    seeMore: "Veure'n més",
  },
  homeBlog: {
    title: "Els meus últims",
    accent: "articles",
  },
  findMe: {
    title: "Troba'm a les",
    accent: "xarxes socials",
  },
  resume: {
    workTitle: "La meva experiència",
    workAccent: "professional",
    current: "Actual",
    flagship: "Projecte insígnia",
    fullPath: "Veure la trajectòria completa",
    educationTitle: "Formació i",
    educationAccent: "certificacions",
  },
  projects: {
    title: "Una petita selecció de",
    accent: "projectes recents",
    items: {
      badiu: {
        tags: "Android, Producte, Web",
        description:
          "Launcher per a Android amb barra A–Z amb lupa, dock de preferits a l'estil de macOS i zona de ginys.",
      },
      sixprotec: {
        tags: "Web, Projecte per a client, Cloudflare Workers",
        description:
          "Web trilingüe (CA/ES/EN) per a un negoci de protecció de dades (RGPD) i màrqueting en línia a Badalona.",
      },
    },
  },
  about: {
    heroTitle: "Sobre mi",
    heroSubtitle:
      "Tech Lead pràctic que construeix software factories i harness d'agents: del QA i el CI/CD als agents d'IA.",
    bioTitle: "Hola! 👋",
    bio1: "Sóc en David, Senior Consultant i Tech Lead a Barcelona. Fa més de 8 anys que construeixo la maquinària que permet que el programari es construeixi, es provi i es desplegui de manera fiable.",
    bio2: "Vaig començar en QA i automatització de proves, vaig liderar una plataforma de testing com a servei, vaig desenvolupar AMAIA, un producte d'IA per al testing de programari, i en vaig portar a producció la part de CI/CD i Kubernetes.",
    bio3Before: "Avui construeixo una ",
    bio3Factory: "software factory",
    bio3Middle: " i el ",
    bio3Harness: "harness d'agents",
    bio3After:
      " que hi ha al darrere: regles, skills, eines i quality gates que mantenen el codi escrit per IA revisat, provat i dins de l'arquitectura. Faig servir Claude Code cada dia, i m'importa tant validar el que produeixen els agents com el que són capaços de fer.",
    photoAlt: "David Pol Sánchez",
    skillsTitle: "Habilitats",
    experienceTitle: "Experiència professional",
    experienceIntro:
      "Més de 8 anys passant del QA i l'automatització de proves a les plataformes, el CI/CD i ara els agents d'IA.",
    githubTitle: "Activitat a GitHub",
    githubUnavailable: "L'activitat no està disponible en aquest moment.",
    githubContributions: "contribucions en l'últim any",
    githubDay: "{count} contribucions el {date}",
    less: "Menys",
    more: "Més",
    hobbiesTitle: "Interessos i aficions",
    hobbies: {
      travelling: "Viatjar",
      music: "Música",
      photography: "Fotografia",
      gaming: "Videojocs",
    },
  },
  blog: {
    heroSubtitle: "Reflexions sobre enginyeria de programari, disseny de producte i tecnologia.",
    views: "visites",
    back: "Tornar al blog",
    originalLanguage: "Aquest article només està disponible en anglès.",
  },
  photos: {
    open: "Obrir la foto",
    close: "Tancar",
    previous: "Foto anterior",
    next: "Foto següent",
    of: "de",
    alts: {
      architecture: "Edifici d'apartaments blanc amb balcons darrere d'una palmera",
      art: "Pila de pedres pintades amb els colors de l'arc de Sant Martí en un parc amb palmeres",
      nature_path: "Camí de pedra a través d'un bosc tropical de palmeres",
      chinatown: "Carrer concorregut de Chinatown il·luminat amb fanalets vermells i neons",
      ferris_wheel: "Sínia de colors en una fira plena de gent",
      red_cabin: "Cabana de fusta vermella en un bosc de pins nevat",
    },
  },
  footer: {
    rights: "Tots els drets reservats.",
  },
  experiences: [
    {
      period: "2026 – Actualitat",
      role: "Subject Matter Expert · Enginyeria d'IA",
      org: "C&D Platform · Software Factory i Agent Harness",
      summary:
        "De tornada a la C&D Platform per construir una software factory en què agents d'IA dissenyen, construeixen, proven i despleguen programari de manera repetible.",
      highlights: [
        "Construcció del harness d'agents: eines, context, regles, permisos i avaluació al voltant dels agents de codi.",
        "Quality gates en CI/CD perquè el codi generat per agents es revisi, es provi i es mantingui dins de l'arquitectura.",
        "Mantenir el codi preparat per a agents i mesurar l'impacte de la IA en el temps de cicle i la taxa de defectes.",
      ],
      tech: ["Claude Code", "Agents d'IA", "MCP", "Python", "CI/CD", "Docker", "Kubernetes"],
      current: true,
    },
    {
      period: "2026 – Actualitat",
      role: "Subject Matter Expert",
      org: "Programa europeu de formació · Plataforma d'aprenentatge DevOps",
      summary:
        "Disseny i construcció del contingut DevOps i de les integracions d'una plataforma d'aprenentatge europea, en paral·lel amb la software factory.",
      highlights: [
        "Disseny i creació de cursos DevOps i contingut pràctic.",
        "Definició de l'estructura del codi i desenvolupament de serveis d'integració a la plataforma.",
        "Agents d'IA per produir i mantenir el contingut formatiu.",
      ],
      tech: ["Python", "Agents d'IA", "360Learning", "Rise / Articulate"],
      current: true,
    },
    {
      period: "2024 – 2026",
      role: "Subject Matter Expert",
      org: "Multinacional farmacèutica · Automatització de processos amb agents d'IA",
      summary:
        "Disseny i construcció de processos farmacèutics regulats amb el client, des de l'avaluació del producte fins a les integracions.",
      highlights: [
        "Disseny i implementació de processos amb els equips de negoci.",
        "Serveis d'integració entre la plataforma de subvencions, la signatura electrònica i el reporting.",
        "Agents d'IA aplicats a l'automatització de processos; suport als usuaris en producció.",
      ],
      tech: ["JavaScript", "SmartSimple", "Agents d'IA", "Power BI", "DocuSign", "Jira"],
    },
    {
      period: "2022 – 2024",
      role: "Tech Lead",
      org: "C&D Platform · Plataforma interna de testing com a servei",
      summary:
        "Líder tècnic de la plataforma de la consultora que ofereix serveis d'automatització de proves i qualitat als seus clients.",
      highlights: [
        "Lideratge del desenvolupament de la plataforma i de la seva direcció tècnica.",
        "Definició i implementació de l'automatització de la infraestructura i del CI/CD.",
        "Suport als equips de desenvolupament que construïen sobre la plataforma.",
      ],
      tech: ["Playwright", "Cypress", "Selenium", "LambdaTest", "Nexus", "GitLab", "GCP", "Azure", "Kubernetes"],
      featured: {
        name: "AMAIA — IA aplicada al testing de programari",
        role: "Fullstack Developer · CI/CD",
        highlights: [
          "Backend i integració dels models d'IA amb Python i FastAPI.",
          "Frontend amb Vite, React i TypeScript (l'elecció de l'stack va ser meva).",
          "Responsable de l'empaquetament, el versionat i el desplegament de tots els components del SaaS amb Docker i Kubernetes.",
        ],
        tech: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Docker", "Kubernetes"],
      },
    },
    {
      period: "2023",
      role: "QA Lead",
      org: "Plataforma de venda d'entrades · Rendiment i qualitat",
      summary: "Avaluació de la qualitat i el rendiment d'una plataforma SaaS de venda d'entrades.",
      highlights: [
        "Definició i automatització de la infraestructura de proves de rendiment.",
        "Suport als serveis de desenvolupament i als usuaris.",
      ],
      tech: ["JMeter", "Google Cloud", "Lighthouse", "CI/CD"],
    },
    {
      period: "2022 – 2023",
      role: "QA Mentor i Software Developer in Test",
      org: "Multinacional farmacèutica · Itinerari formatiu d'automatització de proves",
      summary: "Mentor tècnic i creador d'un itinerari formatiu autoguiat sobre automatització de proves.",
      highlights: [
        "Desenvolupament de projectes d'automatització fets servir com a contingut formatiu.",
        "Enregistrament d'un itinerari formatiu en vídeo per als equips d'enginyeria.",
        "Automatització de la infraestructura a Azure i Kubernetes.",
      ],
      tech: ["Cypress", "JavaScript", "Groovy", "Geb & Spock", "GitLab", "Azure", "Kubernetes"],
    },
    {
      period: "2020 – 2022",
      role: "Product Owner i Scrum Master",
      org: "Retail de moda internacional · Plataforma self-service d'automatització",
      summary: "Direcció del desenvolupament d'una plataforma self-service d'automatització de proves web i mòbil.",
      highlights: [
        "Product Owner, Scrum Master i desenvolupador de la plataforma.",
        "Automatització de la infraestructura i CI/CD amb Jenkins i GitLab.",
      ],
      tech: ["JavaScript", "Java", "Selenium", "Appium", "Jenkins", "GitLab", "Google Cloud"],
    },
    {
      period: "2018 – 2019",
      role: "Backend Software Developer",
      org: "Proveïdor de programari de RH i nòmines · Backend .NET",
      summary: "Noves funcionalitats i manteniment de serveis backend.",
      highlights: [
        "Definició de la infraestructura i dels fluxos de treball.",
        "Desenvolupament i manteniment de funcionalitats.",
      ],
      tech: ["C#", ".NET", "Entity Framework", "MVC", "SQL Server"],
    },
    {
      period: "2018",
      role: "Software Developer",
      org: "Col·legi professional · Microserveis Java",
      summary: "Desenvolupament de funcionalitats en una plataforma de microserveis Java dins d'un equip àgil.",
      highlights: ["Creació i manteniment de funcionalitats.", "Scrum amb seguiment de l'evolució."],
      tech: ["Java", "Hibernate", "Microserveis", "Scrum"],
    },
  ],
  education: [
    { period: "2026", title: "Claude Code 101", place: "Claude Academy · Anthropic" },
    { period: "2022", title: "Certificació de Cypress · Groovy", place: "Certificacions professionals" },
    { period: "2021", title: "Cloud computing: AWS, Azure, Google Cloud", place: "Formació" },
    { period: "2019", title: "QA Academy", place: "Amaris Consulting" },
    { period: "2018", title: "Vueling University", place: "Formació" },
    {
      period: "2016 – 2018",
      title: "CFGS en Administració de Sistemes Informàtics en Xarxa",
      place: "Cultural Badalona",
    },
  ],
  skills: [
    { group: "IA i agents", items: ["Claude Code", "Harness d'agents", "MCP", "Skills i regles", "IA en testing"] },
    { group: "Backend", items: ["Python", "FastAPI", "Java", "C# / .NET", "APIs REST", "SQL", "MongoDB"] },
    { group: "Frontend", items: ["React", "TypeScript", "Next.js", "Vite"] },
    { group: "DevOps", items: ["Docker", "Kubernetes", "GitLab CI", "Jenkins", "AWS", "Azure", "GCP"] },
    { group: "Qualitat", items: ["Playwright", "Cypress", "Selenium", "Appium", "JMeter", "Quality gates"] },
  ],
};

export default ca;
