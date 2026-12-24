import { Briefcase, GraduationCap, Languages, ExternalLink, MapPin } from 'lucide-react'
import type { Language } from '../types/client.types'
import { cvEnglish } from '../data/cv.en'
import { cvSpanish } from '../data/cv.es'

interface ExperienceSectionProps {
  lang: Language
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const isEs = lang === 'es'
  const cv = isEs ? cvSpanish : cvEnglish

  // Separate engineering career entries from compact teaching background (2006–2014)
  const engineeringExp = cv.experience.filter((e) => !e.period.includes('2006'))
  const teachingBg = cv.experience.find((e) => e.period.includes('2006'))

  return (
    <section id="experience" className="py-20 relative border-t border-cyber-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-primary/10 border border-cyber-primary/20 text-cyber-primary text-xs font-mono uppercase tracking-wider mb-4">
            <Briefcase size={13} />
            <span>{isEs ? 'Trayectoria Profesional' : 'Experience & Background'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            {isEs ? '10+ Años Construyendo Software en Producción' : '10+ Years Shipping Production Systems'}
          </h2>
          <p className="text-cyber-muted text-sm sm:text-base">
            {isEs
              ? 'Historial cronológico inverso en e-commerce multi-vendedor, APIs distribuidas, automatización e ingeniería asistida por IA.'
              : 'Reverse-chronological track record across multi-vendor e-commerce, distributed APIs, automation, and AI systems.'}
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-6 mb-14">
          {engineeringExp.map((job) => (
            <article
              key={`${job.company}-${job.period}`}
              className="rounded-2xl bg-cyber-card border border-cyber-border hover:border-cyber-primary/35 p-6 sm:p-7 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-bold text-white inline-flex items-center gap-2">
                    <span>{job.company}</span>
                    {job.url && (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyber-muted hover:text-cyber-primary"
                        aria-label={`Visit ${job.company}`}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </h3>
                  <p className="text-sm font-semibold text-cyber-primary mt-0.5">{job.role}</p>
                </div>
                <div className="text-xs font-mono text-cyber-muted sm:text-right shrink-0">
                  <div>{job.period}</div>
                  <div className="inline-flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-cyber-accent" />
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2 mb-4 text-xs sm:text-sm text-cyber-muted leading-relaxed">
                {job.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyber-primary shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-cyber-border/60">
                {job.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded text-[11px] font-mono text-cyber-text bg-cyber-bg border border-cyber-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Education, Languages & Core Stack Pills (Zero Progress Bars) */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-2xl bg-cyber-surface border border-cyber-border p-6">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyber-primary mb-4 flex items-center gap-2">
              <GraduationCap size={15} />
              <span>{isEs ? 'Educación' : 'Education'}</span>
            </h3>
            <div className="space-y-4">
              {cv.education.map((edu) => (
                <div key={edu.institution}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-white">{edu.institution}</span>
                    <span className="text-[11px] font-mono text-cyber-muted shrink-0">{edu.period}</span>
                  </div>
                  <p className="text-xs text-cyber-muted mt-0.5">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-cyber-surface border border-cyber-border p-6">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyber-primary mb-4 flex items-center gap-2">
              <Languages size={15} />
              <span>{isEs ? 'Idiomas & Background' : 'Languages & Background'}</span>
            </h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {cv.languages.map((l) => (
                <span
                  key={l.name}
                  className="px-3 py-1 rounded-lg bg-cyber-card border border-cyber-border text-xs text-white font-semibold"
                >
                  {l.name} <span className="text-cyber-primary font-mono font-normal">· {l.level}</span>
                </span>
              ))}
            </div>
            {teachingBg && (
              <p className="text-xs text-cyber-muted leading-relaxed">
                {isEs
                  ? 'Background de comunicación (2006–2014): Docente de inglés e instructor de laboratorios digitales en Berlitz, Wall Street Institute y Oxford Institute; intérprete oficial inglés–español para el Ministerio de Relaciones Exteriores (2016).'
                  : 'Communication background (2006–2014): English teacher & digital lab instructor at Berlitz, Wall Street Institute, and Oxford Institute; official EN↔ES interpreter for the Ministry of Foreign Affairs (2016).'}
              </p>
            )}
          </div>
        </div>

        {/* Clean Categorized Stack Pills (Zero Percentages) */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cv.skillGroups.map((group) => (
            <div key={group.category} className="rounded-xl bg-cyber-card/70 border border-cyber-border p-5">
              <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyber-accent mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((s) => (
                  <span
                    key={s.name}
                    className="px-2.5 py-1 rounded-md text-[11px] text-cyber-text bg-cyber-bg border border-cyber-border"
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
