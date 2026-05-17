from pathlib import Path

from diagrams import Cluster, Diagram, Edge
from diagrams.custom import Custom
from diagrams.onprem.client import User


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
FILE_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/azure/general/file.png"
)

graph_attrs = {
    "pad": "0.7",
    "nodesep": "0.7",
    "ranksep": "1.2",
    "splines": "spline",
    "fontname": "Helvetica",
    "bgcolor": "white",
    "labelloc": "t",
    "fontsize": "24",
}

node_attrs = {
    "fontname": "Helvetica",
    "fontsize": "18",
}

edge_attrs = {
    "penwidth": "2.8",
    "color": "#7a8a99",
    "fontname": "Helvetica",
    "fontsize": "42",
}


with Diagram(
    "Stitchで作成した画面をローカル環境へ取り込む",
    filename="docs/final-assets/tech-slides/13_stitch_to_codex_flow",
    show=False,
    direction="LR",
    outformat="png",
    graph_attr=graph_attrs,
    node_attr=node_attrs,
    edge_attr=edge_attrs,
):
    creator = User("制作者")
    stitch = Custom("Stitch\n画面案を作成", str(ROOT / "docs/assets/stitch-node.png"))
    mcp = Custom("MCP\n接続", str(ROOT / "docs/assets/mcp-official.png"))

    with Cluster("ローカル環境", graph_attr={"labeljust": "r", "labelloc": "t", "fontsize": "22", "fontname": "Helvetica"}):
        codex = Custom("Codex\n取得を実行", str(ROOT / "docs/assets/codex-node.png"))
        fetched = Custom("画面データ", str(FILE_ICON))

    creator >> codex
    codex << Edge(minlen="2") << mcp << Edge(minlen="2") << stitch
    codex >> fetched
