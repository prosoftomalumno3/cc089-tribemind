import { useState } from 'react'
import { demoBriefings } from '../lib/demoData'

export default function BriefingPage() {
  const [selectedDate, setSelectedDate] = useState(demoBriefings[0].date)
  const [generating, setGenerating] = useState(false)
  const briefing = demoBriefings.find(b => b.date === selectedDate) || demoBriefings[0]
  const sentimentLabel = briefing.sentiment_score >= 80 ? 'Positivo' : briefing.sentiment_score >= 60 ? 'Mixto' : 'Negativo'
  const sentimentBadge = briefing.sentiment_score >= 80 ? 'badge-active' : briefing.sentiment_score >= 60 ? 'badge-warning' : 'badge-danger'

  const handleRegenerate = async () => {
    setGenerating(true)
    await new Promise(r => setTimeout(r, 2500 + Math.random() * 1500))
    setGenerating(false)
  }

  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-bold text-text-primary tracking-tight">🌅 Morning Briefing</h1><p className="text-sm text-text-secondary mt-1">Resumen diario de tu comunidad generado por IA</p></div>
        <div className="flex items-center gap-3">
          <select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="input-field w-auto text-sm">
            {demoBriefings.map(b => <option key={b.id} value={b.date}>{b.date}</option>)}
          </select>
          <button onClick={handleRegenerate} disabled={generating} className="btn-primary text-sm disabled:opacity-50">{generating ? '🧠 Regenerando...' : '🔄 Regenerar'}</button>
        </div>
      </div>

      {generating ? (
        <div className="glass p-8 space-y-4 animate-pulse">
          <div className="flex items-center gap-3 mb-4"><div className="skeleton h-6 w-6 rounded-full" /><div className="skeleton h-5 w-64" /></div>
          <div className="skeleton h-4 w-full" /><div className="skeleton h-4 w-5/6" /><div className="skeleton h-4 w-4/6" />
          <div className="skeleton h-20 w-full rounded-xl mt-4" />
          <div className="skeleton h-4 w-3/4" /><div className="skeleton h-4 w-2/3" />
          <p className="text-sm text-text-muted text-center mt-6 animate-fade-in">🧠 Procesando 847 mensajes con IA... Esto toma unos segundos.</p>
        </div>
      ) : (
        <div className="animate-fade-in-up">
          {/* Briefing Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
            <div className="glass p-4 text-center"><p className="text-xs text-text-muted mb-1">Sentimiento</p><p className="text-xl font-bold text-text-primary">{briefing.sentiment_score}<span className="text-sm text-text-muted">/100</span></p><span className={`badge ${sentimentBadge} mt-1`}>{sentimentLabel}</span></div>
            <div className="glass p-4 text-center"><p className="text-xs text-text-muted mb-1">Mensajes</p><p className="text-xl font-bold text-text-primary">{briefing.total_messages.toLocaleString()}</p><span className="text-xs text-text-secondary">últimas 24h</span></div>
            <div className="glass p-4 text-center"><p className="text-xs text-text-muted mb-1">Usuarios activos</p><p className="text-xl font-bold text-text-primary">{briefing.active_users}</p><span className="text-xs text-text-secondary">participaron</span></div>
            <div className="glass p-4 text-center"><p className="text-xs text-text-muted mb-1">Conflictos</p><p className={`text-xl font-bold ${briefing.conflicts_flagged ? 'text-danger' : 'text-success'}`}>{briefing.conflicts_flagged ? '⚠️ Sí' : '✅ No'}</p><span className="text-xs text-text-secondary">detectados</span></div>
          </div>

          {/* Briefing Content */}
          <div className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2"><span className="text-lg">📝</span><p className="text-sm font-semibold text-text-primary">Briefing completo</p></div>
              <button onClick={() => navigator.clipboard.writeText(briefing.summary)} className="btn-secondary text-xs">📋 Copiar</button>
            </div>
            <div className="p-5 rounded-xl bg-white/5 border border-border-subtle">
              <p className="text-sm text-text-primary whitespace-pre-line leading-relaxed">{briefing.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
