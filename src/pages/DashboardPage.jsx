import { Link } from 'react-router-dom'
import { demoStats, demoBriefings, demoSentimentHistory, demoTopics } from '../lib/demoData'

export default function DashboardPage() {
  const latestBriefing = demoBriefings[0]
  const sentimentColor = latestBriefing.sentiment_score >= 80 ? 'text-success' : latestBriefing.sentiment_score >= 60 ? 'text-warning' : 'text-danger'
  const sentimentBg = latestBriefing.sentiment_score >= 80 ? 'bg-success' : latestBriefing.sentiment_score >= 60 ? 'bg-warning' : 'bg-danger'
  
  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1><p className="text-sm text-text-secondary mt-1">Salud de tu comunidad en un vistazo</p></div><Link to="/briefing" className="btn-primary text-sm">🌅 Ver Briefing de Hoy</Link></div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '💬', label: 'Mensajes (7d)', value: demoStats.totalMessages },
          { icon: '👥', label: 'Usuarios activos', value: demoStats.activeUsers },
          { icon: '🧠', label: 'Sentimiento medio', value: demoStats.avgSentiment },
          { icon: '🚨', label: 'Conflictos resueltos', value: demoStats.conflictsResolved, change: '↑' },
        ].map((s, i) => (
          <div key={i} className="glass glass-hover p-5"><div className="flex items-start justify-between mb-3"><span className="text-2xl">{s.icon}</span>{s.change && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success">{s.change}</span>}</div><p className="text-2xl font-bold text-text-primary">{s.value}</p><p className="text-xs text-text-secondary mt-1">{s.label}</p></div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Sentiment Chart */}
        <div className="lg:col-span-2 glass p-6">
          <h2 className="text-sm font-semibold text-text-primary mb-4">📈 Sentimiento comunitario (7 días)</h2>
          <div className="flex items-end gap-3 h-[140px]">
            {demoSentimentHistory.map((d, i) => {
              const h = (d.score / 100) * 120
              const barColor = d.score >= 80 ? 'bg-success' : d.score >= 60 ? 'bg-warning' : 'bg-danger'
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[0.6rem] font-semibold text-text-muted">{d.score}</span>
                  <div className={`w-full rounded-t-lg ${barColor} transition-all duration-500`} style={{ height: `${h}px`, opacity: 0.8 }} />
                  <span className="text-[0.6rem] text-text-muted">{d.date}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Alert Panel */}
        <div className="glass p-6">
          <h2 className="text-sm font-semibold text-text-primary mb-4">🚨 Alertas activas</h2>
          <div className="space-y-3">
            {latestBriefing.conflicts_flagged ? (
              <>
                <div className="p-3 rounded-xl bg-danger/5 border border-danger/15">
                  <div className="flex items-center gap-2 mb-1"><span className="w-2 h-2 rounded-full bg-danger animate-pulse-glow" /><span className="text-xs font-semibold text-danger">Conflicto detectado</span></div>
                  <p className="text-xs text-text-secondary">Hilo en #product-feedback — 42 mensajes con tono confrontativo.</p>
                  <button className="btn-ghost text-xs text-prosoftom-red-light mt-2 p-0">→ Ver detalle</button>
                </div>
                <div className="p-3 rounded-xl bg-warning/5 border border-warning/15">
                  <div className="flex items-center gap-2 mb-1"><span className="w-2 h-2 rounded-full bg-warning" /><span className="text-xs font-semibold text-warning">Feedback crítico</span></div>
                  <p className="text-xs text-text-secondary">Exportación PDF — reportado por 12 usuarios.</p>
                </div>
              </>
            ) : (
              <div className="empty-state py-6"><div className="empty-state-icon text-2xl">✅</div><div className="text-xs text-text-secondary">Sin alertas activas</div></div>
            )}
          </div>
        </div>
      </div>

      {/* Trending Topics */}
      <div className="glass p-6">
        <h2 className="text-sm font-semibold text-text-primary mb-4">🔥 Temas más discutidos (7 días)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {demoTopics.map((t, i) => (
            <div key={i} className="p-3 rounded-xl bg-surface-primary/50 border border-border-subtle flex items-center justify-between">
              <div><p className="text-sm font-medium text-text-primary">{t.name}</p><p className="text-xs text-text-muted">{t.count} menciones</p></div>
              <span className={`text-xs font-semibold ${t.trend === 'up' ? 'text-prosoftom-red-light' : t.trend === 'down' ? 'text-success' : 'text-text-muted'}`}>{t.trend === 'up' ? '↑' : t.trend === 'down' ? '↓' : '→'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
