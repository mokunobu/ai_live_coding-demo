from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
IMG_PATH = ROOT / "docs/final-assets/tech-slides/13_stitch_to_codex_flow.png"
FONT_REGULAR = "/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc"
FONT_BOLD = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"


def font(path: str, size: int):
    return ImageFont.truetype(path, size=size)


def pill(draw, xy, text, fnt):
    x, y = xy
    bbox = draw.textbbox((0, 0), text, font=fnt)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    pad_x = 18
    pad_y = 10
    rect = (x, y, x + tw + pad_x * 2, y + th + pad_y * 2)
    draw.rounded_rectangle(rect, radius=18, fill=(255, 255, 255), outline=(220, 226, 232), width=2)
    draw.text((x + pad_x, y + pad_y - 2), text, font=fnt, fill=(48, 56, 66))


def main():
    img = Image.open(IMG_PATH).convert("RGBA")
    draw = ImageDraw.Draw(img)
    label_font = font(FONT_BOLD, 30)

    # Cover tiny built-in edge labels first.
    draw.rounded_rectangle((230, 175, 530, 245), radius=18, fill="white")
    draw.rounded_rectangle((660, 145, 1270, 230), radius=18, fill="white")
    draw.rounded_rectangle((360, 600, 760, 685), radius=18, fill="white")

    pill(draw, (240, 182), "Codexへ指示", label_font)
    pill(draw, (690, 154), "MCP経由で画面データ取得", label_font)
    pill(draw, (380, 612), "ローカルに保存", label_font)

    img.save(IMG_PATH)


if __name__ == "__main__":
    main()
