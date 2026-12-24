import { useState } from 'react'
import { CheckCheck, GitBranch, KeyRound, MessageSquare, ShieldCheck, Smartphone, ArrowRight } from 'lucide-react'
import type { Language } from '../types/client.types'

interface SaaSDemoProps {
  lang: Language
  onOpenHireModal: (interest: string, budgetRange?: string) => void
}

export function SaaSDemoSection({ lang, onOpenHireModal }: SaaSDemoProps) {
  const isEs = lang === 'es'
  const [activeScenario, setActiveScenario] = useState(0)

  const scenarios = [
    {
      label: isEs ? 'Cualificación y agenda' : 'Qualification & booking',
      q: isEs
        ? '¿Tienen espacio mañana por la mañana para revisar mi proyecto?'
        : 'Do you have a slot tomorrow morning to review my project?',
      a: isEs
        ? 'Sí, hay disponibilidad a las 10:30 y 15:00. ¿Qué franja prefieres y cuál es tu correo para enviar la confirmación?'
        : 'Yes, slots are open at 10:30 and 15:00. Which one works best and what email should receive the confirmation?',
      trace: 'webhook -> redis-lua-lock -> gemini-pool -> calendar-slot',
    },
    {
      label: isEs ? 'Failover y anti-bucle' : 'Failover & anti-loop',
      q: isEs
        ? '¿Qué pasa si llegan 5 mensajes seguidos o cae una clave de IA?'
        : 'What happens on 5 rapid messages or an API key outage?',
      a: isEs
        ? 'Redis Lua agrupa el turno evitando respuestas duplicadas y el pool rota automáticamente a la siguiente clave Gemini disponible sin perder contexto.'
        : 'Redis Lua locks the turn to prevent duplicate replies while the pool rotates to the next healthy Gemini key without dropping context.',
      trace: 'debounce(lua) -> key-pool-failover -> single-reply',
    },
    {
      label: isEs ? 'Escalado a humano' : 'Human escalation',
      q: isEs
        ? 'Necesito hablar con un ingeniero directamente sobre arquitectura.'
        : 'I need to speak directly with an engineer about architecture.',
      a: isEs
        ? 'Listo: pausé la respuesta automática, envié el resumen vía webhook compatible con n8n/Make/Zapier y notifiqué al equipo.'
        : 'Done: automated replies are paused, a summary payload was dispatched to n8n/Make/Zapier, and the team was notified.',
      trace: 'intent:handoff -> pause-bot -> webhook(n8n/make/zapier)',
    },
  ]

  const current = scenarios[activeScenario]

  return (
    <section id="saas" className="py-20 sm:py-24 bg-studio-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-7">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-studio-accentSoft border border-studio-accentBorder text-studio-accent text-xs font-mono mb-4">
                <MessageSquare size={13} />
                <span>{isEs ? 'SinVisto y Edge AI Orchestrator' : 'SinVisto & Edge AI Orchestrator'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-studio-ink tracking-tight mb-4">
                {isEs
                  ? 'Arquitectura de agentes conversacionales para producción'
                  : 'Production conversational agent architecture'}
              </h2>

              <p className="text-sm sm:text-base text-studio-body leading-relaxed">
                {isEs
                  ? 'Diseño e implemento orquestadores omnicanal sobre WhatsApp, Web e Instagram. Priorizan fiabilidad operativa: control de concurrencia, rotación de proveedores de IA y escalado limpio a humanos.'
                  : 'I design and operate omnichannel orchestrators across WhatsApp, Web, and Instagram. Built for operational reliability: concurrency control, AI provider failover, and clean human handoff.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-studio-card border border-studio-border p-4 space-y-1.5">
                <Smartphone size={16} className="text-studio-accent" />
                <h3 className="text-sm font-semibold text-studio-ink">
                  {isEs ? 'WhatsApp, Web e Instagram' : 'WhatsApp, Web & Instagram'}
                </h3>
                <p className="text-xs text-studio-muted leading-relaxed">
                  {isEs ? 'Entrada unificada con historial persistente y multi-tenant.' : 'Unified ingestion with persistent history and multi-tenant isolation.'}
                </p>
              </div>

              <div className="rounded-xl bg-studio-card border border-studio-border p-4 space-y-1.5">
                <KeyRound size={16} className="text-studio-accent" />
                <h3 className="text-sm font-semibold text-studio-ink">
                  {isEs ? 'Pool de claves Gemini' : 'Gemini key pool'}
                </h3>
                <p className="text-xs text-studio-muted leading-relaxed">
                  {isEs ? 'Rotación y respaldo ante límites de cuota o latencia elevada.' : 'Automatic rotation and fallback on rate limits or latency spikes.'}
                </p>
              </div>

              <div className="rounded-xl bg-studio-card border border-studio-border p-4 space-y-1.5">
                <ShieldCheck size={16} className="text-studio-accent" />
                <h3 className="text-sm font-semibold text-studio-ink">
                  {isEs ? 'Redis Lua anti-bucle' : 'Redis Lua anti-loop'}
                </h3>
                <p className="text-xs text-studio-muted leading-relaxed">
                  {isEs ? 'Bloqueos atómicos por conversación para evitar respuestas duplicadas.' : 'Atomic per-thread locks preventing duplicate or looping replies.'}
                </p>
              </div>

              <div className="rounded-xl bg-studio-card border border-studio-border p-4 space-y-1.5">
                <GitBranch size={16} className="text-studio-accent" />
                <h3 className="text-sm font-semibold text-studio-ink">
                  {isEs ? 'Escalado y webhooks' : 'Handoff & webhooks'}
                </h3>
                <p className="text-xs text-studio-muted leading-relaxed">
                  {isEs ? 'Despacho JSON compatible con n8n, Make y Zapier hacia tu equipo.' : 'JSON webhook dispatch compatible with n8n, Make, and Zapier.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenHireModal('ai_saas', isEs ? 'Arquitectura o retainer a medida' : 'Custom architecture or retainer')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-studio-accent text-white text-sm font-semibold hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent focus-visible:ring-offset-2"
            >
              <span>{isEs ? 'Evaluar arquitectura para tu equipo' : 'Discuss architecture for your team'}</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md rounded-2xl bg-studio-card border border-studio-borderStrong overflow-hidden">
              <div className="bg-studio-surface px-4 py-3 flex items-center justify-between border-b border-studio-border">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-studio-accentSoft border border-studio-accentBorder text-studio-accent flex items-center justify-center">
                    <MessageSquare size={17} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-studio-ink">SinVisto Orchestrator</div>
                    <div className="text-[11px] text-studio-ok flex items-center gap-1.5 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-studio-ok" />
                      <span>{isEs ? 'Simulación de ruteo' : 'Routing simulation'}</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-studio-muted px-2 py-0.5 rounded bg-studio-card border border-studio-border">
                  n8n / Make / API
                </span>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label={isEs ? 'Escenarios de prueba' : 'Test scenarios'}>
                  {scenarios.map((sc, idx) => (
                    <button
                      key={sc.label}
                      type="button"
                      aria-pressed={activeScenario === idx}
                      onClick={() => setActiveScenario(idx)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent ${
                        activeScenario === idx
                          ? 'bg-studio-accent text-white border-studio-accent'
                          : 'bg-studio-surface text-studio-body border-studio-border hover:border-studio-borderStrong hover:text-studio-ink'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl bg-studio-bg border border-studio-border p-4 space-y-3 min-h-[220px] flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-studio-accentSoft border border-studio-accentBorder text-studio-ink rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-xs max-w-[88%] leading-relaxed">
                        <p>{current.q}</p>
                        <div className="text-[10px] text-studio-muted mt-1 flex items-center justify-end gap-1 font-mono">
                          <span>10:42</span>
                          <CheckCheck size={12} className="text-studio-accent" />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <div className="bg-studio-card border border-studio-borderStrong text-studio-ink rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs max-w-[92%] leading-relaxed">
                        <p>{current.a}</p>
                        <div className="text-[10px] text-studio-muted mt-1 font-mono">10:42</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-studio-border font-mono text-[10px] text-studio-muted truncate">
                    {isEs ? 'Ruta:' : 'Trace:'} <span className="text-studio-ink font-semibold">{current.trace}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
