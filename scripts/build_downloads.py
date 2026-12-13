#!/usr/bin/env python3
"""Build /public/downloads from ./_source_materials.

Usage:
    python3 -m venv .venv-downloads && .venv-downloads/bin/pip install -r scripts/requirements-downloads.txt
    .venv-downloads/bin/python scripts/build_downloads.py

Needs LibreOffice (soffice) for DOCX/PPTX/HTML -> PDF; Pillow for
recompressing slide images. Writes public/downloads/** and
src/data/resources.generated.json (the manifest the site reads).

Publishing rules (see the user's decisions, 2026-12-13):
  - private, never copied: mid-term / end-term question sets, course plan,
    third-party textbook (PDFDrive), author notes and to-do list.
  - the PU syllabus is published unchanged, credited to Pokhara University.
"""
from __future__ import annotations

import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

from PIL import Image
from pypdf import PdfReader, PdfWriter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_source_materials"
OUT = ROOT / "public" / "downloads"
DATA = ROOT / "src" / "data"
SOFFICE = shutil.which("soffice") or "/Applications/LibreOffice.app/Contents/MacOS/soffice"
MAX_FILE = 24 * 1024 * 1024  # Cloudflare Pages per-file limit is 25 MiB

BOOK = SRC / "BHM Ent... Book" / "Fundamentals_of_Entrepreneurship_BHM_Textbook_Draft2.docx"
SLIDES = SRC / "Teaching Slides"
SYLLABUS_PDF = SRC / "BHM - Entrepreneurship Syllabus.pdf"
PAST_PAPERS = SRC / "Pokhara University - Fundamentals of Entrepreneurship Question Papers (2024-2025).docx"
ASSIGNMENT = SRC / "Assignment 1_ Fundamentals of Entrepreneurship.docx"
PROJECT = SRC / "Project Work_ Individual Hospitality Business Plan.docx"

BOOK_TITLE = "Fundamentals of Entrepreneurship: A Hospitality and Tourism Perspective"
AUTHOR = "Prem N. Gaire"
SYLLABUS_CREDIT = ("Source: Pokhara University, Faculty of Management Studies. "
                   "MGT 312 Fundamentals of Entrepreneurship (BHM, Semester V) course syllabus. "
                   "Reproduced unchanged for student reference.")

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


# ----------------------------------------------------------------- helpers
def soffice_pdf(src: Path, outdir: Path, html_in: bool = False) -> Path:
    cmd = [SOFFICE, "--headless"]
    if html_in:
        cmd += ["--infilter=HTML (StarWriter)"]
    cmd += ["--convert-to", "pdf:writer_pdf_Export" if html_in else "pdf", "--outdir", str(outdir), str(src)]
    subprocess.run(cmd, check=True, capture_output=True)
    pdf = outdir / (src.stem + ".pdf")
    if not pdf.exists():
        sys.exit(f"LibreOffice did not produce {pdf}")
    return pdf


def write_pdf_pages(docx: Path, first: int, last: int, dest: Path, title: str, tmp: Path) -> None:
    """Export a page range straight from LibreOffice so each file embeds only what it uses."""
    work = tmp / f"range-{first}-{last}"
    work.mkdir(exist_ok=True)
    opts = json.dumps({"PageRange": {"type": "string", "value": f"{first}-{last}"}})
    subprocess.run([SOFFICE, "--headless", "--convert-to", f"pdf:writer_pdf_Export:{opts}",
                    "--outdir", str(work), str(docx)], check=True, capture_output=True)
    w = PdfWriter(clone_from=work / (docx.stem + ".pdf"))
    w.add_metadata({"/Title": title, "/Author": AUTHOR})
    with open(dest, "wb") as fh:
        w.write(fh)


