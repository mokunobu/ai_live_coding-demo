from pathlib import Path

from diagrams import Cluster, Diagram
from diagrams.custom import Custom
from diagrams.onprem.client import User, Users
from diagrams.onprem.vcs import Github
from diagrams.saas.cdn import Cloudflare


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
    "GitHub から Cloudflare へデプロイして外部公開する",
    filename="docs/final-assets/tech-slides/16_github_to_cloudflare_flow",
    show=False,
    direction="LR",
    outformat="png",
    graph_attr=graph_attrs,
    node_attr=node_attrs,
    edge_attr=edge_attrs,
):
    creator = User("制作者")
    viewer = Users("閲覧ユーザー")
    github = Github("GitHub")
    with Cluster("Cloudflare", graph_attr={"fontsize": "22", "fontname": "Helvetica"}):
        pages = Cloudflare("Cloudflare Pages")
        public_site = Custom("外部公開", str(ROOT / "docs/assets/nextjs-node.png"))

    creator >> pages >> public_site >> viewer
    github >> pages
