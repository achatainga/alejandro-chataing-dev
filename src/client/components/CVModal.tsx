import { useEffect } from 'react'
import { X, Printer, Download, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import type { Language } from '../types/client.types'
import { cvEnglish } from '../data/cv.en'
import { cvSpanish } from '../data/cv.es'

interface CVModalProps {
  isOpen: boolean
  onClose: () => void
  lang: Language
}

export function CVModal({ isOpen, onClose, lang }: CVModalProps) {
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isEs = lang === 'es'
  const cv = isEs ? cvSpanish : cvEnglish
  const emailDisplay =
    cv.email.includes('chataing.alejandro@gmail.com') && cv.email.includes('a.chataing.a@gmail.com')
      ? cv.email
      : 'chataing.alejandro@gmail.com / a.chataing.a@gmail.com'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-studio-ink/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
        className="w-full max-w-4xl max-h-[92vh] bg-studio-card border border-studio-borderStrong rounded-2xl p-6 sm:p-10 overflow-y-auto relative text-studio-body"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-studio-border no-print">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/cv/Alejandro_Chataing_CV.pdf"
              download="Alejandro_Chataing_CV.pdf"
              className="px-4 py-2 rounded-lg bg-studio-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent focus-visible:ring-offset-2"
            >
              <Download size={14} />
              <span>{isEs ? 'Descargar PDF directo' : 'Download PDF directly'}</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-lg bg-studio-surface border border-studio-borderStrong text-studio-ink text-xs font-semibold hover:bg-studio-bg transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
            >
              <Printer size={14} className="text-studio-accent" />
              <span>{isEs ? 'Imprimir' : 'Print'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-studio-muted hover:text-studio-ink hover:bg-studio-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
            aria-label={isEs ? 'Cerrar vista de CV' : 'Close CV modal'}
          >
            <X size={20} />
          </button>
        </div>

        <div id="cv-print-area" className="space-y-8 font-sans">
          <div className="border-b border-studio-border pb-6">
            <h1 id="cv-modal-title" className="text-3xl font-bold text-studio-ink tracking-tight mb-1">
              {cv.name}
            </h1>
            <h2 className="text-base font-semibold text-studio-accent mb-4">{cv.title}</h2>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-studio-body">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-studio-accent shrink-0" />
                <span>{cv.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail size={13} className="text-studio-accent shrink-0" />
                <span>{emailDisplay}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={13} className="text-studio-accent shrink-0" />
                <span>{cv.phone}</span>
              </span>
              <a
                href={`https://github.com/${cv.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-studio-accent transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
              >
                <Github size={13} />
                <span>github.com/{cv.github}</span>
              </a>
              <a
                href={`https://linkedin.com/in/${cv.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-studio-accent transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
              >
                <Linkedin size={13} />
                <span>linkedin.com/in/{cv.linkedin}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-studio-accent mb-2">
              {isEs ? 'Resumen profesional' : 'Executive summary'}
            </h3>
            <p className="text-sm text-studio-body leading-relaxed">{cv.summary}</p>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-studio-accent mb-4">
              {isEs ? 'Experiencia profesional' : 'Work experience'}
            </h3>
            <div className="space-y-6">
              {cv.experience.map((exp, idx) => (
                <div key={idx} className="pl-4 border-l-2 border-studio-borderStrong">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-0.5">
                    <h4 className="text-sm font-bold text-studio-ink">{exp.role}</h4>
                    <span className="font-mono text-xs text-studio-muted">{exp.period}</span>
                  </div>
                  <div className="text-xs font-medium text-studio-accent mb-2">
                    {exp.company} | {exp.location}
                  </div>
                  <ul className="space-y-1.5 mb-3">
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="text-xs text-studio-body flex items-start gap-2 leading-relaxed">
                        <span className="text-studio-accent font-mono shrink-0">-</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-studio-body bg-studio-surface border border-studio-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-studio-accent mb-3">
              {isEs ? 'Habilidades técnicas' : 'Core technical competencies'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cv.skillGroups.map((group, gIdx) => (
                <div key={gIdx} className="p-4 rounded-xl bg-studio-surface border border-studio-border">
                  <h4 className="text-xs font-bold text-studio-ink mb-2">{group.category}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded text-[11px] text-studio-ink bg-studio-card border border-studio-border"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-studio-border">
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-studio-accent mb-3">
                {isEs ? 'Educación' : 'Education'}
              </h3>
              {cv.education.map((edu, eIdx) => (
                <div key={eIdx} className="mb-3">
                  <div className="text-xs font-bold text-studio-ink">{edu.institution}</div>
                  <div className="text-xs text-studio-body">{edu.degree}</div>
                  <div className="font-mono text-[11px] text-studio-muted">{edu.period}</div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-studio-accent mb-3">
                {isEs ? 'Idiomas' : 'Languages'}
              </h3>
              {cv.languages.map((l, lIdx) => (
                <div key={lIdx} className="mb-2">
                  <div className="text-xs font-bold text-studio-ink">
                    {l.name} - <span className="text-studio-ok">{l.level}</span>
                  </div>
                  {l.detail && <div className="text-[11px] text-studio-muted">{l.detail}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
