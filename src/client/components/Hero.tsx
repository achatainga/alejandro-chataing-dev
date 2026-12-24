import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, FileText, Youtube, Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import type { Language } from '../types/client.types'

interface HeroProps {
  lang: Language
  onOpenHireModal: (interest?: string) => void
  onOpenCVModal?: () => void
  onOpenAdmin?: () => void
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent focus-visible:ring-offset-2 focus-visible:ring-offset-studio-bg'

export function Hero({ lang, onOpenHireModal, onOpenCVModal, onOpenAdmin }: HeroProps) {
  const isEs = lang === 'es'
  const [clickCount, setClickCount] = useState(0)

  const handlePortraitClick = () => {
    const next = clickCount + 1
    setClickCount(next)
    if (next >= 3) {
      setClickCount(0)
      onOpenAdmin?.()
    }
  }

  const metrics = [
    {
      value: '10+',
      label: isEs ? 'Años en producción' : 'Years in production',
    },
    {
      value: '8,078',
      label: isEs ? 'Descargas NPM (12m)' : 'NPM downloads (12m)',
    },
    {
      value: '13',
      label: isEs ? 'Paquetes en NPM' : 'Packages on NPM',
    },
    {
      value: 'C2',
      label: isEs ? 'Inglés bilingüe' : 'Bilingual English',
    },
  ]

  return (
    <section className="relative pt-24 pb-16 md:pt-28 md:pb-20 bg-studio-bg border-b border-studio-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start lg:items-center">
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-8 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-studio-okSoft border border-studio-ok/20 text-xs font-medium text-studio-ok mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-studio-ok shrink-0" aria-hidden="true" />
              <span>
                {isEs
                  ? 'Disponible para tiempo completo remoto y consultoría'
                  : 'Open to full-time remote roles and advisory'}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.03em] text-studio-ink leading-[1.08] mb-3">
              Alejandro Chataing Avila
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-studio-accent leading-snug mb-4">
              {isEs
                ? 'Senior Full-Stack Engineer & AI Systems Lead. Automatización, APIs y Gemini.'
                : 'Senior Full-Stack Engineer & AI Systems Lead. Automation, APIs and Gemini.'}
            </p>

            <p className="text-[15px] sm:text-base text-studio-body leading-relaxed max-w-2xl mb-6">
              {isEs
                ? 'Construyo aplicaciones web, APIs REST y sistemas de automatización con IA en producción. Creador de SinVisto, Edge AI Orchestrator y mcp-code-context v7.0.1.'
                : 'I build web applications, REST APIs and production AI automation systems. Creator of SinVisto, Edge AI Orchestrator and mcp-code-context v7.0.1.'}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-studio-body mb-7">
              <a
                href="mailto:chataing.alejandro@gmail.com"
                className={`inline-flex items-center gap-1.5 hover:text-studio-accent transition-colors rounded ${focusRing}`}
              >
                <Mail size={14} className="text-studio-muted shrink-0" aria-hidden="true" />
                <span>chataing.alejandro@gmail.com</span>
              </a>
              <a
                href="mailto:a.chataing.a@gmail.com"
                className={`inline-flex items-center gap-1.5 hover:text-studio-accent transition-colors rounded ${focusRing}`}
              >
                <Mail size={14} className="text-studio-muted shrink-0" aria-hidden="true" />
                <span>a.chataing.a@gmail.com</span>
              </a>
              <a
                href="https://wa.me/584241668876"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 hover:text-studio-ok transition-colors rounded ${focusRing}`}
              >
                <Phone size={14} className="text-studio-muted shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+58 424-166.88.76</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-studio-muted">
                <MapPin size={14} className="shrink-0" aria-hidden="true" />
                <span>{isEs ? 'Caracas, Venezuela (100% remoto)' : 'Caracas, Venezuela (100% remote)'}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-7">
              <a
                href="/cv/Alejandro_Chataing_CV.pdf"
                download="Alejandro_Chataing_CV.pdf"
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-studio-accent text-white font-medium text-sm hover:bg-studio-accentHover transition-colors ${focusRing}`}
              >
                <Download size={16} aria-hidden="true" />
                <span>{isEs ? 'Descargar CV (PDF)' : 'Download CV (PDF)'}</span>
              </a>

              <a
                href="#demo"
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-studio-card border border-studio-borderStrong text-studio-ink font-medium text-sm hover:border-studio-accent hover:text-studio-accent transition-colors ${focusRing}`}
              >
                <span>{isEs ? 'Probar demo de automatización' : 'Try automation demo'}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>

              {onOpenCVModal && (
                <button
                  type="button"
                  onClick={onOpenCVModal}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-studio-body hover:text-studio-ink underline underline-offset-4 decoration-studio-borderStrong hover:decoration-studio-accent rounded transition-colors ${focusRing}`}
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>{isEs ? 'Vista previa CV' : 'Preview CV'}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.linkedin.com/in/alejandro-chataing-81798a106/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-studio-card border border-studio-border text-xs font-medium text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
              >
                <Linkedin size={14} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/achatainga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-studio-card border border-studio-border text-xs font-medium text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://youtube.com/@alejandrochataing"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-studio-card border border-studio-border text-xs font-medium text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
              >
                <Youtube size={14} aria-hidden="true" />
                <span>YouTube</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenHireModal('general_inquiry')}
                className={`ml-1 text-xs font-medium text-studio-accent hover:text-studio-accentHover underline underline-offset-4 decoration-studio-accentBorder rounded px-1 py-1 transition-colors ${focusRing}`}
              >
                {isEs ? 'Enviar mensaje directo' : 'Send a direct message'}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.92, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-4 w-full max-w-[320px] sm:max-w-[360px] lg:max-w-none mx-auto lg:mx-0"
          >
            <div
              onClick={handlePortraitClick}
              className="rounded-2xl border border-studio-border bg-studio-card p-2 shadow-sm overflow-hidden"
            >
              <img
                src="/AlejandroChataing.png"
                alt={isEs ? 'Retrato de Alejandro Chataing Avila' : 'Portrait of Alejandro Chataing Avila'}
                width={360}
                height={360}
                className="w-full aspect-square object-cover object-top rounded-xl bg-studio-surface"
              />
              <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-[11px] font-mono text-studio-muted">
                <span>github.com/achatainga</span>
                <span>UTC-4</span>
              </div>
            </div>
          </motion.div>
        </div>

        <dl className="mt-12 pt-8 border-t border-studio-border grid grid-cols-2 md:grid-cols-4 gap-y-6 md:divide-x md:divide-studio-border">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={idx === 0 ? 'md:pr-6' : 'md:px-6 last:md:pr-0'}
            >
              <dt className="text-xs text-studio-muted">{metric.label}</dt>
              <dd className="mt-1 font-mono text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-studio-ink tabular-nums">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
