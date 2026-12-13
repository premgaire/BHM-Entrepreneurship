#!/usr/bin/env python3
"""Generate chapter MCQ banks from the converted textbook.

    python3 -I scripts/build_quiz_bank.py

Reads src/content/book/** (from convert_book.py), src/content/extras/glossary.md
and src/data/quizzes/authored/chapter-N.json (hand-written questions, optional).
Writes src/data/quizzes/chapter-N.json.

Generated question types:
  * glossary  - definition -> term and term -> definition, placed in the chapter
                and subunit where the term is taught;
  * table     - "which X is described as ...", built from two-column tables in a
                subunit, with distractors from the same table.
Every question carries the subunit it tests so the quiz can link back to it.
Standard library only; output is deterministic.
"""
from __future__ import annotations

import html
import json
import random
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK = ROOT / "src" / "content" / "book"
GLOSSARY = ROOT / "src" / "content" / "extras" / "glossary.md"
OUT = ROOT / "src" / "data" / "quizzes"
AUTHORED = OUT / "authored"
MAP = json.loads((ROOT / "src" / "data" / "syllabus-map.json").read_text())


def plain(md: str) -> str:
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", md)
    s = re.sub(r"<[^>]+>", " ", s)
    s = s.replace("\\", "").replace("**", "").replace("*", "")
    return html.unescape(re.sub(r"\s+", " ", s).strip())


def frontmatter(text: str) -> tuple[dict, str]:
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    fm = {}
    for line in m.group(1).splitlines():
        k, _, v = line.partition(": ")
        fm[k] = json.loads(v) if v.startswith('"') else v
    return fm, text[m.end():]


def load_pages():
    pages = []  # (chapter, code, title, body)
    for f in sorted(BOOK.glob("chapter-*/*.md")):
        fm, body = frontmatter(f.read_text())
        if fm["page"] in ("index",):
            continue
        pages.append((int(fm["chapter"]), fm["code"] if fm["page"] != "end-matter" else None, fm["title"], body))
    return pages


def key_terms(pages) -> dict[str, int]:
    out = {}
    for ch, code, _, body in pages:
        if code is not None:
            continue
        m = re.search(r"## Key Terms\n\n(.*?)\n\n", body, re.S)
        if m:
            for t in plain(m.group(1)).split("•"):
                t = t.strip().lower()
                if t:
                    out.setdefault(t, ch)
    return out


def norm(t: str) -> str:
    return re.sub(r"\s*\([^)]*\)", "", t).strip().lower()


def locate(term: str, pages, prefer_ch: int | None):
    """Find the subunit that teaches a term: first bold mention, else first mention."""
    t = norm(term)
    variants = {t, t.rstrip("s"), t + "s"}
    best = None
    for ch, code, _, body in pages:
        if code is None:
            continue
        low = plain(body).lower()
        bold = any(re.search(r"\*\*" + re.escape(v), body.lower()) for v in variants)
        hit = any(v in low for v in variants)
        score = (2 if bold else 1 if hit else 0) + (1 if prefer_ch == ch else 0)
        if hit and (best is None or score > best[0]):
            best = (score, ch, code)
    return (best[1], best[2]) if best else (prefer_ch, None)


def glossary_items():
    items = []
    for m in re.finditer(r"\*\*(.+?):\*\*\s*(.+)", GLOSSARY.read_text()):
        term = m.group(1).replace("\\", "").strip()
        definition = plain(m.group(2)).rstrip(".")
        if len(definition) > 25:
            items.append((term, definition))
    return items


def table_items(pages):
    """Yield (chapter, code, caption, header0, header1, rows) for usable 2+ column tables."""
    for ch, code, _, body in pages:
        if code is None:
            continue
        blocks = re.split(r"\n\n", body)
        caption = ""
        for b in blocks:
            if b.startswith('<p class="caption">'):
                caption = plain(b)
                continue
            lines = [l for l in b.strip().splitlines() if l.startswith("|")]
            if len(lines) < 6 or not re.match(r"^\|(---\|)+$", lines[1]):
                caption = ""
                continue
            rows = [[plain(c) for c in l.strip("|").split(" | ")] for l in lines]
            head, data = rows[0], rows[2:]
            if len(head) < 2 or re.match(r"^(basis|aspect|feature|point|dimension|criteri|area|item|particular|element|factor|parameter|year|month|phase|step|stage)", head[0].lower()):
                continue  # comparison or time-series tables make poor matching questions
            data = [r for r in data if len(r) >= 2 and 2 <= len(r[0]) <= 60 and len(r[1]) >= 12]
            names = [r[0] for r in data]
            if len(data) >= 4 and len(set(names)) == len(names):
                yield ch, code, caption, head[0], head[1], data
            caption = ""


