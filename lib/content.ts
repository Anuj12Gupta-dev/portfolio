/**
 * Single source of truth for every piece of copy on the site.
 * Sections read from here so content edits never touch layout.
 */

export const profile = {
  name: "Anuj Gupta",
  role: "Backend Engineer",
  location: "Kanpur, India",
  status: "Open to opportunities",
  email: "anujguptaaj123@gmail.com",
  phone: "+91 9569513380",
  phoneHref: "tel:+919569513380",
  linkedin: "https://www.linkedin.com/in/anuj-gupta-b930a0264/",
  linkedinHandle: "in/anuj-gupta",
  github: "https://github.com/Anuj12Gupta-dev",
  githubHandle: "Anuj12Gupta-dev",
  resume: "/Anuj_Gupta_FDE_Intern_Resume.pdf",
  tagline:
    "Backend engineer building fintech infrastructure and AI voice agents — payment gateways, reconciliation, Node.js/Django APIs, and Vapi workflows. Computer Science undergraduate.",
} as const;

export const about = {
  lead: "I build the backend systems money moves through.",
  paragraphs: [
    "I'm a Computer Science undergraduate at Dr. A.P.J. Abdul Kalam Technical University and a Backend Software Engineer (intern at Playto, Mar–Oct 2026), where I built fintech infrastructure across Django, Django REST Framework, and Next.js.",
    "That work spanned nine payment gateway integrations, a payout platform with daily settlement reconciliation, a rulebook engine that routes transactions dynamically, invoicing and subscription billing, virtual bank account reconciliation, and a disputes service — along with signed webhook handlers and internal Ops Console tooling.",
    "Outside of it I build AI voice agents with Vapi — VoxLedger, a live dispute concierge with LLM evaluation and transcript QA — and ship full-stack products with Next.js and PostgreSQL. I use Claude Code and Codex for architecture exploration, debugging, refactoring and code review.",
  ],
  facts: [
    { value: "9", label: "Payment gateways" },
    { value: "7+", label: "Projects shipped" },
    { value: "2026", label: "SIH team leader" },
  ],
} as const;

export const experience = [
  {
    title: "Backend Software Engineer Intern",
    org: "Playto",
    period: "March 2026 — October 2026",
    description:
      "Built fintech infrastructure on Django, Django REST Framework, and Next.js: the services that issue invoices, route transactions to the right gateway, move merchant payouts and reconcile what lands in the bank.",
    highlights: [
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
      "Django",
      "Django REST Framework",
      "Next.js",
      "PostgreSQL",
      "Webhooks",
      "Idempotency",
      "HMAC",
      "Reconciliation",
    ],
  },
] as const;

export const projects = [
  {
    title: "VoxLedger",
    year: "2026",
    summary:
      "Voice AI dispute concierge. End-to-end Vapi agent (WebRTC & PSTN) backed by Node.js/Express REST APIs, real-time tool calls, PostgreSQL FOR UPDATE locking, Resend emails, KBA guardrails, a 15-check eval suite and Gemini 2.5 Flash transcript QA — plus a React console with SSE live monitoring, SQL analytics, and 58 Vitest + 9 Playwright CI tests.",
    stack: ["Vapi", "Node.js", "TypeScript", "React", "PostgreSQL", "Gemini 2.5 Flash", "Vitest", "Playwright"],
    href: "https://voxledger-xi.vercel.app/",
    githubHref: "https://github.com/Anuj12Gupta-dev/voxledger",
  },
  {
    title: "PeerPrep",
    year: "2025",
    summary:
      "Real-time collaborative coding platform with a shared editor, role-based access, video chat and live problem-solving sessions. Built so peers can practise interviews together.",
    stack: ["React.js", "Next.js", "Node.js", "WebSockets", "MongoDB", "Stream Video", "Clerk"],
    href: "https://peer-prep-one.vercel.app/",
  },
  {
    title: "Spendly",
    year: "2025",
    summary:
      "AI-powered expense management platform. Gemini handles categorisation and pattern analysis, surfacing where money actually goes through an analytics dashboard.",
    stack: ["Next.js", "Gemini AI", "PostgreSQL", "Prisma", "Clerk", "TypeScript"],
    href: "https://spendly-one-rho.vercel.app/",
  },
  {
    title: "Socially",
    year: "2025",
    summary:
      "Full-stack social platform with accounts, rich media posts, likes, bookmarks, comments, notifications and real-time chat. Built for scale on a full-stack TypeScript setup.",
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Lucia Auth",
      "Stream Chat",
      "TanStack Query",
    ],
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
      "Decentralised crowdfunding where campaigns are created and funded on-chain. Users connect via MetaMask and interact with Ethereum contracts deployed to the Sepolia testnet.",
    stack: ["Next.js", "Solidity", "Ethereum", "Ethers.js", "MetaMask"],
    href: "https://crowdfund-lac.vercel.app/",
  },
  {
    title: "Ghumkad Travels",
    year: "2024",
    summary:
      "AI trip planner that generates complete travel itineraries in seconds — destinations through to daily activity breakdowns.",
    stack: ["React", "Node.js", "MongoDB", "JavaScript", "Tailwind CSS"],
    href: "https://ai-travel-planner-two-beta.vercel.app/",
  },
] as const;

