import type { CVData } from '../types/client.types'

export const cvEnglish: CVData = {
  name: 'Alejandro Chataing Avila',
  title: 'Senior Full-Stack Engineer & AI Systems Lead',
  location: 'Caracas, Venezuela (100% remote global)',
  email: 'chataing.alejandro@gmail.com',
  phone: '+58 424-166.88.76',
  github: 'achatainga',
  linkedin: 'alejandro-chataing-81798a106',
  summary:
    'Senior Full-Stack Engineer with 10+ years of experience building web applications, APIs, and practical AI automations. Author of mcp-code-context on NPM (8,078 downloads in 12 months) and open-source developer tools. Specialized in React, Node.js, PHP/Laravel, and Cloudflare Workers. Native Spanish and bilingual C2 English (former teacher and official interpreter).',
  experience: [
    {
      company: 'Detodo24.com',
      role: 'Senior Full-Stack Developer & AI Workflow Lead',
      period: '2025 - Present',
      location: 'Remote, Venezuela',
      bullets: [
        'Architected a multi-vendor e-commerce platform combining WordPress plugins, a Laravel REST API, and a Flutter mobile app',
        'Built dt24-home-engine and dt24-product-wizard inside a 31-repository dt24-* ecosystem with React 19 admin UIs and custom REST APIs',
        'Published mcp-code-context v7.0.1 on NPM: 53 Tree-sitter WASM AST tools across 11 languages with zero native dependencies',
        'Standardized AI-assisted development workflows across the team with Antigravity, Kiro IDE, and Gemini AI Studio',
        'Designed mobile <-> API sync across Flutter, Laravel, and MySQL using atomic CAS locks',
      ],
      tech: ['PHP 8.3', 'WordPress', 'React 19', 'TypeScript', 'Laravel', 'Flutter', 'Cloudflare', 'Tree-sitter WASM', 'MySQL'],
    },
    {
      company: 'NonFungible.com',
      role: 'Senior Distributed Systems Engineer',
      period: '2021',
      location: 'Remote (Canada / France / UK)',
      bullets: [
        'Built a high-throughput API to query Ethereum NFT token data at scale',
        'Designed real-time REST endpoints feeding analytics dashboards tracking millions in volume',
        'Improved streaming ingestion pipelines and query efficiency for Web3 analytics',
      ],
      tech: ['Node.js', 'MongoDB', 'REST API', 'Ethereum', 'Web3'],
      url: 'https://nonfungible.com',
    },
    {
      company: 'Couponifier.com',
      role: 'Senior Full-Stack Developer',
      period: '2019 - 2021',
      location: 'Remote, Venezuela',
      bullets: [
        'Engineered the frontend and backend architecture for coupon aggregation and deal ranking',
        'Built heuristic models to classify and score merchant discounts automatically',
        'Integrated third-party retailer APIs and maintained continuous ingestion pipelines',
      ],
      tech: ['React', 'Node.js', 'PHP', 'MySQL', 'Heuristic models', 'REST APIs'],
    },
    {
      company: 'International clients & consulting',
      role: 'Full-Stack Developer & Technical Lead',
      period: '2015 - 2019',
      location: 'Remote',
      bullets: [
        'Delivered custom WordPress themes, plugins, and REST integrations for international clients',
        'Built RGCAdmin_Utilities and RGCAdminBot for rankedgaming.com (chat bot and admin control panel)',
        'Developed listofwallets.com: React web and React Native for iOS/Android/Windows/OSX backed by WordPress REST API',
        'Built Chrome, Firefox, and Opera extensions using native messaging and OAuth flows',
        'Official English <-> Spanish interpreter and translator for the Venezuelan Ministry of Foreign Affairs (2016)',
      ],
      tech: ['WordPress', 'Laravel', 'React', 'React Native', 'Electron', 'PHP', 'JavaScript'],
    },
    {
      company: 'Language instruction institutes',
      role: 'English teacher & computer lab instructor',
      period: '2006 - 2014',
      location: 'Caracas, Venezuela',
      bullets: [
        'Wall Street Institute (2006-2007), Berlitz (2008-2009), Plaza Sésamo (2009-2011)',
        'Alpha Learning (2012), Instituto Losher Ebbinghaus (2013), Oxford Institute (2014)',
        'Taught all proficiency levels and led digital language labs',
      ],
      tech: ['English C2', 'Pedagogy', 'Communication', 'Curriculum design'],
    },
  ],
  projects: [
    {
      name: 'SinVisto: omnichannel AI assistant SaaS',
      description:
        'Multi-tenant production SaaS (109 TS/TSX files): Fastify 5, BullMQ, Redis Lua atomic quota guards, PostgreSQL + pgvector hybrid RAG, visual flow builder (@xyflow/react), Gemini API key pool with rotation, and AES-GCM BYOK vault across WhatsApp, Instagram, Facebook, and Telegram.',
      tech: ['TypeScript', 'Fastify 5', 'Next.js 15', 'Gemini', 'BullMQ / Redis Lua', 'PostgreSQL + pgvector'],
      url: 'https://sinvisto.pages.dev',
      highlight: true,
    },
    {
      name: 'mcp-code-context v7.0.1 (open source)',
      description:
        'Polyglot AST MCP server with 53 Tree-sitter WASM tools across 11 languages and zero native deps. Cuts LLM context tokens by 73%-85% in Cursor, Claude, and Copilot. 8,078 NPM downloads over 12 months.',
      tech: ['TypeScript', 'Node.js', 'Tree-sitter WASM', 'MCP Protocol', 'SQLite'],
      url: 'https://www.npmjs.com/package/mcp-code-context',
      highlight: true,
    },
    {
      name: 'Edge AI Orchestrator',
      description:
        'Serverless Cloudflare Workers platform (114 TS files) with Hono, 3 Durable Objects, D1 SQL, Cron triggers, and multimodal Gemini Flash verification. Includes webhook detection and dispatch compatible with n8n/Make/Zapier and Google Apps Script.',
      tech: ['Cloudflare Workers', 'Hono', 'Durable Objects', 'D1 SQL', 'Gemini', 'Webhooks n8n/Make/Zapier'],
      highlight: true,
    },
    {
      name: 'Bedrock CLI',
      description:
        'Command-line tool automating cloning, Docker deployment, auto-SSL ingress, and SSH streaming SQL migrations for Roots Bedrock WordPress projects.',
      tech: ['PHP 8.3', 'Symfony Console', 'Docker', 'SSH Streaming', 'Roots Bedrock', 'Nginx TLS'],
      url: 'https://github.com/achatainga/bedrock-cli',
    },
    {
      name: 'Edge AI Video Engine',
      description:
        'Node.js/Express/FFmpeg microservice rendering vertical 9:16 videos with neural voiceover (Edge-TTS), Zod validation, dynamic subtitles, p-queue worker (<300 MB RSS), and automated WhatsApp delivery via Evolution API.',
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
        'Production WordPress plugins powering catalog, vendor dashboards, and logistics across DeTodo24 (31 internal dt24-* repositories) with React 19 admin UIs.',
      tech: ['Pure PHP 8.3', 'WordPress', 'React 19', 'REST API', 'MySQL'],
    },
  ],
  skillGroups: [
    {
      category: 'Backend & edge computing',
      skills: [
        { name: 'Cloudflare Workers / Hono / D1', level: 96 },
        { name: 'Pure PHP 8.3 / Laravel / WordPress', level: 96 },
        { name: 'Node.js / TypeScript', level: 94 },
        { name: 'Python / FastAPI', level: 86 },
        { name: 'MySQL / SQLite / MongoDB', level: 90 },
      ],
    },
    {
      category: 'Frontend & mobile',
      skills: [
        { name: 'React 19 / TypeScript', level: 95 },
        { name: 'Tailwind CSS / Framer Motion', level: 94 },
        { name: 'Flutter / Dart', level: 82 },
        { name: 'React Native / Electron', level: 85 },
        { name: 'WebExtensions (Chrome / Firefox)', level: 88 },
      ],
    },
    {
      category: 'AI & multi-agent systems',
      skills: [
        { name: 'mcp-code-context v7.0.1 (author)', level: 99 },
        { name: 'Tree-sitter WASM AST (53 tools)', level: 98 },
        { name: 'Agent skills architecture (12 published)', level: 96 },
        { name: 'Gemini API & Workers AI streaming', level: 94 },
        { name: 'Adversarial SRE auditing (Omni-Maximus)', level: 95 },
      ],
    },
    {
      category: 'Architecture & reliability',
      skills: [
        { name: 'Zero-framework systems (DT24 Core v4.0)', level: 97 },
        { name: 'CAS concurrency & distributed locks', level: 92 },
        { name: 'REST & GraphQL API design', level: 95 },
        { name: 'Git / CI/CD pipelines', level: 90 },
        { name: 'WCAG 2.2 AA accessibility & Web Vitals', level: 92 },
      ],
    },
  ],
  education: [
    {
      institution: 'Universidad Central de Venezuela (UCV)',
      degree: 'Computer Science, Faculty of Sciences',
      period: '2004 - 2007',
      details: ['Algorithms & data structures', 'Software engineering', 'C, C++, Java', 'Discrete mathematics'],
    },
    {
      institution: 'Liceo Luisa Cáceres de Arismendi',
      degree: 'Bachiller en Ciencias',
      period: '1998 - 2004',
    },
  ],
  languages: [
    { name: 'English', level: 'C2 bilingual', detail: 'Former teacher at Berlitz, Wall Street Institute, and Oxford Institute. Official Foreign Affairs translator.' },
    { name: 'Spanish', level: 'Native', detail: 'C2' },
  ],
}
