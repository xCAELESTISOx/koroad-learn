# Brief: verify Russian rule lessons against the Korean source

Another writer produced short Russian lessons for a Korean driving-exam course. Your job is an
independent check: every statement must be supported by the official Korean bank questions it
cites. The user reads Russian; a wrong fact in a lesson teaches a wrong rule, so be strict.

Files:
- Lessons: /tmp/course/lessons/<block>.json — topics → cards → points {t, src[]} plus terms {ko, ru}.
- Source: /tmp/course/les-in-<block>.json — per topic, the bank questions in Korean: q, opts,
  answer (keyed correct options), notes, exp (official 해설), img (picture path; view with Read
  when a point depends on a picture).

For EVERY point, read the cited questions (by "no") and check:
1. The fact is actually supported by those questions: keyed answer, 해설, or question+answer.
   Facts from outside knowledge — even if true in real life — are NOT acceptable.
2. Numbers, units, ages, amounts, points, days, distances match exactly; 이상/이하/초과/미만 are
   rendered correctly (이상 «не менее/от», 이하 «не более/до», 초과 «более», 미만 «менее»).
3. Negations and "which is NOT" logic are not inverted; scope is not widened (e.g. a rule for 승합차
   stated for all cars, "may" turned into "must").
4. The Russian is clear and natural for a learner; terms in parentheses are the Korean exactly
   as in the source and the Russian gloss is a correct meaning of it.
Also check each card's "terms" (ko must appear in the cited source, ru must be a correct gloss)
and that a card's "img" picture matches the card.

Output: write /tmp/course/verify/<block>.json:
{"block": "b1", "checked": <number of points checked>, "issues": [
  {"topic": "road", "card": 0, "point": 2,          // 0-based indexes; "point": null for terms/img/title
   "verdict": "fix" | "remove",
   "problem": "what is wrong, citing the Korean (short)",
   "t": "the corrected full Russian text (for fix)",
   "src": [optional corrected src list]}
]}
Only list points with a problem. For terms problems use "field": "terms" and give the corrected
terms list in "terms". Prefer "fix" over "remove" when a correct statement can be made from the
source. Do not rewrite points that are correct just for style.

Do not browse the web; read only the two files of your block, this brief, and pictures.
Verify with python3 that your output parses and indexes exist.
Final reply: points checked, number of fixes and removals, the 3 most serious problems found.
