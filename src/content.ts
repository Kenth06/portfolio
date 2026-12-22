export type Project = {
  slug: string;
  title: string;
  date: string;
  shortDate: string;
  category: string;
  summary: string;
  details?: string[];
  tech: string[];
  github?: string;
  url?: string;
  group: "product" | "site" | "earlier";
  /** Alt text for /projects/<slug>.webp (and its -800 variant). */
  imageAlt?: string;
  /** Only when the cover is not 2000x1250. */
  imageSize?: { width: number; height: number };
  idea?: string;
  shots?: Shot[];
};

/** /projects/<slug>/<file>.webp. Files ending in -phone have no -800 variant. */
export type Shot = { file: string; caption: string; width: number; height: number };

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  notes?: string[];
  highlights: { title: string; text: string }[];
};

export type SkillGroup = {
  title: string;
  summary: string;
  items: string[];
};

export const profile = {
  name: "Kenneth Rios",
  role: "Full Stack Developer & AI Engineer",
};

export const socialLinks = [
  { href: "https://github.com/Kenth06", label: "Github" },
  { href: "https://linkedin.com/in/kenneth-r-7328b8230", label: "LinkedIn" },
  { href: "mailto:kennethfi646@gmail.com", label: "Email" },
] as const;

export const projects: Project[] = [
  {
    slug: "nolan",
    title: "Nolan",
    date: "June 2026",
    shortDate: "Jun 2026",
    category: "AI / Semantic Search",
    group: "product",
    summary:
      "Search every Christopher Nolan film by meaning, multimodal embeddings over the whole filmography.",
    idea: "You remember a scene, not its title or timestamp. Describe it in English or Spanish and Nolan returns the frames that look like it.",
    details: [
      "Semantic image search across every Christopher Nolan film, type a scene, person, object, or color and it finds the matching stills.",
      "Stills are embedded once with Google Gemini (gemini-embedding-2) into a 1536-d multimodal space, so text queries and images share one vector space.",
      "At query time the search text is embedded into the same space, Cloudflare Vectorize returns the nearest frames by cosine similarity, and metadata is joined from D1.",
      "Full-stack React (React Router v7 SSR) on Cloudflare Workers with a Hono JSON API, private R2 image storage with opaque ids, and per-IP rate limiting.",
    ],
    tech: ["Cloudflare Workers", "Vectorize", "Gemini", "Hono", "React Router", "D1"],
    github: "https://github.com/Kenth06/Nolan",
    url: "https://nolan.kennethfi646-410.workers.dev",
    imageAlt: "Nolan search results for the query: a lone figure against vast emptiness",
    shots: [
      { file: "home", caption: "Home, with stills drifting before you search", width: 2000, height: 1250 },
      { file: "results", caption: "Every result for one search", width: 2000, height: 2532 },
      { file: "still", caption: "A still opened from the results", width: 2000, height: 1250 },
      { file: "results-phone", caption: "Results on a phone", width: 780, height: 6180 },
      { file: "still-phone", caption: "A still on a phone", width: 780, height: 1688 },
    ],
  },
  {
    slug: "vault-sync",
    title: "Vault Sync",
    date: "November 2026",
    shortDate: "Nov 2026",
    category: "Open source / Sync",
    group: "product",
    summary:
      "Back up an Obsidian vault to your own Cloudflare account, keep every version of every file, and read it from any browser.",
    idea: "Keep a full, versioned copy of your notes without handing them to someone else's server.",
    details: [
      "A daemon or the Obsidian plugin pushes every save within seconds; other devices pull it live over a WebSocket.",
      "One Worker stores the bytes in R2, addressed by SHA-256, and keeps the vault index and full history in a SQLite Durable Object.",
      "Concurrent offline edits keep both versions, and daily snapshots can be restored into a folder.",
      "The web viewer renders Obsidian syntax: callouts, Mermaid, KaTeX, canvas boards, and embedded PDFs.",
    ],
    tech: ["Cloudflare Workers", "Durable Objects", "R2", "TypeScript"],
    github: "https://github.com/Kenth06/vault-sync",
    imageAlt: "A note open in the Vault Sync web viewer, with the file tree on the left",
    shots: [
      { file: "note", caption: "A note in the web viewer", width: 1440, height: 900 },
      { file: "history", caption: "An old version open from the history", width: 1440, height: 900 },
      { file: "diagram", caption: "Mermaid diagram, callout and code", width: 1440, height: 900 },
      { file: "callouts", caption: "Callouts, tasks and tags", width: 1440, height: 900 },
      { file: "math", caption: "Math with KaTeX", width: 1440, height: 900 },
      { file: "pdf", caption: "A PDF embedded in a note", width: 1440, height: 900 },
      { file: "media", caption: "Video inside a daily note", width: 1440, height: 900 },
      { file: "snapshots", caption: "Daily snapshots of the vault", width: 1440, height: 900 },
      { file: "files-phone", caption: "Files and recent changes on a phone", width: 780, height: 1688 },
      { file: "note-phone", caption: "A recipe note on a phone", width: 780, height: 1688 },
    ],
  },
  {
    slug: "exo",
    title: "Exo",
    date: "October 2026",
    shortDate: "Oct 2026",
    category: "3D / WebGL",
    group: "product",
    summary:
      "Product photos and videos rendered from sliced G-code, so the image shows the layer lines you will actually print.",
    idea: "An STL shows a smooth shape, but a print has layer lines. Exo renders the file the printer runs, so the photo matches the object.",
    details: [
      "Parses the file you would send to the printer and builds every extrusion as geometry.",
      "Rendering happens in the browser with three.js, with real filament colors and photo scenes.",
      "Accounts, projects, and files run on Cloudflare Workers with D1 and R2.",
    ],
    tech: ["three.js", "React", "Cloudflare Workers", "Effect", "D1", "R2"],
    github: "https://github.com/Kenth06/exo",
    imageAlt: "Exo home page with a terracotta vase rendered live from G-code",
    shots: [
      { file: "home", caption: "Home page, top to bottom", width: 2000, height: 4029 },
      { file: "parts", caption: "Editor: the sliced file and its filament", width: 2000, height: 1250 },
      { file: "scene", caption: "Editor: studios and lit sets", width: 2000, height: 1250 },
      { file: "photos", caption: "Editor: angles, store sizes and finished photos", width: 2000, height: 1250 },
      { file: "video", caption: "Editor: camera moves for video", width: 2000, height: 1250 },
      { file: "gallery", caption: "Gallery of finished renders", width: 2000, height: 1250 },
      { file: "colors", caption: "Filament library", width: 2000, height: 2824 },
      { file: "scenes", caption: "Scenes page", width: 2000, height: 1624 },
      { file: "why", caption: "Why it renders G-code instead of the STL", width: 2000, height: 2240 },
      { file: "how", caption: "How it works, top to bottom", width: 2000, height: 3739 },
      { file: "home-phone", caption: "Home page on a phone", width: 780, height: 8278 },
      { file: "editor-phone", caption: "The editor on a phone", width: 780, height: 1688 },
    ],
  },
  {
    slug: "zine-studio",
    title: "Zine Studio",
    date: "October 2026",
    shortDate: "Oct 2026",
    category: "Print / Local-first",
    group: "product",
    summary:
      "Make zines and photobooks you can print. Drop in photos, lay out the pages, and download a PDF that is already imposed.",
    idea: "Making a zine by hand means working out the page order before you print. Zine Studio does that part and leaves you the pages.",
    details: [
      "Exports an eight-page mini-zine from one sheet, a saddle-stitched booklet, or loose pages with bleed and crop marks.",
      "Photos never leave the device: decoding, cropping, and PDF generation run in Web Workers.",
      "Each photo shows its effective DPI, so a low-resolution print is caught before it reaches paper.",
    ],
    tech: ["React", "Web Workers", "pdf-lib", "Tailwind CSS", "Cloudflare Workers"],
    github: "https://github.com/Kenth06/zine-studio",
    imageAlt: "Zine Studio editor showing a two-page spread of painted landscapes",
    shots: [
      { file: "start", caption: "Start: choose a format and a paper size", width: 2000, height: 1250 },
      { file: "pages", caption: "All eight pages of a mini-zine", width: 2000, height: 6984 },
      { file: "templates", caption: "Page templates in the editor", width: 2000, height: 1250 },
      { file: "proof", caption: "Print proof with folding instructions", width: 2000, height: 2028 },
      { file: "booklet", caption: "Booklet proof, sheet by sheet", width: 2000, height: 6686 },
      { file: "loose", caption: "Loose pages with bleed and crop marks", width: 2000, height: 4921 },
      { file: "start-phone", caption: "Start on a phone", width: 780, height: 1688 },
      { file: "pages-phone", caption: "All pages on a phone", width: 780, height: 4550 },
      { file: "proof-phone", caption: "Print proof on a phone", width: 780, height: 3230 },
    ],
  },
  {
    slug: "are",
    title: "Aré",
    date: "November 2026",
    shortDate: "Nov 2026",
    category: "Landing page",
    group: "site",
    summary: "Landing page and brand system for a jewelry shop and Charm Bar in David, Panama.",
    idea: "Aré is a jewelry shop with a Charm Bar where your piece is assembled in front of you. The site explains how that works and leads to a visit or an Instagram message.",
    details: [
      "A three-step explainer for the Charm Bar, seven more services, and the store with its hours and directions.",
      "Static Astro on Cloudflare Workers, with motion only in CSS and only when the visitor allows it.",
      "The brand system lives in the same repository: post types, highlights, a print kit and a brand book.",
    ],
    tech: ["Astro", "Tailwind CSS", "Cloudflare Workers"],
    url: "https://areconcept.com",
    imageAlt: "Aré home page with necklaces on display stands",
    shots: [
      { file: "home", caption: "Home page, top to bottom", width: 2000, height: 9489 },
      { file: "menu", caption: "Services menu open", width: 2000, height: 1250 },
      { file: "home-phone", caption: "Home page on a phone", width: 780, height: 14156 },
      { file: "menu-phone", caption: "Menu on a phone", width: 780, height: 1688 },
    ],
  },
  {
    slug: "2a2-creatives",
    title: "2A2 Creatives",
    date: "2026",
    shortDate: "2026",
    category: "Landing page",
    group: "site",
    summary:
      "Marketing landing page for 2A2 Creatives, an audiovisual production studio based in Panama.",
    idea: "2A2 makes video, photography and branding. The page shows what they offer and their recent work, then leads to one action: booking a call.",
    details: [
      "A four-step walkthrough from the first call to delivery, nine services, and a selection from the studio's feed.",
      "White page, black text and one highlighter yellow taken from the studio's logo.",
      "Static Astro on Cloudflare Workers, styled with plain CSS and design tokens.",
    ],
    tech: ["Astro", "TypeScript", "CSS", "Cloudflare Workers"],
    imageAlt: "2A2 Creatives home page with a studio portrait",
    shots: [
      { file: "home", caption: "Home page, top to bottom", width: 2000, height: 9933 },
      { file: "menu", caption: "Services menu open", width: 2000, height: 1250 },
      { file: "home-phone", caption: "Home page on a phone", width: 618, height: 15987 },
      { file: "menu-phone", caption: "Menu on a phone", width: 780, height: 1688 },
    ],
  },
  {
    slug: "pinklemon",
    title: "Pinklemon",
    date: "July 2026",
    shortDate: "Jul 2026",
    category: "Landing page",
    group: "site",
    summary: "Brand showcase for a jewelry and accessories label from Chiriquí, built around its own photography.",
    idea: "Pinklemon sells through two stores in David and over Instagram. The site shows the collections and sends people to both, so it has no cart and no prices.",
    details: [
      "The hero pins a strip of five photos while you scroll, and each one drifts and shrinks at its own rate. On phones it becomes a strip you swipe.",
      "No UI framework: one script runs the motion with Motion and Lenis, and it stays off for people who prefer reduced motion.",
      "One typeface on a warm paper background, so the brand's photography carries the page.",
    ],
    tech: ["Astro", "Motion", "Tailwind CSS"],
    imageAlt: "Pinklemon filmstrip of bags and jewelry photographs",
    shots: [
      { file: "home", caption: "Home page, top to bottom", width: 2000, height: 9293 },
      { file: "home-phone", caption: "Home page on a phone", width: 711, height: 15996 },
    ],
  },
  {
    slug: "linear-mcp",
    title: "Linear MCP",
    date: "September 2025",
    shortDate: "Sep 2025",
    category: "Workers / MCP",
    group: "product",
    summary:
      "MCP server that brings Linear issue, project, and roadmap workflows to any LLM client.",
    idea: "Work with Linear issues from the chat you already have open, in any client that speaks MCP.",
    details: [
      "A typed MCP server exposing Linear tools behind a clean JSON-RPC contract.",
      "Runs on Cloudflare Workers for globally distributed execution and simple secret management.",
      "Uses a small Hono router and GraphQL helpers to resolve human-friendly inputs into Linear IDs.",
      "Supports issue creation, updates, comments, deletion, filtering, detail lookup, and HMAC-validated webhook forwarding.",
    ],
    tech: ["Cloudflare Workers", "TypeScript", "Hono", "MCP", "Linear API"],
    github: "https://github.com/Kenth06/linear-mcp",
    imageAlt: "Linear tools switched on in the tool menu of a chat client",
    imageSize: { width: 1152, height: 896 },
    shots: [
      { file: "tools", caption: "Linear tools listed in a chat client", width: 1152, height: 896 },
    ],
  },
  {
    slug: "safari-chrome-extension",
    title: "Safari + Chrome Web Extension",
    date: "August 2024",
    shortDate: "Aug 2024",
    category: "Extension",
    group: "earlier",
    summary:
      "Cross-browser extension built to streamline internal purchasing workflows at RednBlue.",
    details: [
      "Built a cross-browser extension for Safari and Chrome using modern web extension APIs.",
      "Improved internal purchase flows with a faster, cleaner interface for repeated operational tasks.",
      "Handled sensitive workflow data carefully while keeping the extension lightweight.",
    ],
    tech: ["TypeScript", "Web Extensions", "Chrome", "Safari"],
  },
  {
    slug: "order-tracking-scraper",
    title: "Order-tracking Scraper",
    date: "May 2024",
    shortDate: "May 2024",
    category: "Automation",
    group: "earlier",
    summary:
      "Scraper and webhook service built on Cloudflare Workers for order tracking.",
    details: [
      "Monitors order status and triggers webhooks when meaningful changes occur.",
      "Uses scheduled scraping, resilient error handling, and a small Worker deployment footprint.",
      "Designed to automate a repetitive internal tracking process without adding operational weight.",
    ],
    tech: ["Cloudflare Workers", "TypeScript", "Webhooks"],
  },
  {
    slug: "rag-cs-assistant",
    title: "RAG + CS Assistant",
    date: "March 2024",
    shortDate: "Mar 2024",
    category: "AI / Chatbot",
    group: "earlier",
    summary:
      "Retrieval-augmented customer service assistant with function calling and integrations.",
    details: [
      "Built RAG over a support knowledge base with tool/function calling for operational workflows.",
      "Used Cloudflare Workers, D1, Drizzle ORM, Vectorize, OpenAI embeddings, LangChain, and KV.",
      "Focused on useful retrieval, integration ergonomics, and observability-friendly behavior.",
    ],
    tech: ["Cloudflare Workers", "RAG", "LangChain", "OpenAI", "Vectorize"],
  },
];

