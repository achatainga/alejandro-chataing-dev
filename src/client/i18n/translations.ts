export type Language = 'en' | 'es'

interface ServiceCopy {
  badge: string; title: string; rate: string; desc: string
  f1: string; f2: string; f3: string; cta: string
}

export interface TranslationDictionary {
  nav: {
    services: string; skills: string; videos: string; sandboxes: string
    saas: string; blog: string; hireMe: string; downloadCV: string
    admin: string; languageToggle: string
  }
  hero: {
    statusBadge: string; rateTag: string; titleLead: string; titleGradient: string
    titleTail: string; bio: string; ctaHire: string; ctaExploreSkills: string
    ctaDownloadCV: string; experienceYears: string; mcpDownloads: string; contextReduction: string
  }
  services: {
    tag: string; title: string; subtitle: string
    hourlyContract: ServiceCopy; saasAgent: ServiceCopy; mcpArchitecture: ServiceCopy
  }
  skills: {
    tag: string; title: string; subtitle: string; filterAll: string
    filterMCP: string; filterSRE: string; filterCoding: string; filterMeta: string
    installBtn: string; copied: string; downloadRaw: string
  }
  videos: { tag: string; title: string; subtitle: string; filterAll: string; watchOnYouTube: string; addNewVideo: string }
  sandboxes: { tag: string; title: string; subtitle: string; astTab: string; terminalTab: string }
  saas: { tag: string; title: string; subtitle: string; priceTag: string; interactiveSimulator: string }
  blog: { tag: string; title: string; subtitle: string; readArticle: string }
  footer: { role: string; summary: string; rights: string; adminPortal: string }
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    nav: {
      services: 'Work together',
      skills: 'MCP & skills',
      videos: 'Demos',
      sandboxes: 'Sandbox',
      saas: 'AI assistant demo',
      blog: 'Notes',
      hireMe: 'Get in touch',
      downloadCV: 'Download CV',
      admin: 'Admin',
      languageToggle: 'Español',
    },
    hero: {
      statusBadge: 'Open to full-time remote engineering roles',
      rateTag: 'Full-time remote',
      titleLead: 'Senior full-stack systems,',
      titleGradient: 'AST tooling',
      titleTail: '& practical AI automation',
      bio: 'Senior Full-Stack Engineer and AI Systems Lead with 10+ years shipping production software. Author of mcp-code-context v7.0.1 (8,078 NPM downloads in 12 months) and 12 published agent skills. Focused on APIs, React 19, Node.js, PHP 8.3/Laravel, Gemini integrations, and Cloudflare Workers.',
      ctaHire: 'Discuss a role',
      ctaExploreSkills: 'Explore MCP tools',
      ctaDownloadCV: 'Download resume (PDF)',
      experienceYears: '10+ years in production',
      mcpDownloads: '8,078 NPM downloads (12m)',
      contextReduction: '73%-85% fewer tokens',
    },
    services: {
      tag: 'Collaboration',
      title: 'Ways we can work together',
      subtitle: 'Available for full-time remote roles and focused engagements on automation, APIs, and internal tooling.',
      hourlyContract: {
        badge: 'Available',
        title: 'Full-time remote role',
        rate: 'Full-time',
        desc: 'Joining a product or engineering team directly for APIs, automation, Gemini workflows, and full-stack delivery.',
        f1: 'React 19, TypeScript, Tailwind CSS, and accessible UIs',
        f2: 'Cloudflare Workers, Hono, D1 SQL, and Durable Objects',
        f3: 'Pure PHP 8.3, Laravel, and Node.js REST APIs',
        cta: 'Discuss the role',
      },
      saasAgent: {
        badge: 'Consulting',
        title: 'Automation & AI assistants',
        rate: 'Custom scope',
        desc: 'Conversational assistants and backend automations grounded in your docs, CRM, and operational flows.',
        f1: 'WhatsApp (Evolution API), web chat, and Telegram',
        f2: 'Webhooks compatible with n8n, Make, and Zapier',
        f3: 'Gemini intent routing and clean human handoff',
        cta: 'Discuss scope',
      },
      mcpArchitecture: {
        badge: 'Engineering teams',
        title: 'MCP tooling & code audits',
        rate: 'Per project',
        desc: 'Internal Model Context Protocol (MCP) servers, Tree-sitter AST tooling, and reliability reviews for critical repos.',
        f1: 'Custom MCP servers with Stdio and HTTP/SSE transports',
        f2: 'AST-guided context compression (73%-85% savings)',
        f3: 'Security, concurrency, and SQL reviews with evidence',
        cta: 'Request a review',
      },
    },
    skills: {
      tag: 'Open source',
      title: 'Open-source tools & agent skills',
      subtitle: 'Free packages built to reduce token waste and keep AI coding assistants accurate.',
      filterAll: 'All tools (12)',
      filterMCP: 'MCP servers',
      filterSRE: 'Security & reliability',
      filterCoding: 'Code quality',
      filterMeta: 'Workflows',
      installBtn: 'Copy CLI',
      copied: 'Copied',
      downloadRaw: 'Raw SKILL.md',
    },
    videos: {
      tag: 'Demos',
      title: 'System demos & walkthroughs',
      subtitle: 'Architecture walkthroughs, live builds, and developer tooling running in production.',
      filterAll: 'All videos',
      watchOnYouTube: 'Watch on YouTube',
      addNewVideo: 'Add video',
    },
    sandboxes: {
      tag: 'Live sandbox',
      title: 'Interactive AST & CLI sandbox',
      subtitle: 'Try the Tree-sitter AST inspector and interactive command shell directly in your browser.',
      astTab: 'Tree-sitter AST view',
      terminalTab: 'CLI shell',
    },
    saas: {
      tag: 'Interactive demo',
      title: 'Multi-tenant AI assistant simulator',
      subtitle: 'Test conversational flows across real estate, clinic scheduling, and e-commerce support.',
      priceTag: 'Live simulation',
      interactiveSimulator: 'Phone simulator',
    },
    blog: {
      tag: 'Engineering notes',
      title: 'Technical notes & deep dives',
      subtitle: 'Notes on serverless edge systems, AST indexing, and concurrent backend design.',
      readArticle: 'Read article',
    },
    footer: {
      role: 'Senior Full-Stack Engineer & AI Systems Lead',
      summary: 'Shipping APIs, automation workflows, MCP servers, and production web apps from Caracas, Venezuela for remote teams worldwide.',
      rights: 'All rights reserved.',
      adminPortal: 'Admin portal',
    },
  },
  es: {
    nav: {
      services: 'Colaboración',
      skills: 'MCP y skills',
      videos: 'Demos',
      sandboxes: 'Sandbox',
      saas: 'Demo asistente IA',
      blog: 'Notas',
      hireMe: 'Contacto',
      downloadCV: 'Descargar CV',
      admin: 'Admin',
      languageToggle: 'English',
    },
    hero: {
      statusBadge: 'Disponible para roles remotos de tiempo completo',
      rateTag: 'Tiempo completo remoto',
      titleLead: 'Sistemas full-stack,',
      titleGradient: 'herramientas AST',
      titleTail: 'y automatización con IA',
      bio: 'Ingeniero Full-Stack Senior y líder de sistemas de IA con más de 10 años en producción. Autor de mcp-code-context v7.0.1 (8.078 descargas en NPM en 12 meses) y 12 skills publicadas. Enfocado en APIs, React 19, Node.js, PHP 8.3/Laravel, Gemini y Cloudflare Workers.',
      ctaHire: 'Hablemos sobre el rol',
      ctaExploreSkills: 'Ver herramientas MCP',
      ctaDownloadCV: 'Descargar CV (PDF)',
      experienceYears: '10+ años en producción',
      mcpDownloads: '8.078 descargas NPM (12m)',
      contextReduction: '73%-85% menos tokens',
    },
    services: {
      tag: 'Colaboración',
      title: 'Cómo puedo trabajar con tu equipo',
      subtitle: 'Disponible para roles remotos de tiempo completo y proyectos acotados en automatización, APIs y herramientas internas.',
      hourlyContract: {
        badge: 'Disponible',
        title: 'Tiempo completo remoto',
        rate: 'Jornada completa',
        desc: 'Integración directa en equipos de producto o ingeniería para APIs, automatización, Gemini y entrega full-stack.',
        f1: 'React 19, TypeScript, Tailwind CSS e interfaces accesibles',
        f2: 'Cloudflare Workers, Hono, D1 SQL y Durable Objects',
        f3: 'PHP 8.3 puro, Laravel y APIs REST en Node.js',
        cta: 'Hablemos sobre el rol',
      },
      saasAgent: {
        badge: 'Consultoría',
        title: 'Automatización y asistentes IA',
        rate: 'A medida',
        desc: 'Asistentes conversacionales y automatizaciones conectadas a tu documentación, CRM y procesos operativos.',
        f1: 'WhatsApp (Evolution API), chat web y Telegram',
        f2: 'Webhooks compatibles con n8n, Make y Zapier',
        f3: 'Enrutamiento con Gemini y traspaso a humanos',
        cta: 'Consultar alcance',
      },
      mcpArchitecture: {
        badge: 'Equipos técnicos',
        title: 'Herramientas MCP y auditoría',
        rate: 'Por proyecto',
        desc: 'Servidores MCP internos, indexado AST con Tree-sitter y auditorías de fiabilidad para repositorios críticos.',
        f1: 'Servidores MCP con transportes Stdio y HTTP/SSE',
        f2: 'Compresión de contexto guiada por AST (73%-85% menos tokens)',
        f3: 'Auditoría de seguridad, concurrencia y SQL con evidencia',
        cta: 'Solicitar revisión',
      },
    },
    skills: {
      tag: 'Código abierto',
      title: 'Herramientas y skills abiertas',
      subtitle: 'Paquetes gratuitos para reducir consumo de tokens y evitar errores en asistentes de código.',
      filterAll: 'Todas (12)',
      filterMCP: 'Servidores MCP',
      filterSRE: 'Seguridad y fiabilidad',
      filterCoding: 'Calidad de código',
      filterMeta: 'Flujos',
      installBtn: 'Copiar CLI',
      copied: 'Copiado',
      downloadRaw: 'SKILL.md raw',
    },
    videos: {
      tag: 'Demos',
      title: 'Demos y recorridos de sistemas',
      subtitle: 'Recorridos de arquitectura, sesiones en vivo y herramientas operando en producción.',
      filterAll: 'Todos los videos',
      watchOnYouTube: 'Ver en YouTube',
      addNewVideo: 'Agregar video',
    },
    sandboxes: {
      tag: 'Sandbox en vivo',
      title: 'Sandbox interactivo AST y CLI',
      subtitle: 'Prueba el inspector Tree-sitter AST y la terminal de comandos en tu navegador.',
      astTab: 'Vista Tree-sitter AST',
      terminalTab: 'Terminal CLI',
    },
    saas: {
      tag: 'Demo interactiva',
      title: 'Simulador multi-tenant de asistente IA',
      subtitle: 'Prueba flujos reales de inmobiliaria, agenda clínica y soporte de e-commerce.',
      priceTag: 'Simulación en vivo',
      interactiveSimulator: 'Simulador móvil',
    },
    blog: {
      tag: 'Notas técnicas',
      title: 'Artículos y notas de ingeniería',
      subtitle: 'Apuntes sobre cómputo edge, indexado AST y diseño de APIs concurrentes.',
      readArticle: 'Leer artículo',
    },
    footer: {
      role: 'Ingeniero Full-Stack Senior y líder de sistemas de IA',
      summary: 'Construyendo APIs, automatización, servidores MCP y aplicaciones web desde Caracas, Venezuela para equipos remotos globales.',
      rights: 'Todos los derechos reservados.',
      adminPortal: 'Portal admin',
    },
  },
}
