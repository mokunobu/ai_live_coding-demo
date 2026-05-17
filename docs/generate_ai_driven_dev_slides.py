from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
OUT_19 = ROOT / "docs/final-assets/tech-slides/19_ai_driven_development_explain.png"
OUT_20 = ROOT / "docs/final-assets/tech-slides/20_ai_driven_development_compare.png"

SIZE = (1920, 1080)
FONT_REGULAR = "/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc"
FONT_BOLD = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"


def font(path: str, size: int):
    return ImageFont.truetype(path, size=size)


def wrap(draw, text, fnt, x, y, width, fill, line_gap=12):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=fnt) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    if len(lines) == 1 and draw.textlength(lines[0], font=fnt) > width:
        lines = []
        current = ""
        for ch in text:
            candidate = current + ch
            if current and draw.textlength(candidate, font=fnt) > width:
                lines.append(current)
                current = ch
            else:
                current = candidate
        if current:
            lines.append(current)
    line_h = fnt.size + line_gap
    for line in lines:
        draw.text((x, y), line, font=fnt, fill=fill)
        y += line_h
    return y


def card(draw, box, title, body_lines, accent):
    x1, y1, x2, y2 = box
    draw.rounded_rectangle(box, radius=28, fill=(249, 250, 252), outline=(225, 230, 236), width=3)
    draw.rounded_rectangle((x1, y1, x1 + 10, y2), radius=5, fill=accent)
    title_font = font(FONT_BOLD, 40)
    body_font = font(FONT_BOLD, 30)
    draw.text((x1 + 36, y1 + 28), title, font=title_font, fill=(24, 24, 24))
    y = y1 + 120
    inner_x1 = x1 + 36
    inner_x2 = x2 - 36
    inner_h = 116
    gap = 20
    for line in body_lines:
        draw.rounded_rectangle((inner_x1, y, inner_x2, y + inner_h), radius=18, fill=(255, 255, 255), outline=(224, 228, 234), width=2)
        text_w = draw.textlength(line, font=body_font)
        tx = inner_x1 + ((inner_x2 - inner_x1) - text_w) / 2
        ty = y + (inner_h - body_font.size) / 2 - 4
        draw.text((tx, ty), line, font=body_font, fill=(50, 50, 50))
        y += inner_h + gap


def main_explain():
    img = Image.new("RGB", SIZE, "white")
    draw = ImageDraw.Draw(img)

    title_font = font(FONT_BOLD, 52)
    lead_font = font(FONT_BOLD, 40)
    body_font = font(FONT_REGULAR, 39)
    summary_font = font(FONT_BOLD, 35)

    draw.text((80, 58), "AI駆動開発とは何か", font=title_font, fill=(32, 32, 32))
    draw.line((80, 126, 1840, 126), fill=(228, 228, 228), width=3)

    draw.rounded_rectangle((120, 210, 1800, 780), radius=30, fill=(249, 250, 252), outline=(225, 230, 236), width=3)
    draw.text((170, 270), "AI駆動開発", font=lead_font, fill=(24, 24, 24))

    y = 350
    y = wrap(draw, "AI駆動開発では、欲しいものにたどり着く前に、必要なものも不要なものも含めて大量に生成されます。", body_font, 170, y, 1580, (44, 44, 44))
    y += 24
    y = wrap(draw, "そのため、人が足りないものを一つずつ積み上げるよりも、先にできあがったものを見ながら不要なものを取り除き、整地していく感覚が強くなります。", body_font, 170, y, 1580, (44, 44, 44))
    y += 24
    y = wrap(draw, "今後は、AIに作らせる力だけでなく、生成されたものを選び、削り、整える力がより重要になります。", body_font, 170, y, 1580, (44, 44, 44))

    draw.rounded_rectangle((120, 860, 1760, 986), radius=24, fill=(242, 245, 248))
    draw.rounded_rectangle((120, 860, 128, 986), radius=4, fill=(50, 86, 235))
    draw.text((155, 901), "AI駆動開発は、足す開発より、先にできたものを整地していく開発に近い", font=summary_font, fill=(16, 16, 16))

    OUT_19.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT_19, quality=95)


def main_compare():
    img = Image.new("RGB", SIZE, "white")
    draw = ImageDraw.Draw(img)

    title_font = font(FONT_BOLD, 48)
    draw.text((80, 58), "今後の開発の文化が変わると予想する", font=title_font, fill=(32, 32, 32))
    draw.line((80, 126, 1840, 126), fill=(228, 228, 228), width=3)

    left = 90
    gap = 40
    w = 560
    top = 210
    bottom = 910
    boxes = [
        (left, top, left + w, bottom),
        (left + w + gap, top, left + w * 2 + gap, bottom),
        (left + w * 2 + gap * 2, top, left + w * 3 + gap * 2, bottom),
    ]

    card(
        draw,
        boxes[0],
        "ウォーターフォール",
        [
            "順番に積み上げていく",
            "段階ごとに進める",
            "完成形を先に決める",
        ],
        (50, 86, 235),
    )
    card(
        draw,
        boxes[1],
        "アジャイル",
        [
            "必要なものを都度作る",
            "使いながら増やす",
            "少しずつ育てる",
        ],
        (0, 160, 120),
    )
    card(
        draw,
        boxes[2],
        "AI駆動開発",
        [
            "大量に先にできあがる",
            "不要なものも混じる",
            "整地しながら仕上げる",
        ],
        (255, 107, 0),
    )

    OUT_20.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT_20, quality=95)


if __name__ == "__main__":
    main_explain()
    main_compare()
