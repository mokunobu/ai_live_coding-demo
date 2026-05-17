from pathlib import Path

from diagrams import Cluster, Diagram
from diagrams.custom import Custom
from diagrams.onprem.client import User
from diagrams.onprem.vcs import Github


ROOT = Path("/Users/mokunobu/GitHub/ai_live_coding-demo")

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
    "Next.js のプロダクトを GitHub へ保存する",
    filename="docs/final-assets/tech-slides/15_nextjs_to_github_flow",
    show=False,
    direction="LR",
    outformat="png",
    graph_attr=graph_attrs,
    node_attr=node_attrs,
    edge_attr=edge_attrs,
):
    creator = User("制作者")
    github = Github("GitHub")

    with Cluster("ローカル環境", graph_attr={"labeljust": "r", "labelloc": "t", "fontsize": "22", "fontname": "Helvetica"}):
        codex = Custom("Codex\nGitHubへアップロード", str(ROOT / "docs/assets/codex-node.png"))
        nextjs = Custom("Next.js", str(ROOT / "docs/assets/nextjs-node.png"))

    creator >> codex >> nextjs >> github
