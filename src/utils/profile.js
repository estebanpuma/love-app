// "Cálculo" del perfil (100% científico, 0% real).
import { MUSIC_GENRES } from '../data/gameData.js'

const SIGNS = [
  // [nombre, emoji, mes inicio, día inicio]
  ['Capricornio', '♑', 1, 1],
  ['Acuario', '♒', 1, 20],
  ['Piscis', '♓', 2, 19],
  ['Aries', '♈', 3, 21],
  ['Tauro', '♉', 4, 20],
  ['Géminis', '♊', 5, 21],
  ['Cáncer', '♋', 6, 21],
  ['Leo', '♌', 7, 23],
  ['Virgo', '♍', 8, 23],
  ['Libra', '♎', 9, 23],
  ['Escorpio', '♏', 10, 23],
  ['Sagitario', '♐', 11, 22],
  ['Capricornio', '♑', 12, 22],
]

export function zodiac(dateStr) {
  const [, m, d] = dateStr.split('-').map(Number)
  let sign = SIGNS[0]
  for (const s of SIGNS) {
    if (m > s[2] || (m === s[2] && d >= s[3])) sign = s
  }
  return { sign: sign[0], signEmoji: sign[1] }
}

export function buildProfile(form, choiceNames = []) {
  const { sign, signEmoji } = zodiac(form.birth)
  const names = choiceNames.length
    ? choiceNames.slice(0, -1).join(', ') + (choiceNames.length > 1 ? ' y ' : '') + choiceNames.at(-1)
    : ''
  return {
    name: form.name.trim(),
    sign,
    signEmoji,
    heightM: (Number(form.height) / 100).toFixed(2),
    genre: MUSIC_GENRES.find((g) => g.label === form.genre)?.text ?? form.genre,
    choicesText: names,
  }
}
