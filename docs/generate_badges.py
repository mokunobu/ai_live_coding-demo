from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


OUT = Path("docs/assets")
OUT.mkdir(parents=True, exist_ok=True)


def font(size: int, bold: bool = False):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]
    for candidate in candidates:
        path = Path(candidate)
        if path.exists():
            return ImageFont.truetype(str(path), size=size)
    return ImageFont.load_default()


def save_badge(filename: str, bg: str, fg: str, title: str, subtitle: str, accent: str):
    image = Image.new("RGBA", (256, 256), bg)
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((16, 16, 240, 240), radius=28, outline=(255, 255, 255, 40), width=2)
    draw.rounded_rectangle((44, 46, 212, 148), radius=24, fill=accent)
    draw.text((128, 88), title, anchor="mm", fill=fg, font=font(54, bold=True))
    draw.text((128, 206), subtitle, anchor="mm", fill=fg, font=font(24, bold=True))
    image.save(OUT / filename)


save_badge("codex-badge.png", "#111111", "#ffffff", "C", "CODEX APP", "#202020")
save_badge("nextjs-badge.png", "#ffffff", "#111111", "N", "NEXT.JS", "#111111")
save_badge("stitch-badge.png", "#f6f7fb", "#111111", "S", "STITCH", "#67e8f9")
save_badge("antigravity-badge.png", "#08111f", "#f8fafc", "A", "ANTIGRAVITY", "#2563eb")
