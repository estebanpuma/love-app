import Alpine from 'alpinejs'
import '@fontsource-variable/fredoka' // tipografía principal (títulos y mensajes)
import '@fontsource/pacifico' // tipografía manuscrita (nombre resaltado)
import loveGame from './game.js'
import './style.css'

Alpine.data('loveGame', loveGame)
window.Alpine = Alpine
Alpine.start()
