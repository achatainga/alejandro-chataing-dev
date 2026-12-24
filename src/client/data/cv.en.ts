import type { CVData } from '../types/client.types'

export const cvEnglish: CVData = {
  name: 'Alejandro Chataing Avila',
  title: 'Senior Full-Stack Engineer & AI Systems Lead',
  location: 'Caracas, Venezuela (100% Remote Global)',
  email: 'chataing.alejandro@gmail.com',
  phone: '+58 424-166.88.76',
  github: 'achatainga',
  linkedin: 'alejandro-chataing-81798a106',
  summary:
    'Senior Full-Stack Engineer with 10+ years of experience building modern web applications, scalable backends, and practical AI integrations. Creator of the mcp-code-context developer library on NPM and author of open-source tools used across the AI ecosystem. Specialized in React, Node.js, PHP/Laravel, and modern Cloudflare Edge architectures. Fully bilingual in English (C2 certified) and Spanish.',
  experience: [
    {
      company: 'Detodo24.com',
      role: 'Senior Full-Stack Developer & AI Workflow Lead',
      period: '2025 — Present',
      location: 'Remote, Venezuela',
      bullets: [
        'Lead architect for multi-vendor e-commerce platform powering thousands of vendors: WordPress plugins + Laravel REST API + Flutter mobile app',
        'Built dt24-home-engine and dt24-product-wizard — production WordPress plugins with React Admin UIs, custom REST APIs, and strict SRE limits',
        'Authored mcp-code-context (Enterprise Polyglot on NPM): Tree-sitter WASM AST surgical code reading, editing, and blast radius analysis with zero native deps',
        'Standardized AI-assisted development across team: daily velocity multiplier using Antigravity, Kiro IDE, and Gemini AI Studio',
        'Designed mobile <-> API sync and distributed state architecture with Flutter + Laravel + MySQL with CAS atomic locks',
      ],
      tech: ['PHP 8.3', 'WordPress', 'React 19', 'TypeScript', 'Laravel', 'Flutter', 'Cloudflare', 'Tree-sitter WASM', 'MySQL'],
    },
    {
      company: 'NonFungible.com',
      role: 'Senior Distributed Systems Engineer',
      period: '2021',
      location: 'Remote (Canada / France / UK)',
      bullets: [
        'Built high-throughput corporate API for accessing Ethereum blockchain NFT token data at scale',
        'Designed real-time REST endpoints consumed by enterprise analytics dashboards tracking millions in volume',
        'Optimized data pipeline efficiency and streaming ingestion for the Web3 analytics community',
      ],
      tech: ['Node.js', 'MongoDB', 'REST API', 'Ethereum', 'Web3'],
      url: 'https://nonfungible.com',
    },
    {
      company: 'Couponifier.com',
      role: 'Senior Full-Stack Developer',
      period: '2019 — 2021',
      location: 'Remote, Venezuela',
      bullets: [
        'Engineered full frontend and backend architecture for online coupon aggregation and deal scoring',
        'Built heuristic algorithms to classify, rank, and score merchant discounts automatically',
        'Integrated third-party retailer APIs and maintained high-uptime data ingestion pipelines',
      ],
      tech: ['React', 'Node.js', 'PHP', 'MySQL', 'Heuristic Models', 'REST APIs'],
    },
    {
      company: 'Freelance & Enterprise Consulting',
      role: 'Full-Stack Developer & Technical Lead',
      period: '2015 — 2019',
      location: 'Remote',
      bullets: [
        'Delivered bespoke WordPress themes, enterprise plugins, and REST integrations for international clients',
        'Built RGCAdmin_Utilities and RGCAdminBot for rankedgaming.com (chat bot + administrative control panel)',
        'Developed listofwallets.com: React web + React Native iOS/Android/Windows/OSX with WordPress REST API backend',
        'Built cross-browser extensions for Chrome, Firefox, and Opera with native messaging and OAuth',
        'Official English<->Spanish Interpreter and Translator for the Venezuelan Ministry of Foreign Affairs (2016)',
      ],
      tech: ['WordPress', 'Laravel', 'React', 'React Native', 'Electron', 'PHP', 'JavaScript'],
    },
    {
      company: 'Language Instruction Institutions',
      role: 'English Teacher & Computer Lab Instructor',
      period: '2006 — 2014',
      location: 'Caracas, Venezuela',
      bullets: [
        'Wall Street Institute (2006-2007), Berlitz (2008-2009), Plaza Sésamo (2009-2011)',
        'Alpha Learning (2012), Instituto Losher Ebbinghaus (2013), Oxford Institute (2014)',
        'Taught all proficiency levels; led digital language acquisition labs and multimedia learning platforms',
      ],
      tech: ['English C2', 'Pedagogy', 'Communication', 'Curriculum Design'],
    },
  ],
  projects: [
    {
      name: 'SinVisto — Omnichannel AI Assistant SaaS',
      description:
        'Multi-tenant production SaaS (109 TS/TSX files): Fastify 5, BullMQ, Redis Lua atomic quota guards, PostgreSQL + pgvector hybrid RAG, visual flow builder (@xyflow/react), Gemini API key pool with rotation, and AES-GCM BYOK vault across WhatsApp, Instagram, Facebook, and Telegram.',
      tech: ['TypeScript', 'Fastify 5', 'Next.js 15', 'Gemini', 'BullMQ / Redis Lua', 'PostgreSQL + pgvector'],
      url: 'https://sinvisto.pages.dev',
      highlight: true,
    },
    {
      name: 'mcp-code-context v7.0.1 (Open Source)',
      description:
        'Polyglot AST MCP server with 53 Tree-sitter WASM tools across 11 languages and zero native deps. Cuts LLM context tokens by 73%–85% in Cursor, Claude, and Copilot. 8,078 NPM downloads over 12 months.',
      tech: ['TypeScript', 'Node.js', 'Tree-sitter WASM', 'MCP Protocol', 'SQLite'],
      url: 'https://www.npmjs.com/package/mcp-code-context',
      highlight: true,
    },
    {
      name: 'Edge AI Orchestrator',
      description:
        'Serverless Cloudflare Workers platform (114 TS files) with Hono, 3 Durable Objects, D1 SQL, Cron triggers, and multimodal Gemini Flash verification. Includes webhook detection & dispatch compatible with n8n, Make, Zapier, and Google Apps Script.',
      tech: ['Cloudflare Workers', 'Hono', 'Durable Objects', 'D1 SQL', 'Gemini', 'Webhooks (n8n/Make)'],
      highlight: true,
    },
    {
      name: 'Bedrock CLI',
      description:
        'Command-line orchestration tool automating cloning, Docker deployment, Auto-SSL ingress, and SSH streaming DB migrations for Roots Bedrock WordPress projects.',
      tech: ['PHP 8.3', 'Symfony Console', 'Docker', 'SSH Streaming', 'Roots Bedrock', 'Nginx TLS'],
      url: 'https://github.com/achatainga/bedrock-cli',
    },
    {
      name: 'Edge AI Video Engine',
      description:
        'Node.js + FFmpeg microservice rendering vertical 9:16 videos with neural voiceover (edge-tts), kinetic subtitles, p-queue worker (<300 MB RSS), and automated WhatsApp dispatch via Evolution API.',
      tech: ['Node.js', 'Express', 'FFmpeg', 'Zod', 'Edge-TTS', 'Evolution API'],
      url: 'https://github.com/achatainga/edge-ai-video-engine',
    },
    {
      name: 'SettleFlow Core',
      description:
        'Dual-currency (USD/VES) reconciliation and double-entry Kardex engine on Cloudflare Workers and Neon PostgreSQL 16 with bank reference deduplication, Zod schemas, and remote MCP interface.',
      tech: ['TypeScript', 'Cloudflare Workers', 'PostgreSQL 16', 'Zod', 'MCP'],
    },
    {
      name: 'Victory Homes PWA',
      description:
        'Dual-currency mobile web app (USD/VES/USDT) for field real estate sales teams backed by Cloudflare Workers and D1 SQL.',
      tech: ['React PWA', 'Cloudflare Workers', 'D1 SQL', 'Tailwind CSS', 'TypeScript'],
      url: 'https://github.com/achatainga/victory-homes',
    },
    {
      name: 'dt24-home-engine & dt24-product-wizard',
      description:
        'Production WordPress plugins powering catalog, vendor dashboards, and logistics across DeTodo24 (31 internal repositories) with modern React 19 admin UIs.',
      tech: ['Pure PHP 8.3', 'WordPress', 'React 19', 'REST API', 'MySQL'],
    },
  ],
  skillGroups: [
    {
      category: 'Backend & Edge Computing',
      skills: [
        { name: 'Cloudflare Workers / Hono / D1', level: 96 },
        { name: 'Pure PHP 8.3 / Laravel / WordPress', level: 96 },
        { name: 'Node.js / TypeScript', level: 94 },
        { name: 'Python / FastAPI', level: 86 },
        { name: 'MySQL / SQLite / MongoDB', level: 90 },
      ],
    },
    {
      category: 'Frontend & Mobile',
      skills: [
        { name: 'React 19 / TypeScript', level: 95 },
        { name: 'Tailwind CSS / Framer Motion', level: 94 },
        { name: 'Flutter / Dart', level: 82 },
        { name: 'React Native / Electron', level: 85 },
        { name: 'WebExtensions (Chrome / Firefox)', level: 88 },
      ],
    },
    {
      category: 'AI & Multi-Agent Systems',
      skills: [
        { name: 'mcp-code-context (author)', level: 99 },
        { name: 'Tree-sitter WASM AST Surgery', level: 98 },
        { name: 'Agent Skills Architecture (12 skills)', level: 96 },
        { name: 'Gemini API & Workers AI Streaming', level: 94 },
        { name: 'Adversarial SRE Auditing (Omni-Maximus)', level: 95 },
      ],
    },
    {
      category: 'Architecture & SRE',
      skills: [
        { name: 'Zero-Framework Systems (DT24 Core v4.0)', level: 97 },
        { name: 'CAS Concurrency & Distributed Locks', level: 92 },
        { name: 'REST & GraphQL API Design', level: 95 },
        { name: 'Git / CI/CD Pipelines', level: 90 },
        { name: 'WCAG 2.2 AA Accessibility & Core Web Vitals', level: 92 },
      ],
    },
  ],
  education: [
    {
      institution: 'Universidad Central de Venezuela (UCV)',
      degree: 'Computer Science — Faculty of Sciences',
      period: '2004 — 2007',
      details: ['Algorithms & Data Structures', 'Software Engineering', 'C, C++, Java Enterprise', 'Discrete Mathematics'],
    },
    {
      institution: 'Liceo Luisa Cáceres de Arismendi',
      degree: 'Bachiller en Ciencias',
      period: '1998 — 2004',
    },
  ],
  languages: [
    { name: 'English', level: 'C2 Expert / Bilingual', detail: 'Former teacher at Berlitz, Wall Street Institute, Oxford Institute. Official Foreign Affairs Translator.' },
    { name: 'Spanish', level: 'Native', detail: 'C2' },
  ],
}
