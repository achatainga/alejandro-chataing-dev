# DESIGN.md: Editorial Light Architectural Studio

## Aesthetic Direction
Light architectural studio aesthetic designed for product & engineering teams, service businesses, and automation roles. Warm paper ground, high-contrast charcoal ink, hairline neutral borders, and restrained indigo accent reserved for interactive affordances, active states, and links. No dark-neon cyber styling or decorative glow effects.

## Color Tokens (`studio.*` in `tailwind.config.js`)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `studio.bg` | `#FAFAF9` | Page canvas, input surfaces, scrollbar track |
| `studio.surface` | `#F4F4F2` | Subtle panels, table headers, code/pre blocks, blockquotes |
| `studio.card` | `#FFFFFF` | Cards, forms, modals, elevated containers |
| `studio.border` | `#E5E5E0` | Default hairline borders and dividers |
| `studio.borderStrong` | `#D1D1C7` | Form input borders, scrollbar thumb, strong rules |
| `studio.ink` | `#111827` | Headings, primary titles, strong emphasis |
| `studio.body` | `#334155` | Body copy, labels, table cell values |
| `studio.muted` | `#57534E` | Secondary metadata, timestamps, captions |
| `studio.accent` | `#3730A3` | Primary buttons, links, active states, focus ring |
| `studio.accentHover` | `#312E81` | Hover state for primary buttons and links |
| `studio.accentSoft` | `#EEF2FF` | Tinted chips, highlighted project cards |
| `studio.accentBorder` | `#C7D2FE` | Border pairing for `accentSoft` surfaces |
| `studio.ok` / `studio.okSoft` | `#065F46` / `#ECFDF5` | Published badges, positive metrics |
| `studio.warn` / `studio.warnSoft` | `#92400E` / `#FFFBEB` | Draft badges, caution states |
| `studio.err` / `studio.errSoft` | `#991B1B` / `#FEF2F2` | Destructive hover states, errors |

## Typography
- **Sans:** `'Inter', 'Segoe UI', system-ui, sans-serif`
- **Mono:** `'JetBrains Mono', 'Cascadia Code', ui-monospace, monospace`
- **Editorial Prose (`.blog-content`):** `#111827` headings, `#334155` body (`line-height: 1.75`), `#3730A3` underlined links, `#F4F4F2` code/pre surfaces with `#E5E5E0` border.

## Structural & Anti-Slop Rules
- **No legacy dark tokens:** Zero legacy dark neon tokens, `glow`, or `pulse-subtle` keyframes.
- **No side-tabs:** Do not apply thick `border-left` accent strips on cards or blockquotes. `.blog-content blockquote` uses uniform `1px solid #E5E5E0` on `#F4F4F2` (`padding: 0.9rem 1.2rem; border-radius: 0.5rem`).
- **No rounded `border-b-2`:** Keep bottom rules strictly on unrounded structural headers/dividers.
- **No fake skill bars:** Present technical competencies as clean grouped tags (enforced in `PrintCV.tsx`), never arbitrary percentage meters.
- **Accessibility:**
  - `color-scheme: light` on `html`.
  - Global `:focus-visible` outline (`2px solid #3730A3`, `outline-offset: 2px`).
  - `@media (prefers-reduced-motion: reduce)` disables animations, transitions, and smooth scrolling.
  - Explicit `type="button"` on non-submit buttons, `rel="noopener noreferrer"` on `target="_blank"`, and label/`aria-label` associations on all controls.
- **Print CV:** `PrintCV.tsx` renders a clean 2-page A4 sheet under `@media print` using the exact `studio` hex palette.
- **Modularity:** Keep every TSX component under 300 lines.
