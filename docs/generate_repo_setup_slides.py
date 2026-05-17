from pathlib import Path
import math

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
OUT_DIR = ROOT / "docs/final-assets/tech-slides"
OUT_EXPLAIN = OUT_DIR / "10_repo_setup_explain.png"
OUT_FLOW = OUT_DIR / "11_repo_setup_flow.png"
GITHUB_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/onprem/vcs/github.png"
)
USER_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/onprem/client/user.png"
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


def draw_header(draw, title):
    title_font = font(FONT_BOLD, 44)
    draw.text((80, 58), title, font=title_font, fill=(32, 32, 32))
    draw.line((80, 126, 1840, 126), fill=(228, 228, 228), width=3)


def draw_wrap(draw, text, fnt, x, y, width, fill, line_gap=16):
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


def draw_centered(draw, box, text, fnt, fill):
    bbox = draw.textbbox((0, 0), text, font=fnt)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x = box[0] + (box[2] - box[0] - tw) / 2
    y = box[1] + (box[3] - box[1] - th) / 2 - 4
    draw.text((x, y), text, font=fnt, fill=fill)


def draw_arrow(draw, start, end, color=(115, 130, 145), width=8):
    draw.line([start, end], fill=color, width=width)
    angle = math.atan2(end[1] - start[1], end[0] - start[0])
    head = 18
    a1 = angle - math.pi / 7
    a2 = angle + math.pi / 7
    p1 = (end[0] - head * math.cos(a1), end[1] - head * math.sin(a1))
    p2 = (end[0] - head * math.cos(a2), end[1] - head * math.sin(a2))
    draw.polygon([end, p1, p2], fill=color)


def render_explain():
    img = Image.new("RGB", SIZE, "white")
    draw = ImageDraw.Draw(img)
    draw_header(draw, "ライブコーディングの準備")

    heading_font = font(FONT_BOLD, 38)
    body_font = font(FONT_REGULAR, 34)
    label_font = font(FONT_BOLD, 24)
    summary_font = font(FONT_BOLD, 32)

    draw.text((110, 190), "最初に行うこと", font=heading_font, fill=(28, 28, 28))
    draw.rounded_rectangle((110, 260, 1810, 760), radius=30, fill=(249, 250, 252), outline=(225, 230, 236), width=3)

    user = fit_icon(crop_icon(USER_ICON), 150)
    github = fit_icon(crop_icon(GITHUB_ICON), 150)
    img.paste(user, (180, 365), user)
    img.paste(github, (1450, 365), github)

    draw.text((160, 545), "制作者", font=body_font, fill=(44, 44, 44))
    draw.text((1445, 545), "GitHub", font=body_font, fill=(44, 44, 44))
    draw_arrow(draw, (360, 440), (1410, 440), width=10)

    draw.rounded_rectangle((500, 320, 1250, 560), radius=26, fill=(255, 255, 255), outline=(228, 232, 237), width=2)
    draw.text((540, 355), "今回の流れ", font=label_font, fill=(80, 88, 96))
    y = 405
    y = draw_wrap(draw, "まず、制作者が GitHub 上で空のリポジトリを作成します。", body_font, 540, y, 650, (44, 44, 44))
    y += 18
    y = draw_wrap(draw, "この作業は権限の都合上、AI ではなく制作者が自分で行います。", body_font, 540, y, 650, (44, 44, 44))

    draw.rounded_rectangle((120, 860, 1760, 986), radius=24, fill=(242, 245, 248))
    draw.rounded_rectangle((120, 860, 128, 986), radius=4, fill=(50, 86, 235))
    draw.text((155, 901), "リポジトリの入れ物は、最初に制作者が GitHub 上で用意する", font=summary_font, fill=(16, 16, 16))

    img.save(OUT_EXPLAIN, quality=95)


