// Work history. Client names are deliberately replaced by sector + project
// function: the source portfolio is internal to the consultancy.

export type SubProject = {
  name: string;
  role: string;
  highlights: string[];
  tech: string[];
};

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

export const experiences: Experience[] = [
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
];

export type Education = { period: string; title: string; place: string };

export const education: Education[] = [
  { period: "2026", title: "Claude Code 101", place: "Claude Academy · Anthropic" },
  { period: "2022", title: "Cypress certification · Groovy", place: "Professional certifications" },
  { period: "2021", title: "Cloud computing: AWS, Azure, Google Cloud", place: "Training" },
  { period: "2019", title: "QA Academy", place: "Amaris Consulting" },
  { period: "2018", title: "Vueling University", place: "Training" },
  { period: "2016 – 2018", title: "Higher Diploma in Network Systems Administration", place: "Cultural Badalona (CFGS)" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "AI & agents", items: ["Claude Code", "Agent harness", "MCP", "Skills & rules", "AI in testing"] },
  { group: "Backend", items: ["Python", "FastAPI", "Java", "C# / .NET", "REST APIs", "SQL", "MongoDB"] },
  { group: "Frontend", items: ["React", "TypeScript", "Next.js", "Vite"] },
  { group: "DevOps", items: ["Docker", "Kubernetes", "GitLab CI", "Jenkins", "AWS", "Azure", "GCP"] },
  { group: "Quality", items: ["Playwright", "Cypress", "Selenium", "Appium", "JMeter", "Quality gates"] },
];
