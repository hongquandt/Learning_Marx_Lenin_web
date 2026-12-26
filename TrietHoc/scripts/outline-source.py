"""Extract the supplied Word outline without rewriting its text."""
import argparse
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
DOCUMENT = ROOT / "public" / "de-cuong.docx"
TARGET = ROOT / "src" / "outline-word.json"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"

# The headings without a CÂU prefix are printed that way in the Word file.
UNNUMBERED = {
    "NGUYÊN LÝ VỀ SỰ PHÁT TRIỂN",
    "CẶP PHẠM TRÙ CÁI RIÊNG VÀ CÁI CHUNG",
    "CẶP PHẠM TRÙ NGUYÊN NHÂN VÀ KẾT QUẢ",
    "THỰC TIỄN VÀ VAI TRÒ CỦA THỰC TIỄN ĐỐI VỚI NHẬN THỨC",
}
BANK_HEADING = "NGÂN HÀNG CÂU HỎI NGẮN ÔN THI"

# Paragraph positions within the supplied edition. Word split these sentences
# across pages. In Chapter 3 the orphan "xuất." precedes the sentence it ends.
CONTINUATIONS = {
    32: 34, 85: 87, 106: 108, 110: 111, 144: 146, 184: 186, 222: 224,
    241: 243, 337: 336, 340: 342, 369: 371, 374: 376, 430: 432, 607: 608,
}
SECTION_HEADINGS = {
    3, 6, 11, 21, 25, 27, 29, 31, 37, 45, 54, 59, 67, 82, 88, 102, 116,
    121, 124, 131, 139, 143, 147, 150, 152, 156, 162, 171, 178, 189, 194, 202,
    219, 229, 233, 246, 253, 255, 258, 264, 275, 282, 288, 290, 293, 295, 299,
    309, 315, 328, 346, 351, 354, 358, 361, 367, 377, 381, 384, 391, 395, 407,
    412, 421, 426, 440,
}


def read_paragraphs():
    with ZipFile(DOCUMENT) as doc:
        xml = ET.fromstring(doc.read("word/document.xml"))
    return [
        "".join(t.text or "" for t in paragraph.iter(W + "t")).strip()
        for paragraph in xml.iter(W + "p")
    ]


def extract(paragraphs):
    bank_start = paragraphs.index(BANK_HEADING)
    if bank_start != 448 or len(paragraphs) != 638:
        raise ValueError("Review the paragraph layout if the supplied Word edition changes")
    paragraphs = paragraphs.copy()
    for start, end in CONTINUATIONS.items():
        paragraphs[start] += " " + paragraphs[end]
        paragraphs[end] = ""

    chapters = []
    essays = []
    for index in range(1, bank_start):
        paragraph = paragraphs[index]
        if not paragraph:
            continue
        if re.match(r"^CHƯƠNG \d+\.", paragraph):
            chapters.append(paragraph)
        elif re.match(r"^CÂU \d+[.:]", paragraph) or paragraph in UNNUMBERED:
            essays.append({"chapter": len(chapters), "title": paragraph, "sections": []})
        elif paragraph == "XÃ HỘI LÀ MỘT QUÁ TRÌNH LỊCH SỬ - TỰ NHIÊN":
            # The title of Chapter 3, Question 2 continues on its next Word paragraph.
            essays[-1]["title"] += " " + paragraph
        else:
            sections = essays[-1]["sections"]
            if index in SECTION_HEADINGS:
                sections.append({"heading": paragraph, "paragraphs": []})
            else:
                if not sections:
                    sections.append({"heading": "", "paragraphs": []})
                sections[-1]["paragraphs"].append(paragraph)

    questions = []
    for paragraph in filter(None, paragraphs[bank_start + 1:]):
        heading = re.fullmatch(r"Câu (\d+)\.\s*(.+)", paragraph)
        if heading:
            questions.append({"number": int(heading[1]), "title": heading[2], "paragraphs": []})
        else:
            questions[-1]["paragraphs"].append(paragraph)

    if [sum(item["chapter"] == n for item in essays) for n in range(1, 4)] != [1, 10, 4]:
        raise ValueError("Expected 1, 10 and 4 Word topics across the three chapters")
    if [item["number"] for item in questions] != list(range(1, 61)):
        raise ValueError("Expected all 60 sequential questions from the Word outline")
    if not all(item["sections"] and all(section["paragraphs"] for section in item["sections"])
               for item in essays):
        raise ValueError("A Word topic has no extracted body")
    if not all(item["paragraphs"] and item["paragraphs"][0].startswith("Đáp án:")
               for item in questions):
        raise ValueError("A Word question has no extracted answer")
    return {"chapters": chapters, "essays": essays, "questions": questions}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    result = extract(read_paragraphs())
    output = json.dumps(result, indent=2, ensure_ascii=False) + "\n"
    if args.write:
        TARGET.write_text(output, encoding="utf-8")
    elif TARGET.read_text(encoding="utf-8") != output:
        raise SystemExit("The bundled outline differs from the current Word source")
    print(f'{len(result["essays"])} essay topics and {len(result["questions"])} short questions')


if __name__ == "__main__":
    main()
