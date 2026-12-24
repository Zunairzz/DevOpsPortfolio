// One place to edit what the portfolio shows.
// repo: GitHub repo name under GITHUB_USER (null = no code link)
// private: true shows a "Private code" badge instead of a code link
// live: public URL of the running app
// featured: true puts it in the big gallery, otherwise it goes to "More work"
// chat: [question, answer, follow-up] shown on the card of an "ai" project (optional)

export const GITHUB_USER = "Zunairzz";

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "web", label: "Web Apps" },
  { id: "backend", label: "Backend & Microservices" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "AI & Dev Tools" },
  { id: "pro", label: "Professional Work" },
];

export const PROJECTS = [
  {
    title: "Smart Inventory & POS",
    category: "web",
    featured: true,
    icon: "fa-cash-register",
    description:
      "SaaS dashboard for small businesses: inventory, point-of-sale, profit margins and live stock levels, with multi-user login.",
    tech: ["Next.js", "TypeScript", "Prisma", "Supabase", "NextAuth", "Recharts"],
    live: "https://smart-inventory-system-pi.vercel.app",
    repo: "smart_inventory_system",
    private: true,
  },
  {
    title: "Work Portal",
    category: "web",
    featured: true,
    icon: "fa-chart-line",
    description:
      "Team operations dashboard that tracks Jira work and daily Start/End of Day reports, with per-account analytics and assignee performance.",
    tech: ["React", "TypeScript", "Charts", "Vercel"],
    live: "https://work-web-portal.vercel.app",
    repo: "work-web-portal",
    private: true,
  },
  {
    title: "Hisaab: Expense Tracker",
    category: "mobile",
    featured: true,
    icon: "fa-wallet",
    description:
      "Offline-first money app in PKR: expenses, income and transfers on a double-entry ledger, with budgets, savings goals, loans, receipt scan, app lock and PDF / Excel export.",
    tech: ["React Native", "Expo", "TypeScript", "SQLite", "Reanimated"],
    repo: null,
    private: true,
    privateLabel: "Private code",
  },
  {
    title: "Parda: Offline Video Player",
    category: "mobile",
    featured: true,
    icon: "fa-circle-play",
    description:
      "Android video player with library, folders, playlists, SRT subtitles, background listen mode, duplicate finder and a private vault. English and Urdu UI.",
    tech: ["Kotlin", "Jetpack Compose", "Media3"],
    repo: "Parda",
  },
  {
    title: "Varq: Document Scanner",
    category: "mobile",
    featured: true,
    icon: "fa-file-pdf",
    description:
      "Android scanner that turns documents into PDFs, reads text with OCR, makes ID card copies, and merges and signs PDFs. English and Urdu UI.",
    tech: ["Kotlin", "Jetpack Compose", "OCR", "PDF"],
    repo: "Varq",
  },
  {
    title: "Kafka Core Lab",
    category: "backend",
    featured: true,
    icon: "fa-stream",
    description:
      "Hands-on Kafka lab: 9 producer patterns, 4 consumer strategies, exactly-once transactions, dead-letter queues and a 3-broker KRaft cluster.",
    tech: ["Java", "Spring Boot", "Kafka", "Docker Compose"],
    repo: "kafka-core-lab",
  },
  {
    title: "muddy-boots",
    category: "ai",
    featured: true,
    icon: "fa-magnifying-glass-chart",
    description:
      "Shows what coding agents left behind outside your repo: installs, running containers, changed files and pushes. Reads the session logs already on your disk.",
    tech: ["JavaScript", "Node.js", "Agent Skill", "CLI"],
    repo: "muddy-boots",
    chat: ["What did you leave on my machine?", "1 container still running, 3 installs.", "Show me the container"],
  },
  {
    title: "reviewer-twin",
    category: "ai",
    featured: true,
    icon: "fa-users",
    description:
      "Pre-reviews your branch the way your toughest reviewer would. It learns each reviewer's habits from past pull request comments.",
    tech: ["JavaScript", "Node.js", "Agent Skill", "CLI"],
    repo: "reviewer-twin",
    chat: ["Pre-review my branch", "As @alice: 3 high, 1 medium.", "Fix the high ones"],
  },
  {
    title: "claude-md-audit",
    category: "ai",
    featured: true,
    icon: "fa-robot",
    description:
      "Linter for CLAUDE.md and AGENTS.md files: finds conflicting and duplicate rules, dead file references and vague instructions, and shows their token cost.",
    tech: ["TypeScript", "CLI", "AI Agents"],
    repo: "claude-md-audit",
    private: true,
  },
  {
    title: "Sakin Fragrances",
    category: "web",
    icon: "fa-store",
    description:
      "Online perfume store for Pakistan with cash on delivery, a cart, order emails and a protected admin area.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    live: "https://sakin-fragrances.vercel.app",
    repo: "sakin-fragrances",
    private: true,
  },
  {
    title: "teach-once",
    category: "ai",
    icon: "fa-graduation-cap",
    description:
      "Teach a coding agent a rule once and every agent remembers it. One skill for Claude Code, Codex, Cursor, Gemini CLI and more.",
    tech: ["JavaScript", "Node.js", "Agent Skill"],
    repo: "teach-once",
    private: true,
  },
  {
    title: "DataForge",
    category: "web",
    icon: "fa-code",
    description:
      "In-browser data converter and formatter for JSON and other formats. Runs fully on the client, deployed on Cloudflare Workers.",
    tech: ["React 19", "Vite", "MUI", "Cloudflare"],
    repo: "json-formatter",
  },
  {
    title: "Nova Collective Studio Site",
    category: "web",
    icon: "fa-palette",
    description: "Marketing website for a digital product and brand studio, built with React and Tailwind.",
    tech: ["React", "Vite", "Tailwind CSS"],
    live: "https://teamwork-indol.vercel.app",
    repo: "teamwork",
  },
  {
    title: "Diag Station",
    category: "backend",
    icon: "fa-microchip",
    description:
      "Desktop diagnostics station for iPhone, Android and AirPods, built as separate services talking over MQTT 5. In progress.",
    tech: ["Java 25", "Quarkus", "MQTT", "React", "Tauri"],
    repo: "diag-station",
    private: true,
  },
  {
    title: "E-commerce Microservices",
    category: "backend",
    icon: "fa-cubes",
    description: "Product, order and user services, each its own Spring Boot app, in one Gradle multi-module build.",
    tech: ["Java", "Spring Boot", "Gradle", "Microservices"],
    repo: "ecommerce-microservices",
  },
  {
    title: "Kafka Microservices on Docker",
    category: "backend",
    icon: "fa-docker",
    iconSet: "fab",
    description:
      "Inventory and order services that talk through Apache Kafka, with Docker Compose for Zookeeper, the broker and both services.",
    tech: ["Java", "Spring Boot", "Kafka", "Docker"],
    repo: "kafka-microservices-docker",
  },
  {
    title: "Personal Finance Manager",
    category: "backend",
    icon: "fa-wallet",
    description:
      "Spring Boot MVC app for income, expenses and budgets with a dashboard, JPQL summaries and a responsive Thymeleaf UI.",
    tech: ["Spring Boot", "PostgreSQL", "Thymeleaf", "Bootstrap"],
    repo: "PersonalFInanceApp",
  },
  {
    title: "MQTT Demo",
    category: "backend",
    icon: "fa-tower-broadcast",
    description: "Spring Boot service that publishes and subscribes to MQTT topics with Eclipse Paho.",
    tech: ["Java", "Spring Boot", "MQTT"],
    repo: "mqtt-demo",
  },
  {
    title: "Code with Zunair API",
    category: "backend",
    icon: "fa-server",
    description: "Node.js REST API deployed as serverless functions on Vercel.",
    tech: ["Node.js", "Express", "Vercel"],
    live: "https://code-with-zunair-backend.vercel.app",
    repo: "code-with-zunair-backend",
  },
  {
    title: "AirPods Diagnostic System",
    category: "pro",
    icon: "fa-headphones",
    description:
      "Cloud-enabled diagnostic application that tests Apple AirPods at scale. Handles 30,000 device tests per month and cut manual testing effort by 40% across partner service centers.",
    tech: ["Java", "Spring Boot", "JavaFX", "AWS"],
    private: true,
    privateLabel: "Company project",
  },
  {
    title: "MoboCheck: Device Diagnostics",
    category: "pro",
    icon: "fa-mobile-screen",
    description:
      "Enterprise desktop app for diagnosing Apple and Android devices, with real-time testing, secure data erasure, label printing and cloud sync of device history.",
    tech: ["Java", "Spring Boot", "JavaFX", "MQTT"],
    private: true,
    privateLabel: "Company project",
  },
  {
    title: "Omni Channel Engine",
    category: "pro",
    icon: "fa-store",
    description:
      "Unified e-commerce platform that connects orders, inventory and courier services across brands, with real-time stock and automated fulfilment.",
    tech: ["Spring Boot", "REST APIs", "Kafka", "MySQL"],
    private: true,
    privateLabel: "Company project",
  },
  {
    title: "Financial Reporting System",
    category: "pro",
    icon: "fa-file-invoice-dollar",
    description:
      "Java reporting tool that builds monthly fund (FMR) reports straight from Oracle, streamlining reporting for asset management.",
    tech: ["Java", "Oracle", "SQL"],
    private: true,
    privateLabel: "Company project",
  },
];

// Repos never shown in the "All repositories" list (placeholders, forks, not mine).
export const HIDDEN_REPOS = new Set(
  [
    "fake", "fakeRepo", "Spring", "ToJson", "my-testers", "keep_notes", "sakin-fragrances",
    "DevOpsPortfolio", "Portfolio_b", "portfolio_backend", "zunair_portfolio", "Porfolio", "work-portal",
  ].map((s) => s.toLowerCase()),
);
