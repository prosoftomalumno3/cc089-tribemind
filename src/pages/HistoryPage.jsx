import { demoBriefings } from '../lib/demoData'
export default function HistoryPage() {
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Historial</h1><p className="text-sm text-text-secondary mt-1">Todos los briefings generados</p></div>
      <div className="space-y-4">{demoBriefings.map((b) => {
        const sentimentBadge = b.sentiment_score >= 80 ? 'badge-active' : b.sentiment_score >= 60 ? 'badge-warning' : 'badge-danger'
        const sentimentLabel = b.sentiment_score >= 80 ? 'Positivo' : b.sentiment_score >= 60 ? 'Mixto' : 'Negativo'
        return (
        <div key={b.id} className="glass p-6">
          <div className="flex items-center justify-between mb-3"><div><h3 className="text-sm font-bold text-text-primary">📅 Briefing — {b.date}</h3><div className="flex items-center gap-2 mt-1"><span className={`badge ${sentimentBadge} text-xs`}>Sentimiento: {b.sentiment_score}/100 ({sentimentLabel})</span>{b.conflicts_flagged && <span className="badge badge-danger text-xs">⚠️ Conflictos</span>}<span className="text-xs text-text-muted">{b.total_messages} msgs · {b.active_users} usuarios</span></div></div><button onClick={() => navigator.clipboard.writeText(b.summary)} className="btn-secondary text-xs">📋 Copiar</button></div>
          <div className="p-4 rounded-xl bg-white/5 border border-border-subtle"><p className="text-xs text-text-primary whitespace-pre-line line-clamp-6">{b.summary}</p></div>
        </div>
      )})}</div>
    </div>
  )
}