type SkillGroup = {
  group: string;
  items: readonly string[];
  /** Spans the full grid row. Use for the final group so it never orphans. */
  wide?: boolean;
};

export const skills: readonly SkillGroup[] = [
  {
    group: "AI & Voice",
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
    group: "Languages & Stack",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "Django REST Framework",
      "TypeScript",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    group: "Databases & APIs",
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
    group: "Payments",
    items: [
      "Stripe",
      "Razorpay",
      "PayPal",
      "PayU",
      "Bolt",
      "PayGlocal",
      "XPay",
      "Whop",
      "Stax",
      "Airwallex",
      "Reconciliation",
      "Virtual Bank Accounts",
    ],
  },
  {
    group: "Testing & Cloud",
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
    wide: true,
  },
];

export const education = [
  {
    institution: "Dr. A.P.J. Abdul Kalam Technical University",
    qualification: "B.Tech, Computer Science & Engineering",
    period: "2023 — 2027",
    note: "CGPA 7.52. Focus on software development, data structures and modern web technologies.",
  },
  {
    institution: "N.L.K Vidya Mandir Inter College",
    qualification: "Higher Secondary, Class XII",
    period: "2021 — 2022",
    note: "Strong foundation in mathematics and science — where the interest in computer science began.",
  },
] as const;

export const recognition = [
  {
    title: "Smart India Hackathon 2026",
    role: "Team Leader — College Internal Qualifier",
    period: "2026",
  },
  {
    title: "Chandigarh University Hackathon",
    role: "Participant",
    period: "2025",
  },
  {
    title: "Blockchain Bootcamp",
    role: "Smart contracts and decentralised systems",
    period: "2024",
  },
] as const;

export const navItems = [
  { label: "Profile", href: "#profile" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Education", href: "#education" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Skills reframed as engineering capabilities. Every item from the
 * résumé's skills list is preserved here, grouped by what it lets me
 * build rather than by category label.
 */
export const capabilities = [
  {
    icon: "payments",
    title: "Payment Infrastructure",
    blurb:
      "Nine gateway integrations across checkout, refunds, disputes, ACH, wallets and subscriptions, plus Airwallex disbursements and virtual bank account reconciliation.",
    items: [
      "XPay",
      "Razorpay",
      "PayU",
      "PayGlocal",
      "PayPal",
      "Stripe",
      "Bolt",
      "Whop",
      "Stax",
      "Airwallex",
      "Reconciliation",
      "Virtual Bank Accounts",
    ],
  },
  {
    icon: "server",
    title: "Backend & APIs",
    blurb:
      "REST services, signed webhook handlers and rule engines on Django REST Framework and Node, designed for retries, idempotency and row-level locking.",
    items: [
      "Django",
      "Django REST Framework",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Webhooks",
      "SSE",
      "WebSockets",
    ],
  },
  {
    icon: "sparkle",
    title: "AI & Voice Agents",
    blurb:
      "Production Vapi voice agents with prompt engineering, LLM evaluation and Gemini transcript QA, plus Claude Code and Codex for rapid debugging and review.",
    items: [
      "Vapi",
      "Prompt Engineering",
      "LLM Evaluation",
      "Gemini",
      "Transcript QA",
      "Claude Code",
      "Codex",
    ],
  },
  {
    icon: "database",
    title: "Data & Persistence",
    blurb:
      "Relational schema design for financial records and SQL analytics, plus document stores and caching where the shape of the data earns it.",
    items: ["PostgreSQL", "SQL Aggregations", "MongoDB", "Redis", "Prisma", "SQL"],
  },
  {
    icon: "code",
    title: "Languages",
    blurb:
      "Python for services, TypeScript across the stack, and the fundamentals underneath both.",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++"],
  },
  {
    icon: "layout",
    title: "Frontend Systems",
    blurb:
      "Internal operations consoles and product interfaces — the screens that make backend systems operable.",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Query"],
  },
  {
    icon: "gauge",
    title: "Testing, CI & Cloud",
    blurb:
      "Automated tests, CI and deployment — plus the dashboards and request tooling that show what production is doing.",
    items: [
      "Vitest",
      "Supertest",
      "Playwright",
      "GitHub Actions CI",
      "Docker",
      "Git",
      "Postman",
      "Grafana",
      "Vercel",
      "Render",
      "Neon",
    ],
  },
  {
    icon: "shield",
    title: "Auth & Integrations",
    blurb:
      "Session and identity flows, third-party service wiring, and the plumbing that connects products to the outside world.",
    items: ["Clerk", "Lucia Auth", "Google OAuth", "Stream Video", "Stream Chat", "UploadThing", "Resend"],
  },
] as const;

/** Headline metrics for the hero trust strip. */
export const metrics = [
  { value: "9", label: "Payment gateways integrated" },
  { value: "7+", label: "Products shipped to production" },
  { value: "2026", label: "SIH team leader" },
] as const;
