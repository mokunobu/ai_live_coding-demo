from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
ASSET_DIR = ROOT / "docs/assets"
RESOURCE_DIR = Path("/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources")

SLIDE_SIZE = (1920, 1080)
FONT_REGULAR = "/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc"
FONT_BOLD = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"

TEXT = (36, 44, 52)
LINE = (120, 135, 148)
PANEL = (226, 244, 252)
PANEL_BORDER = (168, 188, 202)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT_BOLD if bold else FONT_REGULAR, size=size)


def crop_icon(path: Path) -> Image.Image:
    image = Image.open(path).convert("RGBA")
    bbox = image.getbbox()
    if bbox:
        image = image.crop(bbox)
    return image


def fit_icon(path: Path, target: int) -> Image.Image:
    image = crop_icon(path)
    scale = min(target / image.width, target / image.height)
    resized = image.resize((round(image.width * scale), round(image.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", (target, target), (0, 0, 0, 0))
    canvas.alpha_composite(resized, ((target - resized.width) // 2, (target - resized.height) // 2))
    return canvas


def paste_icon(canvas: Image.Image, path: Path, center: tuple[int, int], target: int):
    icon = fit_icon(path, target)
    canvas.alpha_composite(icon, (center[0] - target // 2, center[1] - target // 2))


def centered_text(draw: ImageDraw.ImageDraw, xy: tuple[int, int], lines: Iterable[str], size: int = 26, bold: bool = False, fill=TEXT):
    text_font = font(size, bold)
    y = xy[1]
    for line in lines:
        draw.text((xy[0], y), line, anchor="ma", font=text_font, fill=fill)
        y += size + 6


def arrow_head(draw: ImageDraw.ImageDraw, start: tuple[float, float], end: tuple[float, float], fill=LINE, size: int = 18):
    import math

    sx, sy = start
    ex, ey = end
    angle = math.atan2(ey - sy, ex - sx)
    left = (ex - size * math.cos(angle - 0.45), ey - size * math.sin(angle - 0.45))
    right = (ex - size * math.cos(angle + 0.45), ey - size * math.sin(angle + 0.45))
    draw.polygon([end, left, right], fill=fill)


def draw_arrow(draw: ImageDraw.ImageDraw, start: tuple[int, int], end: tuple[int, int], both: bool = False, width: int = 4):
    draw.line([start, end], fill=LINE, width=width)
    arrow_head(draw, start, end)
    if both:
        arrow_head(draw, end, start)


def quadratic_points(start: tuple[int, int], control: tuple[int, int], end: tuple[int, int], steps: int = 48):
    points = []
    for i in range(steps + 1):
        t = i / steps
        x = (1 - t) ** 2 * start[0] + 2 * (1 - t) * t * control[0] + t**2 * end[0]
        y = (1 - t) ** 2 * start[1] + 2 * (1 - t) * t * control[1] + t**2 * end[1]
        points.append((x, y))
    return points


def draw_curve_arrow(draw: ImageDraw.ImageDraw, start: tuple[int, int], control: tuple[int, int], end: tuple[int, int], width: int = 4):
    points = quadratic_points(start, control, end)
    draw.line(points, fill=LINE, width=width)
    arrow_head(draw, points[-2], points[-1])


def draw_current_flow(draw: ImageDraw.ImageDraw, canvas: Image.Image, promo: bool = False):
    local_box = (360, 250, 1040, 835)
    cloud_box = (1250, 555, 1690, 835)
    draw.rounded_rectangle(local_box, radius=16, fill=PANEL, outline=PANEL_BORDER, width=2)
    draw.text((local_box[2] - 18, local_box[1] + 18), "ローカル環境", anchor="ra", font=font(28), fill=TEXT)
    draw.rounded_rectangle(cloud_box, radius=16, fill=PANEL, outline=PANEL_BORDER, width=2)
    draw.text((cloud_box[0] + 18, cloud_box[1] + 18), "Cloudflare", anchor="la", font=font(28), fill=TEXT)

    user_icon = RESOURCE_DIR / "onprem/client/user.png"
    users_icon = RESOURCE_DIR / "onprem/client/users.png"
    github_icon = RESOURCE_DIR / "onprem/vcs/github.png"
    cloudflare_icon = RESOURCE_DIR / "saas/cdn/cloudflare.png"

    creator = (150, 540)
    codex = (650, 540)
    stitch = (650, 155)
    obsidian = (465, 390)
    nextjs = (850, 690)
    github = (1145, 690)
    pages = (1400, 690)
    public = (1605, 690)
    viewer = (1810, 690)

    paste_icon(canvas, user_icon, creator, 132)
    centered_text(draw, (creator[0], creator[1] + 80), ["制作者"], 24)
    paste_icon(canvas, ASSET_DIR / "codex-node.png", codex, 104)
    centered_text(draw, (codex[0], codex[1] + 70), ["Codex + MCP"], 24)
    paste_icon(canvas, ASSET_DIR / "stitch-node.png", stitch, 100)
    centered_text(draw, (stitch[0], stitch[1] + 64), ["Stitch"], 24)
    paste_icon(canvas, ASSET_DIR / "obsidian-official-node.png", obsidian, 96)
    centered_text(draw, (obsidian[0], obsidian[1] + 62), ["Obsidian", "知識の蓄積・参照"], 23)
    paste_icon(canvas, ASSET_DIR / "nextjs-node.png", nextjs, 118)
    centered_text(draw, (nextjs[0], nextjs[1] + 76), ["Next.js"], 24)
    paste_icon(canvas, github_icon, github, 128)
    centered_text(draw, (github[0], github[1] + 78), ["GitHub"], 24)
    paste_icon(canvas, cloudflare_icon, pages, 128)
    centered_text(draw, (pages[0], pages[1] + 76), ["Cloudflare Pages"], 24)
    paste_icon(canvas, ASSET_DIR / "nextjs-node.png", public, 118)
    centered_text(draw, (public[0], public[1] + 76), ["外部公開"], 24)
    paste_icon(canvas, users_icon, viewer, 132)
    centered_text(draw, (viewer[0], viewer[1] + 80), ["閲覧ユーザー"], 24)

    draw_arrow(draw, (225, 540), (585, 540))
    draw_curve_arrow(draw, (220, 485), (310, 370), (420, 385))
    draw_arrow(draw, (595, 520), (525, 410), both=True)
    draw_curve_arrow(draw, (610, 488), (535, 325), (595, 205))
    draw_curve_arrow(draw, (705, 205), (780, 325), (705, 500))
    draw_arrow(draw, (705, 580), (800, 670))
    draw_curve_arrow(draw, (815, 760), (520, 965), (220, 625))
    draw.text((520, 880), "ローカル環境上で確認", anchor="ma", font=font(26), fill=TEXT)

    draw_arrow(draw, (910, 690), (1075, 690))
    draw_arrow(draw, (1215, 690), (1270, 690))
    draw_arrow(draw, (1485, 690), (1545, 690))
    draw_arrow(draw, (1665, 690), (1740, 690))


def draw_20260405_flow(draw: ImageDraw.ImageDraw, canvas: Image.Image):
    local_box = (360, 250, 1040, 835)
    cloud_box = (1250, 555, 1690, 835)
    draw.rounded_rectangle(local_box, radius=16, fill=PANEL, outline=PANEL_BORDER, width=2)
    draw.text((local_box[2] - 18, local_box[1] + 18), "ローカル環境", anchor="ra", font=font(28), fill=TEXT)
    draw.rounded_rectangle(cloud_box, radius=16, fill=PANEL, outline=PANEL_BORDER, width=2)
    draw.text((cloud_box[0] + 18, cloud_box[1] + 18), "Cloudflare", anchor="la", font=font(28), fill=TEXT)

    user_icon = RESOURCE_DIR / "onprem/client/user.png"
    users_icon = RESOURCE_DIR / "onprem/client/users.png"
    github_icon = RESOURCE_DIR / "onprem/vcs/github.png"
    cloudflare_icon = RESOURCE_DIR / "saas/cdn/cloudflare.png"

    creator = (150, 570)
    stitch = (500, 155)
    codex = (500, 455)
    antigravity = (500, 690)
    nextjs = (825, 610)
    github = (1145, 650)
    pages = (1400, 650)
    public = (1605, 650)
    viewer = (1810, 650)

    paste_icon(canvas, user_icon, creator, 132)
    centered_text(draw, (creator[0], creator[1] + 80), ["制作者"], 24)
    paste_icon(canvas, ASSET_DIR / "stitch-node.png", stitch, 100)
    centered_text(draw, (stitch[0], stitch[1] + 64), ["Stitch"], 24)
    paste_icon(canvas, ASSET_DIR / "codex-node.png", codex, 104)
    centered_text(draw, (codex[0], codex[1] + 70), ["Codex + MCP"], 24)
    paste_icon(canvas, ASSET_DIR / "antigravity-node.png", antigravity, 108)
    centered_text(draw, (antigravity[0], antigravity[1] + 72), ["Antigravity"], 24)
    paste_icon(canvas, ASSET_DIR / "nextjs-node.png", nextjs, 118)
    centered_text(draw, (nextjs[0], nextjs[1] + 76), ["Next.js"], 24)
    paste_icon(canvas, github_icon, github, 128)
    centered_text(draw, (github[0], github[1] + 78), ["GitHub"], 24)
    paste_icon(canvas, cloudflare_icon, pages, 128)
    centered_text(draw, (pages[0], pages[1] + 76), ["Cloudflare Pages"], 24)
    paste_icon(canvas, ASSET_DIR / "nextjs-node.png", public, 118)
    centered_text(draw, (public[0], public[1] + 76), ["公開URL"], 24)
    paste_icon(canvas, users_icon, viewer, 132)
    centered_text(draw, (viewer[0], viewer[1] + 80), ["閲覧ユーザー"], 24)

    draw_curve_arrow(draw, (220, 510), (285, 270), (445, 195))
    draw_arrow(draw, (225, 550), (435, 455))
    draw_arrow(draw, (225, 615), (435, 680))
    draw_curve_arrow(draw, (555, 205), (640, 315), (555, 415))
    draw_arrow(draw, (555, 485), (775, 600))
    draw_arrow(draw, (555, 690), (775, 625))
    draw_curve_arrow(draw, (790, 730), (500, 965), (220, 650))
    draw.text((520, 885), "localhost:3000で確認", anchor="ma", font=font(26), fill=TEXT)

    draw_arrow(draw, (885, 610), (1075, 645))
    draw_arrow(draw, (1215, 650), (1270, 650))
    draw_arrow(draw, (1485, 650), (1545, 650))
    draw_arrow(draw, (1665, 650), (1740, 650))


def render_flow(out: Path, version: str = "current", promo: bool = False):
    out = ROOT / out
    canvas = Image.new("RGBA", SLIDE_SIZE, (255, 255, 255, 255))
    draw = ImageDraw.Draw(canvas)

    title_fill = (17, 17, 17) if promo else TEXT
    draw.text((SLIDE_SIZE[0] // 2, 56), "SURVIVAL REVOLUTION 2026 制作フロー図", anchor="ma", font=font(34), fill=title_fill)
    if version == "2026-04-05":
        draw_20260405_flow(draw, canvas)
    else:
        draw_current_flow(draw, canvas, promo=promo)

    out.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(out, quality=95)
