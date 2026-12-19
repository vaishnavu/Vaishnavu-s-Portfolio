export type LearningStatus =
  | "Exploring"
  | "Currently Learning"
  | "Building Projects"
  | "Future Goals";

export type ProjectCategory =
  | "E-Commerce"
  | "Micro Frontend"
  | "Enterprise ERP"
  | "EdTech";

export interface RoleEntry {
  title: string;
  period: string;
  summary?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  overallPeriod: string;
  roles: RoleEntry[];
  projectName?: string;
  platformOverview?: string[];
  responsibilities: string[];
  technologies: string[];
  isCurrent?: boolean;
}

export interface SkillCategory {
  id: string;
  index: string;
  label: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  architectureHighlights: string[];
  engineeringFocus: string[];
  stack: string[];
  visualVariant:
    | "smarttrack"
    | "smartbaby"
    | "kindnesscity"
    | "xlri"
    | "mango"
    | "lpa";
  /** Leave null until verified live/repo URLs are available */
  liveUrl: string | null;
  repoUrl: string | null;
}

export interface LearningTopic {
  title: string;
  status: LearningStatus;
  note: string;
}

export interface LearningTrack {
  id: "ai-engineering" | "fde";
  index: string;
  title: string;
  subtitle: string;
  topics: LearningTopic[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
  url?: string;
}

export interface BeyondItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  icon: "bike" | "compass" | "coffee" | "camera" | "moon";
  layout: "wide" | "tall" | "compact";
}

