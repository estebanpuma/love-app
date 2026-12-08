// =====================================================================
//  CONFIGURACIÓN DEL JUEGO: edita aquí fotos, rondas y textos.
// =====================================================================
//
//  FOTOS
//  - Van en public/img/ y se referencian como './img/archivo.webp'
//    (ruta relativa, funciona en local y en GitHub Pages).
//  - Para optimizar una foto nueva: ponla en assets-src/img/, agrégala en
//    scripts/optimize-images.py y ejecuta `npm run images`.
//    (O simplemente copia cualquier jpg/png/webp a public/img/ y cambia la ruta aquí).

/** Nombre de la app (logo de arriba). */
export const APP_NAME = 'Match Perfecto 💘'

/** Tu foto: la "respuesta correcta" del juego. */
export const ME = {
  name: 'Esteban',
  img: './img/me.webp',
}

/** Todos los famosos disponibles. El `id` se usa en ROUNDS. */
export const CELEBRITIES = [
  { id: 'harry', name: 'Harry Styles', img: './img/harry-styles.webp' },
  { id: 'badbunny', name: 'Bad Bunny', img: './img/bad-bunny.webp' },
  { id: 'henry', name: 'Henry Cavill', img: './img/henry-cavill.webp' },
  { id: 'timothee', name: 'Timothée Chalamet', img: './img/timothee-chalamet.webp' },
  { id: 'pedro', name: 'Pedro Pascal', img: './img/pedro-pascal.webp' },
  { id: 'maluma', name: 'Maluma', img: './img/maluma.webp' },
  { id: 'gosling', name: 'Ryan Gosling', img: './img/ryan-gosling.webp' },
  { id: 'zayn', name: 'Zayn Malik', img: './img/zayn-malik.webp' },
  { id: 'evans', name: 'Chris Evans', img: './img/chris-evans.webp' },
  { id: 'hemsworth', name: 'Chris Hemsworth', img: './img/chris-hemsworth.webp' },
  { id: 'mbj', name: 'Michael B. Jordan', img: './img/michael-b-jordan.webp' },
  { id: 'reynolds', name: 'Ryan Reynolds', img: './img/ryan-reynolds.webp' },
  { id: 'hardy', name: 'Tom Hardy', img: './img/tom-hardy.webp' },
  { id: 'holland', name: 'Tom Holland', img: './img/tom-holland.webp' },
  // Fotos de Wikimedia Commons (autores y licencias en CREDITS.md)
  { id: 'momoa', name: 'Jason Momoa', img: './img/jason-momoa.webp' },
  { id: 'efron', name: 'Zac Efron', img: './img/zac-efron.webp' },
  { id: 'elordi', name: 'Jacob Elordi', img: './img/jacob-elordi.webp' },
  { id: 'butler', name: 'Austin Butler', img: './img/austin-butler.webp' },
  { id: 'mendes', name: 'Shawn Mendes', img: './img/shawn-mendes.webp' },
  { id: 'keanu', name: 'Keanu Reeves', img: './img/keanu-reeves.webp' },
  { id: 'rauw', name: 'Rauw Alejandro', img: './img/rauw-alejandro.webp' },
  { id: 'yatra', name: 'Sebastián Yatra', img: './img/sebastian-yatra.webp' },
  { id: 'luna', name: 'Diego Luna', img: './img/diego-luna.webp' },
  { id: 'elba', name: 'Idris Elba', img: './img/idris-elba.webp' },
  { id: 'mescal', name: 'Paul Mescal', img: './img/paul-mescal.webp' },
  { id: 'turizo', name: 'Manuel Turizo', img: './img/manuel-turizo.webp' },
  { id: 'pitt', name: 'Brad Pitt', img: './img/brad-pitt.webp' },
  { id: 'isaac', name: 'Oscar Isaac', img: './img/oscar-isaac.webp' },
]

/**
 * true  = cada partida arma 4 duelos al azar con famosos distintos (más variedad al repetir).
 * false = usa siempre los duelos fijos de ROUNDS.
 * En ambos casos la cuadrícula final usa 8 famosos que NO salieron en las rondas: nunca se repite nadie.
 */
export const RANDOM_ROUNDS = true

/** Duelos fijos (ids de CELEBRITIES), solo si RANDOM_ROUNDS = false. */
export const ROUNDS = [
  ['harry', 'badbunny'],
  ['henry', 'timothee'],
  ['pedro', 'maluma'],
  ['gosling', 'zayn'],
]

/** Cuántos rechazos hacen falta para que tu foto ocupe toda la cuadrícula (máx. 8). */
export const MAX_REJECTIONS = 6

