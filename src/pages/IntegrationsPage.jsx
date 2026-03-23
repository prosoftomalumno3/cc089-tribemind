import { useState } from 'react'
import { demoWorkspace } from '../lib/demoData'

export default function IntegrationsPage() {
  const [connecting, setConnecting] = useState(null)

  const handleConnect = async (platform) => {
    setConnecting(platform)
    await new Promise(r => setTimeout(r, 2000))
    setConnecting(null)
  }

  const platforms = [
    { id: 'discord', name: 'Discord', icon: '🎮', desc: 'Conecta tu servidor de Discord para monitorizar canales de texto.', color: 'from-[#5865F2]/10 to-[#5865F2]/5', borderColor: 'border-[#5865F2]/20' },
    { id: 'slack', name: 'Slack', icon: '💼', desc: 'Conecta tu workspace de Slack para analizar canales y threads.', color: 'from-[#4A154B]/10 to-[#4A154B]/5', borderColor: 'border-[#4A154B]/20' },
  ]

  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">🔗 Integraciones</h1><p className="text-sm text-text-secondary mt-1">Conecta tu comunidad en 2 clics</p></div>

      {/* Connected Integrations */}
      <div className="glass p-6 mb-6">
        <h2 className="text-sm font-semibold text-text-primary mb-4">✅ Conectadas</h2>
        <div className="space-y-3">
          {demoWorkspace.integrations.map((int) => (
            <div key={int.id} className="p-4 rounded-xl bg-surface-primary/50 border border-border-subtle flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">{int.platform === 'discord' ? '🎮' : '💼'}</span>
                <div>
                  <div className="flex items-center gap-2"><p className="text-sm font-medium text-text-primary capitalize">{int.platform}</p><span className="badge badge-active">Activo</span></div>
                  <p className="text-xs text-text-muted mt-0.5">{int.channel} — {int.members.toLocaleString()} miembros</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn-ghost text-xs">⚙️ Configurar</button>
                <button className="btn-ghost text-xs text-danger">Desconectar</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Platforms */}
      <div className="glass p-6">
        <h2 className="text-sm font-semibold text-text-primary mb-4">➕ Añadir nueva integración</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platforms.map((p) => (
            <div key={p.id} className={`p-5 rounded-xl bg-gradient-to-br ${p.color} border ${p.borderColor}`}>
              <div className="flex items-center gap-3 mb-3"><span className="text-2xl">{p.icon}</span><h3 className="text-base font-bold text-text-primary">{p.name}</h3></div>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">{p.desc}</p>
              <button onClick={() => handleConnect(p.id)} disabled={connecting === p.id} className="btn-primary w-full text-sm disabled:opacity-50">
                {connecting === p.id ? `Conectando ${p.name}...` : `🔗 Conectar ${p.name} (OAuth)`}
              </button>
            </div>
          ))}
        </div>
        <p className="text-[0.65rem] text-text-muted text-center mt-4">TribeMind AI solo lee mensajes para generar resúmenes. No publica ni interactúa en tus canales.</p>
      </div>
    </div>
  )
}
