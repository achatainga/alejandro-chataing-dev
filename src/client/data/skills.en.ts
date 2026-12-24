export interface SkillTranslation {
  version?: string
  badge: string
  summary: string
  features: string[]
}

export const SKILLS_EN_MAP: Record<string, SkillTranslation> = {
  'mcp-code-context': {
    version: 'v7.0.1',
    badge: 'Core open-source',
    summary:
      'Polyglot AST MCP server on NPM (8,078 downloads / 12m). Helps Cursor, Claude, and Copilot navigate large codebases precisely and cut LLM token usage by 73%-85%.',
    features: [
      '53 Tree-sitter WASM AST tools across 11 languages with zero native deps',
      '2-phase surgical writes (diff preview -> confirmation token)',
      'Blast radius analysis and 3-hop call hierarchy with Mermaid export',
      'Lossless CST codemods, SQL AST validator, and circular import detection',
    ],
  },
  'omni-maximus': {
    version: '18.0.0',
    badge: 'Adversarial SRE & AppSec',
    summary:
      'Automated auditing engine that inspects codebases for security vulnerabilities, slow queries, and reliability gaps before shipping.',
    features: [
      'Evidence-first rule: executable proof required before reporting',
      '6 deterministic gates: supply chain, AST, SRE, UI, PoC, and remediation',
      'Concurrency stress checks and injection falsification scripts',
    ],
  },
  'portlock-mcp': {
    badge: 'Socket & port broker',
    summary:
      'Allocates collision-free ephemeral ports and terminates orphan processes causing EADDRINUSE so dev servers start cleanly.',
    features: [
      'Dynamic free-port allocation inside safe ranges (40100-40999)',
      'Automatic orphan process detection and cleanup',
      'Prevents agents from looping on occupied-port errors',
    ],
  },
  'burnguard-mcp': {
    badge: 'Token budget firewall',
    summary:
      'Prevents runaway LLM API spend by blocking accidental reads of huge lockfiles/bundles and alerting on repetitive debugging loops.',
    features: [
      'Blocks oversized reads like lockfiles and minified bundles',
      'Enforces per-session token budget guardrails',
      'Tracks estimated USD and token spend in real time',
    ],
  },
  'loopbreaker-mcp': {
    badge: 'Anti-loop guardrail',
    summary:
      'Detects when an AI assistant repeats the same failed edits, forcing a strategy reset and protecting test files from tampering.',
    features: [
      'Cryptographically locks test files against reward-hacking',
      'Flags circular edits that fail to solve the root cause',
      'Interrupts retry spirals with structured recovery guidance',
    ],
  },
  'secretcloak-mcp': {
    badge: 'Secret vault',
    summary:
      'Masks API keys, tokens, and credentials with synthetic handles so secrets never leak to LLM contexts or Git commits.',
    features: [
      'Replaces real keys with synthetic handles during sessions',
      'Blocks accidental commits of Stripe, AWS, GitHub, or JWT secrets',
      'Keeps credentials out of prompts and logs',
    ],
  },
  'branchbox-mcp': {
    badge: 'Safe DB branching',
    summary:
      'Creates ephemeral database snapshots and blocks destructive DDL migrations so agents test safely without touching real data.',
    features: [
      'Instant copy-on-write branching for SQLite, MySQL, and Postgres',
      'DDL firewall intercepting DROP TABLE and destructive migrations',
      'Atomic rollback on test failure',
    ],
  },
  'pixelguard-mcp': {
    badge: 'Design tokens & WCAG',
    summary:
      'Checks React and Tailwind CSS interfaces for arbitrary off-system values, contrast ratios, and mobile touch targets.',
    features: [
      'Flags arbitrary Tailwind values drifting from design tokens',
      'Automated WCAG color contrast checks',
      'Verifies 44x44px minimum touch target sizing',
    ],
  },
  'tracepulse-mcp': {
    badge: 'React performance',
    summary:
      'Profiles React render lifecycles to catch cascading re-render storms, leaked listeners, and slow frames before production.',
    features: [
      'Early warning on useEffect-driven render loops',
      'Detects uncleaned timers and event listeners',
      'Identifies heavy client-side main-thread stalls',
    ],
  },
  'wiredrift-mcp': {
    badge: 'API contract drift',
    summary:
      'Validates mock payloads and frontend assumptions against backend schemas to prevent silent production breakages.',
    features: [
      'Diffs API responses against test mocks and schemas',
      'Catches renamed fields and incompatible types pre-deploy',
      'Works with Jest, Vitest, and OpenAPI schemas',
    ],
  },
  'hookforge-mcp': {
    badge: 'Webhook replay engine',
    summary:
      'Local sandbox for signing, replaying, and stress-testing Stripe, GitHub, and automation webhooks (compatible with n8n/Make/Zapier).',
    features: [
      'Generates and validates RFC-compliant HMAC signatures',
      'Injects concurrent race events to test idempotency',
      'Local replay without hitting live billing APIs',
    ],
  },
  'polysync-mcp': {
    badge: 'Cross-language type sync',
    summary:
      'Synchronizes data models between backend (PHP/Python) and frontend (TypeScript) via canonical IR types so API contracts stay aligned.',
    features: [
      'Alerts when backend schema changes break frontend types',
      'Maps primitives into canonical IR for cross-language safety',
      'Suited to mixed PHP, Laravel, Node.js, and React stacks',
    ],
  },
}
