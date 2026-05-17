from pathlib import Path

from PIL import Image, ImageFilter


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
SRC = ROOT / "docs/final-assets/tech-slides/stitch-figma-icons.png"
OUT = ROOT / "docs/final-assets/tech-slides/stitch-figma-icons-blur.png"


def main():
    image = Image.open(SRC).convert("RGBA")
    blurred = image.filter(ImageFilter.GaussianBlur(radius=18))
    blurred.save(OUT)


if __name__ == "__main__":
    main()
