import type { LeadEntityDTO } from '../../../server/dto/lead.dto'

interface AdminLeadsTabProps {
  metrics: { leadsCount: number; downloadsCount: number; sessionsCount: number } | null
  leads: LeadEntityDTO[]
  isEs: boolean
}

export function AdminLeadsTab({ metrics, leads, isEs }: AdminLeadsTabProps) {
  return (
    <div>
      {metrics && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-studio-card border border-studio-border">
            <div className="text-xs text-studio-muted">{isEs ? 'Total Leads Capturados' : 'Total Leads Captured'}</div>
            <div className="font-mono text-2xl font-bold text-studio-accent mt-1">{metrics.leadsCount}</div>
          </div>
          <div className="p-4 rounded-xl bg-studio-card border border-studio-border">
            <div className="text-xs text-studio-muted">{isEs ? 'Sesiones de Chat IA' : 'AI Chat Sessions'}</div>
            <div className="font-mono text-2xl font-bold text-studio-ink mt-1">{metrics.sessionsCount}</div>
          </div>
          <div className="p-4 rounded-xl bg-studio-card border border-studio-border">
            <div className="text-xs text-studio-muted">{isEs ? 'Descargas de Skills' : 'Skill Downloads'}</div>
            <div className="font-mono text-2xl font-bold text-studio-ok mt-1">{metrics.downloadsCount}</div>
          </div>
        </div>
      )}
      <div className="overflow-x-auto border border-studio-border rounded-xl bg-studio-card">
        <table className="w-full text-left text-xs">
          <thead className="bg-studio-surface text-studio-muted font-mono uppercase border-b border-studio-border">
            <tr>
              <th className="p-3">Score</th>
              <th className="p-3">{isEs ? 'Nombre / Empresa' : 'Name / Company'}</th>
              <th className="p-3">{isEs ? 'Interés' : 'Service Interest'}</th>
              <th className="p-3">{isEs ? 'Presupuesto' : 'Budget'}</th>
              <th className="p-3">{isEs ? 'Fecha' : 'Date'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-studio-border">
            {leads.map((l) => (
              <tr key={l.id} className="hover:bg-studio-surface/60 transition-colors">
                <td className="p-3 font-mono font-bold text-studio-accent">{l.leadScore}/100</td>
                <td className="p-3 font-medium text-studio-ink">
                  {l.name} <span className="text-studio-muted">({l.company || 'Direct'})</span>
                  <br />
                  <span className="text-[11px] font-normal text-studio-muted">{l.email}</span>
                </td>
                <td className="p-3 text-studio-body">{l.serviceInterest}</td>
                <td className="p-3 font-mono font-medium text-studio-ok">{l.budgetRange}</td>
                <td className="p-3 text-studio-muted font-mono">{l.createdAt?.slice(0, 10)}</td>
              </tr>
            ))}
            {leads.length === 0 && (
              <tr>
                <td colSpan={5} className="p-6 text-center text-xs text-studio-muted">
                  {isEs ? 'No hay leads registrados todavía.' : 'No leads recorded yet.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
