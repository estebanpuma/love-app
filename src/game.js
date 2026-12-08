import {
  ME,
  CELEBRITIES,
  ROUNDS,
  RANDOM_ROUNDS,
  MAX_REJECTIONS,
  MUSIC_GENRES,
  FINAL_TITLE,
  FINAL_LINES,
  FINAL_NOTE,
  SIGN_REACTIONS,
  SIGN_REACTION_FALLBACK,
  GRID_INTRO,
  REJECTION_MESSAGES,
  LOADING_LINES,
  FORM_LIMITS,
  HEIGHT_REACTIONS,
  NAME_REACTION,
  APP_NAME,
} from './data/gameData.js'
import { PHOTO_CREDITS } from './data/credits.js'
import { buildProfile, zodiac } from './utils/profile.js'
import { onUpdateReady, applyUpdate } from './pwa.js'
import { validateName, validateBirth, validateHeight } from './utils/validation.js'

const FORM_STEPS = 4 // nombre, fecha, estatura, género

const byId = (id) => CELEBRITIES.find((c) => c.id === id)

const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Celdas de la cuadrícula 3x3 alrededor del centro (fila, columna). El centro (2,2) es para ME.
const RING = [
  [1, 1], [1, 2], [1, 3],
  [2, 1],         [2, 3],
  [3, 1], [3, 2], [3, 3],
]

const ROUND_COUNT = ROUNDS.length // 4

/** Duelos de esta partida: aleatorios (sin repetir famosos) o los fijos de ROUNDS. */
const makeRounds = () => {
  if (!RANDOM_ROUNDS) return ROUNDS
  const ids = shuffle(CELEBRITIES.map((c) => c.id)).slice(0, ROUND_COUNT * 2)
  return Array.from({ length: ROUND_COUNT }, (_, i) => [ids[i * 2], ids[i * 2 + 1]])
}

const LINE_DELAY = 650 // ms entre líneas de "calculando"

const initialState = () => ({
  screen: 'form', // form | loading | rounds | grid | final
  form: { name: '', birth: '', height: FORM_LIMITS.defaultHeight, genre: '' },
  birthParts: { d: '', m: '', y: '' }, // selects de día / mes / año → form.birth ('YYYY-MM-DD')
  formStep: 0, // 0 nombre · 1 fecha · 2 estatura · 3 género
  formError: '',
  loadingLines: [],
  loadingProgress: 0,
  rounds: [], // [[id, id], ...] de esta partida
  roundIndex: 0,
  picked: null, // id elegido en la ronda actual (para la animación)
  choices: [],
  gridCelebs: [],
  rejections: 0,
  rejectedIds: [],
  message: '',
  messageKey: 0,
})

