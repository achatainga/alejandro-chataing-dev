import type { CVData } from '../types/client.types'

export const cvSpanish: CVData = {
  name: 'Alejandro Chataing Avila',
  title: 'Ingeniero Full-Stack Senior & Líder de Sistemas de IA',
  location: 'Caracas, Venezuela (100% Remoto Global)',
  email: 'chataing.alejandro@gmail.com',
  phone: '+58 424-166.88.76',
  github: 'achatainga',
  linkedin: 'alejandro-chataing-81798a106',
  summary:
    'Ingeniero Full-Stack Senior con más de 10 años de experiencia desarrollando aplicaciones web, APIs y soluciones prácticas con inteligencia artificial. Autor de la librería mcp-code-context en NPM y de herramientas de código abierto utilizadas por miles de desarrolladores. Especializado en React, Node.js, PHP/Laravel y arquitecturas en la nube sobre Cloudflare. Fluidez nativa en español e inglés bilingüe nivel C2 (ex docente y traductor oficial).',
  experience: [
    {
      company: 'Detodo24.com',
      role: 'Desarrollador Full-Stack Senior & Líder de Flujos con IA',
      period: '2025 — Presente',
      location: 'Remoto, Venezuela',
      bullets: [
        'Líder de arquitectura de la plataforma e-commerce multi-vendedor: plugins de WordPress + API REST Laravel + aplicación móvil Flutter',
        'Desarrollé dt24-home-engine y dt24-product-wizard — plugins de WordPress en producción con React Admin UIs, APIs REST a medida y límites SRE estrictos',
        'Publiqué mcp-code-context (Enterprise Polyglot en NPM): lectura, edición y análisis de blast radius quirúrgico con AST Tree-sitter WASM sin dependencias nativas',
        'Estandaricé el desarrollo asistido por IA en el equipo: multiplicador de velocidad diario con Antigravity, Kiro IDE y Gemini AI Studio',
        'Diseñé la sincronización móvil <-> API y estado distribuido con Flutter + Laravel + MySQL con bloqueos atómicos CAS',
      ],
      tech: ['PHP 8.3', 'WordPress', 'React 19', 'TypeScript', 'Laravel', 'Flutter', 'Cloudflare', 'Tree-sitter WASM', 'MySQL'],
    },
    {
      company: 'NonFungible.com',
      role: 'Ingeniero de Sistemas Distribuidos Senior',
      period: '2021',
      location: 'Remoto (Canadá / Francia / Reino Unido)',
      bullets: [
        'Construí API corporativa de alto rendimiento para acceder a datos de tokens NFT en blockchain Ethereum a gran escala',
        'Diseñé endpoints REST en tiempo real consumidos por dashboards analíticos empresariales que rastrean millones en volumen',
        'Optimicé la eficiencia de los pipelines de datos e ingesta por streaming para la comunidad Web3',
      ],
      tech: ['Node.js', 'MongoDB', 'REST API', 'Ethereum', 'Web3'],
      url: 'https://nonfungible.com',
    },
    {
      company: 'Couponifier.com',
      role: 'Desarrollador Full-Stack Senior',
      period: '2019 — 2021',
      location: 'Remoto, Venezuela',
      bullets: [
        'Diseñé la arquitectura completa frontend y backend para la agregación de cupones y clasificación de ofertas',
        'Construí modelos heurísticos para clasificar y puntuar descuentos de comercios de forma automatizada',
        'Integré APIs de minoristas de terceros y mantuve pipelines de ingesta con alta disponibilidad',
      ],
      tech: ['React', 'Node.js', 'PHP', 'MySQL', 'Modelos Heurísticos', 'APIs REST'],
    },
    {
      company: 'Clientes Internacionales & Consultoría',
      role: 'Desarrollador Full-Stack & Líder Técnico',
      period: '2015 — 2019',
      location: 'Remoto',
      bullets: [
        'Entregué temas y plugins empresariales de WordPress personalizados e integraciones REST para clientes internacionales',
        'Construí RGCAdmin_Utilities y RGCAdminBot para rankedgaming.com (bot de chat + panel de control administrativo)',
        'Desarrollé listofwallets.com: React web + React Native iOS/Android/Windows/OSX con backend WordPress REST API',
        'Construí extensiones para Chrome, Firefox y Opera con mensajería nativa y flujos OAuth',
        'Traductor e Intérprete Oficial Inglés <-> Español para el Ministerio de Relaciones Exteriores de Venezuela (2016)',
      ],
      tech: ['WordPress', 'Laravel', 'React', 'React Native', 'Electron', 'PHP', 'JavaScript'],
    },
    {
      company: 'Institutos de Enseñanza de Idiomas',
      role: 'Profesor de Inglés & Instructor de Laboratorio',
      period: '2006 — 2014',
      location: 'Caracas, Venezuela',
      bullets: [
        'Wall Street Institute (2006-2007), Berlitz (2008-2009), Plaza Sésamo (2009-2011)',
        'Alpha Learning (2012), Instituto Losher Ebbinghaus (2013), Oxford Institute (2014)',
        'Docente de todos los niveles; instructor de laboratorios digitales y plataformas interactivas de inglés',
      ],
      tech: ['Inglés C2', 'Pedagogía', 'Comunicación', 'Diseño Curricular'],
    },
  ],
  projects: [
    {
      name: 'SinVisto — SaaS Omnicanal de Asistentes IA',
      description:
        'Plataforma multi-tenant en producción (109 archivos TS/TSX): Fastify 5, BullMQ, Redis con cuotas atómicas en Lua, PostgreSQL + pgvector (RAG híbrido RRF), constructor visual de flujos (@xyflow/react), pool inteligente de claves Gemini y bóveda cifrada AES-GCM (BYOK) para WhatsApp, Instagram, Facebook y Telegram.',
      tech: ['TypeScript', 'Fastify 5', 'Next.js 15', 'Gemini', 'BullMQ / Redis Lua', 'PostgreSQL + pgvector'],
      url: 'https://sinvisto.pages.dev',
      highlight: true,
    },
    {
      name: 'mcp-code-context v7.0.1 (Open Source)',
      description:
        'Servidor MCP políglota con 53 herramientas AST sobre Tree-sitter WASM (11 lenguajes, sin dependencias nativas). Reduce entre 73% y 85% el consumo de tokens en Cursor, Claude y Copilot. 8.078 descargas en NPM en 12 meses.',
      tech: ['TypeScript', 'Node.js', 'Tree-sitter WASM', 'MCP Protocol', 'SQLite'],
      url: 'https://www.npmjs.com/package/mcp-code-context',
      highlight: true,
    },
    {
      name: 'Edge AI Orchestrator',
      description:
        'Plataforma serverless en Cloudflare Workers (114 archivos TS) con Hono, 3 Durable Objects, D1 SQL, Cron triggers y verificación multimodal con Gemini Flash. Incluye validación y despacho de webhooks compatibles con n8n, Make, Zapier y Google Apps Script.',
      tech: ['Cloudflare Workers', 'Hono', 'Durable Objects', 'D1 SQL', 'Gemini', 'Webhooks (n8n/Make)'],
      highlight: true,
    },
    {
      name: 'Bedrock CLI',
      description:
        'Herramienta de línea de comandos para automatizar el clonado, despliegue y administración de sitios WordPress Roots Bedrock con Docker, SSL automático y migraciones SQL por SSH streaming.',
      tech: ['PHP 8.3', 'Symfony Console', 'Docker', 'SSH Streaming', 'Roots Bedrock', 'Nginx TLS'],
      url: 'https://github.com/achatainga/bedrock-cli',
    },
    {
      name: 'Edge AI Video Engine',
      description:
        'Microservicio Node.js + FFmpeg para renderizar videos verticales 9:16 con voz neural (edge-tts), subtítulos dinámicos, cola p-queue (<300 MB RSS) y entrega automática por WhatsApp vía Evolution API.',
      tech: ['Node.js', 'Express', 'FFmpeg', 'Zod', 'Edge-TTS', 'Evolution API'],
      url: 'https://github.com/achatainga/edge-ai-video-engine',
    },
    {
      name: 'SettleFlow Core',
      description:
        'Motor de conciliación multimoneda (USD/VES) y Kardex de doble partida sobre Cloudflare Workers y Neon PostgreSQL 16, con deduplicación bancaria, validación Zod e interfaz remota MCP.',
      tech: ['TypeScript', 'Cloudflare Workers', 'PostgreSQL 16', 'Zod', 'MCP'],
    },
    {
      name: 'Victory Homes PWA',
      description:
        'Aplicación web móvil multi-moneda (USD/VES/USDT) para equipos de ventas inmobiliarias con base de datos Cloudflare D1 y operación offline-first.',
      tech: ['React PWA', 'Cloudflare Workers', 'D1 SQL', 'Tailwind CSS', 'TypeScript'],
      url: 'https://github.com/achatainga/victory-homes',
    },
    {
      name: 'dt24-home-engine & dt24-product-wizard',
      description:
        'Plugins para WordPress que gestionan catálogo, panel de vendedores e integraciones logísticas del marketplace DeTodo24 (ecosistema de 31 repositorios internos) con interfaces React 19.',
      tech: ['PHP 8.3 Puro', 'WordPress', 'React 19', 'REST API', 'MySQL'],
    },
  ],
  skillGroups: [
    {
      category: 'Backend & Edge Computing',
      skills: [
        { name: 'Cloudflare Workers / Hono / D1', level: 96 },
        { name: 'PHP 8.3 Puro / Laravel / WordPress', level: 96 },
        { name: 'Node.js / TypeScript', level: 94 },
        { name: 'Python / FastAPI', level: 86 },
        { name: 'MySQL / SQLite / MongoDB', level: 90 },
      ],
    },
    {
      category: 'Frontend & Móvil',
      skills: [
        { name: 'React 19 / TypeScript', level: 95 },
        { name: 'Tailwind CSS / Framer Motion', level: 94 },
        { name: 'Flutter / Dart', level: 82 },
        { name: 'React Native / Electron', level: 85 },
        { name: 'WebExtensions (Chrome / Firefox)', level: 88 },
      ],
    },
    {
      category: 'IA & Sistemas Multi-Agente',
      skills: [
        { name: 'mcp-code-context (autor)', level: 99 },
        { name: 'Cirugía AST con Tree-sitter WASM', level: 98 },
        { name: 'Arquitectura de Skills de Agentes (12 skills)', level: 96 },
        { name: 'Gemini API & Streaming en Workers AI', level: 94 },
        { name: 'Auditoría SRE Adversarial (Omni-Maximus)', level: 95 },
      ],
    },
    {
      category: 'Arquitectura & SRE',
      skills: [
        { name: 'Sistemas Zero-Framework (DT24 Core v4.0)', level: 97 },
        { name: 'Concurrencia CAS y Bloqueos Distribuidos', level: 92 },
        { name: 'Diseño de APIs REST y GraphQL', level: 95 },
        { name: 'Git / Pipelines CI/CD', level: 90 },
        { name: 'Accesibilidad WCAG 2.2 AA & Core Web Vitals', level: 92 },
      ],
    },
  ],
  education: [
    {
      institution: 'Universidad Central de Venezuela (UCV)',
      degree: 'Licenciatura en Computación — Facultad de Ciencias',
      period: '2004 — 2007',
      details: ['Algoritmos y Estructuras de Datos', 'Ingeniería de Software', 'C, C++, Java Enterprise', 'Matemáticas Discretas'],
    },
    {
      institution: 'Liceo Luisa Cáceres de Arismendi',
      degree: 'Bachiller en Ciencias',
      period: '1998 — 2004',
    },
  ],
  languages: [
    { name: 'Inglés', level: 'C2 Experto / Bilingüe', detail: 'Ex docente en Berlitz, Wall Street Institute, Oxford Institute. Traductor Oficial del Ministerio de Relaciones Exteriores.' },
    { name: 'Español', level: 'Nativo', detail: 'C2' },
  ],
}
