import type { Dictionary } from "./en";

const es: Dictionary = {
  meta: {
    title: "David Pol Sánchez · Tech Lead, agentes de IA y software factories",
    description:
      "David Pol Sánchez, Tech Lead y Senior Consultant en Barcelona. Más de 8 años pasando del QA y la automatización de pruebas al CI/CD, las plataformas y los agentes de IA: software factories y harness de agentes.",
  },
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    blog: "Blog",
    photos: "Fotos",
    language: "Idioma",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  hero: {
    greeting: "¡Hola, soy David Pol Sánchez!",
    titleLine1: "Creo proyectos de software",
    titleLine2: "centrados en el producto",
    titleAccent: "y en la experiencia de usuario.",
    typewriterLead: "Uso la tecnología",
    typewriter: [
      "para conectar empresas con usuarios.",
      "para construir herramientas útiles.",
      "para mejorar cómo afecta a las personas.",
      "para estar cerca de la gente que nos importa.",
    ],
    seeMore: "Ver más",
  },
  homeBlog: {
    title: "Mis últimos",
    accent: "artículos",
  },
  findMe: {
    title: "Encuéntrame en",
    accent: "redes sociales",
  },
  resume: {
    workTitle: "Mi experiencia",
    workAccent: "profesional",
    current: "Actual",
    flagship: "Proyecto insignia",
    fullPath: "Ver la trayectoria completa",
    educationTitle: "Formación y",
    educationAccent: "certificaciones",
  },
  projects: {
    title: "Una pequeña selección de",
    accent: "proyectos recientes",
    items: {
      badiu: {
        tags: "Android, Producto, Web",
        description:
          "Launcher para Android con barra A–Z con lupa, dock de favoritos al estilo macOS y zona de widgets.",
      },
      sixprotec: {
        tags: "Web, Proyecto para cliente, Cloudflare Workers",
        description:
          "Web trilingüe (CA/ES/EN) para un negocio de protección de datos (RGPD) y marketing online en Badalona.",
      },
    },
  },
  about: {
    heroTitle: "Sobre mí",
    heroSubtitle:
      "Tech Lead práctico que construye software factories y harness de agentes: del QA y el CI/CD a los agentes de IA.",
    bioTitle: "¡Hola! 👋",
    bio1: "Soy David, Senior Consultant y Tech Lead en Barcelona. Llevo más de 8 años construyendo la maquinaria que permite que el software se construya, se pruebe y se despliegue de forma fiable.",
    bio2: "Empecé en QA y automatización de pruebas, lideré una plataforma de testing como servicio, desarrollé AMAIA, un producto de IA para el testing de software, y llevé a producción su parte de CI/CD y Kubernetes.",
    bio3Before: "Hoy construyo una ",
    bio3Factory: "software factory",
    bio3Middle: " y el ",
    bio3Harness: "harness de agentes",
    bio3After:
      " que hay detrás: reglas, skills, herramientas y quality gates que mantienen el código escrito por IA revisado, probado y dentro de la arquitectura. Uso Claude Code a diario, y me importa tanto validar lo que producen los agentes como lo que son capaces de hacer.",
    photoAlt: "David Pol Sánchez",
    skillsTitle: "Habilidades",
    experienceTitle: "Experiencia profesional",
    experienceIntro:
      "Más de 8 años pasando del QA y la automatización de pruebas a las plataformas, el CI/CD y ahora los agentes de IA.",
    githubTitle: "Actividad en GitHub",
    githubUnavailable: "La actividad no está disponible en este momento.",
    githubContributions: "contribuciones en el último año",
    githubDay: "{count} contribuciones el {date}",
    less: "Menos",
    more: "Más",
    hobbiesTitle: "Intereses y aficiones",
    hobbies: {
      travelling: "Viajar",
      music: "Música",
      photography: "Fotografía",
      gaming: "Videojuegos",
    },
  },
  blog: {
    heroSubtitle: "Reflexiones sobre ingeniería de software, diseño de producto y tecnología.",
    views: "visitas",
    back: "Volver al blog",
    originalLanguage: "Este artículo solo está disponible en inglés.",
  },
  photos: {
    open: "Abrir foto",
    close: "Cerrar",
    previous: "Foto anterior",
    next: "Foto siguiente",
    of: "de",
    alts: {
      architecture: "Edificio de apartamentos blanco con balcones detrás de una palmera",
      art: "Pila de piedras pintadas con los colores del arcoíris en un parque con palmeras",
      nature_path: "Camino de piedra a través de un bosque tropical de palmeras",
      chinatown: "Calle concurrida de Chinatown iluminada con farolillos rojos y neones",
      ferris_wheel: "Noria de colores en una feria llena de gente",
      red_cabin: "Cabaña de madera roja en un bosque de pinos nevado",
    },
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  experiences: [
    {
      period: "2026 – Actualidad",
      role: "Subject Matter Expert · Ingeniería de IA",
      org: "C&D Platform · Software Factory y Agent Harness",
      summary:
        "De vuelta en la C&D Platform para construir una software factory en la que agentes de IA diseñan, construyen, prueban y despliegan software de forma repetible.",
      highlights: [
        "Construcción del harness de agentes: herramientas, contexto, reglas, permisos y evaluación alrededor de los agentes de código.",
        "Quality gates en CI/CD para que el código generado por agentes se revise, se pruebe y se mantenga dentro de la arquitectura.",
        "Mantener el código preparado para agentes y medir el impacto de la IA en el tiempo de ciclo y la tasa de defectos.",
      ],
      tech: ["Claude Code", "Agentes de IA", "MCP", "Python", "CI/CD", "Docker", "Kubernetes"],
      current: true,
    },
    {
      period: "2026 – Actualidad",
      role: "Subject Matter Expert",
      org: "Programa europeo de formación · Plataforma de aprendizaje DevOps",
      summary:
        "Diseño y construcción del contenido DevOps y de las integraciones de una plataforma de aprendizaje europea, en paralelo con la software factory.",
      highlights: [
        "Diseño y creación de cursos DevOps y contenido práctico.",
        "Definición de la estructura del código y desarrollo de servicios de integración en la plataforma.",
        "Agentes de IA para producir y mantener el contenido formativo.",
      ],
      tech: ["Python", "Agentes de IA", "360Learning", "Rise / Articulate"],
      current: true,
    },
    {
      period: "2024 – 2026",
      role: "Subject Matter Expert",
      org: "Multinacional farmacéutica · Automatización de procesos con agentes de IA",
      summary:
        "Diseño y construcción de procesos farmacéuticos regulados junto al cliente, desde la evaluación del producto hasta las integraciones.",
      highlights: [
        "Diseño e implementación de procesos junto a los equipos de negocio.",
        "Servicios de integración entre la plataforma de subvenciones, la firma electrónica y el reporting.",
        "Agentes de IA aplicados a la automatización de procesos; soporte a usuarios en producción.",
      ],
      tech: ["JavaScript", "SmartSimple", "Agentes de IA", "Power BI", "DocuSign", "Jira"],
    },
    {
      period: "2022 – 2024",
      role: "Tech Lead",
      org: "C&D Platform · Plataforma interna de testing como servicio",
      summary:
        "Líder técnico de la plataforma de la consultora que ofrece servicios de automatización de pruebas y calidad a sus clientes.",
      highlights: [
        "Liderazgo del desarrollo de la plataforma y de su dirección técnica.",
        "Definición e implementación de la automatización de la infraestructura y del CI/CD.",
        "Soporte a los equipos de desarrollo que construían sobre la plataforma.",
      ],
      tech: ["Playwright", "Cypress", "Selenium", "LambdaTest", "Nexus", "GitLab", "GCP", "Azure", "Kubernetes"],
      featured: {
        name: "AMAIA — IA aplicada al testing de software",
        role: "Fullstack Developer · CI/CD",
        highlights: [
          "Backend e integración de los modelos de IA con Python y FastAPI.",
          "Frontend con Vite, React y TypeScript (la elección de stack fue mía).",
          "Responsable de la paquetización, el versionado y el despliegue de todos los componentes del SaaS con Docker y Kubernetes.",
        ],
        tech: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Docker", "Kubernetes"],
      },
    },
    {
      period: "2023",
      role: "QA Lead",
      org: "Plataforma de venta de entradas · Rendimiento y calidad",
      summary: "Evaluación de la calidad y el rendimiento de una plataforma SaaS de venta de entradas.",
      highlights: [
        "Definición y automatización de la infraestructura de pruebas de rendimiento.",
        "Soporte a los servicios de desarrollo y a los usuarios.",
      ],
      tech: ["JMeter", "Google Cloud", "Lighthouse", "CI/CD"],
    },
    {
      period: "2022 – 2023",
      role: "QA Mentor y Software Developer in Test",
      org: "Multinacional farmacéutica · Itinerario formativo de automatización de pruebas",
      summary: "Mentor técnico y creador de un itinerario formativo autoguiado sobre automatización de pruebas.",
      highlights: [
        "Desarrollo de proyectos de automatización usados como contenido formativo.",
        "Grabación de un itinerario formativo en vídeo para los equipos de ingeniería.",
        "Automatización de la infraestructura en Azure y Kubernetes.",
      ],
      tech: ["Cypress", "JavaScript", "Groovy", "Geb & Spock", "GitLab", "Azure", "Kubernetes"],
    },
    {
      period: "2020 – 2022",
      role: "Product Owner y Scrum Master",
      org: "Retail de moda internacional · Plataforma self-service de automatización",
      summary: "Dirección del desarrollo de una plataforma self-service de automatización de pruebas web y móvil.",
      highlights: [
        "Product Owner, Scrum Master y desarrollador de la plataforma.",
        "Automatización de la infraestructura y CI/CD con Jenkins y GitLab.",
      ],
      tech: ["JavaScript", "Java", "Selenium", "Appium", "Jenkins", "GitLab", "Google Cloud"],
    },
    {
      period: "2018 – 2019",
      role: "Backend Software Developer",
      org: "Proveedor de software de RR. HH. y nóminas · Backend .NET",
      summary: "Nuevas funcionalidades y mantenimiento de servicios backend.",
      highlights: [
        "Definición de la infraestructura y de los flujos de trabajo.",
        "Desarrollo y mantenimiento de funcionalidades.",
      ],
      tech: ["C#", ".NET", "Entity Framework", "MVC", "SQL Server"],
    },
    {
      period: "2018",
      role: "Software Developer",
      org: "Colegio profesional · Microservicios Java",
      summary: "Desarrollo de funcionalidades en una plataforma de microservicios Java dentro de un equipo ágil.",
      highlights: ["Creación y mantenimiento de funcionalidades.", "Scrum con seguimiento de la evolución."],
      tech: ["Java", "Hibernate", "Microservicios", "Scrum"],
    },
  ],
  education: [
    { period: "2026", title: "Claude Code 101", place: "Claude Academy · Anthropic" },
    { period: "2022", title: "Certificación de Cypress · Groovy", place: "Certificaciones profesionales" },
    { period: "2021", title: "Cloud computing: AWS, Azure, Google Cloud", place: "Formación" },
    { period: "2019", title: "QA Academy", place: "Amaris Consulting" },
    { period: "2018", title: "Vueling University", place: "Formación" },
    {
      period: "2016 – 2018",
      title: "CFGS en Administración de Sistemas Informáticos en Red",
      place: "Cultural Badalona",
    },
  ],
  skills: [
    { group: "IA y agentes", items: ["Claude Code", "Harness de agentes", "MCP", "Skills y reglas", "IA en testing"] },
    { group: "Backend", items: ["Python", "FastAPI", "Java", "C# / .NET", "APIs REST", "SQL", "MongoDB"] },
    { group: "Frontend", items: ["React", "TypeScript", "Next.js", "Vite"] },
    { group: "DevOps", items: ["Docker", "Kubernetes", "GitLab CI", "Jenkins", "AWS", "Azure", "GCP"] },
    { group: "Calidad", items: ["Playwright", "Cypress", "Selenium", "Appium", "JMeter", "Quality gates"] },
  ],
};

export default es;
