"""
Genera los íconos de la PWA en public/icons/ (corazón blanco sobre degradado rosa).

Uso: python scripts/make-icons.py
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "public" / "icons"
TOP, BOTTOM = (255, 106, 154), (230, 41, 104)  # degradado rosa (como los botones)
SS = 4  # supersampling para bordes suaves


def gradient(size):
    im = Image.new("RGB", (size, size))
    px = im.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2 * size)
            px[x, y] = tuple(round(a + (b - a) * t) for a, b in zip(TOP, BOTTOM))
    return im


def heart_points(cx, cy, scale, n=400):
    """Curva paramétrica clásica del corazón."""
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        x = 16 * math.sin(t) ** 3
        y = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((cx + x * scale, cy - y * scale))
    return pts


def icon(size, heart_ratio, rounded):
    big = size * SS
    bg = gradient(size).resize((big, big))
    scale = big * heart_ratio / 34  # la curva mide ~34 unidades de ancho
    cy = big * 0.53

    # sombra suave del corazón
    shadow = Image.new("L", (big, big), 0)
    ImageDraw.Draw(shadow).polygon(heart_points(big / 2, cy + big * 0.02, scale), fill=90)
    shadow = shadow.filter(ImageFilter.GaussianBlur(big * 0.02))
    bg.paste((150, 10, 60), (0, 0), shadow)

    ImageDraw.Draw(bg).polygon(heart_points(big / 2, cy, scale), fill="white")
    im = bg.resize((size, size), Image.LANCZOS)

    if rounded:  # esquinas redondeadas para el favicon / ícono normal
        mask = Image.new("L", (big, big), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, big - 1, big - 1], radius=big * 0.22, fill=255)
        im = im.convert("RGBA")
        im.putalpha(mask.resize((size, size), Image.LANCZOS))
    return im


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    icon(192, 0.62, True).save(OUT / "icon-192.png")
    icon(512, 0.62, True).save(OUT / "icon-512.png")
    # maskable: fondo completo y corazón dentro de la "zona segura" (80% central)
    icon(512, 0.46, False).save(OUT / "maskable-512.png")
    # iOS aplica sus propias esquinas: fondo completo
    icon(180, 0.56, False).save(OUT / "apple-touch-icon.png")
    icon(64, 0.66, True).save(OUT / "favicon-64.png")
    for f in sorted(OUT.iterdir()):
        print(f.name, f.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