def main():
    rng = random.Random(312)
    pages = load_pages()
    kt = key_terms(pages)
    titles = {s["code"]: s["title"] for c in MAP["chapters"] for s in c["subunits"]}
    bank: dict[int, list] = {c["number"]: [] for c in MAP["chapters"]}

    # ---------------- glossary questions
    gl = glossary_items()
    placed = []
    for term, definition in gl:
        ch_hint = kt.get(norm(term)) or kt.get(term.lower())
        ch, code = locate(term, pages, ch_hint)
        if ch is None:
            continue
        placed.append((term, definition, ch, code))
    for i, (term, definition, ch, code) in enumerate(placed):
        same = [p for p in placed if p[2] == ch and p[0] != term]
        pool = same if len(same) >= 3 else [p for p in placed if p[0] != term]
        distract = rng.sample(pool, 3)
        ref = f"See {code} {titles.get(code, '')}." if code else f"See the Chapter {ch} glossary terms."
        bank[ch].append({
            "id": f"g{i}-a", "chapter": ch, "subunit": code, "type": "glossary",
            "q": f"Which term is best described as: “{definition}”?",
            "options": [term] + [d[0] for d in distract], "answer": 0,
            "explanation": f"{term}: {definition}. {ref}",
        })
        bank[ch].append({
            "id": f"g{i}-b", "chapter": ch, "subunit": code, "type": "glossary",
            "q": f"What does “{term}” mean?",
            "options": [definition] + [d[1] for d in distract], "answer": 0,
            "explanation": f"{term}: {definition}. {ref}",
        })

    # ---------------- table questions
    seen = set()
    for t_i, (ch, code, caption, h0, h1, rows) in enumerate(table_items(pages)):
        context = caption.split(":", 1)[1].strip() if ":" in caption else caption
        for r_i, row in enumerate(rows):
            key = (row[0].lower(), row[1][:40].lower())
            if key in seen:
                continue
            seen.add(key)
            others = [r for r in rows if r is not row]
            distract = rng.sample(others, 3)
            desc = row[1] if len(row[1]) <= 220 else row[1][:217].rsplit(" ", 1)[0] + "…"
            lead = f"In {titles.get(code, '')} ({code})" + (f", {context[0].lower() + context[1:]}" if context else "")
            bank[ch].append({
                "id": f"t{t_i}-{r_i}", "chapter": ch, "subunit": code, "type": "table",
                "q": f"{lead}: which {h0.lower()} is described below?\n{h1}: “{desc}”",
                "options": [row[0]] + [d[0] for d in distract], "answer": 0,
                "explanation": f"{row[0]}: {row[1]}. See {code} {titles.get(code, '')}.",
            })

    # ---------------- hand-written questions
    for ch in bank:
        f = AUTHORED / f"chapter-{ch}.json"
        if f.exists():
            for k, q in enumerate(json.loads(f.read_text())):
                if isinstance(q, list):  # compact form: [subunit, question, correct, wrong, wrong, wrong, explanation]
                    sub, stem, right, w1, w2, w3, expl = q
                    ref = f" See {sub} {titles.get(sub, '')}." if sub else ""
                    q = {"id": f"a{ch}-{k}", "subunit": sub, "q": stem, "options": [right, w1, w2, w3],
                         "answer": 0, "explanation": expl + ref}
                q.setdefault("type", "authored")
                q["chapter"] = ch
                bank[ch].append(q)

    OUT.mkdir(parents=True, exist_ok=True)
    for ch, qs in bank.items():
        for q in qs:
            assert len(q["options"]) == 4 and len(set(q["options"])) == 4, q
        (OUT / f"chapter-{ch}.json").write_text(json.dumps(qs, ensure_ascii=False, indent=1) + "\n")
        kinds = {k: sum(1 for q in qs if q["type"] == k) for k in ("glossary", "table", "authored")}
        print(f"chapter {ch}: {len(qs)} questions {kinds}")


if __name__ == "__main__":
    main()
