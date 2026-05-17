from pathlib import Path

from diagrams import Diagram, Edge
from diagrams.custom import Custom
from diagrams.onprem.client import User


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")

graph_attrs = {
    "pad": "0.9",
    "nodesep": "0.55",
    "ranksep": "1.45",
    "splines": "spline",
    "fontname": "Helvetica",
    "bgcolor": "white",
    "labelloc": "t",
    "fontsize": "26",
    "rankdir": "LR",
}

node_attrs = {
    "fontname": "Helvetica",
    "fontsize": "20",
}

edge_attrs = {
    "penwidth": "2.8",
    "color": "#7a8a99",
    "fontname": "Helvetica",
    "fontsize": "22",
    "minlen": "2",
}


with Diagram(
    "Webサイトの画面を作る3つのパターン",
    filename="docs/final-assets/tech-slides/12_screen_creation_patterns",
    show=False,
    direction="LR",
    outformat="png",
    graph_attr=graph_attrs,
    node_attr=node_attrs,
    edge_attr=edge_attrs,
):
    creator = User("制作者")

    codex = Custom("Codex\n直接HTML作成を指示", str(ROOT / "docs/assets/codex-node.png"))
    figma = Custom("Figma Make\n専用AIに画面構成作成を指示", str(ROOT / "docs/assets/figma-node.png"))
    stitch = Custom("Stitch\n専用AIに画面構成作成を指示", str(ROOT / "docs/assets/stitch-node.png"))

    creator >> codex
    creator >> figma
    creator >> stitch
