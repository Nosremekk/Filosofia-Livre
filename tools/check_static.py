"""Confere a saída Astro local com Python 3.10+, sem fazer requisições."""
import json
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"


def require(condition, message):
    if not condition:
        raise ValueError(message)


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.path = "/" + file.relative_to(DIST).as_posix().removesuffix("index.html")
        self.ids = set()
        self.links = []
        self.canonical = None
        self.robots = ""
        self.heading_count = 0
        self.paragraphs = []
        self.in_main = False
        self.item_links = []
        self.parts = None
        self.feed(file.read_text(encoding="utf8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "main":
            self.in_main = True
        if self.in_main:
            if tag == "li":
                self.item_links.append(None)
            elif tag == "a" and self.item_links:
                self.item_links[-1] = data["href"]
            elif tag == "p":
                self.parts = []
        if "id" in data:
            require(data["id"] not in self.ids, f"ID duplicado em {self.path}: {data['id']}")
            self.ids.add(data["id"])
        if tag == "h1":
            self.heading_count += 1
        if tag == "a":
            self.links.append(data["href"])
        if tag == "meta" and data.get("name") == "robots":
            self.robots = data["content"]
        if tag == "link" and data.get("rel") == "canonical":
            self.canonical = data["href"]
        if tag in ("script", "img", "iframe") and "src" in data:
            self.check_asset(data["src"])
        if tag == "link" and data.get("rel") == "stylesheet":
            self.check_asset(data["href"])

    def handle_data(self, data):
        if self.parts is not None:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
        elif tag == "li" and self.item_links:
            self.item_links.pop()
        elif tag == "p" and self.parts is not None:
            href = self.item_links[-1] if self.item_links else None
            self.paragraphs.append((href, normalize("".join(self.parts))))
            self.parts = None

    def check_asset(self, url):
        parsed = urlsplit(urljoin(self.path, url))
        require(not parsed.netloc and not parsed.scheme, f"Requisição externa em {self.path}: {url}")
        require((DIST / parsed.path.lstrip("/")).is_file(), f"Arquivo ausente: {url}")


def normalize(value):
    return " ".join(value.split())


def check_readings(pages):
    notes = json.loads((ROOT / "data/roteiros.json").read_text(encoding="utf8"))
    lessons = json.loads((ROOT / "data/aulas.json").read_text(encoding="utf8"))
    require(lessons.keys() <= notes.keys(), "Aula sem roteiro")
    expected = Counter()
    for topic, note in notes.items():
        path = f"/topicos/{topic}/"
        require(path in pages, f"Roteiro sem página em {path}")
        texts = [text for _, text in pages[path].paragraphs]
        for key in ("contexto", "atividade", "leitura", "notaEditorial"):
            if note.get(key):
                require(normalize(note[key]) in texts, f"Revisar {key} em {path}")
        if topic in lessons:
            lesson = lessons[topic]
            for key in ("pergunta", "guia", "resolucao", "revisao"):
                require(normalize(lesson[key]) in texts, f"Revisar {key} da aula em {path}")
            for paragraph in lesson["desenvolvimento"]:
                require(normalize(paragraph) in texts, f"Desenvolvimento incompleto em {path}")
            limit = normalize("Alcance da resposta · " + lesson["limite"])
            require(limit in texts, f"Revisar alcance da resposta em {path}")
        label = f"Referência candidata · {note['nivelProposto']} (nível proposto)"
        require(texts.count(label) == 1, f"Revisar estado e nível da leitura em {path}")
        expected[path, normalize("Candidata · " + note["leitura"])] += 1

    require("/bibliografia/" in pages, "Índice bibliográfico ausente")
    entries = pages["/bibliografia/"].paragraphs
    actual = Counter((href, text) for href, text in entries if text.startswith("Candidata · "))
    require(actual == expected, f"Vínculos ausentes: {expected - actual}. Inesperados: {actual - expected}")
    catalog = json.loads((ROOT / "data/catalog.json").read_text(encoding="utf8"))
    if not catalog["resources"]:
        require(not any(text.startswith("Recomendada · ") for _, text in entries),
                "Recomendação sem recurso no catálogo")
    print(f"{len(lessons)} aulas, {len(notes)} roteiros e vínculos candidatos conferidos")


def main():
    domain = json.loads((ROOT / "data/site.json").read_text(encoding="utf8"))["domain"]
    pages = {page.path: page for page in map(Page, DIST.rglob("index.html"))}
    require("/" in pages and "/disciplinas/" in pages, "Execute npm run verify antes desta conferência")
    count = 0
    for path, page in pages.items():
        require(page.heading_count == 1, f"Título principal ausente ou duplicado em {path}")
        if domain:
            require(page.canonical == domain + path and "noindex" not in page.robots, path)
        else:
            require(page.canonical is None and "noindex" in page.robots, path)
        for href in page.links:
            target = urlsplit(urljoin(path, href))
            if target.netloc or target.scheme:
                require(target.scheme == "https" and target.hostname, f"Link externo sem HTTPS: {href}")
                continue
            require(target.path in pages, f"Destino inexistente em {path}: {href}")
            if target.fragment:
                require(unquote(target.fragment) in pages[target.path].ids, f"Âncora inválida em {path}: {href}")
            count += 1
    check_readings(pages)
    sitemap = ElementTree.parse(DIST / "sitemap.xml")
    locations = [node.text for node in sitemap.findall(".//{*}loc")]
    expected = sorted(domain + path for path in pages) if domain else []
    require(sorted(locations) == expected, "Sitemap e páginas divergem")
    robots = (DIST / "robots.txt").read_text(encoding="utf8")
    require((f"Sitemap: {domain}/sitemap.xml" if domain else "Disallow: /") in robots, "Revisar robots.txt")
    print(f"{len(pages)} páginas, {count} links internos, recursos locais e indexação conferidos")


if __name__ == "__main__":
    main()
