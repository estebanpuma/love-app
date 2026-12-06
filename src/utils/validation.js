// Validaciones del formulario: devuelven '' si todo está bien o el mensaje de error.
import { FORM_LIMITS } from '../data/gameData.js'

const pad = (n) => String(n).padStart(2, '0')
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

/** Edad cumplida a hoy a partir de 'YYYY-MM-DD'. */
export function ageFrom(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const now = new Date()
  let age = now.getFullYear() - y
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age--
  return age
}

/** Fechas límite para el <input type="date"> según las edades permitidas. */
export function birthBounds() {
  const now = new Date()
  const max = new Date(now.getFullYear() - FORM_LIMITS.minAge, now.getMonth(), now.getDate())
  const min = new Date(now.getFullYear() - FORM_LIMITS.maxAge - 1, now.getMonth(), now.getDate() + 1)
  return { min: iso(min), max: iso(max) }
}

export function validateName(value) {
  const v = value.trim().replace(/\s+/g, ' ')
  if (!v) return 'Necesito tu nombre para calcular la magia ✨'
  if (v.length < 2) return 'Un poquito más largo, porfa 🙏'
  if (v.length > 30) return 'Con tu primer nombre basta 😊'
  if (!/^[\p{L}]+(?:[ '’-][\p{L}]+)*$/u.test(v)) return 'Solo letras, sin números ni símbolos 🙃'
  if (!/[aeiouáéíóúüy]/i.test(v) || /(\p{L})\1\1/iu.test(v)) return '¿Seguro? Eso no parece un nombre 🤨'
  return ''
}

export function validateBirth(value) {
  if (!value) return 'Elige tu fecha de nacimiento 🎂'
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!m) return 'Esa fecha no es válida 🤔'
  const [y, mo, d] = m.slice(1).map(Number)
  const date = new Date(y, mo - 1, d)
  // descarta fechas imposibles como 31 de febrero
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) {
    return 'Esa fecha no existe en el calendario 📅'
  }
  if (date > new Date()) return '¿Vienes del futuro? 🛸 Revisa la fecha'
  const age = ageFrom(value)
  if (age < FORM_LIMITS.minAge) return `Este test es solo para mayores de ${FORM_LIMITS.minAge} años 🔞`
  if (age > FORM_LIMITS.maxAge) return 'Mmm, esa fecha no parece real 😅 Revisa el año'
  return ''
}

export function validateHeight(value) {
  const h = Number(value)
  const { minHeight, maxHeight } = FORM_LIMITS
  if (!Number.isFinite(h)) return 'Indica tu estatura 📏'
  if (h < minHeight || h > maxHeight) return `Elige una estatura entre ${minHeight} y ${maxHeight} cm`
  return ''
}
