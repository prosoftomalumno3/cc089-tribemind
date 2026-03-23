export const demoUser = { id: 'demo-001', email: 'demo@tribemind.ai', role: 'pro' }

export const demoWorkspace = {
  id: 'ws-001',
  name: 'ProSoftom Community',
  plan_type: 'pro',
  integrations: [
    { id: 'int-001', platform: 'discord', channel: '#general', status: 'active', members: 3240 },
    { id: 'int-002', platform: 'slack', channel: '#product-feedback', status: 'active', members: 890 },
  ],
}

export const demoBriefings = [
  {
    id: 'br-001',
    date: '2026-03-23',
    sentiment_score: 78,
    conflicts_flagged: true,
    total_messages: 847,
    active_users: 134,
    summary: `🌅 **Morning Briefing — 23 Mar 2026**

**Resumen general:** Alta actividad en #general y #product-feedback. Se detectó un hilo de 42 mensajes en torno a la nueva funcionalidad de exportación PDF que generó frustración entre usuarios. El tono general de la comunidad es positivo pero con un pico de negatividad localizado.

**🔴 Alertas de conflicto (1):**
- **Hilo #product-feedback** (42 msgs): Varios usuarios reportan que la exportación PDF pierde el formato de tablas. El usuario @dev_carlos fue confrontativo con @maria_ux. Recomendación: intervenir con una respuesta oficial del equipo de producto.

**💚 Destacados positivos:**
- 23 mensajes de agradecimiento por la nueva feature de dashboards interactivos.
- @community_hero compartió un tutorial que recibió 38 reacciones positivas.
- 3 nuevos miembros se presentaron y fueron bienvenidos activamente.

**📊 Feedback de producto extraído:**
- Exportación PDF: formateo de tablas (⚠️ crítico, 12 menciones)
- Dark mode en mobile: solicitado por 8 usuarios
- API rate limiting: 3 quejas sobre lentitud

**❓ FAQs más frecuentes (top 3):**
1. "¿Cuándo se corrige el bug de exportación?" (7 veces)
2. "¿Cómo configuro las notificaciones?" (5 veces)
3. "¿Hay descuento para equipos?" (4 veces)`,
  },
  {
    id: 'br-002',
    date: '2026-03-22',
    sentiment_score: 91,
    conflicts_flagged: false,
    total_messages: 623,
    active_users: 98,
    summary: `🌅 **Morning Briefing — 22 Mar 2026**

**Resumen general:** Día tranquilo y muy positivo. La comunidad celebró el lanzamiento de la v2.4 con entusiasmo generalizado. Sin conflictos detectados.

**💚 Destacados positivos:**
- 45 mensajes celebrando la nueva versión v2.4.
- @founder_alex hizo un AMA que generó 67 interacciones positivas.
- El canal #showcase tuvo 12 proyectos compartidos, récord del mes.

**📊 Feedback de producto extraído:**
- v2.4 bien recibida: velocidad mejorada (18 menciones positivas)
- Solicitud de integración con Notion (6 menciones)
- Widget embeddable solicitado (4 menciones)

**❓ FAQs más frecuentes (top 3):**
1. "¿Cómo actualizo a v2.4?" (9 veces)
2. "¿La API es retrocompatible?" (4 veces)
3. "¿Habrá webinar de novedades?" (3 veces)`,
  },
  {
    id: 'br-003',
    date: '2026-03-21',
    sentiment_score: 65,
    conflicts_flagged: true,
    total_messages: 1102,
    active_users: 178,
    summary: `🌅 **Morning Briefing — 21 Mar 2026**

**Resumen general:** Día de alta actividad. Se detectaron 2 conflictos en #general relacionados con la política de precios del plan Enterprise. El sentimiento general fue mixto.

**🔴 Alertas de conflicto (2):**
- **Hilo de pricing** (28 msgs): Usuarios enterprise cuestionan el aumento de precio del 15%. Tono escalado con @power_user_mk siendo especialmente vocal.
- **Debate moderación** (15 msgs): Desacuerdo sobre las reglas del canal #off-topic.

**💚 Destacados positivos:**
- Hackathon comunitario anunciado: 34 inscripciones en 2 horas.
- 5 bugs reportados de forma constructiva con pasos de reproducción.

**📊 Feedback de producto extraído:**
- Pricing enterprise: preocupaciones de coste (⚠️ alto, 14 menciones)
- Hackathon: interés en API sandbox (9 menciones)
- Onboarding: 4 usuarios nuevos tuvieron dificultades

**❓ FAQs más frecuentes (top 3):**
1. "¿Se mantiene el precio para clientes actuales?" (11 veces)
2. "¿Cómo me inscribo al hackathon?" (8 veces)
3. "¿Hay docs de la API sandbox?" (5 veces)`,
  },
]

export const demoSentimentHistory = [
  { date: '17 Mar', score: 82 },
  { date: '18 Mar', score: 88 },
  { date: '19 Mar', score: 74 },
  { date: '20 Mar', score: 69 },
  { date: '21 Mar', score: 65 },
  { date: '22 Mar', score: 91 },
  { date: '23 Mar', score: 78 },
]

export const demoTopics = [
  { name: 'Product feedback', count: 34, trend: 'up' },
  { name: 'Bug reports', count: 18, trend: 'down' },
  { name: 'Feature requests', count: 27, trend: 'up' },
  { name: 'Pricing questions', count: 15, trend: 'up' },
  { name: 'Onboarding help', count: 11, trend: 'stable' },
  { name: 'Community events', count: 22, trend: 'up' },
]

export const demoStats = {
  totalMessages: '2,572',
  activeUsers: '410',
  avgSentiment: '78/100',
  conflictsResolved: '5/7',
}
