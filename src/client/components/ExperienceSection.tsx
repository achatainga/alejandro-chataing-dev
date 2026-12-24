import { GraduationCap, Languages, ExternalLink, MapPin } from 'lucide-react'
import type { Language } from '../types/client.types'
import { cvEnglish } from '../data/cv.en'
import { cvSpanish } from '../data/cv.es'

interface ExperienceSectionProps {
  lang: Language
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const isEs = lang === 'es'
  const cv = isEs ? cvSpanish : cvEnglish

  const engineeringExp = cv.experience.filter((e) => !e.period.includes('2006'))
  const teachingBg = cv.experience.find((e) => e.period.includes('2006'))

  return (
    <section id="experience" className="py-16 sm:py-24 border-t border-studio-border scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-studio-ink tracking-tight mb-3">
            {isEs ? '10+ años construyendo software en producción' : '10+ years shipping production software'}
          </h2>
          <p className="text-sm sm:text-base text-studio-body leading-relaxed">
            {isEs
              ? 'Historial en e-commerce multi-vendedor, APIs distribuidas, automatización e ingeniería asistida por IA en equipos remotos.'
              : 'Reverse-chronological record across multi-vendor e-commerce, distributed APIs, automation, and AI engineering for remote teams.'}
          </p>
        </div>

        {/* Career timeline */}
        <div className="space-y-4 mb-10">
          {engineeringExp.map((job) => (
            <article
              key={`${job.company}-${job.period}`}
              className="rounded-xl bg-studio-card border border-studio-border hover:border-studio-borderStrong transition-colors p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3.5">
                <div>
                  <h3 className="text-lg font-semibold text-studio-ink inline-flex items-center gap-2">
                    <span>{job.company}</span>
                    {job.url && (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-studio-muted hover:text-studio-accent transition-colors"
                        aria-label={`${isEs ? 'Visitar' : 'Visit'} ${job.company}`}
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </h3>
                  <p className="text-sm font-medium text-studio-accent mt-0.5">{job.role}</p>
                </div>
                <div className="text-xs font-mono tabular-nums text-studio-muted sm:text-right shrink-0">
                  <div>{job.period}</div>
                  <div className="inline-flex items-center gap-1 mt-0.5 font-sans">
                    <MapPin size={11} aria-hidden="true" />
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>

              <ul className="list-disc pl-4 space-y-1.5 mb-5 text-sm text-studio-body leading-relaxed max-w-[72ch] marker:text-studio-muted">
                {job.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-studio-border">
                {job.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded text-xs font-mono text-studio-body bg-studio-surface border border-studio-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Education & languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl bg-studio-card border border-studio-border p-6">
            <h3 className="text-sm font-semibold text-studio-ink mb-4 flex items-center gap-2">
              <GraduationCap size={16} className="text-studio-accent" aria-hidden="true" />
              <span>{isEs ? 'Educación' : 'Education'}</span>
            </h3>
            <div className="space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.institution}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-studio-ink">{edu.institution}</span>
                    <span className="text-xs font-mono tabular-nums text-studio-muted shrink-0">{edu.period}</span>
                  </div>
                  <p className="text-xs text-studio-body mt-0.5">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-studio-card border border-studio-border p-6">
            <h3 className="text-sm font-semibold text-studio-ink mb-4 flex items-center gap-2">
              <Languages size={16} className="text-studio-accent" aria-hidden="true" />
              <span>{isEs ? 'Idiomas y docencia previa' : 'Languages & prior teaching'}</span>
            </h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {cv.languages.map((l) => (
                <span
                  key={l.name}
                  className="px-3 py-1 rounded-md bg-studio-surface border border-studio-border text-xs text-studio-ink font-medium"
                >
                  {l.name}: <span className="text-studio-body font-normal">{l.level}</span>
                </span>
              ))}
            </div>
            {teachingBg && (
              <p className="text-xs text-studio-body leading-relaxed">
                {isEs
                  ? 'Docencia y comunicación (2006-2014): profesor de inglés e instructor de laboratorios digitales en Berlitz, Wall Street Institute y Oxford Institute. Intérprete oficial inglés-español para el Ministerio de Relaciones Exteriores (2016).'
                  : 'Teaching and communication (2006-2014): English instructor and digital lab lead at Berlitz, Wall Street Institute, and Oxford Institute. Official EN/ES interpreter for the Ministry of Foreign Affairs (2016).'}
              </p>
            )}
          </div>
        </div>

        {/* 2x2 grouped stack pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cv.skillGroups.map((group) => (
            <div key={group.category} className="rounded-xl bg-studio-surface border border-studio-border p-5">
              <h3 className="text-xs font-semibold text-studio-ink mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((s) => (
                  <span
                    key={s.name}
                    className="px-2.5 py-1 rounded-md text-xs text-studio-body bg-studio-card border border-studio-border"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
