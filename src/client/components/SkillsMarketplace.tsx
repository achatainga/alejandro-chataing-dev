import { useState } from 'react'
import { Download, Copy, Check, ExternalLink } from 'lucide-react'
import type { Language } from '../types/client.types'
import { SKILLS_CATALOG, type SkillItem } from '../../server/services/skills.data'
import { SKILLS_EN_MAP } from '../data/skills.en'

interface SkillsMarketplaceProps {
  lang: Language
  onSelectSkillForModal?: (skill: SkillItem) => void
}

export function SkillsMarketplace({ lang }: SkillsMarketplaceProps) {
  const isEs = lang === 'es'
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null)

  const categories = [
    { id: 'all', label: isEs ? `Todas (${SKILLS_CATALOG.length})` : `All tools (${SKILLS_CATALOG.length})` },
    { id: 'mcp', label: isEs ? 'Herramientas MCP' : 'MCP tools' },
    { id: 'sre-verification', label: isEs ? 'Seguridad y fiabilidad' : 'Security & reliability' },
    { id: 'coding-standards', label: isEs ? 'Calidad de código' : 'Code quality' },
  ]

  const filteredSkills = selectedCategory === 'all'
    ? SKILLS_CATALOG
    : SKILLS_CATALOG.filter((s) => s.category === selectedCategory)

  const trackDownload = (skillId: string, downloadType: 'npm_cli' | 'copy_prompt') => {
    fetch(`/api/skills/${skillId}/download`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ downloadType }),
    }).catch((err) => {
      console.warn('Skill download telemetry failed:', err)
    })
  }

  const handleCopyCli = async (skill: SkillItem) => {
    try {
      await navigator.clipboard.writeText(skill.installCli)
      setCopiedId(skill.id)
      setTimeout(() => setCopiedId(null), 2000)
      trackDownload(skill.id, 'npm_cli')
    } catch (err) {
      console.warn('Failed to copy install command:', err)
    }
  }

  const handleCopyPrompt = async (skill: SkillItem) => {
    try {
      const res = await fetch(`/api/skills/${skill.id}/raw`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const text = await res.text()
      await navigator.clipboard.writeText(text)
      setCopiedPromptId(skill.id)
      setTimeout(() => setCopiedPromptId(null), 2500)
      trackDownload(skill.id, 'copy_prompt')
    } catch (err) {
      console.warn('Failed to copy skill prompt:', err)
    }
  }

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-studio-border scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold text-studio-ink tracking-tight mb-3">
            {isEs ? 'Herramientas y skills abiertas' : 'Open-source tools & agent skills'}
          </h2>
          <p className="text-sm sm:text-base text-studio-body leading-relaxed">
            {isEs
              ? 'Paquetes y comandos publicados para que asistentes de código (Cursor, Claude, Antigravity) lean repositorios grandes con menos errores y ahorren entre 73% y 85% de tokens.'
              : 'Published packages and workflow skills helping AI coding assistants (Cursor, Claude, Antigravity) navigate large repositories accurately and cut 73%-85% of context tokens.'}
          </p>
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  isActive
                    ? 'bg-studio-accent text-white border-studio-accent'
                    : 'bg-studio-card text-studio-body border-studio-border hover:border-studio-borderStrong hover:text-studio-ink'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Skills cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => {
            const isCopied = copiedId === skill.id
            const isHighlight = skill.highlight
            const tr = !isEs ? SKILLS_EN_MAP[skill.id] : undefined
            const dispVersion = tr?.version || skill.version
            const dispBadge = tr?.badge || skill.badge
            const dispSummary = tr?.summary || skill.summary
            const dispFeatures = tr?.features || skill.features

            return (
              <article
                key={skill.id}
                className={`rounded-xl bg-studio-card border p-6 flex flex-col justify-between transition-colors ${
                  isHighlight
                    ? 'border-studio-accentBorder hover:border-studio-accent'
                    : 'border-studio-border hover:border-studio-borderStrong'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-medium text-studio-accent px-2 py-0.5 rounded bg-studio-accentSoft border border-studio-accentBorder">
                      {dispVersion}
                    </span>
                    <span className="text-xs text-studio-muted px-2 py-0.5 rounded bg-studio-surface border border-studio-border">
                      {dispBadge}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-studio-ink mb-2 flex items-center gap-2">
                    <span>{skill.name}</span>
                    {skill.npmUrl && (
                      <a
                        href={skill.npmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-studio-muted hover:text-studio-accent transition-colors"
                        aria-label={`${skill.name} on NPM`}
                        title="NPM"
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                    {skill.agensiUrl && !skill.npmUrl && (
                      <a
                        href={skill.agensiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-studio-muted hover:text-studio-accent transition-colors"
                        aria-label={`${skill.name} on Agensi.io`}
                        title="Agensi.io"
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm text-studio-body leading-relaxed mb-4">{dispSummary}</p>

                  <ul className="list-disc pl-4 space-y-1 mb-5 text-xs text-studio-muted leading-relaxed marker:text-studio-borderStrong">
                    {dispFeatures.slice(0, 3).map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-studio-border">
                  <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-studio-surface border border-studio-border mb-3 font-mono text-xs">
                    <span className="truncate text-studio-ink">{skill.installCli}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCli(skill)}
                      aria-label={isEs ? `Copiar comando para ${skill.name}` : `Copy install command for ${skill.name}`}
                      className="p-1 rounded hover:bg-studio-card text-studio-accent transition-colors shrink-0"
                    >
                      {isCopied ? (
                        <Check size={14} className="text-studio-ok" aria-hidden="true" />
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs text-studio-muted">
                    <div className="flex items-center gap-3">
                      <a
                        href={`/api/skills/${skill.id}/download-file`}
                        download={`${skill.id}.md`}
                        className="hover:text-studio-accent transition-colors flex items-center gap-1 font-medium"
                      >
                        <Download size={12} aria-hidden="true" />
                        <span>{isEs ? 'Descargar .md' : 'Download .md'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(skill)}
                        className="hover:text-studio-accent transition-colors flex items-center gap-1 font-medium"
                      >
                        {copiedPromptId === skill.id ? (
                          <>
                            <Check size={12} className="text-studio-ok" aria-hidden="true" />
                            <span className="text-studio-ok">{isEs ? 'Copiado' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} aria-hidden="true" />
                            <span>{isEs ? 'Copiar prompt' : 'Copy prompt'}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-studio-muted">
                      {skill.id === 'mcp-code-context'
                        ? `${skill.downloads.toLocaleString(isEs ? 'es-ES' : 'en-US')} NPM/12m`
                        : 'Open source'}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