def render_flow():
    img = Image.new("RGB", SIZE, "white")
    draw = ImageDraw.Draw(img)
    draw_header(draw, "ライブコーディングの準備")

    heading_font = font(FONT_BOLD, 34)
    body_font = font(FONT_REGULAR, 30)
    small_font = font(FONT_REGULAR, 24)
    step_font = font(FONT_BOLD, 32)
    summary_font = font(FONT_BOLD, 32)

    draw.rounded_rectangle((110, 170, 280, 220), radius=18, fill=(247, 248, 250))
    draw_centered(draw, (110, 170, 280, 220), "Step 1", step_font, (70, 80, 92))
    draw.rounded_rectangle((880, 170, 1050, 220), radius=18, fill=(247, 248, 250))
    draw_centered(draw, (880, 170, 1050, 220), "Step 2", step_font, (70, 80, 92))

    left_card = (90, 270, 720, 780)
    right_card = (830, 270, 1760, 780)
    draw.rounded_rectangle(left_card, radius=28, fill=(249, 250, 252), outline=(225, 230, 236), width=3)
    draw.rounded_rectangle(right_card, radius=28, fill=(249, 250, 252), outline=(225, 230, 236), width=3)

    draw.text((130, 300), "GitHub 上でリポジトリを作成", font=heading_font, fill=(28, 28, 28))
    draw.text((870, 300), "その入れ物を手元のPCへ取得", font=heading_font, fill=(28, 28, 28))

    user = fit_icon(crop_icon(USER_ICON), 120)
    gh = fit_icon(crop_icon(GITHUB_ICON), 120)
    img.paste(user, (140, 420), user)
    img.paste(gh, (500, 420), gh)
    draw.text((155, 560), "制作者", font=body_font, fill=(44, 44, 44))
    draw.text((520, 560), "GitHub", font=body_font, fill=(44, 44, 44))
    draw_arrow(draw, (300, 480), (470, 480))
    draw.rounded_rectangle((360, 640, 640, 700), radius=16, fill=(255, 255, 255), outline=(225, 230, 236), width=2)
    draw_centered(draw, (360, 640, 640, 700), "空のリポジトリを作成", body_font, (44, 44, 44))

    img.paste(gh, (920, 420), gh)
    draw.rounded_rectangle((900, 640, 1140, 700), radius=16, fill=(255, 255, 255), outline=(225, 230, 236), width=2)
    draw_centered(draw, (900, 640, 1140, 700), "空のリポジトリ", body_font, (44, 44, 44))
    draw_arrow(draw, (1165, 480), (1325, 480))

    draw.rounded_rectangle((1350, 400, 1665, 610), radius=22, outline=(50, 60, 72), width=8, fill=(255, 255, 255))
    draw.rectangle((1382, 432, 1633, 538), fill=(240, 245, 250))
    draw.rounded_rectangle((1315, 610, 1700, 644), radius=14, fill=(87, 96, 110))
    draw.text((1416, 460), "ローカル環境", font=body_font, fill=(44, 44, 44))
    draw.text((1414, 515), "GitHubから取得", font=small_font, fill=(88, 96, 106))

    draw.text((130, 730), "制作者が GitHub 上で入れ物を用意します。", font=body_font, fill=(44, 44, 44))
    draw.text((870, 730), "作成した入れ物を手元のPCへ取得し、", font=body_font, fill=(44, 44, 44))
    draw.text((870, 772), "ここから実装を始められる状態にします。", font=body_font, fill=(44, 44, 44))

    draw.rounded_rectangle((120, 860, 1760, 986), radius=24, fill=(242, 245, 248))
    draw.rounded_rectangle((120, 860, 128, 986), radius=4, fill=(50, 86, 235))
    draw.text((155, 901), "GitHub に作ったリポジトリの入れ物を、手元のPCへ取得して実装を始める", font=summary_font, fill=(16, 16, 16))

    img.save(OUT_FLOW, quality=95)


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    render_explain()
    render_flow()


if __name__ == "__main__":
    main()
