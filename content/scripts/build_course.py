"""Builds apps/web/src/data/course.json: blocks → topics (question ids) → lessons.

Inputs (see docs/CONTENT.md, "Course"):
  content/course/topics.json      topic of every question (classifier agents, checked by hand)
  content/course/lessons/b*.json  rule cards written from the Korean bank by writer agents, with the
                                  fixes of independent reviewer agents (content/course/review) applied
"""
import json, pathlib, sys

root = pathlib.Path(__file__).resolve().parents[2]
course = root / "content/course"
questions = json.loads((root / "apps/web/src/data/questions.json").read_text())
by_no = {q["no"]: q for q in questions}
ids = {q["id"] for q in questions}
blocks = json.loads((course / "topics.json").read_text())

out, seen = [], set()
for b in blocks:
    lessons = {t["id"]: t for t in json.loads((course / f"lessons/{b['id']}.json").read_text())["topics"]}
    topics = []
    for t in b["topics"]:
        qs = [i for i in t["qs"] if i in ids]
        assert not seen & set(qs), t["id"]
        seen |= set(qs)
        lesson = lessons[t["id"]]
        cards = []
        for c in lesson["cards"]:
            card = {"title": c["title"], **({"why": c["why"]} if c.get("why") else {}), "points": [{"t": p["t"], "src": p["src"]} for p in c["points"]]}
            for p in c["points"]:
                for n in p["src"]:
                    assert f"q{n:04d}" in t["qs"], (t["id"], n)
            if c.get("terms"):
                card["terms"] = c["terms"]
            if c.get("img") and by_no.get(c["img"], {}).get("img"):
                card["img"] = by_no[c["img"]]["img"]
            cards.append(card)
        topics.append({"id": t["id"], "title": t["title"], "ko": t["ko"], "intro": lesson["intro"], "cards": cards, "qs": qs})
    out.append({"id": b["id"], "title": b["title"], "topics": topics})

missing = ids - seen
if missing:
    sys.exit(f"questions without a topic: {sorted(missing)[:10]}")
(root / "apps/web/src/data/course.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
print(f"{len(out)} blocks, {sum(len(b['topics']) for b in out)} topics, {len(seen)} questions")
