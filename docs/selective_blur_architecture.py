from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
SRC = ROOT / "docs/final-assets/promo-base/survival-revolution-2026-architecture-promo.png"
OUT = ROOT / "docs/final-assets/promo-base/survival-revolution-2026-architecture-promo-focus-codex-nextjs.png"


def main():
    base = Image.open(SRC).convert("RGBA")
    blurred = base.filter(ImageFilter.GaussianBlur(radius=18))
    mask = Image.new("L", base.size, 0)
    draw = ImageDraw.Draw(mask)

    # Keep only the requested icons sharp: creator, Codex, local Next.js, viewer.
    focus_regions = [
        (70, 470, 230, 640),      # creator
        (580, 480, 720, 595),     # Codex
        (780, 620, 935, 770),     # local Next.js
        (1715, 620, 1895, 785),   # viewer
    ]

    for box in focus_regions:
        draw.rounded_rectangle(box, radius=28, fill=255)

    # Feather the mask edges for a cleaner transition.
    mask = mask.filter(ImageFilter.GaussianBlur(radius=10))
    result = Image.composite(base, blurred, mask)
    result.save(OUT)


if __name__ == "__main__":
    main()
