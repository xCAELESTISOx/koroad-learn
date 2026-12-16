# Content: where it comes from and how it is checked

**Source**: 도로교통공단 (KoROAD), «[2026년 11월 30일 시행] 1·2종보통, 대형·특수 학과시험 문제은행 (한국어)»,
https://www.safedriving.or.kr/subExamBoard/selectSubExamBoardKorList.do — 382-page PDF, 1136 questions,
kept in `content/source/`. Every question in the app carries its number and page in that PDF.

Switching between Korean and Russian is where language models make mistakes, so each step is either
done by a program or by a separate agent with one job, and every agent's output is checked by another.

| Step | Who | Output |
|---|---|---|
| 1. Korean text, options, answer keys, explanations, side notes | `scripts/extract.py`: a parser over the PDF's text layer; no model. Side notes in the right column are split off by position; a translator caught 10 options whose last line had landed in the notes, fixed in the parser | `work/ko.json` |
| 2. Pictures | `extract.py`: cropped from the rendered page at the PDF's own image positions | `apps/web/public/img/` |
| 3. Line breaks inside words (HWP breaks lines mid-word) | `extract.py`: Kiwi morphological analyzer decides each break | — |
| 4. Check of 1–3 | `scripts/check_ko.py`: a second, independent extractor (pdfplumber) must contain every question and option; keys must be valid; "2가지" ↔ two answers | `work/check_ko.txt` |
| 8. Question translation | 10 translator agents, ~110 questions each, **without answer keys**, with a shared glossary | `work/agents/q-ru-*.json` |
| 9. Translation review | 10 separate reviewer agents: Korean + key + Russian; meaning, numbers, negations, and whether the Russian alone leads to the keyed answer | `work/agents/q-check-*.json` |
| 10. Number review | every field whose digits differ between Korean and Russian (495 of them, mostly 5만 → 50 000) goes to one more reviewer agent, which fixes the real errors | `work/agents/num-check-out.json` |
| 11. Clarity pass (Dec 2026) | 16 editor agents re-read every question against the Korean and rewrote fields that were wrong or hard to understand (`polish-brief.md`); 8 separate verifier agents accepted, amended or rejected each edit (`pv-brief.md`) | `work/agents/polish-out-*.json`, `pv-out-*.json` → `polish-final.json`; suspected problems in the Korean source: `polish-source-flags.json` |
| 12. Assembly | `scripts/build.py`: applies fixes, structural guards (option counts must match) | `apps/web/src/data/*.json`, `work/report.md` | `apps/web/src/data/*.json`, `work/report.md` |

Video questions (№ 966–1000) are left out: they need the video from the KoROAD site.

To rebuild after a new edition of the bank:
```sh
python3 -I content/scripts/extract.py content/source/<bank>.pdf content/work
python3 -I content/scripts/check_ko.py content/source/<bank>.pdf content/work
# translate + review with agents (briefs in content/work/agents/*.md), then:
python3 -I content/scripts/build.py content/work
python3 -I content/scripts/build_course.py
```
Requires `pip install pdfplumber pillow kiwipiepy korean-romanizer` and poppler-utils.

## Course

The course (`apps/web/src/data/course.json`, built by `scripts/build_course.py`) is made the same way:

| Step | Who | Output |
|---|---|---|
| Topics | 31 topics in 7 blocks (`course/topics.json`); 4 classifier agents put each question (Korean only) in one topic; big topics split by keyword | `course/topics.json` |
| Lessons | 7 writer agents, one per block, Korean questions + keys + 해설 in, Russian rule cards out. Only facts the source proves; each rule cites 1–4 bank questions; Korean terms copied from the source (`course/briefs/lesson-brief.md`) | `course/lessons/b*.json` |
| Lesson review | 7 separate verifier agents checked all 1024 rules against the cited questions: numbers, 이상/이하/초과/미만, negations, scope, glosses, pictures (`course/briefs/verify-brief.md`); their 87 fixes are applied | `course/review/b*.json` |

| Plain-language rewrite | after the user's feedback, 7 agents rewrote every card in simpler Russian and added a "why" (reason from the 해설, safety logic or a memory hook), same cards in the same order (`briefs/rewrite-brief.md`) | `course/lessons/b*.json` |
| Rewrite review | 7 separate verifier agents compared each rewrite with the verified version and the source; 44 fixes applied, mostly memory hooks that would lead to a wrong answer (`briefs/verify2-brief.md`) | `course/review/rewrite/b*.json` |
| Russian-only text | the user takes the exam in Russian or English: 7 agents removed Korean words from the running text (Korean only as a short label in parentheses and in `terms`), money as «30 000 вон», no word-drilling hooks; shared glossary (`briefs/derus-brief.md`, `briefs/derus-glossary.md`) | `course/lessons/b*.json` |
| Russian-only review | 7 separate verifier agents compared every changed item with the previous version and the source questions; 11 fixes applied (`briefs/derus-verify-brief.md`) | `course/lessons/b*.json` |
| Diagrams | 26 SVG diagrams in `apps/web/src/diagrams` (shared kit, right-hand traffic, top-down), drawn by 3 agents from the card texts, checked against cards and source by 2 other agents from screenshots in both themes, then fixed (`briefs/diagram-brief.md`, `briefs/dverify-brief.md`) | `course/review/diagrams/*.json` |

The app's test checks that every question is in exactly one topic and every rule cites questions of its own topic.
