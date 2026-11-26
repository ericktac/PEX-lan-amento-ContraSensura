import { FIREBASE_CONFIG } from '../config/firebase'

// Rastreamento de eventos via REST API do Realtime Database (fetch puro,
// sem SDK — mantém a landing estática e leve). Fire-and-forget: nunca
// bloqueia nem interfere na navegação para a pré-venda.

const DB_URL = (FIREBASE_CONFIG.databaseURL || '').replace(/\/+$/, '')
const EVENTS_PATH = '/landing-stats/events.json'

function isConfigured() {
  return DB_URL.length > 0 && !DB_URL.includes('SEU-PROJETO')
}

// Identificador único por carregamento da página (conta sessões únicas)
function getSessionId() {
  try {
    let id = sessionStorage.getItem('cs_session')
    if (!id) {
      id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : 's-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10)
      sessionStorage.setItem('cs_session', id)
    }
    return id
  } catch {
    return 's-' + Math.random().toString(36).slice(2, 10)
  }
}

function getDeviceInfo() {
  const ua = navigator.userAgent
  const w = window.innerWidth
  const h = window.innerHeight
  const isTablet = /iPad|Tablet/i.test(ua)
  const isMobile = !isTablet && /Android|iPhone|iPod|Mobile/i.test(ua)
  return {
    device: isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop',
    viewport: `${w}x${h}`,
    language: navigator.language || 'unknown',
  }
}

export function trackEvent(type, data = {}) {
  if (!isConfigured() || typeof window === 'undefined') return

  const payload = {
    type,
    timestamp: Date.now(),
    date: new Date().toISOString(),
    session: getSessionId(),
    referrer: document.referrer || 'direct',
    ...getDeviceInfo(),
    ...data,
  }

  try {
    // keepalive: garante que o evento seja enviado mesmo durante o
    // redirecionamento para a pré-venda (unload da página)
    fetch(DB_URL + EVENTS_PATH, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {})
  } catch {
    // silencioso — nunca quebrar a UX por causa de analytics
  }
}
