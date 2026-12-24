import { useMemo, useState } from 'react'
import { ArrowRight, Check, Code2, Copy, RotateCcw, Workflow, AlertTriangle, Info } from 'lucide-react'
import type { Language } from '../types/client.types'
import { AUTOMATION_PRESETS, analyzeCodeSnapshot, parseAutomationMessage, type AutomationPreset } from '../utils/automationParser'

interface InteractiveSandboxesProps {
  lang: Language
  onOpenHireModal: () => void
}

const DEFAULT_CODE_SAMPLE = `import { verifySignature } from './webhook'

export interface SettlementInput {
  tenantId: string
  amountCents: number
}

export async function recordSettlement(input: SettlementInput) {
  try {
    const ok = await verifySignature(input.tenantId)
    return { ok, amountCents: input.amountCents }
  } catch (err) {
    console.log('settlement failed', err)
    return { ok: false, amountCents: 0 }
  }
}`

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent'

export function InteractiveSandboxes({ lang, onOpenHireModal }: InteractiveSandboxesProps) {
  const isEs = lang === 'es'
  const [activeTab, setActiveTab] = useState<'automation' | 'code'>('automation')
  const [preset, setPreset] = useState<AutomationPreset>('reformas')
  const [messageText, setMessageText] = useState<string>(lang === 'es' ? AUTOMATION_PRESETS[0].defaultEs : AUTOMATION_PRESETS[0].defaultEn)
  const [codeText, setCodeText] = useState<string>(DEFAULT_CODE_SAMPLE)
  const [copiedKey, setCopiedKey] = useState<'json' | 'reply' | null>(null)

  const parsed = useMemo(() => parseAutomationMessage(messageText, preset, lang), [messageText, preset, lang])
  const analysis = useMemo(() => analyzeCodeSnapshot(codeText), [codeText])

  const handleSelectPreset = (nextPreset: AutomationPreset) => {
    setPreset(nextPreset)
    const found = AUTOMATION_PRESETS.find((p) => p.id === nextPreset)
    if (found) setMessageText(isEs ? found.defaultEs : found.defaultEn)
  }

  const handleCopy = async (kind: 'json' | 'reply', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(kind)
      setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      setCopiedKey(null)
    }
  }

  const urgencyBadge =
    parsed.urgencyLevel === 'alta'
      ? 'bg-studio-errSoft text-studio-err border-studio-border'
      : parsed.urgencyLevel === 'media'
        ? 'bg-studio-warnSoft text-studio-warn border-studio-border'
        : 'bg-studio-okSoft text-studio-ok border-studio-border'

  return (
    <section id="demo" className="py-20 sm:py-24 bg-studio-surface border-y border-studio-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-studio-accentSoft border border-studio-accentBorder text-studio-accent text-xs font-mono mb-4">
              <Workflow size={13} />
              <span>{isEs ? 'Simulación local con datos de demostración' : 'Local simulation with demo data'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-studio-ink tracking-tight mb-3">
              {isEs ? 'Demostraciones interactivas en vivo' : 'Live interactive demos'}
            </h2>
            <p className="text-sm sm:text-base text-studio-body leading-relaxed">
              {isEs
                ? 'Edita el mensaje o el código y observa cómo cambia cada salida en tiempo real dentro del navegador, sin llamadas a servidores externos.'
                : 'Edit the message or code and watch every output update in real time inside your browser, with zero external server calls.'}
            </p>
          </div>

          <div role="tablist" aria-label={isEs ? 'Selector de demostración' : 'Demo selector'} className="inline-flex p-1 rounded-xl bg-studio-bg border border-studio-border self-start">
            {[
              { id: 'automation' as const, label: isEs ? 'Flujo de automatización' : 'Automation workflow', Icon: Workflow },
              { id: 'code' as const, label: isEs ? 'Analizador de código' : 'Code analyzer', Icon: Code2 },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${focusRing} ${
                  activeTab === id ? 'bg-studio-accent text-white' : 'text-studio-body hover:text-studio-ink hover:bg-studio-card'
                }`}
              >
                <Icon size={14} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-studio-card border border-studio-borderStrong overflow-hidden">
          {activeTab === 'automation' ? (
            <div className="p-5 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label={isEs ? 'Plantillas de ejemplo' : 'Example presets'}>
                  {AUTOMATION_PRESETS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={preset === item.id}
                      onClick={() => handleSelectPreset(item.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${focusRing} ${
                        preset === item.id
                          ? 'bg-studio-accentSoft border-studio-accentBorder text-studio-accent'
                          : 'bg-studio-surface border-studio-border text-studio-body hover:text-studio-ink hover:border-studio-borderStrong'
                      }`}
                    >
                      {isEs ? item.labelEs : item.labelEn}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => handleSelectPreset(preset)} className={`inline-flex items-center gap-1.5 text-xs font-medium text-studio-muted hover:text-studio-ink rounded px-2 py-1 ${focusRing}`}>
                  <RotateCcw size={13} />
                  <span>{isEs ? 'Restablecer ejemplo' : 'Reset sample'}</span>
                </button>
              </div>

              <div>
                <label htmlFor="automation-message-input" className="block text-xs font-semibold text-studio-ink mb-2">
                  {isEs ? 'Mensaje entrante del cliente (editable en vivo)' : 'Inbound customer message (live editable)'}
                </label>
                <textarea
                  id="automation-message-input"
                  rows={3}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className={`w-full rounded-xl bg-studio-bg border border-studio-borderStrong px-4 py-3 text-sm text-studio-ink placeholder:text-studio-muted focus:outline-none ${focusRing}`}
                  placeholder={isEs ? 'Escribe una consulta con servicio, m2, ciudad, presupuesto o correo...' : 'Type an inquiry with service, m2, city, budget, or email...'}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="rounded-xl bg-studio-surface border border-studio-border p-4 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-studio-accent bg-studio-accentSoft border border-studio-accentBorder px-2 py-0.5 rounded">01</span>
                      <h3 className="text-xs font-bold text-studio-ink">Webhook JSON (n8n / Make / API)</h3>
                    </div>
                    <button type="button" onClick={() => handleCopy('json', JSON.stringify(parsed.webhookPayload, null, 2))} className={`text-studio-muted hover:text-studio-ink p-1 rounded ${focusRing}`} aria-label={isEs ? 'Copiar JSON' : 'Copy JSON'}>
                      {copiedKey === 'json' ? <Check size={14} className="text-studio-ok" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <pre className="flex-1 rounded-lg bg-studio-bg border border-studio-border p-3 font-mono text-[11px] text-studio-body overflow-x-auto max-h-64 leading-relaxed">
                    {JSON.stringify(parsed.webhookPayload, null, 2)}
                  </pre>
                </div>

                <div className="rounded-xl bg-studio-surface border border-studio-border p-4 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-studio-accent bg-studio-accentSoft border border-studio-accentBorder px-2 py-0.5 rounded">02</span>
                      <h3 className="text-xs font-bold text-studio-ink">{isEs ? 'Extracción estructurada' : 'Structured extraction'}</h3>
                    </div>
                    <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${urgencyBadge}`}>{parsed.priorityScore}/100</span>
                  </div>
                  <dl className="space-y-2 text-xs flex-1">
                    {parsed.extractedFields.map((field) => (
                      <div key={field.key} className="flex items-start justify-between gap-3 py-1.5 border-b border-studio-border last:border-b-0">
                        <dt className="text-studio-muted shrink-0">{field.label}</dt>
                        <dd className={`text-right font-medium ${field.detected ? 'text-studio-ink' : 'text-studio-muted italic'}`}>{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-xl bg-studio-surface border border-studio-border p-4 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-studio-accent bg-studio-accentSoft border border-studio-accentBorder px-2 py-0.5 rounded">03</span>
                      <h3 className="text-xs font-bold text-studio-ink">{isEs ? 'Fila CRM + WhatsApp' : 'CRM row + WhatsApp'}</h3>
                    </div>
                    <button type="button" onClick={() => handleCopy('reply', parsed.suggestedReply)} className={`text-studio-muted hover:text-studio-ink p-1 rounded ${focusRing}`} aria-label={isEs ? 'Copiar respuesta' : 'Copy reply'}>
                      {copiedKey === 'reply' ? <Check size={14} className="text-studio-ok" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <div className="rounded-lg bg-studio-bg border border-studio-border p-3 text-[11px] space-y-1 font-mono">
                    {Object.entries(parsed.crmRow).map(([key, val]) => (
                      <div key={key} className="flex justify-between gap-2">
                        <span className="text-studio-muted">{key}:</span>
                        <span className="text-studio-ink text-right font-semibold">{val}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg bg-studio-okSoft border border-studio-border p-3 text-xs text-studio-ink leading-relaxed">
                    <div className="text-[10px] font-mono font-semibold text-studio-ok uppercase mb-1">{isEs ? 'Borrador WhatsApp' : 'WhatsApp draft'}</div>
                    <p>{parsed.suggestedReply}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-studio-border">
                <p className="text-xs text-studio-muted">
                  {isEs ? 'Parser determinista local que ilustra el contrato real de ingestión compatible con n8n, Make y APIs propias.' : 'Deterministic local parser illustrating a real ingestion contract compatible with n8n, Make, and custom APIs.'}
                </p>
                <button type="button" onClick={onOpenHireModal} className={`inline-flex items-center gap-1.5 text-xs font-semibold text-studio-accent hover:text-studio-ink transition-colors rounded px-1 py-0.5 ${focusRing}`}>
                  <span>{isEs ? 'Integrar flujo en tu negocio' : 'Deploy this workflow'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-5 sm:p-8 space-y-6">
              <div>
                <label htmlFor="code-analyzer-input" className="block text-xs font-semibold text-studio-ink mb-2">
                  {isEs ? 'Snippet JavaScript / TypeScript (análisis estático local en tiempo real)' : 'JavaScript / TypeScript snippet (real-time local static analysis)'}
                </label>
                <textarea
                  id="code-analyzer-input"
                  rows={8}
                  value={codeText}
                  onChange={(e) => setCodeText(e.target.value)}
                  className={`w-full rounded-xl bg-studio-bg border border-studio-borderStrong p-4 font-mono text-xs text-studio-ink leading-relaxed focus:outline-none ${focusRing}`}
                  spellCheck={false}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { label: isEs ? 'Líneas (activas)' : 'Lines (active)', value: `${analysis.totalLines} (${analysis.nonEmptyLines})` },
                  { label: 'Imports', value: String(analysis.imports.length) },
                  { label: 'Exports', value: String(analysis.exports.length) },
                  { label: isEs ? 'Funciones' : 'Functions', value: String(analysis.functions.length) },
                  { label: isEs ? 'Ahorro est.' : 'Est. savings', value: `${analysis.compressionPct}%` },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-studio-surface border border-studio-border p-3">
                    <div className="text-[11px] text-studio-muted">{stat.label}</div>
                    <div className="text-lg font-bold font-mono text-studio-ink mt-0.5">{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-studio-surface border border-studio-border p-4 space-y-3">
                  <h3 className="text-xs font-bold text-studio-ink">{isEs ? 'Símbolos detectados' : 'Detected symbols'}</h3>
                  <div className="space-y-2 text-xs font-mono">
                    {analysis.functions.length === 0 && analysis.typesAndClasses.length === 0 && (
                      <p className="text-studio-muted font-sans">{isEs ? 'No se encontraron declaraciones de función, clase o tipo.' : 'No function, class, or type declarations found.'}</p>
                    )}
                    {analysis.typesAndClasses.map((item) => (
                      <div key={`${item.kind}-${item.name}-${item.line}`} className="flex items-center justify-between gap-2 bg-studio-bg border border-studio-border rounded-lg px-3 py-2">
                        <span className="text-studio-ink font-semibold">{item.kind} {item.name}</span>
                        <span className="text-studio-muted">L{item.line}</span>
                      </div>
                    ))}
                    {analysis.functions.map((fn) => (
                      <div key={`${fn.name}-${fn.line}`} className="flex items-center justify-between gap-2 bg-studio-bg border border-studio-border rounded-lg px-3 py-2">
                        <span className="text-studio-ink truncate"><span className="text-studio-accent font-semibold">{fn.isAsync ? 'async ' : ''}fn</span> {fn.name}({fn.params})</span>
                        <span className="text-studio-muted shrink-0">L{fn.line}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[11px] text-studio-muted font-mono pt-1">
                    async/await: {analysis.asyncAwaitCount} | try/catch: {analysis.tryCatchCount} | {isEs ? 'tokens aprox' : 'approx tokens'}: {analysis.estimatedRawTokens} -&gt; {analysis.estimatedMapTokens}
                  </div>
                </div>

                <div className="rounded-xl bg-studio-surface border border-studio-border p-4 space-y-3">
                  <h3 className="text-xs font-bold text-studio-ink">{isEs ? 'Alertas estáticas detectadas' : 'Detected static alerts'}</h3>
                  {analysis.diagnostics.length === 0 ? (
                    <div className="rounded-lg bg-studio-okSoft border border-studio-border px-3 py-2.5 text-xs text-studio-ok font-medium">
                      {isEs ? 'Sin alertas estáticas en el fragmento actual.' : 'No static alerts found in the current snippet.'}
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {analysis.diagnostics.map((d, idx) => (
                        <li key={`${d.line}-${idx}`} className={`flex items-center gap-2 rounded-lg border border-studio-border px-3 py-2 text-xs ${d.level === 'warn' ? 'bg-studio-warnSoft text-studio-warn' : 'bg-studio-accentSoft text-studio-accent'}`}>
                          {d.level === 'warn' ? <AlertTriangle size={14} className="shrink-0" /> : <Info size={14} className="shrink-0" />}
                          <span className="font-mono font-semibold shrink-0">L{d.line}</span>
                          <span className="text-studio-ink">{d.message}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="text-[11px] text-studio-muted leading-relaxed">
                    {isEs ? 'Prueba añadir console.log(), un comentario TODO o ": any" en el editor para comprobar la detección en vivo.' : 'Try adding console.log(), a TODO comment, or ": any" in the editor to verify live detection.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
