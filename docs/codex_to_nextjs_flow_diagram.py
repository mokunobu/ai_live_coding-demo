from pathlib import Path

from diagrams import Cluster, Diagram
from diagrams.custom import Custom
from diagrams.onprem.client import User


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
FILE_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/azure/general/file.png"
)

graph_attrs = {
    "pad": "0.7",
    "nodesep": "0.8",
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
    "fontsize": "20",
}


with Diagram(
    "Codexで Next.js のプロダクトを作成する",
    filename="docs/final-assets/tech-slides/14_codex_to_nextjs_flow",
    show=False,
    direction="LR",
    outformat="png",
    graph_attr=graph_attrs,
    node_attr=node_attrs,
    edge_attr=edge_attrs,
):
    creator = User("制作者")

    with Cluster("ローカル環境", graph_attr={"labeljust": "r", "labelloc": "t", "fontsize": "22", "fontname": "Helvetica"}):
        source = Custom("画面データ", str(FILE_ICON))
        codex = Custom("Codex\n実装を進める", str(ROOT / "docs/assets/codex-node.png"))
        nextjs = Custom("Next.js\nプロダクトを作成", str(ROOT / "docs/assets/nextjs-node.png"))

    creator >> codex
    source >> codex
    codex >> nextjs
