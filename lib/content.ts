/**
 * Single source of truth for portfolio copy, structured directly from
 * Anuj Gupta's updated resume (/public/Anuj_Gupta_FDE_Intern_Resume.pdf).
 */

export const profile = {
  name: "Anuj Gupta",
  firstName: "anuj",
  role: "Backend Software Engineer",
  location: "Kanpur, Uttar Pradesh",
  timezone: "Asia/Kolkata",
  timezoneCode: "IST",
  status: "Open to software engineering roles",
  email: "anujguptaaj123@gmail.com",
  phone: "+91 9569513380",
  phoneHref: "tel:+919569513380",
  linkedin: "https://www.linkedin.com/in/anuj-gupta-b930a0264/",
  linkedinHandle: "anuj-gupta-b930a0264",
  github: "https://github.com/Anuj12Gupta-dev",
  githubHandle: "Anuj12Gupta-dev",
  resume: "/Anuj_Gupta_FDE_Intern_Resume.pdf",
  resumeDownloadName: "Anuj_Gupta_Resume.pdf",
  blurb:
    "Backend engineer building fintech payment systems, Node.js/Django APIs, PostgreSQL analytics, and AI voice agents.",
  summary:
    "Computer Science undergraduate and Backend Software Engineer Intern experienced in AI voice agents, Node.js/REST APIs, PostgreSQL analytics, and fintech payment systems. Built production Vapi voice AI workflows with prompt engineering, LLM evaluation, and Gemini transcript QA alongside 9 payment gateway integrations, signed webhooks, and reconciliation tools using Claude Code for rapid debugging and delivery.",
  contactHeadline: {
    pre: "Let's build something ",
    accent: "great",
    post: " together.",
  },
  contactBlurb:
    "I'm currently open to software engineering and backend/AI roles. A question, a project idea, or just hi — my inbox is always open.",
  recruiterNote: {
    role: "Backend / Full-Stack / AI Voice Engineer · India / Remote",
    focus: "Django · Node.js · PostgreSQL · Payment Systems · Vapi AI",
  },
} as const;

export const marqueeItems = {
  desktop: [
    "Python · Django · DRF",
    "Node.js · Express.js",
    "TypeScript · Next.js",
    "PostgreSQL · Redis · Prisma",
    "Vapi Voice AI · Gemini QA",
    "9 Payment Gateways",
    "Stripe · Razorpay · Airwallex",
    "Vitest · Playwright · Docker",
  ],
  mobile: [
    "Python · Django",
    "Node.js",
    "TypeScript · Next.js",
    "PostgreSQL",
    "Vapi Voice AI",
    "Payment Rails",
  ],
} as const;

export type ExperienceItem = {
  title: string;
  org: string;
  orgUrl: string;
  logo: string;
  period: string;
  current?: boolean;
  bullets: readonly string[];
  tags: readonly string[];
};

export const experience: readonly ExperienceItem[] = [
  {
    title: "Backend Software Engineer Intern",
    org: "Playto",
    orgUrl: "https://playto.so/",
    logo: "/playto-logo.png",
    period: "MAR. 2026 - OCT. 2026",
    bullets: [
      "Integrated 9 payment gateways (XPay, Razorpay, PayGlocal, PayU, PayPal, Stax, Whop, Bolt, Stripe) across checkout, refunds, disputes, ACH, wallets, and subscriptions using signed HTTP webhooks and idempotency keys.",
      "Built a payout platform with fee tiers, rolling reserves, FX handling, and CSV exports, plus daily settlement reconciliation for Razorpay, PayU, PayPal, and Whop, replacing manual spreadsheet workflows.",
      "Integrated Airwallex disbursements with beneficiary auto-linking, local-rail form schemas, transfer webhooks, and FX capture, operated through an internal Ops Console.",
      "Designed a Merchant Rulebook Engine and per-merchant payment entitlements (deny-by-default packages, category routing, credential guards) to select gateways dynamically.",
      "Built an Invoice Management System (HSN/SAC, tax, PDF receipts) and subscription billing across XPay, Razorpay, and Bolt with a background reconciliation job for missed events.",
      "Integrated PayGlocal Virtual Bank Accounts, matching inbound transfers to merchants with OCR invoice validation and HMAC-verified webhooks.",
      "Implemented signed buyer and service-partner agreements (branded PDFs, R2 storage, KYC gating) and a disputes service with public /v1/disputes/ REST endpoints and dispute.* webhooks.",
      "Hardened money paths with Decimal cent precision, unified HMAC verification, and row-level locking; shipped full-stack features across the Next.js checkout and Ops Console.",
    ],
    tags: [
      "DJANGO",
      "DRF",
      "NEXT.JS",
      "POSTGRESQL",
      "WEBHOOKS",
      "IDEMPOTENCY",
      "RECONCILIATION",
      "AIRWALLEX",
      "HMAC",
    ],
  },
];

export type ProjectItem = {
  title: string;
  subtitle?: string;
  year: string;
  summary: string;
  bullets?: readonly string[];
  stack: readonly string[];
  href: string;
  githubHref?: string;
  featured?: boolean;
};