export const PORTFOLIO = {
  personal: {
    name: "Vaishnavu P.",
    firstName: "Vaishnavu",
    monogram: "VP",
    title: "Software Developer",
    experienceYears: "5+",
    experienceLabel: "5+ Years of Experience",
    location: "Kochi, Kerala, India",
    coordinates: "9.9312° N, 76.2673° E",
    currentCompany: "MariApps Marine Solutions",
    heroSummary:
      "Frontend-focused Software Developer crafting scalable enterprise web applications, reusable UI systems, and micro frontend architectures—while actively expanding into AI engineering and Forward Deployed Engineering.",
    identityStatement:
      "I build enterprise interfaces that feel effortless—and I'm moving deeper into the intelligence behind them.",
    linkedinUrl: "https://www.linkedin.com/in/vaishnavup/",
    /** Add your real GitHub profile URL here when ready — it will automatically appear across the site. */
    githubUrl: null as string | null,
    /** Add your public email address here if you wish to display it directly. */
    publicEmail: null as string | null,
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Learning", href: "#learning" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    lead: "Five-plus years turning complex business workflows into calm, resilient web software.",
    paragraphs: [
      "My work sits at the intersection of enterprise scale and thoughtful interface craft. Since starting my apprenticeship in 2021, I've focused on building maintainable frontend systems across React, Next.js, and Angular—integrating REST and GraphQL APIs, managing predictable client state, and working inside micro frontend architectures.",
      "Today at MariApps Marine Solutions, I contribute to the frontend of PAL NG, a next-generation maritime ERP platform supporting ship and shore operations. I care deeply about clarity: clean component contracts, predictable data flows, and interfaces that respect the people who rely on them every day.",
      "Beyond frontend delivery, I'm deliberately expanding my engineering horizon toward AI Engineering and Forward Deployed Engineering—studying how LLMs, retrieval systems, and agentic workflows can solve concrete, end-to-end operational problems.",
    ],
    principles: [
      {
        index: "01",
        title: "Systems over one-offs",
        description:
          "Reusable components, dynamic configurations, and clear architectural boundaries that stay maintainable as teams and modules grow.",
      },
      {
        index: "02",
        title: "Clarity in complexity",
        description:
          "Enterprise software often hides dense domain rules. Great frontend engineering translates that complexity into calm, usable workflows.",
      },
      {
        index: "03",
        title: "Always evolving",
        description:
          "Moving from strong UI architecture toward AI-powered products and customer-focused solution engineering through continuous hands-on learning.",
      },
    ],
  },

  skills: [
    {
      id: "frontend",
      index: "01",
      label: "Frontend",
      description:
        "Modern component-driven interfaces built for clarity, responsiveness, and long-term maintainability.",
      skills: [
        "Angular",
        "React.js",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
      ],
    },
    {
      id: "state",
      index: "02",
      label: "State Management",
      description:
        "Predictable client-side state patterns for complex enterprise workflows and multi-module apps.",
      skills: ["Redux", "NgRx"],
    },
    {
      id: "api",
      index: "03",
      label: "API & Backend Integration",
      description:
        "Typed data fetching, schema-driven queries, caching strategies, and dependable service integrations.",
      skills: ["GraphQL", "Apollo Client", "REST APIs", "Axios"],
    },
    {
      id: "architecture",
      index: "04",
      label: "Architecture",
      description:
        "Modular application design spanning independently deployable micro frontends and server-rendered web apps.",
      skills: [
        "Micro Frontend Architecture",
        "Module Federation",
        "Reusable Component Architecture",
        "Server-Side Rendering",
      ],
    },
    {
      id: "tools",
      index: "05",
      label: "Tools",
      description:
        "Everyday engineering workflow tools for version control, collaboration, and API debugging.",
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
  ] satisfies SkillCategory[],

  experience: [
    {
      id: "mariapps",
      company: "MariApps Marine Solutions",
      location: "Kochi, Kerala, India",
      overallPeriod: "May 2025 – Present",
      isCurrent: true,
      roles: [
        {
          title: "Software Developer",
          period: "May 2025 – Present",
        },
      ],
      projectName: "PAL NG — Next-Generation Maritime ERP Platform",
      platformOverview: [
        "Enterprise maritime ERP platform trusted by major maritime organizations.",
        "30+ integrated modules supporting connected ship and shore operations.",
        "Cloud-based and mobile-ready platform for operational workflows, data management, and maritime business processes.",
      ],
      responsibilities: [
        "Enterprise frontend development across assigned platform modules.",
        "Dynamic UI and form integrations supporting configurable business workflows.",
        "Dynamic field configurations and master data module interfaces.",
        "API integration and ongoing maintenance with backend teams.",
        "Building reusable frontend components to improve usability and maintainability.",
      ],
      technologies: [
        "Enterprise Frontend",
        "Dynamic UI & Forms",
        "Master Data Modules",
        "API Integration",
        "Reusable Components",
      ],
    },
    {
      id: "techwarelab",
      company: "TechwareLab",
      location: "Kochi, Kerala, India",
      overallPeriod: "January 2022 – May 2025",
      roles: [
        {
          title: "Software Developer",
          period: "April 2023 – May 2025",
        },
        {
          title: "Jr. Software Engineer",
          period: "January 2022 – March 2023",
        },
      ],
      responsibilities: [
        "Developed and maintained enterprise web applications across multiple domains.",
        "Built responsive, accessible user interfaces using Angular, React.js, and Next.js.",
        "Integrated GraphQL and REST APIs with reliable error and state handling.",
        "Implemented Redux state management across complex multi-screen flows.",
        "Contributed to micro frontend architectures using Module Federation.",
        "Collaborated closely with backend developers and cross-functional product teams.",
        "Diagnosed bugs and improved overall application performance and responsiveness.",
      ],
      technologies: [
        "Angular",
        "React.js",
        "Next.js",
        "Redux",
        "GraphQL",
        "REST APIs",
        "Micro Frontends",
      ],
    },
    {
      id: "confianz",
      company: "Confianz Global, Inc.",
      location: "Trivandrum, Kerala, India",
      overallPeriod: "August 2021 – November 2021",
      roles: [
        {
          title: "Software Engineer – Apprenticeship",
          period: "August 2021 – November 2021",
        },
      ],
      responsibilities: [
        "Gained foundational professional experience in production software engineering.",
        "Worked with PHP and Laravel on bug fixing and application maintenance.",
        "Learned structured software development workflows, version control, and team collaboration.",
      ],
      technologies: ["PHP", "Laravel", "Bug Fixing", "Workflows"],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      slug: "smarttrack-auto-spare-part",
      index: "01",
      title: "SmartTrack Auto Spare Part",
      subtitle: "Multi-portal automotive spare parts commerce platform",
      category: "E-Commerce",
      summary:
        "An e-commerce platform for automotive spare parts combining a Next.js storefront with an Angular administrative portal backed by GraphQL and REST APIs.",
      overview:
        "SmartTrack Auto Spare Part brings together a customer-facing storefront and a structured administrative workflow. The frontend experience pairs Next.js and Redux for catalog browsing and cart state with both GraphQL and REST API integrations, alongside an Angular-based admin portal supporting operational management.",
      architectureHighlights: [
        "Separated customer storefront (Next.js) from administrative operations (Angular admin portal).",
        "Combined GraphQL queries and REST API integrations to match service endpoints across modules.",
        "Centralized storefront state management using Redux for predictable user journeys.",
      ],
      engineeringFocus: [
        "Building responsive e-commerce flows for browsing and ordering spare parts.",
        "Maintaining clean data synchronization across storefront views and API layers.",
        "Supporting reusable UI patterns across both React/Next.js and Angular surfaces.",
      ],
      stack: [
        "Next.js",
        "Redux",
        "GraphQL",
        "REST APIs",
        "Angular",
        "E-Commerce",
      ],
      visualVariant: "smarttrack",
      liveUrl: null,
      repoUrl: null,
    },
    {
      slug: "smartbaby",
      index: "02",
      title: "SmartBaby",
      subtitle: "Server-rendered baby products e-commerce platform",
      category: "E-Commerce",
      summary:
        "A baby products e-commerce platform built with Next.js server-side rendering, Redux state management, and REST API integrations.",
      overview:
        "SmartBaby focuses on a smooth, approachable shopping experience for baby products. Built on Next.js with Server-Side Rendering (SSR), the platform delivers fast initial page loads and structured product discovery while managing application state reliably with Redux.",
      architectureHighlights: [
        "Server-Side Rendering with Next.js for improved page delivery and search discoverability.",
        "Predictable shopping cart, session, and UI state via Redux.",
        "Structured REST API integration layer separating network logic from presentation components.",
      ],
      engineeringFocus: [
        "Crafting mobile-responsive product listings and detail pages.",
        "Ensuring smooth client state transitions across filtering, cart, and checkout flows.",
        "Maintaining clean, modular React components for UI consistency.",
      ],
      stack: ["Next.js", "SSR", "Redux", "REST APIs", "E-Commerce"],
      visualVariant: "smartbaby",
      liveUrl: null,
      repoUrl: null,
    },
    {
      slug: "kindnesscity",
      index: "03",
      title: "Kindnesscity",
      subtitle: "Donation & educational support platform",
      category: "Micro Frontend",
      summary:
        "A donation and educational support platform engineered with React.js micro frontends, Module Federation, Apollo Client, Redux, and GraphQL.",
      overview:
        "Kindnesscity connects donors with educational support initiatives through a modular web platform. Using Micro Frontend Architecture with Module Federation, distinct functional areas can evolve independently while presenting a unified experience powered by Apollo Client and GraphQL.",
      architectureHighlights: [
        "Micro Frontend Architecture orchestrated with Webpack Module Federation.",
        "Dual-layer state management combining Apollo Client cache with Redux.",
        "GraphQL API integration supporting structured campaign and contribution workflows.",
      ],
      engineeringFocus: [
        "Developing modular React.js features designed for independent composition.",
        "Maintaining consistent styling and shared state contracts across federated modules.",
        "Building empathetic, easy-to-follow user flows for donations and educational support.",
      ],
      stack: [
        "React.js",
        "Micro Frontends",
        "Module Federation",
        "Apollo Client",
        "Redux",
        "GraphQL",
      ],
      visualVariant: "kindnesscity",
      liveUrl: null,
      repoUrl: null,
    },
    {
      slug: "xlri-erp",
      index: "04",
      title: "XLRI ERP",
      subtitle: "University management system",
      category: "Enterprise ERP",
      summary:
        "An enterprise university management system built with React.js, Apollo Client, Redux, and GraphQL to streamline institutional workflows.",
      overview:
        "XLRI ERP supports academic and administrative operations inside a cohesive web application. Built around React.js and GraphQL via Apollo Client, the frontend organizes dense institutional data into structured modules backed by Redux state management.",
      architectureHighlights: [
        "GraphQL-first data fetching using Apollo Client for structured relational data.",
        "Redux state management coordinating complex multi-step administrative workflows.",
        "Component-driven React.js architecture tailored for repeatable ERP screens and tables.",
      ],
      engineeringFocus: [
        "Translating dense institutional processes into clear, navigable interfaces.",
        "Integrating GraphQL queries and mutations with reliable loading and error states.",
        "Collaborating with backend teams to keep UI modules aligned with domain requirements.",
      ],
      stack: ["React.js", "Apollo Client", "Redux", "GraphQL", "ERP"],
      visualVariant: "xlri",
      liveUrl: null,
      repoUrl: null,
    },
    {
      slug: "mango-smart-skills-lms",
      index: "05",
      title: "Mango Smart Skills LMS",
      subtitle: "Modular learning management system",
      category: "EdTech",
      summary:
        "A learning management system architected with React.js micro frontends, Apollo Client, Redux, and GraphQL for scalable educational modules.",
      overview:
        "Mango Smart Skills LMS delivers structured digital learning workflows inside a scalable micro frontend architecture. Built with React.js, Apollo Client, Redux, and GraphQL, the frontend supports modular feature growth while preserving a cohesive learner experience.",
      architectureHighlights: [
        "Micro Frontend Architecture enabling clean separation across LMS capabilities.",
        "GraphQL communication managed through Apollo Client with predictable caching.",
        "Redux state coordination across learning flows and interactive UI modules.",
      ],
      engineeringFocus: [
        "Building responsive learning interfaces focused on clarity and usability.",
        "Maintaining reusable component patterns across federated modules.",
        "Integrating API-driven data flows reliably across user states.",
      ],
      stack: [
        "React.js",
        "Micro Frontends",
        "Apollo Client",
        "Redux",
        "GraphQL",
        "LMS",
      ],
      visualVariant: "mango",
      liveUrl: null,
      repoUrl: null,
    },
    {
      slug: "lpa-energy-group",
      index: "06",
      title: "LPA Energy Group",
      subtitle: "Dynamic datasheet generation & multi-login portal",
      category: "Enterprise ERP",
      summary:
        "An Angular and GraphQL platform featuring Angular Material UI, multi-login functionality, and dynamic admin datasheet generation.",
      overview:
        "LPA Energy Group streamlines technical documentation and account access through an Angular web application. Paired with GraphQL and Angular Material, the platform supports multi-login access flows alongside dynamic administrator-driven datasheet generation.",
      architectureHighlights: [
        "Angular and Angular Material powering structured, consistent enterprise views.",
        "GraphQL API layer supporting dynamic data assembly for generated datasheets.",
        "Multi-login architecture handling distinct user authentication workflows.",
      ],
      engineeringFocus: [
        "Implementing dynamic admin datasheet generation interfaces.",
        "Managing multi-login UX and protected route transitions clearly.",
        "Building maintainable Angular components aligned with Material design standards.",
      ],
      stack: [
        "Angular",
        "GraphQL",
        "Angular Material",
        "Dynamic Datasheets",
        "Multi-Login",
      ],
      visualVariant: "lpa",
      liveUrl: null,
      repoUrl: null,
    },
  ] satisfies ProjectItem[],

  learning: {
    heading: "Beyond Frontend — Exploring AI & Product Engineering",
    intro:
      "Building on my frontend engineering experience, I'm expanding into AI engineering and Forward Deployed Engineering, exploring how intelligent systems can solve real-world business problems.",
    disclaimer:
      "These tracks represent my active learning journey and future career direction — not claims of prior production expertise.",
    statuses: [
      "Exploring",
      "Currently Learning",
      "Building Projects",
      "Future Goals",
    ] as LearningStatus[],
    tracks: [
      {
        id: "ai-engineering",
        index: "Track 01",
        title: "AI Engineering",
        subtitle:
          "Understanding the models, retrieval pipelines, and agentic systems powering modern intelligent software.",
        topics: [
          {
            title: "Python for AI Development",
            status: "Currently Learning",
            note: "Strengthening Python fundamentals for data workflows and model tooling.",
          },
          {
            title: "Large Language Models (LLMs)",
            status: "Currently Learning",
            note: "Studying capabilities, context limits, evaluation, and practical trade-offs.",
          },
          {
            title: "Prompt Engineering",
            status: "Building Projects",
            note: "Designing structured, reliable prompts and output validation patterns.",
          },
          {
            title: "LLM API Integration",
            status: "Building Projects",
            note: "Connecting frontend interfaces cleanly to streaming and structured LLM APIs.",
          },
          {
            title: "Retrieval-Augmented Generation (RAG)",
            status: "Exploring",
            note: "Grounding model responses in domain documents and enterprise knowledge.",
          },
          {
            title: "Vector Databases & Embeddings",
            status: "Exploring",
            note: "Semantic search concepts, chunking strategies, and similarity retrieval.",
          },
          {
            title: "AI Agents",
            status: "Future Goals",
            note: "Tool-calling agents with clear guardrails, observability, and human oversight.",
          },
          {
            title: "Agentic Workflows",
            status: "Future Goals",
            note: "Multi-step orchestrated flows connecting AI reasoning to real business APIs.",
          },
        ],
      },
      {
        id: "fde",
        index: "Track 02",
        title: "Forward Deployed Engineering",
        subtitle:
          "Bridging technical architecture and real customer operations to turn ambiguous problems into working products.",
        topics: [
          {
            title: "API & Enterprise Integrations",
            status: "Building Projects",
            note: "Connecting modern interfaces directly into complex enterprise ecosystems.",
          },
          {
            title: "Rapid Prototyping",
            status: "Building Projects",
            note: "Turning ideas into testable, user-ready web prototypes quickly and cleanly.",
          },
          {
            title: "Customer-Focused Engineering",
            status: "Currently Learning",
            note: "Translating real operational pain points into pragmatic technical scope.",
          },
          {
            title: "AI-Powered Product Development",
            status: "Exploring",
            note: "Designing interfaces where probabilistic AI outputs feel trustworthy and usable.",
          },
          {
            title: "System Architecture",
            status: "Currently Learning",
            note: "Deepening end-to-end backend, data flow, and scalability fundamentals.",
          },
          {
            title: "End-to-End Solution Engineering",
            status: "Future Goals",
            note: "Owning delivery from discovery and architecture through production iteration.",
          },
          {
            title: "Real-World Problem Solving",
            status: "Exploring",
            note: "Evaluating technical decisions by tangible user and business impact.",
          },
        ],
      },
    ] satisfies LearningTrack[],
  },

  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science Engineering",
      institution: "MEA Engineering College",
      location: "Chemmaniyode, Kerala",
      period: "2016 – 2020",
    },
    {
      degree: "Higher Secondary Education",
      field: "Computer Science",
      institution: "Tharakan HSS",
      location: "Angadipuram, Kerala",
      period: "2014 – 2016",
    },
  ] satisfies EducationItem[],

  /** Add verified Coursera certificate titles, years, and credential URLs here when available. */
  certifications: [] as CertificationItem[],

  beyond: [
    {
      id: "rides",
      title: "Motorcycle Rides",
      description:
        "Early morning coastal stretches and quiet ghat roads — the clearest way to reset outside the screen.",
      image: "/images/beyond-rides.jpg",
      imageAlt: "Minimalist dark moody photograph of a motorcycle on a misty Kerala mountain road at twilight",
      icon: "bike",
      layout: "wide",
    },
    {
      id: "brew",
      title: "Tea & Coffee",
      description:
        "Slow morning brews and quiet afternoon cups that anchor deep thinking.",
      image: "/images/beyond-brew.jpg",
      imageAlt: "Dark matte ceramic cup of hot tea or coffee catching warm amber light",
      icon: "coffee",
      layout: "tall",
    },
    {
      id: "night",
      title: "Late-Night Coding",
      description:
        "When notifications fade and curiosity leads — prototyping ideas and exploring AI tooling.",
      image: "/images/beyond-night.jpg",
      imageAlt: "Minimalist late-night developer desk lit by a warm amber lamp",
      icon: "moon",
      layout: "tall",
    },
    {
      id: "places",
      title: "Exploring New Places",
      description:
        "Curious about new landscapes, towns, and the perspective that comes from stepping out of routine.",
      icon: "compass",
      layout: "compact",
    },
    {
      id: "photography",
      title: "Photography",
      description:
        "Observing light, shadow, and composition — a habit that quietly informs my eye for UI hierarchy.",
      icon: "camera",
      layout: "compact",
    },
  ] satisfies BeyondItem[],
};
