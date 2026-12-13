#!/usr/bin/env python3
"""Convert the Word manuscript into Markdown pages for the site.

    python3 -I scripts/convert_book.py

Reads   _source_materials/BHM Ent... Book/Fundamentals_of_Entrepreneurship_BHM_Textbook_Draft2.docx
Writes  src/content/book/chapter-N/<subunit-slug>.md   one page per syllabus subunit
        src/content/book/chapter-N/index.md            chapter opener + end matter
        src/content/extras/<slug>.md                   appendices, glossary, preface ...
        public/images/book/*                           figures from the manuscript

Generated files are overwritten on every run. Put hand-written material in
src/content/additions/ instead; those files are never touched by this script.
Standard library only.
"""
from __future__ import annotations

import html
import json
import re
import shutil
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
DOCX = ROOT / "_source_materials" / "BHM Ent... Book" / "Fundamentals_of_Entrepreneurship_BHM_Textbook_Draft2.docx"
BOOK_OUT = ROOT / "src" / "content" / "book"
EXTRAS_OUT = ROOT / "src" / "content" / "extras"
IMG_OUT = ROOT / "public" / "images" / "book"
MAP = json.loads((ROOT / "src" / "data" / "syllabus-map.json").read_text())

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
WP = "{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}"
PR = "{http://schemas.openxmlformats.org/package/2006/relationships}"

BOX_KINDS = {
    "CASE STUDY": "case", "OPENING CASE": "case", "THINK CRITICALLY": "think",
    "FROM THE AUTHOR": "author", "HOSPITALITY INSIGHT": "insight", "NEPAL SPOTLIGHT": "nepal",
    "DID YOU KNOW?": "fact", "FUN FACT": "fact", "FUN FACTS": "fact", "LEARNING OBJECTIVES": "objectives",
    "EXAM TIP": "exam",
}

EXTRAS = {  # Heading1 text -> (slug, title, description)
    "Preface": ("preface", "Preface", "Why this hospitality-focused entrepreneurship textbook was written and how to use it."),
    "Appendix A: Sample Business Plan": ("sample-business-plan", "Sample Business Plan: Himalayan Nest Eco-Lodge",
                                         "A complete sample business plan for a 12-room eco-lodge in Ghandruk, with three-year projections and a Business Model Canvas."),
    "Appendix B: Integrative Case Studies": ("integrative-cases", "Integrative Case Studies",
                                             "Four cases that connect concepts across several chapters of MGT 312."),
    "Appendix C: Useful Organisations for Hospitality Entrepreneurs in Nepal": (
        "organisations", "Useful Organisations for Hospitality Entrepreneurs in Nepal",
        "Government bodies, associations and support organisations relevant to hospitality start-ups in Nepal."),
    "Model Question Paper I": ("model-question-paper-1", "Model Question Paper I", "A practice paper in the Pokhara University format."),
    "Model Question Paper II": ("model-question-paper-2", "Model Question Paper II", "A second practice paper in the Pokhara University format."),
    "Glossary": ("glossary", "Glossary", "Key terms in entrepreneurship and hospitality, defined for BHM students."),
    "Bibliography": ("bibliography", "Bibliography", "Works cited across the textbook."),
}


# ------------------------------------------------------------------ helpers
def text_of(el) -> str:
    return "".join(t.text or "" for t in el.iter(W + "t"))


def style_of(p) -> str:
    s = p.find(f"{W}pPr/{W}pStyle")
    return s.get(W + "val") if s is not None else ""


def md_escape(s: str) -> str:
    s = s.replace("\\", "\\\\").replace("*", "\\*").replace("_", "\\_").replace("<", "&lt;")
    s = s.replace("[", "\\[").replace("]", "\\]").replace("`", "\\`")
    return s


def yaml_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


