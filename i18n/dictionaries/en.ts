// English is the reference dictionary: es.ts and ca.ts must match its shape.
// Client names are deliberately replaced by sector + project function: the
// source portfolio is internal to the consultancy.

const en = {
  meta: {
    title: "David Pol Sánchez · Tech Lead, AI agents and software factories",
    description:
      "David Pol Sánchez, Tech Lead and Senior Consultant in Barcelona. 8+ years from QA and test automation to CI/CD, platforms and AI agents: software factories and agent harnesses.",
  },
  nav: {
    home: "Home",
    about: "About",
    blog: "Blog",
    photos: "Photos",
    language: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    greeting: "Hey, I'm David Pol Sanchez!",
    titleLine1: "Creating software projects,",
    titleLine2: "focusing on products,",
    titleAccent: "and user experiences.",
    typewriterLead: "Using technology",
    typewriter: [
      "to connect businesses with users.",
      "to build useful tools.",
      "to improve how it affects people.",
      "to stay close to the people we care about.",
    ],
    seeMore: "See more",
  },
  homeBlog: {
    title: "My Latest",
    accent: "Blogs",
  },
  findMe: {
    title: "Find Me On",
    accent: "Social Media",
  },
  resume: {
    workTitle: "My Work",
    workAccent: "Experience",
    current: "Current",
    flagship: "Flagship project",
    fullPath: "See the full career path",
    educationTitle: "Education &",
    educationAccent: "Certifications",
  },
  projects: {
    title: "A small selection of recent",
    accent: "Projects",
    items: {
      badiu: {
        tags: "Android, Product, Web",
        description:
          "Android launcher with an A–Z bar with magnifier, a macOS-style favourites dock and a widgets area.",
      },
      sixprotec: {
        tags: "Web, Client project, Cloudflare Workers",
        description:
          "Trilingual (CA/ES/EN) website for a data protection (GDPR) and online marketing business in Badalona.",
      },
    },
  },
  about: {
    heroTitle: "About me",
    heroSubtitle:
      "Hands-on Tech Lead building software factories and agent harnesses, from QA and CI/CD to AI agents.",
    bioTitle: "Hey there! 👋",
    bio1: "I'm David, a Senior Consultant and Tech Lead based in Barcelona with 8+ years building the machinery that lets software get built, tested and shipped reliably.",
    bio2: "I started in QA and test automation, led a testing-as-a-service platform, shipped AMAIA, an AI product for software testing, and took the CI/CD and Kubernetes side of it into production.",
    bio3Before: "Today I'm building a ",
    bio3Factory: "software factory",
    bio3Middle: " and the ",
    bio3Harness: "agent harness",
    bio3After:
      " behind it: rules, skills, tools and quality gates that keep AI-written code reviewed, tested and inside the architecture. I use Claude Code every day, and I care as much about validating what agents produce as about what they can do.",
    photoAlt: "David Pol Sánchez",
    skillsTitle: "Skills",
    experienceTitle: "Work Experience",
    experienceIntro: "8+ years going from QA and test automation to platforms, CI/CD and now AI agents.",
    githubTitle: "GitHub Activity",
    githubUnavailable: "Activity is not available right now.",
    githubContributions: "contributions in the last year",
    githubDay: "{count} contributions on {date}",
    less: "Less",
    more: "More",
    hobbiesTitle: "Interests & Hobbies",
    hobbies: {
      travelling: "Travelling",
      music: "Music",
      photography: "Photography",
      gaming: "Gaming",
    },
  },
  blog: {
    heroSubtitle: "Thoughts on software engineering, product design, and technology.",
    views: "views",
    back: "Back to Blog",
    originalLanguage: "This post is only available in English.",
  },
  photos: {
    open: "Open photo",
    close: "Close",
    previous: "Previous photo",
    next: "Next photo",
    of: "of",
    alts: {
      architecture: "White apartment building with balconies behind a palm tree",
      art: "Stack of rainbow-painted stones in a park with palm trees",
      nature_path: "Stone path through a tropical palm forest",
      chinatown: "Busy Chinatown street lit by red lanterns and neon signs",
      ferris_wheel: "Colourful Ferris wheel at a crowded fairground",
      red_cabin: "Red wooden cabin in a snowy pine forest",
    },
  },
  footer: {
    rights: "All rights reserved.",
  },
  experiences: [
    {
      period: "2026 – Now",
      role: "Subject Matter Expert · AI Engineering",
      org: "C&D Platform · Software Factory & Agent Harness",
      summary:
        "Back at the C&D Platform to build a software factory where AI agents design, build, test and ship software in a repeatable way.",
      highlights: [
        "Building the agent harness: tools, context, rules, permissions and evaluation around coding agents.",
        "Quality gates in CI/CD so agent-produced code is reviewed, tested and kept inside the architecture.",
        "Keeping codebases agent-ready and measuring the impact of AI on cycle time and defect rates.",
      ],
      tech: ["Claude Code", "AI agents", "MCP", "Python", "CI/CD", "Docker", "Kubernetes"],
      current: true,
    },
    {
      period: "2026 – Now",
      role: "Subject Matter Expert",
      org: "European training programme · DevOps learning platform",
      summary:
        "Designing and building the DevOps content and integrations of a European learning platform, in parallel with the software factory work.",
      highlights: [
        "Design and build DevOps courses and hands-on content.",
        "Define the code structure and build integration services into the platform.",
        "AI agents to produce and maintain learning content.",
      ],
      tech: ["Python", "AI agents", "360Learning", "Rise / Articulate"],
      current: true,
    },
    {
      period: "2024 – 2026",
      role: "Subject Matter Expert",
      org: "Multinational pharmaceutical company · Process automation with AI agents",
      summary:
        "Designed and built regulated pharma processes with the client, from product assessment to integrations.",
      highlights: [
        "Process design and implementation together with business stakeholders.",
        "Integration services between the grants platform, e-signature and reporting.",
        "AI agents applied to process automation; user support in production.",
      ],
      tech: ["JavaScript", "SmartSimple", "AI agents", "Power BI", "DocuSign", "Jira"],
    },
    {
      period: "2022 – 2024",
      role: "Tech Lead",
      org: "C&D Platform · Internal testing-as-a-service platform",
      summary:
        "Technical lead of the consultancy's platform that delivers test automation and quality services to clients.",
      highlights: [
        "Led the platform development and its technical direction.",
        "Defined and implemented infrastructure automation and CI/CD.",
        "Supported the development teams building on the platform.",
      ],
      tech: ["Playwright", "Cypress", "Selenium", "LambdaTest", "Nexus", "GitLab", "GCP", "Azure", "Kubernetes"],
      featured: {
        name: "AMAIA — AI for software testing",
        role: "Fullstack Developer · CI/CD",
        highlights: [
          "Backend and AI model integration with Python and FastAPI.",
          "Frontend built with Vite, React and TypeScript (my stack choice).",
          "Owned packaging, versioning and deployment of every SaaS component with Docker and Kubernetes.",
        ],
        tech: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Docker", "Kubernetes"],
      },
    },
    {
      period: "2023",
      role: "QA Lead",
      org: "Ticketing platform · Performance & quality",
      summary: "Quality and performance assessment of a SaaS ticketing platform.",
      highlights: [
        "Defined and automated the performance testing infrastructure.",
        "Developer services support and user support.",
      ],
      tech: ["JMeter", "Google Cloud", "Lighthouse", "CI/CD"],
    },
    {
      period: "2022 – 2023",
      role: "QA Mentor & Software Developer in Test",
      org: "Multinational pharmaceutical company · Test automation learning path",
      summary: "Tech mentor and builder of a self-service learning path on test automation.",
      highlights: [
        "Built automation projects used as training content.",
        "Recorded a self-service video learning path for the engineering teams.",
        "Infrastructure automation on Azure and Kubernetes.",
      ],
      tech: ["Cypress", "JavaScript", "Groovy", "Geb & Spock", "GitLab", "Azure", "Kubernetes"],
    },
    {
      period: "2020 – 2022",
      role: "Product Owner & Scrum Master",
      org: "International fashion retailer · Self-service automation platform",
      summary: "Led the development of a self-service test automation platform for web and mobile.",
      highlights: [
        "Product Owner, Scrum Master and developer of the platform.",
        "Infrastructure automation and CI/CD with Jenkins and GitLab.",
      ],
      tech: ["JavaScript", "Java", "Selenium", "Appium", "Jenkins", "GitLab", "Google Cloud"],
    },
    {
      period: "2018 – 2019",
      role: "Backend Software Developer",
      org: "HR & payroll software provider · .NET backend",
      summary: "New features and maintenance of backend services.",
      highlights: ["Infrastructure and workflow definition.", "Feature development and maintenance."],
      tech: ["C#", ".NET", "Entity Framework", "MVC", "SQL Server"],
    },
    {
      period: "2018",
      role: "Software Developer",
      org: "Professional association · Java microservices",
      summary: "Feature development on a Java microservices platform in an agile team.",
      highlights: ["New features, creation and maintenance.", "Scrum with evolution tracking."],
      tech: ["Java", "Hibernate", "Microservices", "Scrum"],
    },
  ] as Experience[],
  education: [
    { period: "2026", title: "Claude Code 101", place: "Claude Academy · Anthropic" },
    { period: "2022", title: "Cypress certification · Groovy", place: "Professional certifications" },
    { period: "2021", title: "Cloud computing: AWS, Azure, Google Cloud", place: "Training" },
    { period: "2019", title: "QA Academy", place: "Amaris Consulting" },
    { period: "2018", title: "Vueling University", place: "Training" },
    {
      period: "2016 – 2018",
      title: "Higher Diploma in Network Systems Administration",
      place: "Cultural Badalona (CFGS)",
    },
  ] as Education[],
  skills: [
    { group: "AI & agents", items: ["Claude Code", "Agent harness", "MCP", "Skills & rules", "AI in testing"] },
    { group: "Backend", items: ["Python", "FastAPI", "Java", "C# / .NET", "REST APIs", "SQL", "MongoDB"] },
    { group: "Frontend", items: ["React", "TypeScript", "Next.js", "Vite"] },
    { group: "DevOps", items: ["Docker", "Kubernetes", "GitLab CI", "Jenkins", "AWS", "Azure", "GCP"] },
    { group: "Quality", items: ["Playwright", "Cypress", "Selenium", "Appium", "JMeter", "Quality gates"] },
  ] as SkillGroup[],
};

export type SubProject = { name: string; role: string; highlights: string[]; tech: string[] };

export type Experience = {
  period: string;
  role: string;
  org: string;
  summary: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
  featured?: SubProject;
};

export type Education = { period: string; title: string; place: string };
export type SkillGroup = { group: string; items: string[] };

export type Dictionary = typeof en;
export default en;
