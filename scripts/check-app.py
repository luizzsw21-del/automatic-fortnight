#!/usr/bin/env python3
"""Valida os arquivos essenciais do Meu Preparatório antes da publicação."""
from html.parser import HTMLParser
from pathlib import Path
import json
import subprocess
import tempfile
import sys

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"

class AppParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.scripts = []
        self.in_script = False
        self.current_script = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "script":
            self.in_script = True
            self.current_script = []

    def handle_data(self, data):
        if self.in_script:
            self.current_script.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.in_script:
            self.scripts.append("".join(self.current_script))
            self.in_script = False
            self.current_script = []

def fail(message):
    print("ERRO:", message, file=sys.stderr)
    raise SystemExit(1)

for name in ("index.html", "manifest.webmanifest", "icon.svg", "sw.js"):
    path = ROOT / name
    if not path.is_file() or path.stat().st_size == 0:
        fail(f"arquivo obrigatório ausente ou vazio: {name}")

html = INDEX.read_text(encoding="utf-8")
parser = AppParser()
parser.feed(html)
parser.close()

required_ids = {
    "nav", "page-home", "page-courses", "page-laws", "page-questions",
    "page-simulator", "page-tutor", "page-flashcards", "page-planner",
    "page-progress", "page-admin", "modalBack", "modalTitle", "modalBody"
}
missing = sorted(required_ids - parser.ids)
if missing:
    fail("seções/elementos essenciais ausentes: " + ", ".join(missing))

if '<html lang="pt-BR">' not in html or "<title>Meu Preparatório" not in html:
    fail("idioma ou título principal não confere")

for course in ("PMPA", "PMTO", "PMSP"):
    if course not in html:
        fail(f"trilha {course} não encontrada")

if "function init()" not in html or "seedStarterQuestions" not in html:
    fail("inicialização ou questões de demonstração não encontradas")
if "serviceWorker.register" not in html:
    fail("registro do service worker não encontrado")

try:
    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
except (ValueError, OSError) as exc:
    fail(f"manifest.webmanifest inválido: {exc}")

if manifest.get("name") != "Meu Preparatório" or manifest.get("start_url") != "./":
    fail("identidade ou start_url do manifesto inválido")
if not manifest.get("icons"):
    fail("manifesto sem ícones")

if not parser.scripts:
    fail("nenhum bloco JavaScript encontrado")
inline_js = "\n".join(parser.scripts)
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as js_file:
    js_file.write(inline_js)
    js_file.flush()
    try:
        subprocess.run(["node", "--check", js_file.name], check=True, capture_output=True, text=True)
    except FileNotFoundError:
        print("AVISO: Node.js não está disponível; sintaxe JavaScript não foi verificada.")
    except subprocess.CalledProcessError as exc:
        fail("erro de sintaxe JavaScript: " + (exc.stderr.strip() or exc.stdout.strip()))

print("OK: estrutura HTML, trilhas, manifesto, PWA e JavaScript validados.")
