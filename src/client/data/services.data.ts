import type { ServicePackage } from '../types/client.types'

export const SERVICES_DATA_EN: ServicePackage[] = [
  {
    id: 'full-time-remote',
    title: 'Full-time remote role',
    subtitle: 'Joining a product or engineering team directly',
    badge: 'Available',
    price: 'Full-time',
    description:
      'Contributing daily as a Senior Full-Stack Engineer or AI Systems Lead across REST APIs, automation workflows, Gemini integrations, and production web applications.',
    highlights: [
      'React 19, TypeScript, Tailwind CSS, and accessible UI engineering',
      'APIs and backends in Node.js, PHP 8.3, Laravel, and Cloudflare Workers',
      'Automation pipelines and webhooks compatible with n8n, Make, and Zapier',
      'SQL modeling, query tuning, and reliable production deployments',
      'Bilingual English (C2) and Spanish async communication',
    ],
    ctaText: 'Discuss the role',
    serviceInterest: 'staff_lead',
  },
  {
    id: 'ai-saas-agent',
    title: 'Automation & AI assistants',
    subtitle: 'Gemini flows, WhatsApp, web chat, and webhooks',
    badge: 'Consulting',
    price: 'Custom scope',
    description:
      'Focused engagements to design and ship conversational assistants and backend automations grounded in your team documents, CRM, and operational workflows.',
    highlights: [
      'WhatsApp (Evolution API), web widget, and Telegram integrations',
      'Gemini API flows with structured outputs and human handoff',
      'Webhook orchestration compatible with n8n, Make, and Zapier',
      'Serverless deployment on Cloudflare Workers and D1 SQL',
      'Clear documentation and handoff to your internal team',
    ],
    ctaText: 'Discuss scope',
    serviceInterest: 'ai_saas',
  },
  {
    id: 'custom-mcp-architecture',
    title: 'MCP tooling & code audits',
    subtitle: 'AST indexing, internal dev tools, and reliability reviews',
    badge: 'Engineering teams',
    price: 'Per project',
    description:
      'Building internal Model Context Protocol (MCP) servers and reviewing critical APIs or repositories to cut LLM context overhead and tighten production reliability.',
    highlights: [
      'Custom MCP tools connected to internal APIs and repositories',
      'Tree-sitter AST indexing to reduce context tokens by 73%-85%',
      'Security, concurrency, and SQL performance audits with evidence',
      'Zero-leak credential handling and CI verification guardrails',
      'Practical onboarding sessions for your developers',
    ],
    ctaText: 'Request a review',
    serviceInterest: 'custom_mcp',
  },
]

export const SERVICES_DATA_ES: ServicePackage[] = [
  {
    id: 'full-time-remote',
    title: 'Tiempo completo remoto',
    subtitle: 'Integración directa en equipos de producto o ingeniería',
    badge: 'Disponible',
    price: 'Jornada completa',
    description:
      'Aporte diario como Senior Full-Stack Engineer o líder técnico en APIs REST, automatización, integraciones con Gemini y aplicaciones web en producción.',
    highlights: [
      'React 19, TypeScript, Tailwind CSS e interfaces accesibles',
      'APIs y servicios backend en Node.js, PHP 8.3, Laravel y Cloudflare Workers',
      'Flujos y webhooks compatibles con n8n, Make y Zapier',
      'Modelado SQL, optimización de consultas y despliegues confiables',
      'Comunicación asíncrona bilingüe en español e inglés C2',
    ],
    ctaText: 'Hablemos sobre el rol',
    serviceInterest: 'staff_lead',
  },
  {
    id: 'ai-saas-agent',
    title: 'Automatización y asistentes IA',
    subtitle: 'Flujos con Gemini, WhatsApp, chat web y webhooks',
    badge: 'Consultoría',
    price: 'A medida',
    description:
      'Colaboraciones concretas para diseñar y desplegar asistentes conversacionales y automatizaciones conectadas a tu documentación, CRM y procesos internos.',
    highlights: [
      'Integración con WhatsApp (Evolution API), web y Telegram',
      'Flujos con Gemini API, salidas estructuradas y traspaso a humanos',
      'Detección y envío de webhooks compatibles con n8n, Make y Zapier',
      'Despliegue serverless en Cloudflare Workers y D1 SQL',
      'Documentación clara y transferencia al equipo interno',
    ],
    ctaText: 'Consultar alcance',
    serviceInterest: 'ai_saas',
  },
  {
    id: 'custom-mcp-architecture',
    title: 'Herramientas MCP y auditoría',
    subtitle: 'Indexado AST, utilidades internas y revisión de fiabilidad',
    badge: 'Equipos técnicos',
    price: 'Por proyecto',
    description:
      'Construcción de servidores Model Context Protocol (MCP) internos y auditorías de APIs o repositorios para reducir consumo de tokens y fortalecer la estabilidad.',
    highlights: [
      'Herramientas MCP adaptadas a tus APIs y repositorios internos',
      'Indexado AST con Tree-sitter para ahorrar entre 73% y 85% de tokens',
      'Auditorías de seguridad, concurrencia y rendimiento SQL con evidencia',
      'Manejo seguro de credenciales y controles automáticos en CI',
      'Sesiones prácticas de adopción para tu equipo de desarrollo',
    ],
    ctaText: 'Solicitar revisión',
    serviceInterest: 'custom_mcp',
  },
]
