from pathlib import Path

from diagrams import Cluster, Diagram, Edge
from diagrams.custom import Custom
from diagrams.onprem.client import User
from diagrams.onprem.vcs import Github


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")
FOLDER_ICON = Path(
    "/Users/mokunobu/Library/Python/3.9/lib/python/site-packages/resources/azure/general/folder-blank.png"
)

graph_attrs = {
    "pad": "0.5",
    "nodesep": "0.8",
    "ranksep": "1.0",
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
    "ライブコーディングの準備",
    filename="docs/final-assets/tech-slides/10_repo_setup_explain",
    show=False,
    direction="LR",
    outformat="png",
    graph_attr=graph_attrs,
    node_attr=node_attrs,
    edge_attr=edge_attrs,
):
    creator = User("制作者")
    github = Github("GitHub\n空のリポジトリを作成")
    local_repo = Custom("手元のPC\nここから実装を開始", str(ROOT / "docs/assets/nextjs-node.png"))

    creator >> Edge(label="GitHub上で直接作成") >> github >> Edge(label="リポジトリの入れ物を取得") >> local_repo


with Diagram(
    "ライブコーディングの準備 フロー図",
    filename="docs/final-assets/tech-slides/11_repo_setup_flow",
    show=False,
    direction="LR",
    outformat="png",
    graph_attr=graph_attrs,
    node_attr=node_attrs,
    edge_attr=edge_attrs,
):
    creator = User("制作者")
    github = Github("GitHub\n新しいリポジトリ")

    with Cluster("ローカル環境", graph_attr={"labeljust": "r", "labelloc": "t"}):
        local_repo = Custom("リポジトリを取得", str(FOLDER_ICON))

    creator >> Edge(label="Step 1\n空のリポジトリを作成") >> github >> Edge(label="Step 2\n手元のPCへ取得") >> local_repo
