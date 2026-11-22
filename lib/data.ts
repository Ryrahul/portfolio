export const profile = {
  name: "Rahul Raj Yadav",
  profession: "Tech Lead - Backend Engineering",
  location: "Nepal",
  email: "rahul.yadav@idefforts.com",
  website: "https://rahulrajyadav.dev",
  github: "https://github.com/Ryrahul",
  linkedin: "https://www.linkedin.com/in/rahul-raj-yadav-03b06b258/",
  twitter: "https://x.com/ry_rahull",
  hashnode: "https://hashnode.com/@ryrahul",
  npm: "https://www.npmjs.com/settings/rahul_vendure/packages",
  githubUsername: "Ryrahul",
};

export const experience = [
  {
    title: "AI Engineer",
    company: "IDEfforts",
    period: "June 2026 - Present",
    companyInfo: {
      description: "Full-time AI engineering role.",
      location: "Surat, Gujarat, India (Remote)",
      industry: "Technology",
      linkedinUrl: "https://www.linkedin.com/company/idefforts/",
    },
  },
  {
    title: "Founding Backend & AI Engineer",
    company: "GradeLab",
    period: "January 2026 - Present",
    companyInfo: {
      description: "Part-time founding engineering role building backend and AI systems.",
      location: "Remote",
      industry: "EdTech",
      linkedinUrl: "https://www.linkedin.com/company/gradelab/",
    },
  },
  {
    title: "Tech Lead - Backend Engineering",
    company: "Hyperce",
    period: "January 2026 - June 2026",
    companyInfo: {
      description:
        "E-commerce platform company. Led backend engineering team.",
      location: "Wilmington, Delaware, United States (Remote)",
      industry: "E-commerce & Technology",
      linkedinUrl: "https://www.linkedin.com/company/hyperce/",
    },
  },
  {
    title: "AI Engineer",
    company: "Hyperce",
    period: "October 2025 - January 2026",
    companyInfo: {
      description:
        "E-commerce platform company. Built AI-powered features and integrations.",
      location: "Wilmington, Delaware, United States (Remote)",
      industry: "E-commerce & Technology",
      linkedinUrl: "https://www.linkedin.com/company/hyperce/",
    },
  },
  {
    title: "Back End Developer",
    company: "Hyperce",
    period: "April 2023 - October 2025",
    companyInfo: {
      description:
        "E-commerce platform company. Backend development for 2+ years.",
      location: "Wilmington, Delaware, United States (Remote)",
      industry: "E-commerce & Technology",
      linkedinUrl: "https://www.linkedin.com/company/hyperce/",
    },
  },
  {
    title: "SDE Intern",
    company: "Galaxy.ai",
    period: "June 2025 - December 2025",
    companyInfo: {
      description: "The #1 All-in-One AI Platform.",
      location: "Remote",
      industry: "Artificial Intelligence",
      linkedinUrl: "https://www.linkedin.com/company/galaxy-ai/",
    },
  },
  {
    title: "Technical Lead / Backend Facilitator",
    company: "GDSC",
    period: "August 2023 - June 2025",
    companyInfo: {
      description:
        "Google Developer Student Clubs. Part-time role - Backend Facilitator then Technical Lead.",
      location: "Bengaluru, Karnataka, India (Hybrid)",
      industry: "Developer Community",
      linkedinUrl: "https://www.linkedin.com/company/gdsc/",
    },
  },
];

export const techStack = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "Express.js",
  "Next.js",
  "React",
  "GraphQL",
  "Go",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Kubernetes",
  "Serverless",
  "Cloudflare Workers",
  "AWS",
  "LangChain",
  "LangGraph",
  "Mastra",
  "Vendure",
  "Meilisearch",
  "pgvector",
];

export type Project = {
  name: string;
  description: string;
  url?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
};

export const projects: Project[] = [
  {
    name: "MyMart",
    description:
      "Quick-commerce app of Nepal, built and led solo at Hyperce — 35k+ users, 25k+ Play Store and 12k+ App Store downloads, 200-300 orders/day.",
    liveUrl: "https://mymart.com.np/",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mymart.mymart",
    appStoreUrl: "https://apps.apple.com/us/app/my-mart-now/id6755923893",
  },
  {
    name: "Session Relay",
    description:
      "Hand off coding-agent sessions between Claude Code, OpenCode, Codex and ZCode — /share in one, /pickup in another. Self-hosted, CLI on npm.",
    url: "https://github.com/Ryrahul/session-relay",
    liveUrl: "https://relay.rahulweb.online/",
  },
  {
    name: "Notebook",
    description:
      "Infinite-canvas study notebooks — handwriting, diagrams, offline autosave, full-text search and share links.",
    url: "https://github.com/Ryrahul/Learning-Notebook",
    liveUrl: "https://notebook.rahulweb.online/",
  },
  {
    name: "Vendure Plugin Ecosystem",
    description:
      "8+ publishable Vendure plugins — Meilisearch, AI chat, promotions, FAQ, phone auth, wishlist.",
    url: "https://github.com/Ryrahul/Vendure-plugins",
  },
  {
    name: "Vendure AI",
    description:
      "AI shopping assistant for Vendure — LLM chat with 19 tools, pgvector search, cart and checkout.",
    url: "https://github.com/Ryrahul/Vendure-ai",
  },
  {
    name: "GPT Clone",
    description: "A ChatGPT clone built from scratch",
    url: "https://github.com/Ryrahul/Gpt-Clone",
  },
  {
    name: "Type-Faah",
    description:
      "A fun, vibe-coded typing test. Built for laughs, not for production.",
    url: "https://github.com/Ryrahul/type-faah",
    liveUrl: "https://bakchodi-type.vercel.app/",
  },
];

export const openSourceContributions = {
  vendure: {
    repo: "vendurehq/vendure",
    url: "https://github.com/vendurehq/vendure",
    prsUrl: "https://github.com/vendurehq/vendure/pulls?q=is%3Apr+author%3ARyrahul+is%3Amerged",
    prCount: "50+",
    vxp: 643,
    stars: "8.5k+",
    description:
      "Core contributor to Vendure e-commerce framework with 50+ merged PRs",
    badgeUrl: "https://vendure.io/enthusiasts/Ryrahul/badge?theme=light",
    profileUrl: "https://vendure.io/enthusiasts/Ryrahul",
  },
  vex: {
    repo: "SpaceParrots/vex",
    url: "https://github.com/SpaceParrots/vex",
    prUrl: "https://github.com/SpaceParrots/vex/pull/1",
    description: "Contributor to Vex — CLI tool and MCP server for Vendure Admin API",
  },
  npmPackages: "https://www.npmjs.com/settings/rahul_vendure/packages",
};

export const education = {
  degree: "Bachelor in Computer Science And Engineering",
  period: "2022-2026",
};

export const hobbies = ["Swimming", "Riding bikes", "Trying new technologies"];

export const blogPosts = [
  {
    slug: "evolution-takes-time",
    title: "Evolution Takes Time",
    excerpt:
      "Exploring the journey of growth and the importance of patience in the face of challenges.",
    date: "2026-02-01",
    readTime: "5 min read",
    tags: ["Growth", "Patience", "Journey"],
  },
  {
    slug: "my-2025-session",
    title: "My 2025 Session",
    excerpt:
      "Reflecting on a transformative year - from physical transformation to landing my first stipend.",
    date: "2025-12-27",
    readTime: "4 min read",
    tags: ["Reflection", "Growth", "Life"],
  },
];
