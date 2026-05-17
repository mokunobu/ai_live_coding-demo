from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
OUT = ROOT / "docs/final-assets/tech-slides/18_deploy_etymology.png"

SIZE = (1920, 1080)
FONT_REGULAR = "/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc"
FONT_BOLD = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"


def font(path: str, size: int):
    return ImageFont.truetype(path, size=size)


def wrap(draw, text, fnt, x, y, width, fill, line_gap=16):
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


def main():
    img = Image.new("RGB", SIZE, "white")
    draw = ImageDraw.Draw(img)

    title_font = font(FONT_BOLD, 44)
    heading_font = font(FONT_BOLD, 38)
    body_font = font(FONT_REGULAR, 34)
    big_font = font(FONT_BOLD, 40)
    summary_font = font(FONT_BOLD, 32)

    draw.text((80, 58), "デプロイの語源", font=title_font, fill=(32, 32, 32))
    draw.line((80, 126, 1840, 126), fill=(228, 228, 228), width=3)

    draw.rounded_rectangle((120, 210, 1800, 780), radius=30, fill=(249, 250, 252), outline=(225, 230, 236), width=3)

    draw.text((170, 270), "デプロイ", font=big_font, fill=(20, 20, 20))
    draw.text((170, 340), "縦隊から展開へ", font=heading_font, fill=(75, 85, 96))

    y = 270
    y = wrap(draw, "デプロイは、もともと軍事用語で「部隊を展開する」「配備する」という意味でも使われてきた言葉です。", body_font, 700, y, 900, (44, 44, 44))
    y += 24
    y = wrap(draw, "移動するときは、部隊を前後に並んだ縦隊にして進み、配置するときは横へ広げて展開します。", body_font, 700, y, 900, (44, 44, 44))
    y += 24
    y = wrap(draw, "ITでは、そのイメージが転じて、作ったものを公開先で使える状態へ展開する意味で使われています。", body_font, 700, y, 900, (44, 44, 44))

    draw.rounded_rectangle((120, 860, 1760, 986), radius=24, fill=(242, 245, 248))
    draw.rounded_rectangle((120, 860, 128, 986), radius=4, fill=(50, 86, 235))
    draw.text((155, 901), "移動しやすい縦隊から、使える状態へ展開するイメージ", font=summary_font, fill=(16, 16, 16))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, quality=95)


if __name__ == "__main__":
    main()