class Doc:
    def __init__(self, path: Path):
        self.z = zipfile.ZipFile(path)
        self.body = ET.fromstring(self.z.read("word/document.xml")).find(W + "body")
        rels = ET.fromstring(self.z.read("word/_rels/document.xml.rels"))
        self.rels = {r.get("Id"): r.get("Target") for r in rels.iter(PR + "Relationship")}
        self.numfmt = self._numbering()
        self.images: set[str] = set()

    def _numbering(self) -> dict[tuple[str, int], str]:
        try:
            root = ET.fromstring(self.z.read("word/numbering.xml"))
        except KeyError:
            return {}
        abstract = {}
        for an in root.findall(W + "abstractNum"):
            lv = {}
            for l in an.findall(W + "lvl"):
                f = l.find(W + "numFmt")
                lv[int(l.get(W + "ilvl"))] = f.get(W + "val") if f is not None else "bullet"
            abstract[an.get(W + "abstractNumId")] = lv
        out = {}
        for n in root.findall(W + "num"):
            aid = n.find(W + "abstractNumId").get(W + "val")
            for lvl, fmt in abstract.get(aid, {}).items():
                out[(n.get(W + "numId"), lvl)] = fmt
        return out

    # --------------------------------------------------------- inline
    def inline(self, p) -> str:
        segs: list[list] = []  # [text, bold, italic, link]

        def add_run(r, link=None):
            rpr = r.find(W + "rPr")
            b = rpr is not None and rpr.find(W + "b") is not None and rpr.find(W + "b").get(W + "val") not in ("0", "false")
            i = rpr is not None and rpr.find(W + "i") is not None and rpr.find(W + "i").get(W + "val") not in ("0", "false")
            for child in r:
                if child.tag == W + "t":
                    t = child.text or ""
                    if segs and segs[-1][1:] == [b, i, link]:
                        segs[-1][0] += t
                    else:
                        segs.append([t, b, i, link])
                elif child.tag in (W + "br", W + "cr"):
                    segs.append(["\n", False, False, None])
                elif child.tag == W + "tab":
                    segs.append([" ", False, False, None])
                elif child.tag == W + "drawing":
                    blip = child.find(f".//{A}blip")
                    if blip is not None and blip.get(R + "embed") in self.rels:
                        target = self.rels[blip.get(R + "embed")]
                        name = Path(target).name
                        self.images.add(target)
                        pr = child.find(f".//{WP}docPr")
                        alt = (pr.get("descr") or pr.get("title") or "") if pr is not None else ""
                        segs.append([f"\x00IMG{name}\x00{alt}\x00", False, False, None])

        for child in p:
            if child.tag == W + "r":
                add_run(child)
            elif child.tag == W + "hyperlink":
                link = self.rels.get(child.get(R + "id"))
                for r in child.iter(W + "r"):
                    add_run(r, link)
            elif child.tag in (W + "ins", W + "smartTag", W + "sdt"):
                for r in child.iter(W + "r"):
                    add_run(r)

        out = []
        for t, b, i, link in segs:
            if t.startswith("\x00IMG"):
                _, name, alt, _ = t.split("\x00")
                name = name[3:]  # strip the IMG marker
                out.append(f"\n\n![{md_escape(alt or 'Figure')}](/images/book/{name})\n\n")
                continue
            if t == "\n":
                out.append("<br/>")
                continue
            lead = t[: len(t) - len(t.lstrip())]
            trail = t[len(t.rstrip()):]
            core = md_escape(t.strip())
            if not core:
                out.append(t)
                continue
            if i:
                core = f"*{core}*"
            if b:
                core = f"**{core}**"
            if link:
                core = f"[{core}]({link})"
            out.append(lead + core + trail)
        return "".join(out).strip()

    def all_bold(self, p) -> bool:
        runs = [r for r in p.iter(W + "r") if text_of(r).strip()]
        if not runs:
            return False
        for r in runs:
            b = r.find(f"{W}rPr/{W}b")
            if b is None or b.get(W + "val") in ("0", "false"):
                return False
        return True

    # --------------------------------------------------------- blocks
    def list_info(self, p):
        np = p.find(f"{W}pPr/{W}numPr")
        if np is None:
            return None
        nid = np.find(W + "numId")
        lvl = np.find(W + "ilvl")
        nid = nid.get(W + "val") if nid is not None else "0"
        lvl = int(lvl.get(W + "val")) if lvl is not None else 0
        if nid == "0":
            return None
        fmt = self.numfmt.get((nid, lvl), "bullet")
        return lvl, fmt != "bullet"

    def render(self, elements, heading_shift=0, skip_first_box_title=False) -> str:
        lines: list[str] = []
        counters: dict[int, int] = {}
        prev_list = False
        for el in elements:
            if el.tag == W + "p":
                st = style_of(el)
                inner = self.inline(el)
                if not inner:
                    continue
                li = self.list_info(el)
                if li:
                    lvl, ordered = li
                    for k in [k for k in counters if k > lvl]:
                        counters.pop(k)
                    counters[lvl] = counters.get(lvl, 0) + 1
                    marker = f"{counters[lvl]}." if ordered else "-"
                    if not prev_list:
                        lines.append("")
                    lines.append("   " * lvl + f"{marker} {inner}")
                    prev_list = True
                    continue
                counters.clear()
                if prev_list:
                    lines.append("")
                prev_list = False
                if st.startswith("Heading"):
                    level = int(re.sub(r"\D", "", st) or 2) + heading_shift
                    level = max(2, min(level, 4))
                    lines.append(f"\n{'#' * level} {text_of(el).strip()}\n")
                elif m := re.match(r"^((?:Table|Figure) [A-Z]?\d+(?:\.\d+)?:)\s*(.*)$", text_of(el).strip()):
                    lines.append(f"\n<p class=\"caption\"><strong>{html.escape(m.group(1))}</strong> {html.escape(m.group(2))}</p>\n")
                elif re.match(r"^Source:", text_of(el).strip()):
                    lines.append(f"\n<p class=\"source\">{html.escape(text_of(el).strip())}</p>\n")
                elif self.all_bold(el) and len(text_of(el).strip()) < 90 and not text_of(el).strip().endswith((".", ":")) and "![" not in inner:
                    lines.append(f"\n{'#' * (3 if heading_shift < 0 else 4)} {text_of(el).strip()}\n")
                else:
                    lines.append(f"\n{inner}\n")
            elif el.tag == W + "tbl":
                counters.clear()
                if prev_list:
                    lines.append("")
                prev_list = False
                lines.append(self.table(el))
        md = "\n".join(lines)
        md = re.sub(r"\n{3,}", "\n\n", md)
        # Use the figure caption that follows an image as its alt text.
        md = re.sub(r'!\[Figure\]\(([^)]+)\)\n\n<p class="caption"><strong>([^<]+)</strong> ([^<]*)</p>',
                    lambda m: f'![{html.unescape(m.group(2) + " " + m.group(3))}]({m.group(1)})\n\n<p class="caption"><strong>{m.group(2)}</strong> {m.group(3)}</p>', md)
        return md.strip() + "\n"

    def table(self, tbl) -> str:
        rows = tbl.findall(W + "tr")
        cells0 = rows[0].findall(W + "tc") if rows else []
        if len(rows) == 1 and len(cells0) == 1:
            return self.box(cells0[0])
        grid = []
        for tr in rows:
            row = []
            for tc in tr.findall(W + "tc"):
                parts = []
                for p in tc.iter(W + "p"):
                    t = self.inline(p).replace("\n", " ").replace("|", "\\|")
                    if t:
                        parts.append(("• " + t) if self.list_info(p) else t)
                row.append("<br/>".join(parts))
            grid.append(row)
        width = max(len(r) for r in grid)
        grid = [r + [""] * (width - len(r)) for r in grid]
        out = ["", "| " + " | ".join(grid[0]) + " |", "|" + "---|" * width]
        out += ["| " + " | ".join(r) + " |" for r in grid[1:]]
        return "\n".join(out) + "\n"

    def box(self, tc) -> str:
        children = [c for c in tc if c.tag in (W + "p", W + "tbl")]
        first = next((c for c in children if c.tag == W + "p" and text_of(c).strip()), None)
        head = text_of(first).strip() if first is not None else ""
        label, _, title = head.partition("|")
        label = label.strip()
        kind = next((v for k, v in BOX_KINDS.items() if label.upper().startswith(k)), None)
        if label.upper().startswith("CHAPTER OUTLINE"):
            return ""  # the sidebar already shows the outline
        if kind is None:
            return "\n" + self.render(children) + "\n"
        if kind == "objectives":
            body = self.render([c for c in children if c is not first] if title else children[1:])
            heading = "Learning Objectives"
            first_txt = head.replace("LEARNING OBJECTIVES", "").strip()
            body = (md_escape(first_txt) + "\n\n" + body) if first_txt else body
        else:
            body = self.render([c for c in children if c is not first])
            heading = title.strip() or label.title()
        label_txt = label.title() if label.isupper() else label
        return (f'\n<aside class="callout callout-{kind}" data-label="{label_txt}">\n\n'
                f'<p class="callout-title"><span class="callout-label">{html.escape(label_txt)}</span> {html.escape(heading) if heading != label_txt else ""}</p>\n\n'
                f"{body}\n</aside>\n")


