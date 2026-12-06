// Registro del service worker y control de actualizaciones de la PWA.
//
// Problema que resuelve: la app instalada en el celular se "reanuda" desde segundo plano en vez de
// recargarse, así que nunca buscaba versiones nuevas. Aquí:
//   1. se busca una actualización cada vez que la app vuelve a primer plano (y cada 30 min);
//   2. cuando hay versión nueva, el juego decide cuándo aplicarla (nunca a mitad de una partida).
import { registerSW } from 'virtual:pwa-register'

const CHECK_EVERY = 30 * 60 * 1000

let updateSW = null
let ready = false
const listeners = []

export function setupPwa() {
  updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      ready = true
      listeners.forEach((cb) => cb())
    },
    onRegisteredSW(_url, registration) {
      if (!registration) return
      const check = () => {
        if (navigator.onLine) registration.update().catch(() => {})
      }
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check()
      })
      setInterval(check, CHECK_EVERY)
    },
  })
}

/** Llama a `cb` cuando haya una versión nueva lista (al instante si ya lo está). */
export function onUpdateReady(cb) {
  listeners.push(cb)
  if (ready) cb()
}

let applying = false

/** Activa la versión nueva y recarga la página cuando el service worker nuevo toma el control. */
export function applyUpdate() {
  if (applying || !updateSW) return
  applying = true
  // updateSW(true) activa el SW nuevo, pero no siempre recarga: lo hacemos nosotros al tomar el control
  navigator.serviceWorker?.addEventListener('controllerchange', () => window.location.reload(), { once: true })
  updateSW(true)
}
