export interface SkillTranslation {
  version?: string
  badge: string
  summary: string
  features: string[]
}

export const SKILLS_EN_MAP: Record<string, SkillTranslation> = {
  'mcp-code-context': {
    version: 'v7.0.1',
    badge: 'Flagship Open-Source',
    summary:
      'Polyglot AST MCP server on NPM (8,078 downloads / 12m). Helps Cursor, Claude, and Copilot navigate large codebases surgically and cut LLM token costs by 73%–85%.',
    features: [
      '53 Tree-sitter WASM AST tools across 11 languages with zero native deps',
      '2-phase surgical writes (diff preview -> confirmation token)',
      'Blast radius analysis & 3-hop call hierarchy with Mermaid export',
      'Lossless CST codemods, SQL AST validator & circular import detection',
    ],
  },
  'omni-maximus': {
    version: '18.0.0',
    badge: 'Adversarial SRE & AppSec',
    summary:
      'Automated adversarial auditing engine that inspects codebases for security vulnerabilities, slow queries, and reliability gaps before shipping.',
    features: [
      'Zero-sycophancy rule: executable evidence required before reporting',
      '6 deterministic gates: Supply Chain, AST, SRE, UI, PoC & Remediation',
      'Concurrency stress checks and injection falsification scripts',
    ],
  },
  'portlock-mcp': {
    version: '1.0.1',
    badge: 'Socket & Port Broker',
    summary:
      'Allocates collision-free ephemeral ports and terminates orphan processes causing EADDRINUSE so dev servers always start cleanly.',
    features: [
      'Dynamic free-port allocation inside safe ranges (40100–40999)',
      'Automatic orphan process detection and cleanup',
      'Prevents agents from looping on occupied-port errors',
    ],
  },
  'burnguard-mcp': {
    version: '1.0.1',
    badge: 'Token Budget Firewall',
    summary:
      'Prevents runaway LLM API spend by blocking accidental reads of huge lockfiles/bundles and alerting on repetitive debugging loops.',
    features: [
      'Blocks oversized reads like lockfiles and minified bundles',
      'Enforces per-session token budget guardrails',
      'Tracks estimated USD and token spend in real time',
    ],
  },
  'loopbreaker-mcp': {
    version: '1.0.1',
    badge: 'Anti-Loop Guardrail',
    summary:
      'Detects when an AI assistant repeats the same failed edits, forcing a strategy reset and protecting test files from tampering.',
    features: [
      'Cryptographically locks test files against reward-hacking',
      'Flags circular edits that fail to solve the root cause',
      'Interrupts death spirals with structured recovery guidance',
    ],
  },
  'secretcloak-mcp': {
    version: '1.0.1',
    badge: 'Zero-Leak Secret Vault',
    summary:
      'Masks API keys, tokens, and credentials with synthetic handles so secrets never leak to LLM contexts or Git commits.',
    features: [
      'Replaces real keys with synthetic handles during sessions',
      'Blocks accidental commits of Stripe, AWS, GitHub, or JWT secrets',
      'Keeps credentials out of prompts and logs',
    ],
  },
  'branchbox-mcp': {
    version: '1.0.1',
    badge: 'Safe DB Branching',
    summary:
      'Creates ephemeral database snapshots and blocks destructive DDL migrations so agents test safely without touching real data.',
    features: [
      'Instant copy-on-write branching for SQLite, MySQL, and Postgres',
      'DDL firewall intercepting DROP TABLE and destructive migrations',
      'Atomic rollback on test failure',
    ],
  },
  'pixelguard-mcp': {
    version: '1.0.1',
    badge: 'Design Tokens & WCAG',
    summary:
      'Lints React & Tailwind CSS UIs for arbitrary off-system values, contrast ratios, and mobile touch targets.',
    features: [
      'Flags arbitrary Tailwind values drifting from design tokens',
      'Automated WCAG color contrast checks',
      'Verifies 44×44px minimum touch target ergonomics',
    ],
  },
  'tracepulse-mcp': {
    version: '1.0.1',
    badge: 'React Performance',
    summary:
      'Profiles React render lifecycles to catch cascading re-render storms, leaked listeners, and slow frames before production.',
    features: [
      'Early warning on useEffect-driven render loops',
      'Detects uncleaned timers and event listeners',
      'Identifies heavy client-side main-thread stalls',
    ],
  },
  'wiredrift-mcp': {
    version: '1.0.1',
    badge: 'API Contract Drift',
    summary:
      'Validates mock payloads and frontend assumptions against canonical backend schemas to prevent silent production breakages.',
    features: [
      'Diffs API responses against test mocks and schemas',
      'Catches renamed fields and incompatible types pre-deploy',
      'Works cleanly with Jest, Vitest, and OpenAPI schemas',
    ],
  },
  'hookforge-mcp': {
    version: '1.0.1',
    badge: 'Webhook Replay Engine',
    summary:
      'Deterministic sandbox for signing, replaying, and stress-testing Stripe, GitHub, and automation webhooks (n8n / Make / Zapier compatible).',
    features: [
      'Generates & validates RFC-compliant HMAC signatures',
      'Injects concurrent race events to test idempotency',
      '100% local replay without hitting live billing APIs',
    ],
  },
  'polysync-mcp': {
    version: '1.0.1',
    badge: 'Cross-Lang Type Sync',
    summary:
      'Synchronizes data models between backend (PHP/Python) and frontend (TypeScript) via canonical IR types so API contracts never drift.',
    features: [
      'Alerts when backend schema changes break frontend types',
      'Maps primitives into canonical IR for cross-language safety',
      'Ideal for mixed PHP, Laravel, Node.js, and React stacks',
    ],
  },
}
