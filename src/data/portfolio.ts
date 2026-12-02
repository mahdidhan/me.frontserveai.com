import type { PortfolioData } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  name: "Mahdi Hamed",
  title: "Software Architect, and Founder & CEO of FrontServe AI",
  location: "Amman, Jordan",
  dayRole: { title: "Software Architect", company: "Wizard AI" },
  role: {
    title: "Founder & CEO",
    company: "FrontServe AI",
    url: "https://frontserveai.com",
  },
  tagline:
    "I design software systems and ship them, from a 24/7 Azure platform to my own AI product.",
  intro:
    "At Wizard AI I own the architecture of CyberShield and lead 8 engineers. As founder of FrontServe AI I built a voice order-taker that understands Arabic and English, and shipped two apps to the App Store and Google Play.",
  availability:
    "Open to senior, lead, architect, AI engineering and cloud roles",
  impact: [
    {
      value: "40",
      label: "customer tenants on CyberShield, which I architect",
    },
    { value: "8", label: "engineers I lead, with stakeholders in the UK" },
    { value: "3", label: "products I built and shipped as a founder" },
    { value: "5+", label: "years building enterprise SaaS on .NET and Azure" },
  ],
  lede: "I'm an architect who still ships. I like owning a system end to end: the design, the code, the pipeline, and the team building it.",
  summary: [
    "I've spent 5+ years building enterprise SaaS on ASP.NET Core and Azure, from client apps at Awael Technologies to owning CyberShield's architecture at Wizard AI, where I lead 8 engineers in the Philippines and work daily with stakeholders in the UK.",
    "Alongside that I founded FrontServe AI, where I take products from a written spec to real users: an AI order-taker for cafés and restaurants, and two Arabic-first mobile apps. I'm based in Amman, Jordan, and work in Arabic and English.",
  ],
  stack: [
    {
      name: "Daily",
      summary: "In production at Wizard AI now",
      items: [
        { name: "ASP.NET Core, C#", usedIn: "CyberShield" },
        { name: "Azure", usedIn: "CyberShield" },
        { name: "Kubernetes, Helm", usedIn: "CyberShield" },
        { name: "Vue 3, TypeScript", usedIn: "front-end v3" },
        { name: "Cosmos DB, Azure SQL", usedIn: "CyberShield" },
        { name: "Azure DevOps CI/CD", usedIn: "−30% deploy time" },
        { name: "Entra ID, OAuth2, OpenID Connect", usedIn: "single sign-on" },
        { name: "Defender, Sentinel", usedIn: "incident signals" },
      ],
    },
    {
      name: "Shipped in production",
      summary: "Delivered in earlier roles and client work",
      items: [
        { name: "React", usedIn: "support portal" },
        { name: "Azure Cache for Redis", usedIn: "support portal" },
        { name: "Flutter, Dart", usedIn: "~15 client apps" },
        { name: "Node.js, NestJS", usedIn: "Awael, Automate" },
        { name: "SQL Server, MySQL", usedIn: "Awael" },
        { name: "Firebase", usedIn: "Awael" },
        { name: "SignalR", usedIn: "real-time updates" },
        { name: "Docker", usedIn: "every service" },
      ],
    },
    {
      name: "My own products",
      summary: "FrontServe AI, Jaddid and Midhana",
      items: [
        { name: "Python, FastAPI, Pydantic", usedIn: "FrontServe AI" },
        { name: "LLMs: Claude, GPT, Qwen", usedIn: "FrontServe AI" },
        { name: "RAG, pgvector, hybrid search", usedIn: "FrontServe AI" },
        { name: "Speech-to-text, text-to-speech", usedIn: "FrontServe AI" },
        { name: "LLM evals", usedIn: "FrontServe AI" },
        { name: "Flutter, Riverpod", usedIn: "Jaddid, Midhana" },
        { name: "Drift (SQLite), offline-first", usedIn: "Jaddid" },
        { name: "RevenueCat in-app purchases", usedIn: "Jaddid Pro" },
      ],
    },
  ],
  experience: [
    {
      company: "FrontServe AI",
      companyUrl: "https://frontserveai.com",
      role: "Founder & CEO",
      period: "Oct 2026 – Present",
      location: "Amman, Jordan",
      scope:
        "I founded FrontServe AI and design, build and ship its products: an AI order-taker for counters in Jordan and the wider Arabic-speaking market, and two Arabic-first mobile apps.",
      outcomes: [
        {
          value: "Built",
          label: "AI order-taker ready to sell, with a public demo",
        },
        {
          value: "2",
          label:
            "apps live on the App Store and Google Play: Jaddid and Midhana",
        },
        {
          value: "ar + en",
          label: "spoken orders in Arabic, English or a mix of both",
        },
      ],
      highlights: [
        "Designed the architecture: a FastAPI service where code drives the conversation and the order engine is the source of truth, with one model call to understand each message and one to phrase the reply.",
        "Built hybrid menu retrieval on PostgreSQL: pgvector with bge-m3 embeddings plus pg_trgm trigram search, merged with reciprocal rank fusion.",
        "Made models and voices swappable per store, and chose speech providers through a bake-off on real Jordanian Arabic recordings.",
        "Set up quality checks: strict mypy, pytest, and an eval suite of YAML conversation scenarios replayed against the live model.",
        "Built and shipped Jaddid and Midhana in Flutter: Arabic-first with full RTL, offline, no account, taken from written spec through App Store and Google Play review.",
      ],
      tech: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Claude Haiku 5.5",
        "Next.js",
        "Flutter",
      ],
    },
    {
      company: "Wizard AI (part of Wizard Group, UK)",
      role: "Software Architect",
      period: "May 2025 – Present",
      location: "Amman, Jordan",
      scope:
        "I own the architecture and delivery of CyberShield and lead 8 engineers in the Philippines, working daily with stakeholders in the UK.",
      outcomes: [
        {
          value: "40",
          label:
            "customer tenants, plus 100 internal users, on a 24/7 platform",
        },
        {
          value: "−30%",
          label: "deployment time after rebuilding CI/CD in Azure DevOps",
        },
        { value: "8", label: "engineers led in the Philippines" },
      ],
      highlights: [
        "Delivered CyberShield front-end v3 (Vue 3, TypeScript) and refactored the ASP.NET Core microservices, database layer and Helm charts.",
        "Designed Azure integrations ingesting support mailboxes into Cosmos DB and incident entities into a Cosmos DB graph.",
        "Lead and mentor the team, working daily with stakeholders in the UK.",
      ],
      tech: [
        "ASP.NET Core",
        "Vue 3",
        "TypeScript",
        "Azure Cosmos DB",
        "Helm",
        "Azure DevOps",
      ],
    },
    {
      company: "Wizard AI (part of Wizard Group, UK)",
      role: "Senior Full Stack Developer",
      period: "Jun 2024 – May 2025",
      location: "Amman, Jordan",
      scope:
        "I ran the Technical Support portal (an ASP.NET monolith with React and TypeScript), covering development, releases and support, until my promotion.",
      outcomes: [
        {
          value: "60%",
          label:
            "faster API responses: Redis caching, SQL tuning, pagination, lazy loading and refactoring",
        },
      ],
      highlights: [
        "Introduced Azure Cache for Redis across the whole system.",
        "Tuned SQL queries and indexes, removing lag across most pages.",
        "Built integrations with Microsoft Entra ID, Microsoft security services and Azure.",
        "Added server-side pagination and lazy loading to the slowest pages.",
        "Contributed to CI/CD pipelines, automated deployments and testing in Azure DevOps.",
      ],
      tech: [
        "ASP.NET",
        "React",
        "TypeScript",
        "Azure Cache for Redis",
        "Microsoft Entra ID",
        "Azure DevOps",
      ],
    },
    {
      company: "Awael Technologies",
      role: "Software Developer",
      period: "Jul 2021 – Jun 2024",
      location: "Amman, Jordan",
      scope:
        "I built custom business apps for clients across mobile, web and APIs, and led a team from May 2023.",
      outcomes: [
        {
          value: "~15",
          label:
            "business apps: e-commerce, delivery, inventory, accounting, HR",
        },
        {
          value: "3",
          label: "engineers led, running sprints, client calls and demos",
        },
        {
          value: "3",
          label: "app stores: Google Play, App Store and Huawei AppGallery",
        },
      ],
      highlights: [
        "Built cross-platform apps in Flutter and Dart, with ASP.NET Core and Node.js APIs on SQL Server, MySQL and Firebase.",
        "Designed app architectures and admin portals, deployed on IIS.",
        "Handled publishing and post-release support for every app.",
      ],
      tech: [
        "Flutter",
        "Dart",
        "ASP.NET Core",
        "Node.js",
        "SQL Server",
        "MySQL",
        "Firebase",
        "IIS",
      ],
    },
  ],
  projects: [
    {
      title: "FrontServe AI",
      role: "Founder & CEO",
      period: "2026 – now",
      ownership: "personal",
      status: "launched",
      description:
        "An AI order-taker for the counter at cafés, bakeries, juice bars and quick-service restaurants in Jordan and the wider Arabic-speaking market.",
      caseStudy: {
        summary:
          "An AI order-taker for the counter at cafés, bakeries, juice bars and quick-service restaurants in Jordan and the wider Arabic-speaking market. Customers order out loud in Arabic, English or a mix of both, and it reads the order back before confirming.",
        problem:
          "Customers order out loud in Arabic, English or both, against each store's own menu and prices. The model must understand them, but never decide a price, a total or what's in stock.",
        architecture: [
          "Python and FastAPI on PostgreSQL, with swappable models per store: Claude by default, GPT as fallback, or a local Qwen.",
          "Two model calls per turn, to understand and to reply. Code drives the conversation, and the order engine sets every price.",
          "Hybrid menu search: pgvector embeddings plus trigram search, merged with reciprocal rank fusion.",
        ],
        resultsHeading: "Where it stands",
        figureHref: "#hero",
        outcomes: [
          "Built and ready to sell, with a public demo live.",
          "Speech providers chosen by a bake-off on real Jordanian Arabic recordings.",
          "An eval suite of conversation scenarios replayed against the live model, plus pytest and strict mypy.",
        ],
      },
      tech: [
        "Python",
        "FastAPI",
        "PostgreSQL with pgvector",
        "Claude Haiku 5.5",
        "Next.js",
        "Fly.io",
        "Neon",
      ],
      website: "https://frontserveai.com",
      demo: "https://frontserveai.com/demo",
    },
    {
      title: "CyberShield",
      role: "Software Architect and technical lead",
      period: "2025 – now",
      ownership: "company",
      status: "live",
      description:
        "A 24/7 real-time platform for Microsoft Defender and Sentinel incidents and support tickets, serving 40 customer tenants and 100 internal users.",
      caseStudy: {
        problem:
          "Security teams for 40 customer tenants need Defender and Sentinel incidents, plus support tickets from shared mailboxes, handled in one place, in real time, 24/7.",
        architecture: [
          "ASP.NET Core microservices talking over gRPC, on Kubernetes with Helm.",
          "A Vue 3 and TypeScript front end (v3, which I delivered), behind Entra ID single sign-on.",
          "Azure SQL, Cosmos DB, and a Cosmos DB graph for incident entities.",
        ],
        outcomes: [
          "Deployment time down 30% with Azure DevOps pipelines.",
          "Front-end v3 delivered in Vue 3 and TypeScript.",
          "Support mailboxes ingested automatically through Microsoft Graph.",
        ],
        diagram: "cybershield",
      },
      tech: [
        "ASP.NET Core",
        "gRPC",
        "Vue 3",
        "Kubernetes",
        "Helm",
        "Azure Service Bus",
        "Cosmos DB",
      ],
    },
    {
      title: "CRM and Ticketing Systems",
      role: "Lead Developer",
      ownership: "company",
      description:
        "Enterprise CRM and ticketing solutions built with ASP.NET Core and Clean Architecture, covering customer management, workflow automation and reporting.",
      tech: ["ASP.NET Core", "Clean Architecture", "SQL Server"],
    },
    {
      title: "First Chance",
      role: "Founder and Product Owner",
      ownership: "personal",
      status: "closed",
      description:
        "A car buying and rental mobile app I founded and led, built with Flutter and ASP.NET Core. I owned product strategy, architecture and deployment. The service has since closed.",
      tech: ["Flutter", "ASP.NET Core"],
    },
    {
      title: "Automate",
      role: "Lead Mobile Developer",
      ownership: "company",
      description:
        "A taxi and towing platform. I led the Flutter mobile apps and their NestJS backend integrations.",
      tech: ["Flutter", "NestJS", "REST APIs"],
    },
  ],
  apps: [
    {
      name: "Jaddid",
      nameAr: "جدّد",
      meaning: "renew",
      description:
        "A subscription tracker that warns you before anything renews: Netflix, Shahid, Anghami, your gym or your internet bill, in one list with a monthly total in your own currency.",
      highlights: [
        "A catalog of 127 services, global and MENA, with reminders before renewals and before free trials end.",
        "Offline and local-only. Amounts are stored as integer thousandths, so 3-decimal currencies like JOD and KWD stay exact.",
        "Home-screen widgets, an app lock, and a one-time Pro purchase through RevenueCat. Over 250 automated tests.",
      ],
      tech: ["Flutter", "Riverpod", "Drift (SQLite)", "RevenueCat"],
      pricing: "Free, with a one-time Pro purchase",
      released: "Oct 2026",
      website: "https://jaddid.frontserveai.com",
      appStore: "https://apps.apple.com/app/id6834400200",
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.frontserveai.jaddid",
    },
    {
      name: "Midhana",
      nameAr: "مئذنة",
      meaning: "minaret",
      description:
        "A privacy-first adhan app: accurate prayer times, an adhan that arrives on time, Qibla and home-screen widgets. No account, no ads, no tracking.",
      highlights: [
        "Prayer times computed on the phone, checked against official timetables from 8 countries.",
        "Your location never leaves the phone: the Android app doesn't even request internet access.",
        "The adhan fires with the phone locked and after a reboot. Widgets on Android and iPhone (WidgetKit).",
      ],
      tech: ["Flutter", "Riverpod", "adhan_dart", "WidgetKit"],
      pricing: "Free, no ads",
      released: "Oct 2026",
      website: "https://midhana.frontserveai.com",
      appStore: "https://apps.apple.com/app/id6833654943",
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.frontserveai.midhana",
    },
  ],
  certificationProviders: [
    {
      name: "DeepLearning.AI",
      summary:
        "Applied AI credentials across software design, agentic systems, RAG, and prompting.",
    },
    {
      name: "Google / Coursera",
      summary:
        "Project management credentials covering Agile delivery, planning, execution, and capstone work.",
    },
  ],
  certifications: [
    {
      name: "AI-Powered Software and System Design",
      provider: "DeepLearning.AI",
      date: "June 2026",
      category: "AI & Software Engineering",
      credentialId: "32c34894-f937-4e08-8800-9b0e9f8bd468",
      url: "https://learn.deeplearning.ai/certificates/32c34894-f937-4e08-8800-9b0e9f8bd468",
    },
    {
      name: "Team Software Engineering with AI",
      provider: "DeepLearning.AI",
      date: "June 2026",
      category: "AI & Software Engineering",
      credentialId: "24f1b3e6-42f5-4eed-a25b-64106ba549de",
      url: "https://learn.deeplearning.ai/certificates/24f1b3e6-42f5-4eed-a25b-64106ba549de",
    },
    {
      name: "Generative AI for Software Development",
      provider: "DeepLearning.AI",
      date: "June 2026",
      category: "AI & Software Engineering",
      credentialId: "6375e2d4-8f82-4892-a35b-b3a70cd79bd8",
      url: "https://learn.deeplearning.ai/certificates/6375e2d4-8f82-4892-a35b-b3a70cd79bd8",
    },
    {
      name: "Agentic AI",
      provider: "DeepLearning.AI",
      date: "June 2026",
      category: "AI & Software Engineering",
      credentialId: "f5ff5141-8e26-4c54-b1c8-c5debb0da759",
      url: "https://learn.deeplearning.ai/certificates/f5ff5141-8e26-4c54-b1c8-c5debb0da759",
    },
    {
      name: "Retrieval Augmented Generation (RAG)",
      provider: "DeepLearning.AI",
      date: "June 2026",
      category: "AI & Software Engineering",
      credentialId: "6228dfb0-b40f-4699-9eac-322980a3cdda",
      url: "https://learn.deeplearning.ai/certificates/6228dfb0-b40f-4699-9eac-322980a3cdda",
    },
    {
      name: "AI Prompting for Everyone",
      provider: "DeepLearning.AI",
      date: "June 2026",
      category: "AI & Software Engineering",
      credentialId: "57256de9-a923-4815-a3ce-fda1cc32aece",
      url: "https://learn.deeplearning.ai/certificates/57256de9-a923-4815-a3ce-fda1cc32aece",
    },
    {
      name: "Introduction to Generative AI for Software Development",
      provider: "DeepLearning.AI",
      date: "June 2026",
      category: "AI & Software Engineering",
      credentialId: "bff61781-62f7-44b7-b133-fcacc118a373",
      url: "https://learn.deeplearning.ai/certificates/bff61781-62f7-44b7-b133-fcacc118a373",
    },
    {
      name: "Capstone: Applying Project Management in the Real World",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "4KAZAVKEPTV9",
      url: "https://www.coursera.org/account/accomplishments/records/4KAZAVKEPTV9",
    },
    {
      name: "Google Project Management: Specialization",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "HFAX92YQ5YG2",
      url: "https://www.coursera.org/account/accomplishments/specialization/HFAX92YQ5YG2",
    },
    {
      name: "Google Project Management Certificate",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "a8ec9e96-20b8-49a7-b8b8-03f9a0b1f348",
      url: "https://www.credly.com/badges/a8ec9e96-20b8-49a7-b8b8-03f9a0b1f348/linked_in_profile",
    },
    {
      name: "Project Execution: Running the Project",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "EX926EM7HLC6",
      url: "https://www.coursera.org/account/accomplishments/records/EX926EM7HLC6",
    },
    {
      name: "Project Planning: Putting It All Together",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "HZVQAJHGB37P",
      url: "https://www.coursera.org/account/accomplishments/records/HZVQAJHGB37P",
    },
    {
      name: "Project Initiation: Starting a Successful Project",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "WQDXSBKBWXMD",
      url: "https://www.coursera.org/account/accomplishments/records/WQDXSBKBWXMD",
    },
    {
      name: "Agile Project Management",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "XMQQRKEY74YC",
      url: "https://www.coursera.org/account/accomplishments/records/XMQQRKEY74YC",
    },
    {
      name: "Foundations of Project Management",
      provider: "Google / Coursera",
      date: "April 2024",
      category: "Project Management",
      credentialId: "MFFRWYBNTVPG",
      url: "https://www.coursera.org/account/accomplishments/records/MFFRWYBNTVPG",
    },
  ],
  education: [
    {
      institution: "Princess Sumaya University for Technology (PSUT)",
      degree: "Bachelor of Computer Science",
      period: "2019 – 2021",
      location: "Amman, Jordan",
      details:
        "Transferred from University College Sedaya International (UCSI), Kuala Lumpur, Malaysia (2017 – 2018).",
    },
  ],
  languages: [
    { name: "Arabic", proficiency: "Native" },
    { name: "English", proficiency: "Professional Working Proficiency" },
  ],
  contact: {
    email: "mahdidhan@gmail.com",
    phone: "+962 78 271 3481",
    linkedin: "https://www.linkedin.com/in/mahdihamed",
    github: "https://github.com/mahdidhan",
  },
};
