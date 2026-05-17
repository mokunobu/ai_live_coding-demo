from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
OUT = ROOT / "docs/final-assets/tech-slides/17_deploy_explain.png"
GITHUB_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/onprem/vcs/github.png"
)
CLOUDFLARE_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/saas/cdn/cloudflare.png"
)

SIZE = (1920, 1080)
FONT_REGULAR = "/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc"
FONT_BOLD = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"


def font(path: str, size: int):
    return ImageFont.truetype(path, size=size)


def crop_icon(path: Path) -> Image.Image:
    image = Image.open(path).convert("RGBA")
    bbox = image.getbbox()
    if bbox:
        image = image.crop(bbox)
    return image


def fit_icon(image: Image.Image, target: int) -> Image.Image:
    scale = min(target / image.width, target / image.height)
    resized = image.resize(
        (max(1, round(image.width * scale)), max(1, round(image.height * scale))),
        Image.LANCZOS,
    )
    canvas = Image.new("RGBA", (target, target), (0, 0, 0, 0))
    x = (target - resized.width) // 2
    y = (target - resized.height) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas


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


def draw_arrow(draw, start, end, color=(115, 130, 145), width=8):
    draw.line([start, end], fill=color, width=width)
    import math
    angle = math.atan2(end[1] - start[1], end[0] - start[0])
    head = 18
    a1 = angle - math.pi / 7
    a2 = angle + math.pi / 7
    p1 = (end[0] - head * math.cos(a1), end[1] - head * math.sin(a1))
    p2 = (end[0] - head * math.cos(a2), end[1] - head * math.sin(a2))
    draw.polygon([end, p1, p2], fill=color)


def main():
    img = Image.new("RGB", SIZE, "white")
    draw = ImageDraw.Draw(img)

    title_font = font(FONT_BOLD, 44)
    heading_font = font(FONT_BOLD, 36)
    body_font = font(FONT_REGULAR, 34)
    summary_font = font(FONT_BOLD, 32)

    draw.text((80, 58), "デプロイとは何か", font=title_font, fill=(32, 32, 32))
    draw.line((80, 126, 1840, 126), fill=(228, 228, 228), width=3)

    draw.rounded_rectangle((120, 210, 1800, 780), radius=30, fill=(249, 250, 252), outline=(225, 230, 236), width=3)

    github = fit_icon(crop_icon(GITHUB_ICON), 150)
    cloudflare = fit_icon(crop_icon(CLOUDFLARE_ICON), 150)
    img.paste(github, (210, 380), github)
    img.paste(cloudflare, (430, 380), cloudflare)
    draw_arrow(draw, (355, 455), (420, 455), width=9)

    draw.text((680, 280), "デプロイとは", font=heading_font, fill=(28, 28, 28))
    y = 360
    y = wrap(draw, "作ったWebサイトデータを、公開先のサービスで使える状態にすることです。", body_font, 680, y, 980, (44, 44, 44))
    y += 24
    y = wrap(draw, "アップロードは、データをネット上に送ることです。", body_font, 680, y, 980, (44, 44, 44))
    y += 24
    y = wrap(draw, "デプロイは、データを公開先に反映し、ユーザーが使える状態にする一連の作業を指します。", body_font, 680, y, 980, (44, 44, 44))
    y += 24
    y = wrap(draw, "今回は、GitHubに保存した内容を Cloudflare Pages に反映し、外部から見られる状態にすることを指しています。", body_font, 680, y, 980, (44, 44, 44))

    draw.rounded_rectangle((120, 860, 1760, 986), radius=24, fill=(242, 245, 248))
    draw.rounded_rectangle((120, 860, 128, 986), radius=4, fill=(50, 86, 235))
    draw.text((155, 901), "デプロイは、公開先に反映しユーザーが使える状態にする一連の作業", font=summary_font, fill=(16, 16, 16))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, quality=95)


if __name__ == "__main__":
    main()
