# Brief: write short rule lessons (Russian) for a driving-exam course

The app teaches the Korean driver's-licence written exam (학과시험) to a Russian speaker who reads
some Korean. The course goes topic by topic: a short lesson of rules, then practice on the topic's
real exam questions, then a small test. You write the lessons for the topics of ONE block.

## Source — the only source
Your input file holds, per topic, the official bank questions (도로교통공단 문제은행, ed. 2026-11-30)
in Korean: q, opts, answer (the keyed correct option texts), notes, exp (official 해설), img.
- Every fact in a lesson MUST come from these questions: from a keyed correct answer, from the
  해설, or from what the question+answer together make true (e.g. a wrong option is wrong).
- Do NOT add facts from your own knowledge of Korean or any other traffic law, even if you are sure.
  Laws change and the user cannot check you. If the source doesn't say it, leave it out.
- Numbers (km/h, m, days, won, points, %, years, ages, kg) must be copied exactly from the source.
  Keep 이상 / 이하 / 초과 / 미만 precise: 이상 «не менее / от», 이하 «не более / до»,
  초과 «более», 미만 «менее». If two questions seem to contradict, prefer the 해설 and mention it in
  your final reply.
- You can look at pictures (img paths) with the Read tool when it helps (sign topics especially).

## What to write
Goal: after reading the lesson a learner can answer most of the topic's questions. Cover the facts
the questions actually test — especially numbers, exceptions, "which is NOT", definitions — not
general advice. Group related facts. Plain, short Russian, like a good instructor's crib sheet.
Size: about one card per 5–8 questions of the topic (min 3, max 10 cards), each card 2–6 points,
each point one or two short sentences (≤ 220 characters).

Korean key terms: the learner sees the exam in Korean, so give the Korean term the exam uses
(copied exactly as it appears in the source) next to its Russian meaning, in the point text as
«остановочный путь (정지거리)», and list the card's main terms in "terms".

## Output
Write /tmp/course/lessons/<block>.json (block id from the input), JSON:
{"block": "b1", "topics": [
  {"id": "<topic id>",
   "intro": "1–2 sentences: what this topic is about and what the exam asks about it",
   "cards": [
     {"title": "short card title",
      "points": [{"t": "rule text in Russian", "src": [12, 87]}],
      "terms": [{"ko": "정지거리", "ru": "остановочный путь"}],
      "img": 866}
   ]}
]}
- "src": the bank question numbers ("no") the point is based on — 1 to 4 numbers, real ones from
  that topic. A reviewer will check every point against exactly these questions, so cite the
  questions that actually prove it.
- "img" (optional): the "no" of a question whose picture illustrates the card (one sign, one
  marking or one scene). Use it in sign/marking topics where the picture is the point; only for
  pictures that show one clear thing.
- "terms" may be empty. Every topic of the input must be present, in input order.
Write in steps (one topic per write is fine), then check with python3 that the file parses, every
topic is there, every src number exists in that topic's questions.

Do not browse the web. Do not read files other than your input, this brief and pictures.
Final reply: number of cards per topic, and anything in the source you found contradictory or
unclear (question numbers), at most 10 lines.
