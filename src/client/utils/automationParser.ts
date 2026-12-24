export type AutomationPreset = 'reformas' | 'clinica' | 'ecommerce'

export interface AutomationPresetConfig {
  id: AutomationPreset; labelEs: string; labelEn: string
  source: string; channel: string; defaultEs: string; defaultEn: string
}

export const AUTOMATION_PRESETS: AutomationPresetConfig[] = [
  {
    id: 'reformas', labelEs: 'Servicios y Reformas', labelEn: 'Services & Renovations', source: 'web_form', channel: 'WhatsApp',
    defaultEs: 'Hola, quiero reformar mi cocina de 18 m2 en Salamanca, Madrid. Presupuesto aprox 15.000 euros para febrero.',
    defaultEn: 'Hi, I want to renovate my 18 m2 kitchen in Salamanca, Madrid. Approx budget 15,000 EUR for February.',
  },
  {
    id: 'clinica', labelEs: 'Clínica / Consultorio', labelEn: 'Clinic / Practice', source: 'whatsapp_inbound', channel: 'WhatsApp',
    defaultEs: 'Buenas, necesito cita urgente de limpieza dental en Valencia esta semana. Correo paciente@ejemplo.com, +34 612 345 678.',
    defaultEn: 'Hello, I need an urgent dental cleaning appointment in Valencia this week. Email patient@example.com, +34 612 345 678.',
  },
  {
    id: 'ecommerce', labelEs: 'E-commerce', labelEn: 'E-commerce', source: 'store_widget', channel: 'Web + WhatsApp',
    defaultEs: 'Hola, mi pedido #4821 hacia Barcelona llegó dañado. Valor aprox 120 euros, necesito reposición urgente.',
    defaultEn: 'Hi, my order #4821 to Barcelona arrived damaged. Approx value $120, I need an urgent replacement.',
  },
]

export interface AutomationParseResult {
  webhookPayload: Record<string, unknown>
  extractedFields: Array<{ key: string; label: string; value: string; detected: boolean }>
  crmRow: Record<string, string>; priorityScore: number
  urgencyLevel: 'alta' | 'media' | 'normal'; suggestedReply: string
}

const KNOWN_CITIES = ['Salamanca', 'Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Bilbao', 'Málaga', 'Malaga', 'Zaragoza', 'Caracas', 'Miami', 'Bogotá', 'Bogota', 'CDMX', 'Lisboa', 'London', 'New York', 'Austin']
const MONTH_RE = /\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|january|february|march|april|may|june|july|august|september|october|november|december|esta semana|this week|mañana|tomorrow|hoy|today)\b/i
const SERVICE_RULES: Record<AutomationPreset, Array<[RegExp, string, string]>> = {
  reformas: [[/cocina|kitchen/i, 'Reforma de cocina', 'Kitchen renovation'], [/baño|bano|bath/i, 'Reforma de baño', 'Bathroom renovation'], [/integral|piso|vivienda|casa|apartment|full/i, 'Reforma integral', 'Full renovation'], [/pintura|paint|suelo|floor/i, 'Acabados y pintura', 'Flooring and painting']],
  clinica: [[/limpieza|cleaning/i, 'Limpieza dental', 'Dental cleaning'], [/implante|implant/i, 'Implantología', 'Dental implant'], [/ortodoncia|braces|aligner/i, 'Ortodoncia', 'Orthodontics'], [/dermatolog|piel|skin/i, 'Consulta dermatológica', 'Dermatology visit'], [/cita|consulta|revisi[oó]n|appointment|checkup/i, 'Consulta general', 'General appointment']],
  ecommerce: [[/dañad|danad|rot[oa]|damaged|broken/i, 'Incidencia por daño', 'Damaged item claim'], [/devoluci[oó]n|reembolso|refund|return/i, 'Devolución / reembolso', 'Return / refund'], [/env[ií]o|retraso|shipping|delay/i, 'Seguimiento de envío', 'Shipping follow-up'], [/reposici[oó]n|replacement/i, 'Reposición de pedido', 'Order replacement']],
}