export default () => ({
  ...initialState(),

  me: ME,
  appName: APP_NAME,
  credits: PHOTO_CREDITS,
  genres: MUSIC_GENRES,
  totalRounds: ROUND_COUNT,
  maxRejections: MAX_REJECTIONS,
  formSteps: FORM_STEPS,
  limits: FORM_LIMITS,
  months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  /** Años posibles según FORM_LIMITS, del más reciente al más antiguo. */
  years: (() => {
    const now = new Date().getFullYear()
    const from = now - FORM_LIMITS.minAge
    return Array.from({ length: FORM_LIMITS.maxAge - FORM_LIMITS.minAge + 1 }, (_, i) => from - i)
  })(),
  hearts: Array.from({ length: 24 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 4,
    duration: 4 + Math.random() * 4,
    size: 14 + Math.random() * 22,
    emoji: ['💘', '💖', '❤️', '💕', '✨'][i % 5],
  })),
  timers: [],
  updatePending: false, // hay una versión nueva de la app esperando

  init() {
    onUpdateReady(() => {
      this.updatePending = true
      this.applyUpdateIfIdle()
    })
  },
  /** Aplica la actualización solo en la portada sin nada escrito: nunca corta una partida. */
  applyUpdateIfIdle() {
    if (this.updatePending && this.screen === 'form' && this.formStep === 0 && !this.form.name.trim()) {
      applyUpdate()
    }
  },

  // ---------- formulario por pasos ----------
  get formProgress() {
    return Math.round((this.formStep / FORM_STEPS) * 100)
  },
  get nameReaction() {
    return validateName(this.form.name) ? '' : NAME_REACTION(this.form.name.trim().split(' ')[0])
  },
  /** Días del mes elegido (28–31). Sin año, febrero permite 29. */
  get birthDays() {
    const { m, y } = this.birthParts
    const n = m ? new Date(Number(y) || 2000, Number(m), 0).getDate() : 31
    return Array.from({ length: n }, (_, i) => i + 1)
  },
  updateBirth() {
    this.formError = ''
    const p = this.birthParts
    // si el día ya no existe en el mes elegido (31 de abril…), se ajusta al último día
    if (p.d && Number(p.d) > this.birthDays.length) p.d = String(this.birthDays.length)
    const pad = (n) => String(n).padStart(2, '0')
    this.form.birth = p.d && p.m && p.y ? `${p.y}-${pad(p.m)}-${pad(p.d)}` : ''
  },
  get birthReaction() {
    if (validateBirth(this.form.birth)) return ''
    const { sign } = zodiac(this.form.birth)
    return SIGN_REACTIONS[sign] ?? SIGN_REACTION_FALLBACK(sign)
  },
  get heightReaction() {
    return HEIGHT_REACTIONS.find((r) => Number(this.form.height) <= r.max)?.text ?? ''
  },
  get heightMeters() {
    return (Number(this.form.height) / 100).toFixed(2).replace('.', ',')
  },
  nudgeHeight(delta) {
    const { minHeight, maxHeight } = FORM_LIMITS
    this.form.height = Math.min(maxHeight, Math.max(minHeight, Number(this.form.height) + delta))
  },
  nextStep() {
    const check = [
      () => validateName(this.form.name),
      () => (this.form.birth ? validateBirth(this.form.birth) : 'Elige día, mes y año 🎂'),
      () => validateHeight(this.form.height),
      () => (this.form.genre ? '' : 'Elige un género 🎶'),
    ][this.formStep]
    this.formError = check()
    if (this.formError) return
    if (this.formStep === 0) this.form.name = this.form.name.trim().replace(/\s+/g, ' ')
    if (this.formStep < FORM_STEPS - 1) {
      this.formStep++
      this.focusStep()
    } else {
      this.submitForm()
    }
  },
  prevStep() {
    this.formError = ''
    if (this.formStep > 0) this.formStep--
  },
  chooseGenre(label) {
    this.form.genre = label
    this.formError = ''
    this.later(() => this.nextStep(), 250)
  },
  /** Enfoca el primer campo del paso actual (en la fecha, el select del día). */
  focusStep() {
    this.$nextTick(() => this.$root.querySelector(`[data-step="${this.formStep}"] [data-autofocus]`)?.focus())
  },

  // ---------- derivados ----------
  get profile() {
    return buildProfile(this.form, this.choices.map((id) => byId(id).name))
  },
  get currentPair() {
    return (this.rounds[this.roundIndex] ?? []).map(byId)
  },
  get gridIntro() {
    return GRID_INTRO(this.profile)
  },
  /** El texto de GRID_INTRO partido en trozos para resaltar el nombre con letra manuscrita. */
  get gridIntroParts() {
    const name = this.profile.name
    if (!name) return [{ text: this.gridIntro, hl: false }]
    return this.gridIntro
      .split(name)
      .flatMap((text, i) => (i ? [{ text: name, hl: true }, { text, hl: false }] : [{ text, hl: false }]))
      .filter((p) => p.text)
  },
  finalTitle: FINAL_TITLE,
  get finalLines() {
    return FINAL_LINES(this.profile.name)
  },
  finalNote: FINAL_NOTE,
  get done() {
    return this.rejections >= MAX_REJECTIONS
  },
  /** Tamaño de las filas/columnas: el centro (mi foto) crece con cada rechazo. */
  get gridStyle() {
    const outer = this.done ? 0 : 1
    const center = this.done ? 1 : 1 + this.rejections * 2.2
    const tracks = `minmax(0, ${outer}fr) minmax(0, ${center}fr) minmax(0, ${outer}fr)`
    return {
      gridTemplateColumns: tracks,
      gridTemplateRows: tracks,
      gap: this.done ? '0px' : `${Math.max(2, 8 - this.rejections)}px`,
    }
  },
  cellStyle(i) {
    const [row, col] = RING[i]
    return { gridRow: row, gridColumn: col }
  },

  // ---------- acciones ----------
  later(fn, ms) {
    this.timers.push(setTimeout(fn, ms))
  },

  submitForm() {
    this.rounds = makeRounds()
    this.screen = 'loading'
    const lines = LOADING_LINES(this.profile)
    this.loadingLines = []
    this.loadingProgress = 0
    lines.forEach((line, i) => {
      this.later(() => {
        this.loadingLines.push(line)
        this.loadingProgress = Math.round(((i + 1) / lines.length) * 100)
      }, i * LINE_DELAY + 200)
    })
    this.later(() => (this.screen = 'rounds'), lines.length * LINE_DELAY + 900)
  },

  choose(id) {
    if (this.picked) return
    this.picked = id
    this.later(() => {
      this.choices.push(id)
      this.picked = null
      if (this.roundIndex < this.rounds.length - 1) {
        this.roundIndex++
      } else {
        this.buildGrid()
        this.screen = 'grid'
      }
    }, 450)
  },

  buildGrid() {
    // 8 famosos que no aparecieron en las rondas (si faltaran, se completa con los ya vistos)
    const used = this.rounds.flat()
    const fresh = shuffle(CELEBRITIES.filter((c) => !used.includes(c.id)))
    const seen = shuffle(CELEBRITIES.filter((c) => used.includes(c.id)))
    this.gridCelebs = [...fresh, ...seen].slice(0, 8)
  },

  reject(id) {
    if (this.done) return
    this.rejections++
    if (!this.rejectedIds.includes(id)) this.rejectedIds.push(id)
    this.message = this.done
      ? REJECTION_MESSAGES.at(-1)
      : REJECTION_MESSAGES[(this.rejections - 1) % (REJECTION_MESSAGES.length - 1)]
    this.messageKey++
  },

  pickMe() {
    this.screen = 'final'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  },

  reset() {
    this.timers.forEach(clearTimeout)
    this.timers = []
    Object.assign(this, initialState())
    window.scrollTo({ top: 0 })
    this.applyUpdateIfIdle()
  },
})
