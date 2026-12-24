# PRODUCT.md: Alejandro Chataing Avila Portfolio

## Identity & Purpose
Bilingual (EN/ES) engineering portfolio, interactive CV, technical blog, video showcase, and lead-capture platform for **Alejandro Chataing Avila**, Senior Full-Stack Engineer & AI Systems Lead (`Caracas, Venezuela`, 100% Remote Global; native Spanish, C2 English).

- **Live Portfolio:** https://alejandro-chataing.pages.dev
- **Primary Contact:** `chataing.alejandro@gmail.com`
- **Secondary / Admin Contact:** `a.chataing.a@gmail.com`
- **Phone / WhatsApp:** `+58 424-166.88.76`
- **Profiles:** `github.com/achatainga` · `linkedin.com/in/alejandro-chataing-81798a106` · `npmjs.com/package/mcp-code-context`

## Documented Flagship Products & Systems
All project claims must reflect verified shipped software:

1. **SinVisto: Omnichannel AI Assistant SaaS** (`https://sinvisto.pages.dev`)
   - Multi-tenant production SaaS (109 TS/TSX files): Fastify 5, Next.js 15, BullMQ, Redis Lua atomic quota guards, PostgreSQL + pgvector hybrid RRF RAG, `@xyflow/react` visual flow builder, Gemini API key rotation pool, and AES-GCM BYOK vault across WhatsApp, Instagram, Facebook, and Telegram.
2. **mcp-code-context v7.0.1** (`https://www.npmjs.com/package/mcp-code-context`)
   - Open-source polyglot AST MCP server with 53 Tree-sitter WASM tools across 11 languages and zero native deps. Reduces LLM context tokens by 73%-85% in Cursor, Claude, and Copilot (8,078 NPM downloads over 12 months).
3. **Edge AI Orchestrator**
   - Serverless Cloudflare Workers platform (114 TS files) with Hono, 3 Durable Objects, D1 SQL, Cron triggers, multimodal Gemini Flash verification, and webhook dispatch compatible with n8n, Make, Zapier, and Google Apps Script.
4. **Detodo24.com** (`dt24-home-engine`, `dt24-product-wizard`)
   - Multi-vendor e-commerce platform (31 internal repositories): Pure PHP 8.3 WordPress plugins with React 19 Admin UIs, Laravel REST API, MySQL CAS atomic locks, and Flutter mobile sync.
5. **Additional Shipped Systems**
   - **Bedrock CLI** (PHP 8.3, Symfony Console, Docker, Auto-SSL, SSH streaming DB migrations).
   - **Edge AI Video Engine** (Node.js, Express, FFmpeg, `edge-tts`, `p-queue` <300 MB RSS, Evolution API).
   - **SettleFlow Core** (Cloudflare Workers, Neon PostgreSQL 16, USD/VES Kardex, Zod, remote MCP).
   - **Victory Homes PWA** (React PWA, Cloudflare Workers, D1 SQL, USD/VES/USDT).

## Application Architecture (`alejandro-chataing-dev`)
- **Frontend:** React 19, Vite 6, TypeScript 5.7, Tailwind CSS 3.4, Framer Motion, Marked, Lucide React.
- **Backend / Edge:** Hono 4.7 on Cloudflare Workers with D1 SQL (`migrations/0001_initial_schema.sql`).
- **Core Capabilities:** Bilingual CV & 2-page A4 print sheet (`PrintCV`), Edge Blog CRUD, Video Showcase CRUD, Social Links manager, AI Chat lead capture & D1 Admin Console.