export const featuredProjects: readonly ProjectItem[] = [
  {
    title: "VoxLedger",
    subtitle: "Voice AI Dispute Concierge",
    year: "2026",
    featured: true,
    summary:
      "End-to-end Vapi (WebRTC & PSTN) voice AI dispute concierge backed by Node.js/Express REST APIs, Neon PostgreSQL FOR UPDATE locking, Gemini 2.5 Flash transcript QA, and an SSE live monitoring React console.",
    bullets: [
      "Engineered an end-to-end Vapi (WebRTC & PSTN) voice AI agent backed by Node.js/Express REST APIs, real-time tool-calls (lookup, idempotent disputes, status checks), Resend confirmation emails, and Neon PostgreSQL with FOR UPDATE locking.",
      "Built low-latency voice prompts with phonetic code confirmation, KBA customer-name guardrails, auto-close rules, a 15-check eval suite, and hybrid rule + Gemini 2.5 Flash LLM-as-a-judge transcript QA generating 3-bullet escalation briefs.",
      "Built an authenticated React console with SQL analytics aggregations (p50/p95 latency, resolution rate, sentiment/gateway splits), SSE live call monitoring, audio playback, 58 Vitest + 9 Playwright CI tests, deployed on Vercel and Render.",
    ],
    stack: ["Vapi", "Node.js", "TypeScript", "React", "PostgreSQL", "Gemini 2.5 Flash", "Vitest", "Playwright"],
    href: "https://voxledger-xi.vercel.app/",
    githubHref: "https://github.com/Anuj12Gupta-dev/voxledger",
  },
  {
    title: "PeerPrep",
    subtitle: "Real-Time Collaborative Coding Platform",
    year: "2025",
    featured: true,
    summary:
      "Collaborative code editor with real-time WebSocket synchronization, role-based access control for view/edit permissions, live video chat, and shared interview sessions.",
    bullets: [
      "Built a collaborative code editor with real-time WebSocket synchronization and role-based access control for view/edit permissions.",
    ],
    stack: ["React.js", "Next.js", "Node.js", "WebSockets", "MongoDB", "Stream Video", "Clerk"],
    href: "https://peer-prep-one.vercel.app/",
  },
];

export const moreProjects: readonly ProjectItem[] = [
  {
    title: "Spendly",
    year: "2025",
    summary:
      "AI-powered expense management platform where Gemini handles categorisation and pattern analysis across an analytics dashboard.",
    stack: ["Next.js", "Gemini AI", "PostgreSQL", "Prisma", "Clerk", "TypeScript"],
    href: "https://spendly-one-rho.vercel.app/",
  },
  {
    title: "Socially",
    year: "2025",
    summary:
      "Full-stack social platform with accounts, rich media posts, likes, bookmarks, comments, notifications, and real-time chat.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Lucia Auth", "Stream Chat"],
    href: "https://socially-gilt-seven.vercel.app",
  },
  {
    title: "PrepMate AI",
    year: "2024",
    summary:
      "Interview preparation platform that generates tailored questions and model answers from a job description and experience level.",
    stack: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    href: "https://ai-mock-interview-ebba4.web.app/",
  },
  {
    title: "CrowdFund DApp",
    year: "2024",
    summary:
      "Decentralised crowdfunding where campaigns are created and funded on-chain via MetaMask and Ethereum Sepolia contracts.",
    stack: ["Next.js", "Solidity", "Ethereum", "Ethers.js", "MetaMask"],
    href: "https://crowdfund-lac.vercel.app/",
  },
  {
    title: "Ghumkad Travels",
    year: "2024",
    summary:
      "AI trip planner that generates complete travel itineraries from destinations through to daily activity breakdowns.",
    stack: ["React", "Node.js", "MongoDB", "JavaScript", "Tailwind CSS"],
    href: "https://ai-travel-planner-two-beta.vercel.app/",
  },
];

export type EducationItem = {
  institution: string;
  qualification: string;
  period: string;
  honors?: string;
  note?: string;
  tags?: readonly string[];
};

export const education: readonly EducationItem[] = [
  {
    institution: "Dr. APJ Abdul Kalam Technical University",
    qualification: "B.Tech in Computer Science and Engineering",
    period: "2023 - 2027",
    honors: "CGPA: 7.52",
    tags: ["Software Engineering", "Data Structures", "Database Systems"],
  },
  {
    institution: "N.L.K Vidya Mandir Inter College",
    qualification: "Higher Secondary, Class XII",
    period: "2021 - 2022",
    honors: "Mathematics & Science",
  },
];

export const awards = [
  {
    title: "Smart India Hackathon 2026 — Team Leader",
    subtitle: "College Internal Qualifier",
    period: "2026",
  },
  {
    title: "Chandigarh University Hackathon",
    subtitle: "Participant",
    period: "2025",
  },
  {
    title: "Blockchain Bootcamp",
    subtitle: "Smart Contracts & Decentralised Systems",
    period: "2024",
  },
] as const;

export type SkillCategory = {
  category: string;
  items: readonly string[];
};

export const skillCategories: readonly SkillCategory[] = [
  {
    category: "AI & Voice",
    items: [
      "Prompt Engineering",
      "AI Voice Agents (Vapi)",
      "LLM Testing & Evaluation (Gemini)",
      "Transcript QA",
      "Claude Code",
      "Codex",
    ],
  },
  {
    category: "Languages & Stack",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "DRF",
      "TypeScript",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "Databases & APIs",
    items: [
      "PostgreSQL",
      "SQL Aggregations",
      "MongoDB",
      "Redis",
      "Prisma",
      "HTTP",
      "REST APIs",
      "JSON",
      "Webhooks",
      "SSE",
      "WebSockets",
    ],
  },
  {
    category: "Payments",
    items: [
      "Stripe",
      "Razorpay",
      "PayPal",
      "PayU",
      "Bolt",
      "PayGlocal",
      "XPay",
      "Airwallex",
      "Reconciliation",
      "Virtual Bank Accounts",
    ],
  },
  {
    category: "Testing & Cloud",
    items: [
      "Vitest",
      "Supertest",
      "Playwright",
      "GitHub Actions CI",
      "Git",
      "Docker",
      "Postman",
      "Vercel",
      "Render",
      "Neon",
    ],
  },
];

export const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "#contributions" },
  { label: "Insights", href: "#visitors" },
  { label: "Contact", href: "#contact" },
] as const;
