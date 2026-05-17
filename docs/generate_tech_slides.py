from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
OUT_DIR = ROOT / "docs/final-assets/tech-slides"
ASSET_DIR = ROOT / "docs/assets"
GITHUB_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/onprem/vcs/github.png"
)
CLOUDFLARE_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/saas/cdn/cloudflare.png"
)
FIGMA_ICON = ASSET_DIR / "figma-node.png"
OBSIDIAN_ICON = ASSET_DIR / "obsidian-official.png"
NOTION_ICON = ASSET_DIR / "notion-official.png"

SLIDE_SIZE = (1920, 1080)
TITLE_Y = 64
ICON_BOX = (116, 190, 220, 220)
TEXT_LEFT = 390
TEXT_WIDTH = 1380

FONT_REGULAR = "/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc"
FONT_BOLD = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"


SLIDES = [
    {
        "filename": "01_stitch.png",
        "name": "Stitch",
        "kind": "サービス",
        "icon": ASSET_DIR / "stitch-node.png",
        "icon_size": 168,
        "body": [
            "Stitch は、Webサイトやアプリの画面案を AI で作るサービスです。",
            "人が最初から画面を描かなくても、短時間で見た目のたたき台を作れます。",
            "今回は、Webサイトの見た目の案を作るために使いました。",
        ],
        "summary": "画面案を AI で作るサービス",
    },
    {
        "filename": "02_codex.png",
        "name": "Codex",
        "kind": "AI エージェント",
        "icon": ASSET_DIR / "codex-node.png",
        "icon_size": 168,
        "body": [
            "Codex は、ソフトウェア開発の作業を進める AI エージェントです。",
            "コードの作成、修正、調査、整理などの開発作業を AI と一緒に進められます。",
            "今回は、Webサイトの実装や細かな修正を進めるために使いました。",
        ],
        "summary": "開発作業を進める AI エージェント",
    },
    {
        "filename": "03_mcp.png",
        "name": "MCP",
        "kind": "プロトコル",
        "icon": ASSET_DIR / "mcp-official.png",
        "icon_size": 168,
        "body": [
            "MCP は、AI と外部ツールをつなぐための共通ルールです。",
            "1つの AI から別のサービスやツールを呼び出しやすくなります。",
            "今回は、Codex から Stitch や Playwright を使えるようにするために使いました。",
        ],
        "summary": "AI と外部ツールをつなぐための接続ルール",
    },
    {
        "filename": "04_antigravity.png",
        "name": "Antigravity",
        "kind": "開発ツール",
        "icon": ASSET_DIR / "antigravity-node.png",
        "icon_size": 168,
        "body": [
            "Antigravity は、AI を使いながら開発作業を進めるための開発ツールです。",
            "AI と対話しながらコード作業や調整を進めやすくなります。",
            "今回は、軽い修正を行うときに、Codexの課金を抑えるための補助用途として使います。",
        ],
        "summary": "AI と一緒に開発を進める開発ツール",
    },
    {
        "filename": "05_nextjs.png",
        "name": "Next.js",
        "kind": "フレームワーク",
        "icon": ASSET_DIR / "nextjs-official.png",
        "icon_size": 168,
        "body": [
            "Next.js は、Webサイトを作りやすくするためのフレームワークです。",
            "ページを整理して作りやすくなり、公開しやすい形にもまとめやすくなります。",
            "今回は、Webサイトを構築して、公開できる形にするために使いました。",
        ],
        "summary": "Web サイトを構築して公開しやすくするフレームワーク",
    },
    {
        "filename": "06_react.png",
        "name": "React",
        "kind": "ライブラリ",
        "icon": ASSET_DIR / "react-official.png",
        "icon_size": 168,
        "body": [
            "React は、画面の部品を組み合わせて作るためのライブラリです。",
            "ページの見出しやボタンやカードなどを、部品として整理しながら作れます。",
            "今回は、Next.js の中で Webサイトの画面を組み立てる土台として使いました。",
        ],
        "summary": "画面を部品化して作るためのライブラリ",
    },
    {
        "filename": "07_github.png",
        "name": "GitHub",
        "kind": "サービス",
        "icon": GITHUB_ICON,
        "icon_size": 150,
        "body": [
            "GitHub は、作ったコードを保存し、変更の履歴を管理するためのサービスです。",
            "今回は、ローカル環境で作ったWebサイトのデータをWebサービスであるGitHubに保存し、連携先のサービスへの自動展開を行うために使いました。",
            "本来なら、もっと変更管理やバージョン管理をしっかりと行いながら使います。",
        ],
        "summary": "コードを保存し、変更履歴を管理するサービス",
    },
    {
        "filename": "08_cloudflare_pages.png",
        "name": "Cloudflare Pages",
        "kind": "サービス",
        "icon": CLOUDFLARE_ICON,
        "icon_size": 150,
        "body": [
            "Cloudflare Pages は、Webサイトを公開するためのサービスです。",
            "GitHub と連携しながら、更新したサイトを自動で公開しやすくなります。",
            "今回は、Webサイトをインターネット上に公開するために使いました。",
        ],
        "summary": "Web サイトを自動公開するホスティングサービス",
    },
    {
        "filename": "09_figma.png",
        "name": "Figma",
        "kind": "サービス",
        "icon": FIGMA_ICON,
        "icon_size": 168,
        "body": [
            "Figma は、Webサイトやアプリの画面設計を行う代表的なサービスです。",
            "AIでたたき台を作れるMakeは、HTMLやCSSに加え、Reactベースの画面部品も作れます。",
            "簡単な動きまで生成できますが、見た目のデータだけを取り出すには有料プランが必要です。",
        ],
        "summary": "画面案を作成し、チームで共有しながら進められるサービス",
    },
    {
        "filename": "10_obsidian.png",
        "name": "Obsidian",
        "kind": "アプリ",
        "icon": OBSIDIAN_ICON,
        "icon_size": 168,
        "body": [
            "Obsidianは、メモや資料をMarkdownで整理するためのアプリです。",
            "ローカルファイルを中心に扱いやすく、Codexが情報を蓄えたり取り出したりする場所として使えます。",
            "今回は、実演で使う知識の保管先として扱います。",
        ],
        "summary": "Codexの知識を蓄積・参照するノートアプリ",
    },
    {
        "filename": "11_notion.png",
        "name": "Notion",
        "kind": "サービス",
        "icon": NOTION_ICON,
        "icon_size": 168,
        "body": [
            "Notionは、メモ、ドキュメント、データベースをクラウド上で管理できるサービスです。",
            "Obsidianとは前提が異なり、ローカル中心か、クラウド共有中心かで向き不向きが変わります。",
            "今回は実演しませんが、共有や運用を重視する場合はNotion採用もあり得ます。",
        ],
        "summary": "共有や運用を重視する場合に候補になる情報整理サービス",
    },
]


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size=size)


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


