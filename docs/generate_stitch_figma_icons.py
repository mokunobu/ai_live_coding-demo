from pathlib import Path

from PIL import Image


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
ASSET_DIR = ROOT / "docs/assets"
OUT = ROOT / "docs/final-assets/tech-slides/stitch-figma-icons.png"

CANVAS = (1200, 420)
TARGET = 168


def crop_icon(path: Path) -> Image.Image:
    image = Image.open(path).convert("RGBA")
    bbox = image.getbbox()
    if bbox:
        image = image.crop(bbox)
    return image


def fit_icon(image: Image.Image, target_px: int) -> Image.Image:
    width, height = image.size
    scale = min(target_px / width, target_px / height)
    resized = image.resize(
        (max(1, round(width * scale)), max(1, round(height * scale))),
        Image.LANCZOS,
    )
    canvas = Image.new("RGBA", (target_px, target_px), (0, 0, 0, 0))
    x = (target_px - resized.width) // 2
    y = (target_px - resized.height) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas


def main():
    canvas = Image.new("RGBA", CANVAS, (255, 255, 255, 255))
    stitch = fit_icon(crop_icon(ASSET_DIR / "stitch-node.png"), TARGET)
    figma = fit_icon(crop_icon(ASSET_DIR / "figma-node.png"), TARGET)

    left_x = 300 - TARGET // 2
    right_x = 900 - TARGET // 2
    y = (CANVAS[1] - TARGET) // 2

    canvas.alpha_composite(stitch, (left_x, y))
    canvas.alpha_composite(figma, (right_x, y))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUT)


if __name__ == "__main__":
    main()
