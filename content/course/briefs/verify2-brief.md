# Brief: verify rewritten lessons (simpler wording + "why")

Lessons of a Korean driving-exam course (Russian) were checked once against the official Korean bank,
then rewritten by another agent to be simpler and to explain why each rule exists. You check the rewrite
independently. A wrong fact teaches a wrong rule, so be strict; but don't rewrite correct text for style.

Files for your block:
- Rewritten: /tmp/course/lessons2/<block>.json — topics → {intro, cards: [{title, why, points: [{t, src}], terms}]}
- Previous, already verified version: /tmp/course/lessons-current/<block>.json (same cards in the same order)
- Source: /tmp/course/les-in-<block>.json — bank questions in Korean: q, opts, answer (keyed), notes, exp (해설)

Check every point, every "why" and every intro:
1. Facts unchanged vs the previous version and supported by the cited source questions: numbers, units,
   이상/이하/초과/미만 («не менее/не более/более/менее»), negations, who/where/when, "may" vs "must", scope.
   Nothing dropped that the previous point stated as the key fact, nothing new that the source doesn't support.
2. "why" and added reasons: allowed are reasons from the 해설, plain safety logic that follows from the rule,
   and memory hooks. NOT allowed: new legal facts, numbers or statistics, claims about Korean law not in the
   source, reasons that are wrong or misleading (e.g. a hook that would lead to a wrong exam answer).
3. Russian is clear, simple and correct; Korean terms in parentheses match the source text.

Output /tmp/course/verify2/<block>.json:
{"block": "...", "checked": <points+whys checked>, "issues": [
  {"topic": "...", "card": 0, "field": "point" | "why" | "intro" | "title", "point": 2 (for points, else null),
   "verdict": "fix" | "remove", "problem": "short, cite the Korean", "t": "full corrected Russian text (for fix)"}]}
Indexes are 0-based. Prefer "fix" over "remove". Check with python3 that it parses and indexes exist.
Do not browse; read only these files. Use a private scratch folder.
Final reply: number checked, fixes, removals, the 3 most serious problems.