export function parseAutomationMessage(input: string, preset: AutomationPreset, lang: 'es' | 'en' = 'es'): AutomationParseResult {
  const isEs = lang === 'es', clean = input.trim(), missing = isEs ? 'No detectado' : 'Not detected'
  const config = AUTOMATION_PRESETS.find((p) => p.id === preset) || AUTOMATION_PRESETS[0]
  const area = clean.match(/(\d+(?:[.,]\d+)?)\s*(?:m2|m²|metros?\s*cuadrados?|sqm)/i)?.[1]
  const areaLabel = area ? `${area} m2` : null
  const budgetSrc = clean.replace(/\d+(?:[.,]\d+)?\s*(?:m2|m²|metros?\s*cuadrados?|sqm)/gi, ' ').replace(/#[A-Z0-9-]+/gi, ' ')
  const budgetHits = budgetSrc.match(/(?:€|\$|EUR|USD)?\s*(?:\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d+)?(?:\s*k(?![a-z]))?)\s*(?:€|\$|euros?|eur|usd|dólares|dolares)?/gi) || []
  const budget = budgetHits.find((r) => /(€|\$|euros?|eur|usd|dólares|dolares|\d\s*k(?![a-z]))/i.test(r))?.trim().replace(/\s+/g, ' ') || null
  const cities = KNOWN_CITIES.filter((c) => clean.toLowerCase().includes(c.toLowerCase()))
  const location = cities.length ? cities.slice(0, 2).join(', ') : null
  const email = clean.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)?.[0] || null
  const phoneSrc = clean.replace(/#[A-Z0-9-]+/gi, ' ').replace(/\d+(?:[.,]\d+)?\s*(?:m2|m²|€|\$|eur|usd|euros?)/gi, ' ')
  const rawPhone = phoneSrc.match(/(?:\+\d{1,3}[\s-]?)?(?:\(?\d{2,4}\)?[\s-]?)?\d{3,4}[\s-]?\d{3,4}/)?.[0]
  const phone = rawPhone && rawPhone.replace(/\D/g, '').length >= 8 ? rawPhone.trim() : null
  const orderId = clean.match(/#([A-Z0-9-]{3,12})/i)?.[0] || null
  const timeframe = clean.match(MONTH_RE)?.[0] || null
  const rule = SERVICE_RULES[preset].find(([re]) => re.test(clean))
  const service = rule ? (isEs ? rule[1] : rule[2]) : null
  const urgencyLevel: 'alta' | 'media' | 'normal' = /urgente|urgent|asap|hoy|today|dañad|danad|damaged/i.test(clean) ? 'alta' : timeframe || budget ? 'media' : 'normal'
  const score = 20 + (service ? 20 : 0) + (budget ? 20 : 0) + (location ? 15 : 0) + (areaLabel || orderId ? 10 : 0) + (email || phone ? 10 : 0) + (urgencyLevel === 'alta' ? 5 : 0)
  const priorityScore = clean ? Math.min(100, score) : 0

  const extractedFields = [
    { key: 'service', label: isEs ? 'Servicio / motivo' : 'Service / intent', value: service || missing, detected: Boolean(service) },
    { key: 'location', label: isEs ? 'Ubicación' : 'Location', value: location || missing, detected: Boolean(location) },
    { key: 'budget', label: isEs ? 'Presupuesto / valor' : 'Budget / value', value: budget || missing, detected: Boolean(budget) },
    { key: 'ref', label: preset === 'ecommerce' ? (isEs ? 'Referencia' : 'Order ref') : (isEs ? 'Superficie' : 'Area'), value: (preset === 'ecommerce' ? orderId : areaLabel) || orderId || areaLabel || missing, detected: Boolean(orderId || areaLabel) },
    { key: 'timeframe', label: isEs ? 'Horizonte' : 'Timeframe', value: timeframe || missing, detected: Boolean(timeframe) },
    { key: 'contact', label: isEs ? 'Contacto detectado' : 'Detected contact', value: [email, phone].filter(Boolean).join(' / ') || missing, detected: Boolean(email || phone) },
  ]
  const urgencyLabel = isEs ? urgencyLevel : (urgencyLevel === 'alta' ? 'high' : urgencyLevel === 'media' ? 'medium' : 'normal')
  const webhookPayload = {
    event: 'inbound.message.received', simulation: true, pipeline: config.id, source: config.source,
    channel: config.channel, compatible_with: ['n8n', 'Make', 'Zapier', 'REST API'], message: clean,
    extracted: { service, location, budget, area_m2: areaLabel, order_id: orderId, timeframe, email, phone, urgency: urgencyLabel, score: priorityScore },
  }
  const nextAction = urgencyLevel === 'alta'
    ? (isEs ? 'Alerta inmediata + escalado humano' : 'Immediate alert + human escalation')
    : priorityScore >= 60 ? (isEs ? 'Agendar llamada y enviar ficha' : 'Book call and send brief') : (isEs ? 'Solicitar datos faltantes por bot' : 'Ask for missing details via bot')
  const crmRow: Record<string, string> = isEs
    ? {
        id: `SIM-${config.id.slice(0, 3).toUpperCase()}-${clean.length + 100}`, pipeline: config.labelEs,
        estado: urgencyLevel === 'alta' ? 'Prioritario' : 'Nuevo',
        ubicacion: location || missing, valor: budget || missing, siguiente_accion: nextAction,
      }
    : {
        id: `SIM-${config.id.slice(0, 3).toUpperCase()}-${clean.length + 100}`, pipeline: config.labelEn,
        status: urgencyLevel === 'alta' ? 'Priority' : 'New',
        location: location || missing, value: budget || missing, next_action: nextAction,
      }
  const parts = [
    service ? (isEs ? `sobre ${service.toLowerCase()}` : `about ${service.toLowerCase()}`) : (isEs ? 'sobre tu consulta' : 'about your request'),
    areaLabel ? `(${areaLabel})` : '', orderId ? (isEs ? `del pedido ${orderId}` : `for order ${orderId}`) : '',
    location ? (isEs ? `en ${location}` : `in ${location}`) : '', budget ? (isEs ? `con valor aprox. de ${budget}` : `with approx. value of ${budget}`) : '',
    timeframe ? (isEs ? `para ${timeframe}` : `for ${timeframe}`) : '',
  ].filter(Boolean).join(' ')
  const suggestedReply = !clean
    ? (isEs ? 'Escribe un mensaje para generar una respuesta contextual.' : 'Type a message to generate a contextual reply.')
    : isEs
      ? `Gracias por escribir. Registramos tu solicitud ${parts}.${email ? ` Enviaremos confirmación a ${email}.` : ' ¿Nos confirmas tu correo o franja preferida?'}${urgencyLevel === 'alta' ? ' Un asesor revisa el caso ahora mismo.' : ''}`
      : `Thanks for reaching out. We logged your request ${parts}.${email ? ` We will send confirmation to ${email}.` : ' Could you share your email or preferred slot?'}${urgencyLevel === 'alta' ? ' A specialist is reviewing this now.' : ''}`
  return { webhookPayload, extractedFields, crmRow, priorityScore, urgencyLevel, suggestedReply }
}

export interface CodeAnalysisResult {
  totalLines: number; nonEmptyLines: number; commentLines: number; bytes: number
  imports: string[]; exports: string[]
  functions: Array<{ name: string; params: string; line: number; isAsync: boolean }>
  typesAndClasses: Array<{ kind: string; name: string; line: number }>
  asyncAwaitCount: number; tryCatchCount: number
  diagnostics: Array<{ line: number; level: 'warn' | 'info'; message: string }>
  estimatedRawTokens: number; estimatedMapTokens: number; compressionPct: number
}

export function analyzeCodeSnapshot(code: string): CodeAnalysisResult {
  const lines = code.split(/\r?\n/), bytes = new TextEncoder().encode(code).length
  const imports: string[] = [], exports: string[] = []
  const functions: CodeAnalysisResult['functions'] = [], typesAndClasses: CodeAnalysisResult['typesAndClasses'] = []
  const diagnostics: CodeAnalysisResult['diagnostics'] = []
  let nonEmptyLines = 0, commentLines = 0

  lines.forEach((rawLine, idx) => {
    const lineNo = idx + 1, t = rawLine.trim()
    if (!t) return
    nonEmptyLines += 1
    if (t.startsWith('//') || t.startsWith('/*') || t.startsWith('*')) commentLines += 1
    const imp = t.match(/from\s+['"]([^'"]+)['"]/) || t.match(/require\(['"]([^'"]+)['"]\)/)
    if (imp) imports.push(imp[1])
    const exp = t.match(/^export\s+(?:default\s+)?(?:async\s+)?(?:function|const|let|class|interface|type)\s+(\w+)/)
    if (exp) exports.push(exp[1])
    const fn = t.match(/(?:export\s+)?(?:async\s+)?function\s+(\w+)\s*\(([^)]*)\)/)
    const arrow = t.match(/(?:export\s+)?(?:const|let)\s+(\w+)\s*=\s*(async\s*)?\(([^)]*)\)\s*(?::\s*[^=]+)?=>/)
    if (fn) functions.push({ name: fn[1], params: fn[2].trim(), line: lineNo, isAsync: /\basync\s+function\b/.test(t) })
    else if (arrow) functions.push({ name: arrow[1], params: arrow[3].trim(), line: lineNo, isAsync: Boolean(arrow[2]) })
    const tp = t.match(/(?:export\s+)?(interface|type|class)\s+(\w+)/)
    if (tp) typesAndClasses.push({ kind: tp[1], name: tp[2], line: lineNo })
    if (/console\.(log|debug)\(/.test(t)) diagnostics.push({ line: lineNo, level: 'warn', message: 'console.log/debug detected' })
    if (/\b(TODO|FIXME|HACK)\b/.test(t)) diagnostics.push({ line: lineNo, level: 'info', message: 'Pending TODO/FIXME marker' })
    if (/:\s*any\b/.test(t)) diagnostics.push({ line: lineNo, level: 'warn', message: 'Explicit any type found' })
    if (/catch\s*(?:\([^)]*\))?\s*\{\s*\}/.test(t)) diagnostics.push({ line: lineNo, level: 'warn', message: 'Empty catch block detected' })
  })

  const compactMap = JSON.stringify({ imports, exports, fns: functions.map((f) => f.name), types: typesAndClasses.map((x) => x.name) })
  const estimatedRawTokens = Math.ceil(bytes / 4)
  const estimatedMapTokens = code.trim() ? Math.max(1, Math.ceil(new TextEncoder().encode(compactMap).length / 4)) : 0
  const compressionPct = estimatedRawTokens > 0 ? Math.max(0, Math.min(95, Math.round((1 - estimatedMapTokens / estimatedRawTokens) * 100))) : 0
  return {
    totalLines: lines.length, nonEmptyLines, commentLines, bytes,
    imports: Array.from(new Set(imports)), exports: Array.from(new Set(exports)),
    functions, typesAndClasses, diagnostics, estimatedRawTokens, estimatedMapTokens, compressionPct,
    asyncAwaitCount: (code.match(/\b(async|await)\b/g) || []).length, tryCatchCount: (code.match(/\btry\s*\{/g) || []).length,
  }
}
