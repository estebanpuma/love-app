"""
Convierte las fotos originales de assets-src/img/ a WebP cuadradas y uniformes en public/img/.

Uso (desde la raíz del proyecto):
    python scripts/optimize-images.py

Para agregar/cambiar una foto:
  1. Copia el original a assets-src/img/
  2. Agrégalo a IMAGES con el nombre de salida y su foco (x, y)
     - x, y: posición de la cara de 0 a 1 (0.5 = centro). Solo se usa en el eje que se recorta.
  3. Vuelve a ejecutar el script.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src" / "img"
OUT = ROOT / "public" / "img"
SIZE = 600      # lado final en px (todas quedan SIZE x SIZE)
QUALITY = 85    # calidad WebP

# archivo original -> (nombre de salida, foco x, foco y)
IMAGES = {
    "Henry-Cavill.jpg":           ("henry-cavill",      0.52, 0.5),
    "Pedro-Pascal.webp":          ("pedro-pascal",      0.53, 0.5),
    "bad-bunny.jpg":              ("bad-bunny",         0.50, 0.5),
    "chris-evans.png":            ("chris-evans",       0.50, 0.5),
    "chris_hemsworth__7753.webp": ("chris-hemsworth",   0.52, 0.5),
    "harry-styles.jpg":           ("harry-styles",      0.52, 0.5),
    "maluma.jpg":                 ("maluma",            0.50, 0.5),
    "michael-b-jordan.jpg":       ("michael-b-jordan",  0.50, 0.5),
    "ryan-gosling.webp":          ("ryan-gosling",      0.55, 0.5),
    "ryan_reynolds.webp":         ("ryan-reynolds",     0.48, 0.5),
    "timothee-chalamet.jpg":      ("timothee-chalamet", 0.49, 0.5),
    "tom-hardy.jpg":              ("tom-hardy",         0.52, 0.5),
    "tom-holland.jpg":            ("tom-holland",       0.49, 0.5),
    "zayn-malik.jpg":             ("zayn-malik",        0.48, 0.5),
    # --- Fotos de Wikimedia Commons (licencias libres, ver CREDITS.md) ---
    "jason-momoa.jpg":            ("jason-momoa",       0.50, 0.42),
    "zac-efron.jpg":              ("zac-efron",         0.50, 0.42),
    "jacob-elordi.png":           ("jacob-elordi",      0.50, 0.37),
    "austin-butler.jpg":          ("austin-butler",     0.50, 0.47),
    "shawn-mendes.png":           ("shawn-mendes",      0.50, 0.37),
    "keanu-reeves.jpg":           ("keanu-reeves",      0.50, 0.42),
    "rauw-alejandro.jpg":         ("rauw-alejandro",    0.50, 0.37),
    "sebastian-yatra.jpg":        ("sebastian-yatra",   0.50, 0.52),
    "diego-luna.jpg":             ("diego-luna",        0.50, 0.52),
    "idris-elba.jpg":             ("idris-elba",        0.50, 0.50),
    "paul-mescal.jpg":            ("paul-mescal",       0.50, 0.52),
    "manuel-turizo.jpg":          ("manuel-turizo",     0.50, 0.55),
    "brad-pitt.jpg":              ("brad-pitt",         0.50, 0.52),
    "oscar-isaac.jpg":            ("oscar-isaac",       0.50, 0.52),
    # Foto vertical: el foco y ~0.45 deja la cara en el tercio superior del cuadrado
    "me.jpeg":                    ("me",                0.50, 0.45),
}


def square_crop(im: Image.Image, fx: float, fy: float) -> Image.Image:
    w, h = im.size
    side = min(w, h)
    left = min(max(round(fx * w - side / 2), 0), w - side)
    top = min(max(round(fy * h - side / 2), 0), h - side)
    return im.crop((left, top, left + side, top + side))


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    total_before = total_after = 0
    for src_name, (out_name, fx, fy) in IMAGES.items():
        src = SRC / src_name
        if not src.exists():
            print(f"!! falta {src}")
            continue
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        im = square_crop(im, fx, fy).resize((SIZE, SIZE), Image.LANCZOS)
        dst = OUT / f"{out_name}.webp"
        im.save(dst, "WEBP", quality=QUALITY, method=6)
        before, after = src.stat().st_size, dst.stat().st_size
        total_before += before
        total_after += after
        print(f"{src_name:30} {before/1024:7.1f} KB -> {dst.name:24} {after/1024:6.1f} KB")
    print(f"\nTotal: {total_before/1024:.0f} KB -> {total_after/1024:.0f} KB")


if __name__ == "__main__":
    main()