export const experience: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "ASSA Compañía de Seguros",
    companyUrl: "https://www.assanet.com/",
    period: "May 2026 to Present",
    location: "Panama",
    highlights: [
      {
        title: "AI agents and RAG",
        text: "Helping bring AI capabilities into the company’s existing platforms: agents, small tools, microservices, and [RAG](https://en.wikipedia.org/wiki/Retrieval-augmented_generation) / graph-RAG pipelines used in day-to-day workflows.",
      },
      {
        title: "Full-stack and Azure",
        text: "Working across TypeScript, React, .NET / C# ASP.NET, and Python, on Azure and Azure DevOps under agile delivery.",
      },
      {
        title: "Security and reliability",
        text: "Trying to extend what is already in place carefully, with an eye on security, auditability, and reliability.",
      },
    ],
  },
  {
    role: "AI Engineer",
    company: "Zelta",
    companyUrl: "https://www.zelta.dev/",
    period: "Feb 2026 to Apr 2026",
    location: "David, Panama",
    highlights: [
      {
        title: "AI agents",
        text: "Worked on an autonomous agent platform with long-term memory, cross-session fact extraction, and task scheduling.",
      },
      {
        title: "Code generation",
        text: "Built self-correcting pipelines that take natural language and generate, compile, test, and deploy full-stack apps, running several agents in parallel with isolated workspaces.",
      },
      {
        title: "Agent skills",
        text: "Built custom [Claude Code](https://www.anthropic.com/claude-code) and [Codex](https://openai.com/index/introducing-codex/) skills used internally for repetitive engineering processes and for code design and verification, plus a small governance setup to keep projects consistent.",
      },
      {
        title: "Agent guidelines",
        text: "Helped shape internal guidelines for how the team’s agents behave: verification habits, quality gates in CI, and a small library of reusable skills.",
      },
      {
        title: "AI evals",
        text: "Set up evaluation pipelines with [GEPA](https://github.com/gepa-ai/gepa) and [PromptFoo](https://www.promptfoo.dev/) to keep an eye on agent quality and iterate on prompts based on real behavior.",
      },
      {
        title: "AI for recruiting",
        text: "At [Nomyt](https://nomyt.co) (recruitment SaaS for Latin America), I built all of the platform’s AI features: candidate recommendations based on AI comparisons between CVs and job openings, AI-assisted job opening creation, [OCR](https://en.wikipedia.org/wiki/Optical_character_recognition) to extract information from user CVs, and embeddings to relate CV tags and experience to platform tags.",
      },
      {
        title: "Open source and MCP",
        text: "Contributed features and bug fixes to [Chatwoot](https://www.chatwoot.com) (open-source omnichannel platform, 27.8k+ stars), including [MCP](https://modelcontextprotocol.io/) support for Captain AI, the platform’s built-in AI agent.",
      },
    ],
  },
  {
    role: "Software Developer · AI Engineering",
    company: "RednBlue",
    companyUrl: "https://rednbluepty.com/",
    period: "Apr 2024 to Feb 2026",
    location: "David, Chiriquí, Panama",
    highlights: [
      {
        title: "No-code AI agents",
        text: "Created a no-code SaaS for building AI agents with custom memory (confidence scoring, per-memory TTL), multi-tenant routing, draft/publish versioning, and dynamic [MCP](https://modelcontextprotocol.io/) tool injection.",
      },
      {
        title: "AI data insights",
        text: "Built a natural-language data insights system with two coordinated agents: one runs SQL queries, the other turns results into interactive visualizations.",
      },
      {
        title: "MCP servers",
        text: "Created several remote MCP servers running in production for logistics, customer operations, and shipping at RednBlue.",
      },
      {
        title: "RAG support bot",
        text: "Built a customer service bot with RAG, several tools, asynchronous processing, and a small multi-agent RAG setup isolated per tenant.",
      },
      {
        title: "Real-time photo wall",
        text: "Built Photowall for [FANLYC Chiriquí](https://relevo.fanlyc.org/), a live photo wall shown on a public screen during the event. Attendees scanned a QR code on a banner to upload photos from their phones; behind the scenes a single [Durable Object](https://developers.cloudflare.com/durable-objects/) coordinated the whole flow: [OpenAI moderation](https://platform.openai.com/docs/guides/moderation), approved / rejected / queued states, [R2](https://developers.cloudflare.com/r2/) for the images themselves, [D1](https://developers.cloudflare.com/d1/) for metadata, and real-time delivery to the on-site screen. On the admin side I added role-based controls so organizers could reorder the queue, adjust the photo transition speed, delete photos, and slot in video ads between photos.",
      },
      {
        title: "Web scraping",
        text: "Built tracking scrapers with [Puppeteer](https://pptr.dev/) on Cloudflare Workers, using the [steel-sdk](https://github.com/steel-dev/steel-browser) for browser sessions.",
      },
      {
        title: "Automation",
        text: "Built email automations on Cloudflare [Email Workers](https://developers.cloudflare.com/email-routing/email-workers/), along with smaller services for CRM sync, audio transcription, document extraction, and invoice generation.",
      },
    ],
  },
  {
    role: "Software Development Intern",
    company: "RednBlue",
    companyUrl: "https://rednbluepty.com/",
    period: "Feb 2024 to Apr 2024",
    location: "David, Chiriquí, Panama",
    highlights: [
      {
        title: "RAG and function calling",
        text: "Built a customer service chatbot with [RAG](https://en.wikipedia.org/wiki/Retrieval-augmented_generation) and [function calling](https://platform.openai.com/docs/guides/function-calling) from scratch, my first hands-on exposure to production AI work.",
      },
    ],
  },
  {
    role: "Customer Service Team Supervisor",
    company: "RednBlue",
    companyUrl: "https://rednbluepty.com/",
    period: "Dec 2023 to Feb 2024",
    location: "David, Chiriquí, Panama",
    highlights: [
      {
        title: "Team operations",
        text: "Helped run a virtual team: task assignment, load balancing, cross-department communication, and small process improvements.",
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Agentic AI",
    summary:
      "Building autonomous and multi-agent systems with persistent memory, human-in-the-loop, and evaluation pipelines.",
    items: [
      "OpenAI Agents SDK",
      "Cloudflare Agents SDK",
      "MCP",
      "Multi-Agent Orchestration",
      "HITL Workflows",
      "Vector Memory",
      "RAG",
      "Graph RAG",
      "Function Calling",
      "Prompt Engineering",
      "GEPA",
      "PromptFoo",
    ],
  },
  {
    title: "Production Models",
    summary:
      "Models shipped to production across reasoning, coding, transcription, and multimodal workloads.",
    items: [
      "GPT-5",
      "GPT-5-mini",
      "GPT-4.1",
      "Claude Sonnet 4.5",
      "Claude Haiku 4.5",
      "Gemini Flash / Pro",
      "Whisper-1",
      "Cloudflare Workers AI",
    ],
  },
  {
    title: "Cloudflare",
    summary:
      "Edge-first infrastructure for AI, agents, and data. Most of my recent backend work runs here.",
    items: [
      "Workers",
      "Durable Objects",
      "D1",
      "R2",
      "KV",
      "Vectorize",
      "Queues",
      "Workflows",
      "Hyperdrive",
      "AI Gateway",
      "Browser Rendering",
    ],
  },
  {
    title: "Languages & Frameworks",
    summary:
      "Daily-driver languages and frameworks across web, API, and enterprise work.",
    items: [
      "TypeScript",
      "JavaScript",
      "Ruby",
      "Python",
      "Elixir",
      "C# / .NET",
      "ASP.NET",
      "Hono",
      "Next.js 15",
      "React 19",
      "Vue 3",
      "Rails 7",
      "Tailwind CSS",
      "Drizzle ORM",
    ],
  },
  {
    title: "Infrastructure & Data",
    summary:
      "Cloud, databases, and the boring-but-important plumbing that keeps production honest.",
    items: [
      "Azure",
      "Azure DevOps",
      "Docker",
      "Git",
      "GitHub Actions",
      "Sentry",
      "Playwright",
      "OAuth 2.1",
      "PostgreSQL",
      "SQLite",
      "Redis",
      "Vectorize",
    ],
  },
  {
    title: "Open Source",
    summary:
      "Public contributions to widely-used projects in the AI ecosystem.",
    items: [
      "OpenAI Agents SDK (20k+ stars)",
      "Chatwoot (27.8k+ stars)",
    ],
  },
];
