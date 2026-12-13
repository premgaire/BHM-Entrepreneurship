"""Merge the Unit 8 (Emerging Issues) deck into the Unit 1 deck as one Chapter 1 deck.

Unit 8 was folded into Chapter 1 of the textbook, so its slides are inserted next to the
matching Unit 1 topics. Unit 8 slides that repeat Unit 1 (title, contents, section dividers,
the opening question, women's challenges, thank-you) are left out.

Unit 8 had six "Image: ..." placeholders. Four are filled with Pixabay photos (Pixabay Content
License: free to use, no attribution required; a small credit is added anyway). The two with no
suitable photo (a Nepali woman running a café, a Tharu homestay) are removed and the text is
widened to fill the slide.

Usage: .venv-downloads/bin/python scripts/merge_ch1_slides.py
"""
from __future__ import annotations

import copy
import io
from pathlib import Path

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.util import Pt

ROOT = Path(__file__).resolve().parent.parent
SLIDES = ROOT / "_source_materials" / "Teaching Slides"
U1 = SLIDES / "Unit 1_ Entrepreneurship and Social Entrepreneurship.pptx"
U8 = SLIDES / "Unit 8_ Emerging Issues in Entrepreneurship.pptx"
PIXABAY = SLIDES / "pixabay"
OUT = SLIDES / "Chapter 1_ Entrepreneurship and Social Entrepreneurship (with Emerging Issues).pptx"

R_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
FULL_WIDTH_RIGHT = 8732520  # right edge of the Unit 8 image boxes

# Unit 8 slide -> (photo file, Pixabay page) or None to remove the placeholder.
IMAGES = {
    4: ("mountain-4335816.jpg", "pixabay.com/photos/mountain-village-himalayan-nepal-4335816"),
    6: ("restaurant-1284351.jpg", "pixabay.com/photos/restaurant-cooking-chef-kitchen-1284351"),
    10: None,
    15: None,
    19: ("bottles-4276208.jpg", "pixabay.com/photos/bottles-plastic-recycling-4276208"),
    22: ("solar-panel-169439.jpg", "pixabay.com/photos/solar-panel-solar-power-hut-rural-169439"),
}

# Final order: ints are Unit 1 slides, "u8:n" are Unit 8 slides.
ORDER = (
    list(range(1, 39)) + ["u8:4", 39, "u8:6"] + list(range(40, 47))
    + ["u8:7", "u8:8", 47, "u8:10", 48, "u8:12", "u8:13", 49, "u8:15", "u8:16", "u8:17", 50, 51,
       "u8:19", "u8:20", "u8:21", "u8:22", 52, 53, "u8:23", "u8:24", 54, 55, 56]
)


def fix_placeholders(u8) -> None:
    for n, img in IMAGES.items():
        slide = u8.slides[n - 1]
        caption = next(s for s in slide.shapes if s.has_text_frame and s.text_frame.text.startswith("Image:"))
        # the grey box is the autoshape that contains the caption's position
        box = next(s for s in slide.shapes if s.shape_type == 1 and s.top <= caption.top < s.top + s.height
                   and s.left <= caption.left)
        caption._element.getparent().remove(caption._element)
        if img is None:
            box._element.getparent().remove(box._element)
            body = max((s for s in slide.shapes if s.has_text_frame), key=lambda s: s.height)
            body.width = FULL_WIDTH_RIGHT - body.left
            for para in body.text_frame.paragraphs:  # use the freed space: text 20% larger
                for run in para.runs:
                    if run.font.size:
                        run.font.size = Pt(round(run.font.size.pt * 1.2))
                if para.space_after is not None:
                    para.space_after = Pt(round(para.space_after.pt * 1.3))
            continue
        fname, page = img
        path = PIXABAY / fname
        iw, ih = Image.open(path).size
        pic = slide.shapes.add_picture(str(path), box.left, box.top, box.width, box.height)
        ia, ba = iw / ih, box.width / box.height
        if ia > ba:
            pic.crop_left = pic.crop_right = (1 - ba / ia) / 2
        else:
            pic.crop_top = pic.crop_bottom = (1 - ia / ba) / 2
        box._element.addprevious(pic._element)
        box._element.getparent().remove(box._element)
        credit = slide.shapes.add_textbox(box.left, box.top + box.height + 9144, box.width, 182880)
        p = credit.text_frame.paragraphs[0]
        p.text = "Photo: Pixabay"
        p.runs[0].font.size = Pt(7)
        p.runs[0].font.color.rgb = RGBColor(0x80, 0x80, 0x80)
        credit.text_frame.margin_top = credit.text_frame.margin_bottom = 0


def copy_slide(src_slide, dest_prs, layout):
    new = dest_prs.slides.add_slide(layout)
    for ph in list(new.placeholders):
        ph._element.getparent().remove(ph._element)
    src_bg = src_slide._element.cSld.bg
    if src_bg is not None:
        new._element.cSld.insert(0, copy.deepcopy(src_bg))
    tree = new.shapes._spTree
    for el in src_slide.shapes._spTree.iterchildren():
        if el.tag.endswith("}nvGrpSpPr") or el.tag.endswith("}grpSpPr"):
            continue
        el = copy.deepcopy(el)
        for node in el.iter():
            for attr, rid in list(node.attrib.items()):
                if not attr.startswith(f"{{{R_NS}}}"):
                    continue
                rel = src_slide.part.rels[rid]
                if rel.is_external:
                    new_rid = new.part.relate_to(rel.target_ref, rel.reltype, is_external=True)
                elif "image" in rel.reltype:
                    _, new_rid = new.part.get_or_add_image_part(io.BytesIO(rel.target_part.blob))
                else:
                    new_rid = new.part.relate_to(rel.target_part, rel.reltype)
                node.set(attr, new_rid)
        tree.append(el)
    return new


def main() -> None:
    u1, u8 = Presentation(U1), Presentation(U8)
    fix_placeholders(u8)
    blank = next(l for l in u1.slide_layouts if l.name == "BLANK")
    original = list(u1.slides._sldIdLst)
    added = {f"u8:{n}": copy_slide(u8.slides[n - 1], u1, blank) for n in sorted({int(k[3:]) for k in ORDER if isinstance(k, str)})}
    added_ids = {k: u1.slides._sldIdLst[-len(added) + i] for i, k in enumerate(added)}
    lst = u1.slides._sldIdLst
    for el in list(lst):
        lst.remove(el)
    for key in ORDER:
        lst.append(original[key - 1] if isinstance(key, int) else added_ids[key])
    # Contents slide: add the merged Unit 8 topics.
    body = max((s for s in u1.slides[1].shapes if s.has_text_frame), key=lambda s: len(s.text_frame.text))
    last = body.text_frame.paragraphs[-1]
    new_p = copy.deepcopy(last._p)
    last._p.addnext(new_p)
    para = body.text_frame.paragraphs[-1]
    for r in para.runs[1:]:
        r._r.getparent().remove(r._r)
    para.runs[0].text = "Emerging issues: social, gender, minority and environmental (eco-efficiency, ecopreneurship)"
    u1.save(OUT)
    print(f"Wrote {OUT.name}: {len(u1.slides)} slides")


if __name__ == "__main__":
    main()