def draw_wrapped(draw: ImageDraw.ImageDraw, text: str, font, x: int, y: int, width: int, fill):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if draw.textlength(candidate, font=font) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)

    # Fallback for Japanese text without spaces.
    if len(lines) == 1 and draw.textlength(lines[0], font=font) > width:
        lines = []
        current = ""
        for ch in text:
            candidate = f"{current}{ch}"
            if current and draw.textlength(candidate, font=font) > width:
                lines.append(current)
                current = ch
            else:
                current = candidate
        if current:
            lines.append(current)

    line_h = font.size + 14
    for line in lines:
        draw.text((x, y), line, font=font, fill=fill)
        y += line_h
    return y


def render_slide(spec: dict):
    slide = Image.new("RGB", SLIDE_SIZE, "white")
    draw = ImageDraw.Draw(slide)

    title_font = load_font(FONT_BOLD, 42)
    name_font = load_font(FONT_BOLD, 52)
    kind_font = load_font(FONT_BOLD, 24)
    body_font = load_font(FONT_REGULAR, 36)
    summary_font = load_font(FONT_BOLD, 34)

    draw.text((80, TITLE_Y), "使用技術の説明", font=title_font, fill=(36, 36, 36))
    draw.line((80, 128, 1840, 128), fill=(225, 225, 225), width=3)

    icon = fit_icon(crop_icon(spec["icon"]), spec["icon_size"])
    slot_x, slot_y, slot_w, slot_h = ICON_BOX
    icon_x = slot_x + (slot_w - icon.width) // 2
    icon_y = slot_y + (slot_h - icon.height) // 2
    slide.paste(icon, (icon_x, icon_y), icon)

    draw.text((TEXT_LEFT, 198), spec["name"], font=name_font, fill=(22, 22, 22))
    draw.rounded_rectangle((TEXT_LEFT, 272, TEXT_LEFT + 132, 316), radius=12, fill=(245, 247, 250))
    draw.text((TEXT_LEFT + 16, 279), spec["kind"], font=kind_font, fill=(80, 88, 96))

    y = 380
    for paragraph in spec["body"]:
        y = draw_wrapped(draw, paragraph, body_font, TEXT_LEFT, y, TEXT_WIDTH, (44, 44, 44))
        y += 28

    box_y = 820
    draw.rounded_rectangle((TEXT_LEFT, box_y, 1720, box_y + 120), radius=24, fill=(242, 245, 248))
    draw.rounded_rectangle((TEXT_LEFT, box_y, TEXT_LEFT + 8, box_y + 120), radius=4, fill=(50, 86, 235))
    draw.text((TEXT_LEFT + 34, box_y + 38), spec["summary"], font=summary_font, fill=(16, 16, 16))

    slide.save(OUT_DIR / spec["filename"], quality=95)


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for slide in SLIDES:
        render_slide(slide)


if __name__ == "__main__":
    main()