def html_doc(title: str, subtitle: str, body: str) -> str:
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>{html.escape(title)}</title>
<style>
body {{ font-family: 'Times New Roman', serif; font-size: 11pt; color: #1E293B; }}
h1 {{ font-family: Helvetica, Arial, sans-serif; color: #1B4332; font-size: 20pt; margin-bottom: 2pt; }}
h2 {{ font-family: Helvetica, Arial, sans-serif; color: #C25934; font-size: 14pt; margin-top: 16pt; }}
h3 {{ font-family: Helvetica, Arial, sans-serif; color: #1B4332; font-size: 12pt; margin-top: 12pt; }}
p.sub {{ color: #555555; font-size: 10pt; }}
p.meta {{ color: #555555; font-size: 9pt; }}
table {{ border-collapse: collapse; width: 100%; }}
td, th {{ border: 1px solid #999999; padding: 3pt; font-size: 10pt; vertical-align: top; }}
th {{ background: #E8EFEA; }}
.q {{ font-weight: bold; }}
table.box {{ border: 1.5px solid #C25934; }}
table.box td {{ border: none; background: #FAF8F5; padding: 8pt; font-size: 11pt; }}
</style></head><body>
<h1>{html.escape(title)}</h1><p class="sub">{html.escape(subtitle)}</p>
{body}
</body></html>"""


def html_to_pdf(html_text: str, dest: Path, tmp: Path) -> None:
    src = tmp / (dest.stem + ".html")
    src.write_text(html_text, encoding="utf-8")
    pdf = soffice_pdf(src, tmp, html_in=True)
    shutil.move(pdf, dest)


# ----------------------------------------------------- textbook chapter split
def chapter_page_ranges(reader: PdfReader) -> dict[str, tuple[int, int]]:
    """Find chapter openers ('<page> CHAPTER n ... Teaching Hours') and appendices."""
    starts: list[tuple[str, int]] = []
    for i, page in enumerate(reader.pages, start=1):
        head = " ".join((page.extract_text() or "").split()[:12])
        m = re.match(r"^\d+ CHAPTER (\d+) ", head)
        if m and "Teaching Hours" in " ".join((page.extract_text() or "").split()[:40]):
            starts.append((f"chapter-{m.group(1)}", i))
            continue
        m = re.match(r"^\d+ Appendix ([A-D]):", head)
        if m:
            starts.append((f"appendix-{m.group(1).lower()}", i))
        elif re.match(r"^\d+ Glossary ", head):
            starts.append(("glossary", i))
    ranges = {}
    for (key, first), nxt in zip(starts, starts[1:] + [("end", len(reader.pages) + 1)]):
        ranges.setdefault(key, (first, nxt[1] - 1))
    expected = [f"chapter-{n}" for n in range(1, 8)] + ["appendix-a", "appendix-b"]
    missing = [k for k in expected if k not in ranges]
    if missing:
        sys.exit(f"Could not find page ranges for: {missing}")
    return ranges


# ------------------------------------------------------- docx -> HTML cases
def _para_html(p) -> str:
    out = []
    for r in p.iter(W + "r"):
        text = "".join(t.text or "" for t in r.iter(W + "t"))
        if not text:
            continue
        esc = html.escape(text)
        if r.find(f"{W}rPr/{W}b") is not None:
            esc = f"<b>{esc}</b>"
        if r.find(f"{W}rPr/{W}i") is not None:
            esc = f"<i>{esc}</i>"
        out.append(esc)
    return "".join(out).strip()


def _style(el) -> str:
    st = el.find(f"{W}pPr/{W}pStyle")
    return st.get(W + "val") if st is not None else ""


def _is_list(p) -> bool:
    return p.find(f"{W}pPr/{W}numPr") is not None


def _text(el) -> str:
    return "".join(t.text or "" for t in el.iter(W + "t"))


def _render(elements) -> str:
    """Render a sequence of body elements (p / tbl) to simple HTML."""
    out, in_list = [], False
    for el in elements:
        tag = el.tag.split("}")[1]
        if tag == "p":
            inner = _para_html(el)
            if not inner:
                continue
            if _is_list(el):
                if not in_list:
                    out.append("<ol>")
                    in_list = True
                out.append(f"<li>{inner}</li>")
                continue
            if in_list:
                out.append("</ol>")
                in_list = False
            if _style(el).lower().startswith("heading"):
                out.append(f"<h3>{inner}</h3>")
            elif re.match(r"^(Questions|Discussion Questions|Questions for)", _text(el)):
                out.append(f"<p class='q'>{inner}</p>")
            else:
                out.append(f"<p>{inner}</p>")
        elif tag == "tbl":
            if in_list:
                out.append("</ol>")
                in_list = False
            rows = el.findall(W + "tr")
            cells = rows[0].findall(W + "tc") if rows else []
            if len(rows) == 1 and len(cells) == 1:  # a box: render its contents
                inner = [e for e in cells[0] if not re.match(r"^(OPENING CASE|CASE STUDY)\s*\|", _text(e))]
                out.append(f"<table class='box'><tr><td>{_render(inner)}</td></tr></table>")
                continue
            out.append("<table>")
            for ri, tr in enumerate(rows):
                tagc = "th" if ri == 0 else "td"
                out.append("<tr>" + "".join(
                    f"<{tagc}>{'<br/>'.join(_para_html(p) for p in tc.iter(W + 'p') if _para_html(p))}</{tagc}>"
                    for tc in tr.findall(W + "tc")) + "</tr>")
            out.append("</table>")
    if in_list:
        out.append("</ol>")
    return "\n".join(out)


def extract_cases(docx: Path) -> dict[int, list[tuple[str, str]]]:
    """Return {chapter: [(title, html)]} for opening cases, case boxes and case analyses."""
    body = ET.fromstring(zipfile.ZipFile(docx).read("word/document.xml")).find(W + "body")
    els = list(body)
    cases: dict[int, list[tuple[str, str]]] = {n: [] for n in range(1, 8)}
    chapter = 0
    titles = ["Entrepreneurship and Social Entrepreneurship", "Entrepreneurial Intentions",
              "Entrepreneurial Strategy", "Creativity and Business Idea", "International Entrepreneurship",
              "Protecting Idea and Other Legal Issues", "Business Plan"]
    i = 0
    while i < len(els):
        el = els[i]
        tag = el.tag.split("}")[1]
        style = _style(el) if tag == "p" else ""
        text = _text(el)
        if style == "Heading1":
            chapter = titles.index(text.strip()) + 1 if text.strip() in titles else 0
        if not chapter:
            i += 1
            continue
        if tag == "tbl" and re.match(r"^(OPENING CASE|CASE STUDY)\s*\|", text):
            title = re.split(r"\|", text, 1)[1]
            first_para = next((p for p in el.iter(W + "p") if _text(p).strip()), None)
            title = _text(first_para).split("|", 1)[1].strip() if first_para is not None else title[:80]
            kind = "Opening Case" if text.startswith("OPENING") else "Case Study"
            block = [el]
            # Some boxes carry their table and questions just after the box.
            j, tail = i + 1, []
            while j < len(els) and j <= i + 12:
                e = els[j]
                if e.tag == W + "p" and _style(e).startswith("Heading"):
                    break
                if e.tag == W + "tbl" and re.match(r"^(OPENING CASE|CASE STUDY)", _text(e)):
                    break
                tail.append(e)
                if e.tag == W + "p" and _text(e).startswith("Questions for Discussion"):
                    k = j + 1
                    while k < len(els) and els[k].tag == W + "p" and _is_list(els[k]):
                        tail.append(els[k])
                        k += 1
                    block += tail
                    i = k - 1
                    break
                j += 1
            cases[chapter].append((f"{kind}: {title}", _render(block)))
        elif style == "Heading2" and text.startswith("Case Analysis"):
            j = i + 1
            while j < len(els) and not (els[j].tag == W + "p" and _style(els[j]) in ("Heading1", "Heading2")):
                j += 1
            cases[chapter].append((text.strip(), _render(els[i + 1:j])))
            i = j - 1
        i += 1
    return cases


# --------------------------------------------------------- slide handling
def compress_pptx(src: Path, dest: Path, tmp: Path) -> None:
    """Copy a deck; if it is over the size limit, convert large opaque PNGs to JPEG."""
    if src.stat().st_size <= MAX_FILE:
        shutil.copy2(src, dest)
        return
    work = tmp / ("pptx-" + src.stem.replace(" ", "_"))
    if work.exists():
        shutil.rmtree(work)
    with zipfile.ZipFile(src) as z:
        z.extractall(work)
    renamed: dict[str, str] = {}
    for img in sorted((work / "ppt" / "media").glob("*.png")):
        if img.stat().st_size < 300_000:
            continue
        im = Image.open(img)
        if "A" in im.getbands():
            hist = im.getchannel("A").histogram()
            see_through = sum(hist[:255]) / (im.width * im.height)
            if see_through > 0.001:  # real transparency (logos, cut-outs): keep as PNG
                continue
            flat = Image.new("RGB", im.size, "white")
            flat.paste(im, mask=im.getchannel("A"))
            im = flat
        im = im.convert("RGB")
        im.thumbnail((1920, 1920))
        jpg = img.with_suffix(".jpeg")
        im.save(jpg, "JPEG", quality=82, optimize=True, progressive=True)
        img.unlink()
        renamed[img.name] = jpg.name
    for rels in work.rglob("*.rels"):
        t = rels.read_text(encoding="utf-8")
        new = t
        for old, nw in renamed.items():
            new = new.replace(f"media/{old}\"", f"media/{nw}\"")
        if new != t:
            rels.write_text(new, encoding="utf-8")
    ct = work / "[Content_Types].xml"
    t = ct.read_text(encoding="utf-8")
    if 'Extension="jpeg"' not in t:
        t = t.replace("<Default ", '<Default Extension="jpeg" ContentType="image/jpeg"/><Default ', 1)
        ct.write_text(t, encoding="utf-8")
    if dest.exists():
        dest.unlink()
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as z:
        z.write(ct, "[Content_Types].xml")  # must come first
        for f in sorted(work.rglob("*")):
            if f.is_file() and f != ct:
                z.write(f, f.relative_to(work).as_posix())
    if dest.stat().st_size > MAX_FILE:
        sys.exit(f"{dest.name} is still {dest.stat().st_size/1e6:.1f} MB after compression")


# ------------------------------------------------- past questions by chapter
def load_nepal_cases() -> tuple[list[dict], str]:
    """Read the illustrative Nepal cases from src/data/cases.ts (Node strips the types)."""
    js = ("const m = await import('./src/data/cases.ts');"
          "console.log(JSON.stringify({cases: m.cases, disclaimer: m.CASE_DISCLAIMER}));")
    out = subprocess.run(["node", "--input-type=module", "-e", js], cwd=ROOT, check=True,
                         capture_output=True, text=True).stdout
    data = json.loads(out)
    return data["cases"], data["disclaimer"]


def nepal_case_html(c: dict, n: int, disclaimer: str) -> str:
    e = html.escape
    crore = c["capitalNPR"] / 1e7
    angles = "".join(f"<li><b>{e(l['code'])}</b>: {e(l['angle'])}</li>" for l in c["links"]
                     if l["code"].split(".")[0] == str(n))
    swot = "".join(f"<td valign='top' width='25%' style='border:1px solid #888;padding:4pt'><b>{h}</b><ul>{''.join(f'<li>{e(i)}</li>' for i in c['swot'][k])}</ul></td>"
                   for k, h in (("s", "Strengths"), ("w", "Weaknesses"), ("o", "Opportunities"), ("t", "Threats")))
    sites = "; ".join(f"{x['name']} ({x['elevation']})" for x in c["sites"])
    return (f"<p><i>{e(c['tagline'])}</i></p>"
            + "".join(f"<p>{e(p)}</p>" for p in c["story"])
            + f"<p><b>Sites:</b> {e(sites)}<br>"
            f"<b>Climate:</b> {e(c['climate'])}<br><b>Target guests:</b> {e(c['guests'])}<br>"
            f"<b>Estimated start-up capital:</b> NPR {crore:g} crore. {e(c['capitalNote'])}</p>"
            + f"<p><b>Permits and authorities</b></p><ul>{''.join(f'<li>{e(x)}</li>' for x in c['permits'])}</ul>"
            + f"<table width='100%' cellpadding='4' style='border-collapse:collapse'><tr>{swot}</tr></table>"
            + (f"<p><b>Link to this chapter</b></p><ul>{angles}</ul>" if angles else "")
            + f"<p><b>Questions for discussion</b></p><ol>{''.join(f'<li>{e(q)}</li>' for q in c['questions'])}</ol>"
            + f"<p style='font-size:9pt'><i>{e(disclaimer)}</i></p>")


def past_questions_html(ch: int, title: str, pq: dict, syl: dict) -> str:
    papers = {p["id"]: f"{p['semester']} {p['year']}" for p in pq["papers"]}
    order = {p["id"]: i for i, p in enumerate(sorted(pq["papers"], key=lambda p: (-p["year"], p["semester"] != "Fall")))}
    subtitles = {s["code"]: s["title"] for c in syl["chapters"] for s in c["subunits"]}
    qs = [q for q in pq["questions"] if q["ch"] == ch]
    qs.sort(key=lambda q: (order[q["p"]], int(re.match(r"\d+", q["n"]).group()), q["n"]))
    sections = {"A": [], "B": [], "C": []}
    for q in qs:
        n = int(re.match(r"\d+", q["n"]).group())
        sections["A" if n <= 10 else "B" if n <= 17 else "C"].append(q)
    parts = [f"<p class='meta'>{html.escape(pq['source'])}</p>"]
    seen_cases = set()
    for key, label in (("A", "Section A: Very Short Answer Questions (2 marks)"),
                       ("B", "Section B: Descriptive Answer Questions (10 marks)"),
                       ("C", "Section C: Case Analysis (20 marks)")):
        if not sections[key]:
            continue
        parts.append(f"<h2>{label}</h2>")
        for q in sections[key]:
            if key == "C" and q["p"] not in seen_cases:
                seen_cases.add(q["p"])
                c = pq["cases"][q["p"]]
                paras = "".join(f"<p>{html.escape(x)}</p>" for x in c["text"].split("\n\n"))
                parts.append(f"<h3>Case: {html.escape(c['title'])} (PU {papers[q['p']]}, Q18)</h3><table class='box'><tr><td>{paras}</td></tr></table>")
            refs = ", ".join(f"{s} {subtitles.get(s, '')}".strip() for s in q["su"])
            parts.append(f"<p class='q'>PU {papers[q['p']]}, Q{q['n']}. {html.escape(q['q'])}</p>")
            parts.append(f"<p class='meta'>Textbook: {html.escape(refs)}</p>")
            parts.append("<ul>" + "".join(f"<li>{html.escape(a)}</li>" for a in q["a"]) + "</ul>")
    if not qs:
        parts.append("<p>No past PU questions map to this chapter yet.</p>")
    return html_doc(f"Chapter {ch}: {title}", "Pokhara University Past Exam Questions and Answer Outlines", "\n".join(parts))


# ------------------------------------------------------------------- main
def main() -> None:
    syl = json.loads((DATA / "syllabus-map.json").read_text())
    pq = json.loads((DATA / "past-questions.json").read_text())
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "course").mkdir(parents=True)
    (OUT / "past-papers").mkdir()
    manifest: dict = {"course": [], "pastPapers": [], "chapters": {}}

    def add(bucket: list, path: Path, kind: str, label: str, **extra):
        bucket.append({"kind": kind, "label": label, "href": "/" + path.relative_to(ROOT / "public").as_posix(),
                       "bytes": path.stat().st_size, "format": path.suffix.lstrip(".").upper(), **extra})

    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)

        # Course-wide files
        dest = OUT / "course" / "pu-mgt312-syllabus.pdf"
        shutil.copy2(SYLLABUS_PDF, dest)
        add(manifest["course"], dest, "syllabus", "MGT 312 Syllabus (Pokhara University)", credit=SYLLABUS_CREDIT)
        for src, name, label in ((ASSIGNMENT, "assignment-1.pdf", "Assignment 1 (Units 1–2)"),
                                 (PROJECT, "project-hospitality-business-plan.pdf",
                                  "Project Work: Individual Hospitality Business Plan")):
            pdf = soffice_pdf(src, tmp)
            shutil.move(pdf, OUT / "course" / name)
            add(manifest["course"], OUT / "course" / name, "assignment", label)

        # Past papers (full)
        pdf = soffice_pdf(PAST_PAPERS, tmp)
        dest = OUT / "past-papers" / "pu-past-papers-2021-2025.pdf"
        shutil.move(pdf, dest)
        add(manifest["pastPapers"], dest, "past-paper", "PU Past Papers: Spring 2021 to Fall 2025",
            credit="Source: Pokhara University semester-end examinations.")

        # Textbook split
        book_pdf = soffice_pdf(BOOK, tmp)
        reader = PdfReader(book_pdf)
        ranges = chapter_page_ranges(reader)
        for key, name, label in (("appendix-a", "sample-business-plan-himalayan-nest-eco-lodge.pdf",
                                  "Sample Business Plan: Himalayan Nest Eco-Lodge, Ghandruk"),
                                 ("appendix-b", "integrative-case-studies.pdf", "Integrative Case Studies")):
            first, last = ranges[key]
            write_pdf_pages(BOOK, first, last, OUT / "course" / name, f"{label} | {BOOK_TITLE}", tmp)
            add(manifest["course"], OUT / "course" / name, "notes", label, pages=last - first + 1)

        cases = extract_cases(BOOK)
        nepal_cases, nepal_disclaimer = load_nepal_cases()

        for ch in syl["chapters"]:
            n, title = ch["number"], ch["title"]
            d = OUT / f"chapter-{n}"
            d.mkdir()
            items: list = []
            # Notes
            first, last = ranges[f"chapter-{n}"]
            dest = d / f"ch{n}-notes.pdf"
            write_pdf_pages(BOOK, first, last, dest, f"Chapter {n}: {title} | {BOOK_TITLE}", tmp)
            add(items, dest, "notes", f"Chapter {n} Notes", pages=last - first + 1)
            # Slides
            decks = ch["source"]["slides"]
            decks = decks if isinstance(decks, list) else [decks]
            for idx, deck in enumerate(decks):
                src = SLIDES / deck
                suffix = "" if idx == 0 else "-emerging-issues"
                label = f"Chapter {n} Slides" if idx == 0 else f"Chapter {n} Slides: Emerging Issues"
                pptx = d / f"ch{n}-slides{suffix}.pptx"
                compress_pptx(src, pptx, tmp)
                add(items, pptx, "slides", label)
                pdf = soffice_pdf(pptx, tmp)
                shutil.move(pdf, d / f"ch{n}-slides{suffix}.pdf")
                add(items, d / f"ch{n}-slides{suffix}.pdf", "slides", label)
            # Case briefs
            body = "\n".join(f"<h2>{html.escape(t_)}</h2>\n{h}" for t_, h in cases[n])
            local = [c for c in nepal_cases if any(l["code"].split(".")[0] == str(n) for l in c["links"])]
            if local:
                body += "<h1>Exotic Tourism in Nepal: Illustrative Venture Cases</h1>" + "\n".join(
                    f"<h2>{html.escape(c['title'])}</h2>\n{nepal_case_html(c, n, nepal_disclaimer)}" for c in local)
            dest = d / f"ch{n}-case-briefs.pdf"
            html_to_pdf(html_doc(f"Chapter {n}: {title}", f"Case Study Briefs | {BOOK_TITLE}", body), dest, tmp)
            add(items, dest, "cases", f"Chapter {n} Case Study Briefs", count=len(cases[n]) + len(local))
            # Past questions
            dest = d / f"ch{n}-past-questions-solutions.pdf"
            html_to_pdf(past_questions_html(n, title, pq, syl), dest, tmp)
            add(items, dest, "past-questions", f"Chapter {n} PU Past Questions & Answers",
                count=sum(1 for q in pq["questions"] if q["ch"] == n))
            manifest["chapters"][f"chapter-{n}"] = items

    big = [p for p in OUT.rglob("*") if p.is_file() and p.stat().st_size > MAX_FILE]
    if big:
        sys.exit(f"Files over the 24 MB limit: {big}")
    (DATA / "resources.generated.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
    total = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print(f"Wrote {sum(1 for p in OUT.rglob('*') if p.is_file())} files, {total/1e6:.1f} MB")


if __name__ == "__main__":
    main()
