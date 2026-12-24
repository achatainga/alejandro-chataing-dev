import { ArrowUpRight } from 'lucide-react'
import type { Language } from '../types/client.types'
import { cvEnglish } from '../data/cv.en'
import { cvSpanish } from '../data/cv.es'

interface ProjectsShowcaseProps {
  lang: Language
}

export function ProjectsShowcase({ lang }: ProjectsShowcaseProps) {
  const isEs = lang === 'es'
  const cv = isEs ? cvSpanish : cvEnglish

  const featured = cv.projects.filter((p) => p.highlight)
  const secondary = cv.projects.filter((p) => !p.highlight)

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-studio-border scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-studio-ink tracking-tight mb-3">
            {isEs ? 'Proyectos en producción' : 'Production systems & open-source tools'}
          </h2>
          <p className="text-sm sm:text-base text-studio-body leading-relaxed">
            {isEs
              ? 'Plataformas, servidores MCP y herramientas de ingeniería diseñadas para resolver problemas concretos de operación, APIs y automatización.'
              : 'Platforms, MCP servers, and engineering tools built to solve concrete problems across APIs, automation, and developer workflows.'}
          </p>
        </div>

        {/* Primary featured band: 3 horizontal editorial rows */}
        <div className="space-y-4 mb-10">
          {featured.map((project, index) => (
            <article
              key={project.name}
              className="rounded-xl bg-studio-card border border-studio-border hover:border-studio-borderStrong transition-colors p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-studio-accent bg-studio-accentSoft border border-studio-accentBorder px-2 py-0.5 rounded">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-studio-muted hover:text-studio-accent transition-colors"
                    >
                      <span>{isEs ? 'Ver enlace' : 'Open link'}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-semibold text-studio-ink tracking-tight mb-2.5">
                  {project.name}
                </h3>
                <p className="text-sm text-studio-body leading-relaxed max-w-[68ch]">
                  {project.description}
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-studio-border lg:pl-7 pt-4 lg:pt-0 border-t lg:border-t-0 border-studio-border">
                <div className="text-xs font-medium text-studio-muted mb-2.5">
                  {isEs ? 'Stack principal' : 'Core stack'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-studio-body bg-studio-surface border border-studio-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Secondary compact 2-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {secondary.map((project) => (
            <article
              key={project.name}
              className="rounded-xl bg-studio-card border border-studio-border hover:border-studio-borderStrong transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-base font-semibold text-studio-ink tracking-tight">
                    {project.name}
                  </h3>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${isEs ? 'Abrir' : 'Open'} ${project.name}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-studio-muted hover:text-studio-accent transition-colors shrink-0 pt-0.5"
                    >
                      <span>{isEs ? 'Repo' : 'Link'}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="text-sm text-studio-body leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-3.5 border-t border-studio-border flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded text-xs font-mono text-studio-muted bg-studio-surface border border-studio-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