/** Límites del formulario para que los datos sean creíbles. */
export const FORM_LIMITS = {
  minAge: 18, // edad mínima permitida
  maxAge: 80, // edad máxima (evita años absurdos como 1900)
  minHeight: 120, // cm
  maxHeight: 200, // cm
  defaultHeight: 165, // valor inicial del deslizador
}

/** Comentario que aparece según la estatura elegida (el primero cuyo `max` la cubra). */
export const HEIGHT_REACTIONS = [
  { max: 154, text: 'Tamaño de bolsillo: ideal para abrazos 🤏💕' },
  { max: 164, text: 'Altura perfecta para abrazos de oso 🧸' },
  { max: 174, text: 'Ni muy alta ni muy baja: justo a la medida 👌' },
  { max: 184, text: 'Altura de modelo, ¿eh? 💃' },
  { max: Infinity, text: '¡Altura de pasarela! Necesitas a alguien a tu nivel 👠' },
]

/** Comentario por signo bajo la fecha de nacimiento. Si falta un signo, se usa SIGN_REACTION_FALLBACK. */
export const SIGN_REACTIONS = {
  Aries: 'Aries detectado… fuego puro 🔥',
  Tauro: 'Tauro detectado… terco pero irresistible 😏',
  Géminis: 'Géminis detectado… doble personalidad 👀',
  Cáncer: 'Cáncer detectado… corazón blandito 🥺',
  Leo: 'Leo detectado… le gusta brillar ✨',
  Virgo: 'Virgo detectado… perfeccionista 🧐',
  Libra: 'Libra detectado… encanto diplomático 💅',
  Escorpio: 'Escorpio detectado… peligroso 🤨',
  Sagitario: 'Sagitario detectado… interesante 🤨',
  Capricornio: 'Capricornio detectado… formal y ambicioso 💼',
  Acuario: 'Acuario detectado… impredecible 🛸',
  Piscis: 'Piscis detectado… soñador 🌊',
}
export const SIGN_REACTION_FALLBACK = (sign) => `${sign} detectado… interesante 🤨`

/** Comentario al escribir el nombre (se muestra al pasar al siguiente paso). */
export const NAME_REACTION = (name) => `${name}… bonito nombre 😏`

/** label = lo que se ve en el selector; text = cómo se usa dentro de las frases. */
export const MUSIC_GENRES = [
  { label: 'Rock', text: 'el rock' },
  { label: 'Pop', text: 'el pop' },
  { label: 'Reggaetón / Urbano', text: 'el reggaetón' },
  { label: 'Electrónica', text: 'la electrónica' },
  { label: 'Indie', text: 'el indie' },
  { label: 'Clásica / Jazz', text: 'la clásica y el jazz' },
  { label: 'Salsa / Cumbia', text: 'la salsa y la cumbia' },
  { label: 'Otro', text: 'la música con personalidad' },
]

// ---------------------------------------------------------------------
//  TEXTOS
// ---------------------------------------------------------------------

/** Título grande de la pantalla final. */
export const FINAL_TITLE = 'ANÁLISIS COMPLETADO ✅'

/** Líneas de la pantalla final, en orden. */
export const FINAL_LINES = (name) => [
  `${name}, tu match ideal ha sido identificado.`,
  'Perfil: feo, fuerte y formal.',
]

/** Nota pequeña debajo del distintivo de compatibilidad. */
export const FINAL_NOTE =
  '⚠️ Nota del sistema: Se requiere validación en persona. Una que otra 🚩. Úsese bajo su responsabilidad.'

/** Intro de la cuadrícula. `p` = perfil calculado en utils/profile.js */
export const GRID_INTRO = (p) =>
  `${p.name}, según tus respuestas, el algoritmo detectó tu ` +
  `arquetipo de chico perfecto dentro de este grupo. Elige con el corazón… 💘`

/** Burlas al tocar un famoso (se usan en orden y se repiten). */
export const REJECTION_MESSAGES = [
  'El algoritmo recalibró: ese no es el indicado… 🤖',
  'Mmm, tu corazón dice que no. Ajustando resultados… 💔',
  'Error 404: química no encontrada. Intenta otra vez 😅',
  'Tu signo no es compatible con ese. Recalculando… ✨',
  'Demasiado famoso, poco presente. Siguiente… 🙄',
  'Las estrellas se están alineando en otra dirección… 🌟',
  'Ya casi… el destino es bastante insistente 😏',
  'Solo queda una opción lógica. Tócala 💘',
]

/** Líneas de la pantalla de "calculando". `p` = perfil */
export const LOADING_LINES = (p) => [
  `Analizando a ${p.name}…`,
  `Signo detectado: ${p.sign} ${p.signEmoji}`,
  `Estatura ${p.heightM} m → buscando altura compatible…`,
  `Fan de ${p.genre}: sincronizando vibras musicales 🎶`,
  'Calculando perfil de compatibilidad… ❤️',
]
