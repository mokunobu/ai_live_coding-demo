from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
OUT = ROOT / "docs/final-assets/tech-slides/10_repository_explain.png"
GITHUB_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/onprem/vcs/github.png"
)
FOLDER_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/azure/general/folder-blank.png"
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


def center_text(draw, box, text, fnt, fill):
    bbox = draw.textbbox((0, 0), text, font=fnt)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x = box[0] + (box[2] - box[0] - tw) / 2
    y = box[1] + (box[3] - box[1] - th) / 2 - 4
    draw.text((x, y), text, font=fnt, fill=fill)


def draw_arrow(draw, start, end, color=(115, 130, 145), width=8, both=False):
    draw.line([start, end], fill=color, width=width)
    import math

    def arrow_head(tail, head):
        angle = math.atan2(head[1] - tail[1], head[0] - tail[0])
        head_size = 18
        a1 = angle - math.pi / 7
        a2 = angle + math.pi / 7
        p1 = (head[0] - head_size * math.cos(a1), head[1] - head_size * math.sin(a1))
        p2 = (head[0] - head_size * math.cos(a2), head[1] - head_size * math.sin(a2))
        draw.polygon([head, p1, p2], fill=color)

    arrow_head(start, end)
    if both:
        arrow_head(end, start)


def main():
    img = Image.new("RGB", SIZE, "white")
    draw = ImageDraw.Draw(img)

    title_font = font(FONT_BOLD, 44)
    heading_font = font(FONT_BOLD, 36)
    body_font = font(FONT_REGULAR, 34)
    summary_font = font(FONT_BOLD, 32)

    draw.text((80, 58), "リポジトリとは何か", font=title_font, fill=(32, 32, 32))
    draw.line((80, 126, 1840, 126), fill=(228, 228, 228), width=3)

    draw.rounded_rectangle((120, 210, 1800, 780), radius=30, fill=(249, 250, 252), outline=(225, 230, 236), width=3)

    folder = fit_icon(crop_icon(FOLDER_ICON), 190)
    github = fit_icon(crop_icon(GITHUB_ICON), 130)
    img.paste(github, (250, 280), github)
    draw_arrow(draw, (315, 430), (315, 515), width=9, both=True)
    img.paste(folder, (220, 525), folder)

    draw.text((480, 280), "リポジトリとは", font=heading_font, fill=(28, 28, 28))
    y = 360
    y = wrap(draw, "コードや設定ファイルなどをまとめて入れておくための入れ物です。", body_font, 480, y, 1120, (44, 44, 44))
    y += 24
    y = wrap(draw, "この入れ物があることで、どこを変更したのかを記録したり、別のサービスと連携したりしやすくなります。", body_font, 480, y, 1120, (44, 44, 44))
    y += 24
    y = wrap(draw, "今回は、この入れ物を最初にGitHub上へ作成してから、手元のPCに取得して作業を始めました。", body_font, 480, y, 1120, (44, 44, 44))

    draw.rounded_rectangle((120, 860, 1760, 986), radius=24, fill=(242, 245, 248))
    draw.rounded_rectangle((120, 860, 128, 986), radius=4, fill=(50, 86, 235))
    draw.text((155, 901), "リポジトリは、コードや関連ファイルをまとめて管理するための入れ物", font=summary_font, fill=(16, 16, 16))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, quality=95)


if __name__ == "__main__":
    main()
