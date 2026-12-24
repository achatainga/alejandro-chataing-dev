import type { CVData } from '../types/client.types'

export const cvSpanish: CVData = {
  name: 'Alejandro Chataing Avila',
  title: 'Ingeniero Full-Stack Senior y Líder de Sistemas de IA',
  location: 'Caracas, Venezuela (100% remoto global)',
  email: 'chataing.alejandro@gmail.com',
  phone: '+58 424-166.88.76',
  github: 'achatainga',
  linkedin: 'alejandro-chataing-81798a106',
  summary:
    'Ingeniero Full-Stack Senior con más de 10 años de experiencia desarrollando aplicaciones web, APIs y automatizaciones prácticas con inteligencia artificial. Autor de mcp-code-context en NPM (8.078 descargas en 12 meses) y de herramientas de código abierto para equipos de desarrollo. Especializado en React, Node.js, PHP/Laravel y Cloudflare Workers. Español nativo e inglés bilingüe C2 (ex docente e intérprete oficial).',
  experience: [
    {
      company: 'Detodo24.com',
      role: 'Desarrollador Full-Stack Senior y líder de flujos con IA',
      period: '2025 - Presente',
      location: 'Remoto, Venezuela',
      bullets: [
        'Arquitectura de plataforma e-commerce multi-vendedor con plugins de WordPress, API REST en Laravel y aplicación móvil Flutter',
        'Construí dt24-home-engine y dt24-product-wizard dentro de un ecosistema de 31 repositorios internos dt24-* con paneles React 19 y APIs REST propias',
        'Publiqué mcp-code-context v7.0.1 en NPM: 53 herramientas AST Tree-sitter WASM en 11 lenguajes sin dependencias nativas',
        'Estandaricé flujos de desarrollo asistido por IA en el equipo con Antigravity, Kiro IDE y Gemini AI Studio',
        'Diseñé la sincronización móvil <-> API con Flutter, Laravel y MySQL usando bloqueos atómicos CAS',
      ],
      tech: ['PHP 8.3', 'WordPress', 'React 19', 'TypeScript', 'Laravel', 'Flutter', 'Cloudflare', 'Tree-sitter WASM', 'MySQL'],
    },
    {
      company: 'NonFungible.com',
      role: 'Ingeniero senior de sistemas distribuidos',
      period: '2021',
      location: 'Remoto (Canadá / Francia / Reino Unido)',
      bullets: [
        'Construí API de alto rendimiento para consultar datos de tokens NFT en Ethereum a gran escala',
        'Diseñé endpoints REST en tiempo real consumidos por paneles analíticos que rastreaban millones en volumen',
        'Optimicé pipelines de ingesta por streaming y eficiencia de consultas para analítica Web3',
      ],
      tech: ['Node.js', 'MongoDB', 'REST API', 'Ethereum', 'Web3'],
      url: 'https://nonfungible.com',
    },
    {
      company: 'Couponifier.com',
      role: 'Desarrollador Full-Stack Senior',
      period: '2019 - 2021',
      location: 'Remoto, Venezuela',
      bullets: [
        'Diseñé la arquitectura frontend y backend para agregación de cupones y clasificación de ofertas',
        'Construí modelos heurísticos para puntuar y ordenar descuentos de comercios automáticamente',
        'Integré APIs de terceros y mantuve pipelines de ingesta continua con alta disponibilidad',
      ],
      tech: ['React', 'Node.js', 'PHP', 'MySQL', 'Modelos heurísticos', 'APIs REST'],
    },
    {
      company: 'Clientes internacionales y consultoría',
      role: 'Desarrollador Full-Stack y líder técnico',
      period: '2015 - 2019',
      location: 'Remoto',
      bullets: [
        'Entregué temas y plugins de WordPress a medida e integraciones REST para clientes internacionales',
        'Construí RGCAdmin_Utilities y RGCAdminBot para rankedgaming.com (bot de chat y panel administrativo)',
        'Desarrollé listofwallets.com: React web y React Native para iOS/Android/Windows/OSX sobre WordPress REST API',
        'Construí extensiones para Chrome, Firefox y Opera con mensajería nativa y flujos OAuth',
        'Traductor e intérprete oficial inglés <-> español para el Ministerio de Relaciones Exteriores de Venezuela (2016)',
      ],
      tech: ['WordPress', 'Laravel', 'React', 'React Native', 'Electron', 'PHP', 'JavaScript'],
    },
    {
      company: 'Institutos de enseñanza de idiomas',
      role: 'Profesor de inglés e instructor de laboratorio',
      period: '2006 - 2014',
      location: 'Caracas, Venezuela',
      bullets: [
        'Wall Street Institute (2006-2007), Berlitz (2008-2009), Plaza Sésamo (2009-2011)',
        'Alpha Learning (2012), Instituto Losher Ebbinghaus (2013), Oxford Institute (2014)',
        'Docente de todos los niveles e instructor de laboratorios digitales de inglés',
      ],
      tech: ['Inglés C2', 'Pedagogía', 'Comunicación', 'Diseño curricular'],
    },
  ],
  projects: [
    {
      name: 'SinVisto: SaaS omnicanal de asistentes IA',
      description:
        'Plataforma multi-tenant en producción (109 archivos TS/TSX): Fastify 5, BullMQ, Redis con cuotas atómicas en Lua, PostgreSQL + pgvector (RAG híbrido RRF), constructor visual de flujos (@xyflow/react), pool de claves Gemini con rotación y bóveda cifrada AES-GCM (BYOK) para WhatsApp, Instagram, Facebook y Telegram.',
      tech: ['TypeScript', 'Fastify 5', 'Next.js 15', 'Gemini', 'BullMQ / Redis Lua', 'PostgreSQL + pgvector'],
      url: 'https://sinvisto.pages.dev',
      highlight: true,
    },
    {
      name: 'mcp-code-context v7.0.1 (open source)',
      description:
        'Servidor MCP políglota con 53 herramientas AST sobre Tree-sitter WASM (11 lenguajes, sin dependencias nativas). Reduce entre 73%-85% el consumo de tokens en Cursor, Claude y Copilot. 8.078 descargas en NPM en 12 meses.',
      tech: ['TypeScript', 'Node.js', 'Tree-sitter WASM', 'MCP Protocol', 'SQLite'],
      url: 'https://www.npmjs.com/package/mcp-code-context',
      highlight: true,
    },
    {
      name: 'Edge AI Orchestrator',
      description:
        'Plataforma serverless en Cloudflare Workers (114 archivos TS) con Hono, 3 Durable Objects, D1 SQL, Cron triggers y verificación multimodal con Gemini Flash. Incluye detección y envío de webhooks compatibles con n8n/Make/Zapier y Google Apps Script.',
      tech: ['Cloudflare Workers', 'Hono', 'Durable Objects', 'D1 SQL', 'Gemini', 'Webhooks n8n/Make/Zapier'],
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
        'Microservicio Node.js/Express/FFmpeg para renderizar videos verticales 9:16 con voz neural (Edge-TTS), validación Zod, subtítulos dinámicos, cola p-queue (<300 MB RSS) y entrega por WhatsApp vía Evolution API.',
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
        'Aplicación web móvil multimoneda (USD/VES/USDT) para equipos inmobiliarios con base de datos Cloudflare D1 y operación offline-first.',
      tech: ['React PWA', 'Cloudflare Workers', 'D1 SQL', 'Tailwind CSS', 'TypeScript'],
      url: 'https://github.com/achatainga/victory-homes',
    },
    {
      name: 'dt24-home-engine y dt24-product-wizard',
      description:
        'Plugins para WordPress que gestionan catálogo, panel de vendedores e integraciones logísticas del marketplace DeTodo24 (31 repositorios internos dt24-*) con interfaces React 19.',
      tech: ['PHP 8.3 puro', 'WordPress', 'React 19', 'REST API', 'MySQL'],
    },
  ],
  skillGroups: [
    {
      category: 'Backend y edge computing',
      skills: [
        { name: 'Cloudflare Workers / Hono / D1', level: 96 },
        { name: 'PHP 8.3 puro / Laravel / WordPress', level: 96 },
        { name: 'Node.js / TypeScript', level: 94 },
        { name: 'Python / FastAPI', level: 86 },
        { name: 'MySQL / SQLite / MongoDB', level: 90 },
      ],
    },
    {
      category: 'Frontend y móvil',
      skills: [
        { name: 'React 19 / TypeScript', level: 95 },
        { name: 'Tailwind CSS / Framer Motion', level: 94 },
        { name: 'Flutter / Dart', level: 82 },
        { name: 'React Native / Electron', level: 85 },
        { name: 'WebExtensions (Chrome / Firefox)', level: 88 },
      ],
    },
    {
      category: 'IA y sistemas multi-agente',
      skills: [
        { name: 'mcp-code-context v7.0.1 (autor)', level: 99 },
        { name: 'AST con Tree-sitter WASM (53 herramientas)', level: 98 },
        { name: 'Skills de agentes (12 publicadas)', level: 96 },
        { name: 'Gemini API y Workers AI streaming', level: 94 },
        { name: 'Auditoría SRE adversarial (Omni-Maximus)', level: 95 },
      ],
    },
    {
      category: 'Arquitectura y fiabilidad',
      skills: [
        { name: 'Sistemas sin framework (DT24 Core v4.0)', level: 97 },
        { name: 'Concurrencia CAS y bloqueos distribuidos', level: 92 },
        { name: 'Diseño de APIs REST y GraphQL', level: 95 },
        { name: 'Git / pipelines CI/CD', level: 90 },
        { name: 'Accesibilidad WCAG 2.2 AA y Web Vitals', level: 92 },
      ],
    },
  ],
  education: [
    {
      institution: 'Universidad Central de Venezuela (UCV)',
      degree: 'Licenciatura en Computación, Facultad de Ciencias',
      period: '2004 - 2007',
      details: ['Algoritmos y estructuras de datos', 'Ingeniería de software', 'C, C++, Java', 'Matemáticas discretas'],
    },
    {
      institution: 'Liceo Luisa Cáceres de Arismendi',
      degree: 'Bachiller en Ciencias',
      period: '1998 - 2004',
    },
  ],
  languages: [
    { name: 'Inglés', level: 'C2 bilingüe', detail: 'Ex docente en Berlitz, Wall Street Institute y Oxford Institute. Traductor oficial del Ministerio de Relaciones Exteriores.' },
    { name: 'Español', level: 'Nativo', detail: 'C2' },
  ],
}
