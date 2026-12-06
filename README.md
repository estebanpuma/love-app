# 💘 Test de Compatibilidad (broma)

App de broma hecha con **Vite + Alpine.js**: formulario → "cálculo" → 4 rondas 1 vs 1 →
cuadrícula 3x3 donde mi foto crece con cada rechazo → pantalla final.

## Estructura

```
├─ .github/workflows/deploy.yml   # deploy automático a GitHub Pages
├─ index.html                     # las 5 pantallas (Alpine: x-show por pantalla)
├─ vite.config.js                 # base: './' (rutas relativas)
├─ assets-src/img/                # fotos originales (no se publican)
├─ scripts/optimize-images.py     # convierte originales a WebP 600x600
├─ public/img/*.webp              # fotos optimizadas que usa la app
└─ src/
   ├─ main.js                     # arranca Alpine
   ├─ game.js                     # estado y lógica del juego
   ├─ style.css                   # estilos y animaciones
   ├─ data/gameData.js            # ← EDITA AQUÍ: famosos, rondas, tu foto, textos
   └─ utils/profile.js            # signo zodiacal y "perfil"
```

## Probar en local

Requiere Node 20+.

```bash
npm install
npm run dev            # http://localhost:5180
npm run dev -- --host  # además visible en la red local (para probar en el celular)
```

Probar el build final (igual al que se publica):

```bash
npm run build
npm run preview    # http://localhost:4180
```

## PWA (instalable y sin internet)

La app se puede instalar en el celular y funciona sin conexión después de la primera visita
(`vite-plugin-pwa`, configurado en `vite.config.js`).

- **Android / Chrome:** menú ⋮ → *Instalar app* (o el aviso que aparece solo).
- **iPhone / Safari:** botón Compartir → *Agregar a pantalla de inicio*.
- Al publicar una versión nueva, el celular la descarga sola la próxima vez que abra la app.
- Íconos en `public/icons/`, generados con `python scripts/make-icons.py`.
- El service worker solo se activa con `npm run build` + `npm run preview` (no en `npm run dev`).

## Fotos y créditos

28 famosos: 14 aportados por el autor y 14 de Wikimedia Commons con licencia libre
(autor y licencia en `CREDITS.md`, que exigen atribución si se publica).

## Personalizar

Todo está en `src/data/gameData.js`:

- `ME`: tu nombre y foto.
- `CELEBRITIES`: famosos disponibles.
- `RANDOM_ROUNDS`: `true` = duelos al azar en cada partida; `false` = usa los duelos fijos de `ROUNDS`.
  La cuadrícula siempre usa 8 famosos que no salieron en las rondas.
- `FINAL_MESSAGE`, `GRID_INTRO`, `REJECTION_MESSAGES`, `LOADING_LINES`: textos.
- `MAX_REJECTIONS`: clics en famosos hasta que tu foto ocupa toda la cuadrícula.

### Cambiar o agregar fotos

1. Copia el original a `assets-src/img/`.
2. Agrégalo en `IMAGES` dentro de `scripts/optimize-images.py` (con su foco x/y para el recorte).
3. `npm run images` (requiere Python + Pillow: `pip install pillow`).
4. Usa la ruta `./img/<nombre>.webp` en `gameData.js`.

## Subir a GitHub Pages

1. Crea un repositorio en GitHub (p. ej. `love-app`).
2. Sube el código:
   ```bash
   git add .
   git commit -m "Love app"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/love-app.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Cada push a `main` publica automáticamente en `https://<tu-usuario>.github.io/love-app/`
   (puedes ver el progreso en la pestaña **Actions**).
