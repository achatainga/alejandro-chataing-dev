import { CheckCircle2, ArrowRight, Briefcase, Bot, Cpu } from 'lucide-react'
import type { Language } from '../types/client.types'
import { SERVICES_DATA_EN, SERVICES_DATA_ES } from '../data/services.data'

interface ServicesCardsProps {
  lang: Language
  onOpenHireModal: (interest: string, budgetRange?: string) => void
}

export function ServicesCards({ lang, onOpenHireModal }: ServicesCardsProps) {
  const isEs = lang === 'es'
  const services = isEs ? SERVICES_DATA_ES : SERVICES_DATA_EN

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'full-time-remote':
        return <Briefcase className="w-5 h-5 text-studio-accent" aria-hidden="true" />
      case 'ai-saas-agent':
        return <Bot className="w-5 h-5 text-studio-ok" aria-hidden="true" />
      default:
        return <Cpu className="w-5 h-5 text-studio-accent" aria-hidden="true" />
    }
  }

  return (
    <section id="services" className="py-16 sm:py-24 border-t border-studio-border scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-studio-ink tracking-tight mb-3">
            {isEs ? 'Cómo puedo trabajar con tu equipo' : 'Ways we can work together'}
          </h2>
          <p className="text-sm sm:text-base text-studio-body leading-relaxed">
            {isEs
              ? 'Abierto a roles remotos de tiempo completo y colaboraciones acotadas en automatización, APIs y herramientas internas para desarrollo.'
              : 'Available for full-time remote engineering roles as well as scoped engagements around automation, APIs, and internal developer tooling.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service) => {
            const isPrimary = service.id === 'full-time-remote'

            return (
              <article
                key={service.id}
                className={`rounded-xl bg-studio-card border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                  isPrimary
                    ? 'border-studio-accentBorder hover:border-studio-accent'
                    : 'border-studio-border hover:border-studio-borderStrong'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="p-2.5 rounded-lg bg-studio-surface border border-studio-border">
                      {getServiceIcon(service.id)}
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        isPrimary
                          ? 'bg-studio-okSoft text-studio-ok'
                          : 'bg-studio-surface text-studio-muted border border-studio-border'
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-studio-ink mb-1">{service.title}</h3>
                  <p className="text-xs text-studio-muted mb-5">{service.subtitle}</p>

                  <div className="pb-5 mb-5 border-b border-studio-border">
                    <span className="text-2xl font-semibold text-studio-ink tracking-tight">
                      {service.price}
                    </span>
                    {service.period && (
                      <span className="text-xs text-studio-muted ml-1.5">{service.period}</span>
                    )}
                  </div>

                  <p className="text-sm text-studio-body leading-relaxed mb-5">{service.description}</p>

                  <ul className="space-y-2.5 mb-7">
                    {service.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-studio-body">
                        <CheckCircle2 size={15} className="text-studio-ok shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenHireModal(service.serviceInterest, service.price)}
                  className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
                    isPrimary
                      ? 'bg-studio-accent text-white hover:opacity-90'
                      : 'bg-studio-surface text-studio-ink border border-studio-border hover:border-studio-borderStrong'
                  }`}
                >
                  <span>{service.ctaText}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