# ------------------------------------------------------------------- split
def description(md: str) -> str:
    for block in md.split("\n\n"):
        b = block.strip()
        if b and not b.startswith(("#", "<", "|", "-", "!", "1.")):
            plain = re.sub(r"[*_\\\[\]]", "", re.sub(r"\]\([^)]*\)", "]", b))
            return (plain[:152].rsplit(" ", 1)[0] + "…") if len(plain) > 155 else plain
    return ""


def main() -> None:
    if not DOCX.exists():
        sys.exit(f"Missing {DOCX}")
    doc = Doc(DOCX)
    els = [e for e in doc.body if e.tag in (W + "p", W + "tbl")]

    # Group elements by Heading1
    sections: list[tuple[str, list]] = []
    for e in els:
        if e.tag == W + "p" and style_of(e) == "Heading1":
            sections.append((text_of(e).strip(), []))
        elif sections:
            sections[-1][1].append(e)

    chapters = {c["title"]: c for c in MAP["chapters"]}
    for d in (BOOK_OUT, EXTRAS_OUT, IMG_OUT):
        if d.exists():
            shutil.rmtree(d)
        d.mkdir(parents=True)

    written = 0
    for title, body in sections:
        if title in chapters:
            ch = chapters[title]
            n = ch["number"]
            subs = {s["code"]: s for s in ch["subunits"]}
            outdir = BOOK_OUT / f"chapter-{n}"
            outdir.mkdir()
            intro, end, cur, groups = [], [], None, {}
            for e in body:
                if e.tag == W + "p" and style_of(e) == "Heading2":
                    t = text_of(e).strip()
                    m = re.match(r"^(\d+\.\d+)\s", t)
                    if m and m.group(1) in subs:
                        cur = m.group(1)
                        groups[cur] = []
                        continue
                    cur = "END"
                    end.append(e)
                    continue
                if cur is None:
                    if e.tag == W + "p" and text_of(e).strip() in ("CHAPTER", str(n)):
                        continue
                    intro.append(e)
                elif cur == "END":
                    end.append(e)
                else:
                    groups[cur].append(e)
            missing = set(subs) - set(groups)
            if missing:
                sys.exit(f"Chapter {n}: no content found for {sorted(missing)}")
            for order, (code, s) in enumerate(subs.items(), start=1):
                md = doc.render(groups[code], heading_shift=-1)
                fm = {"title": s["title"], "code": code, "chapter": n, "order": order, "page": s["slug"],
                      "description": description(md)}
                (outdir / f"{s['slug']}.md").write_text(
                    "---\n" + "\n".join(f"{k}: {yaml_str(v) if isinstance(v, str) else v}" for k, v in fm.items())
                    + "\n---\n\n" + md, encoding="utf-8")
                written += 1
            intro_md = doc.render(intro, heading_shift=-1)
            end_md = doc.render(end, heading_shift=0)
            fm = {"title": ch["title"], "code": str(n), "chapter": n, "order": 0, "page": "index",
                  "description": f"Chapter {n} of the MGT 312 Fundamentals of Entrepreneurship textbook for BHM: {ch['title']}."}
            head = lambda f: "---\n" + "\n".join(f"{k}: {yaml_str(v) if isinstance(v, str) else v}" for k, v in f.items()) + "\n---\n\n"
            (outdir / "index.md").write_text(head(fm) + intro_md, encoding="utf-8")
            fm_end = {**fm, "title": f"{ch['title']}: Summary and Review", "order": 999, "page": "end-matter"}
            (outdir / "end-matter.md").write_text(head(fm_end) + end_md, encoding="utf-8")
            written += 2
        elif title in EXTRAS:
            slug, t, desc = EXTRAS[title]
            md = doc.render(body, heading_shift=0)
            (EXTRAS_OUT / f"{slug}.md").write_text(
                f"---\ntitle: {yaml_str(t)}\ndescription: {yaml_str(desc)}\n---\n\n{md}", encoding="utf-8")
            written += 1

    for target in sorted(doc.images):
        src = "word/" + target if not target.startswith("word/") else target
        (IMG_OUT / Path(target).name).write_bytes(doc.z.read(src))
    print(f"Wrote {written} pages and {len(doc.images)} images")


if __name__ == "__main__":
    main()
