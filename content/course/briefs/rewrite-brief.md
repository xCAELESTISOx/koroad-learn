# Brief: make lessons simpler and explain WHY

The app teaches the Korean driving written exam to a Russian speaker as a course of topics; each topic
has rule cards (Russian). The user's feedback: «Темы должны объяснять понятно, просто и в идеале с
объяснением почему так и зачем. Так лучше будет запоминаться». You rewrite the cards of ONE block.

Files:
- Current lessons: /tmp/course/lessons-current/<block>.json — topics → {id, intro, cards: [{title,
  points: [{t, src}], terms, img?}]}. They were checked against the source; their facts are right.
- Source: /tmp/course/les-in-<block>.json — per topic, the official bank questions in Korean (q, opts,
  answer = keyed correct options, notes, exp = official 해설).

## What to change
1. Plain, simple Russian, like a good instructor explaining to a friend: short sentences, everyday words,
   no bureaucratic constructions, explain a term the first time it appears. Keep the Korean exam term in
   parentheses after the Russian one (copied exactly as in the source), because the exam is in Korean.
2. Each card gets "why": 1–3 sentences on why the rule exists / what it protects against / how to
   remember it (a logic, an image, a mnemonic). Where a point's reason is not obvious, you may also end the
   point with a short reason («— чтобы …», «— потому что …»).
3. "intro" of each topic: 1–2 plain sentences: what the topic is about and why it matters on the road.

## What must NOT change (hard rules)
- The SAME topics, the SAME number of cards in the SAME order, each card about the same subject (diagrams are
  attached to cards by position). Keep "img" and "src" as they are (you may add a src number from the same
  topic if a point now uses it). You may merge or split points inside a card.
- Facts: every fact (number, limit, fine, who/where/when, exceptions, "НЕ") must stay exactly as in the
  current lessons, which match the source. Do not add new facts, rules or numbers from your own knowledge.
- Reasons ("why"): take them from the 해설 where it gives one; otherwise use only common-sense safety logic
  that follows from the rule itself (visibility, stopping distance, the weak road user, predictability for
  others, cost of an error). A reason must not state a new legal fact, a statistic, or a claim about how
  Korean law works that the source doesn't give. If you can't give an honest reason, give a memory hook instead.
- Keep the meaning of 이상/이하/초과/미만 exactly («не менее», «не более», «более», «менее»).
- Points ≤ 260 characters, "why" ≤ 300 characters.

## Output
/tmp/course/lessons2/<block>.json, same structure plus "why" on every card:
{"block": "...", "topics": [{"id", "intro", "cards": [{"title", "why", "points": [{"t", "src"}], "terms", "img"?}]}]}
Write in steps, then check with python3: parses; same topic ids, same card count per topic as the current
file; every src number belongs to that topic's questions; lengths within limits.
Use your private scratch folder. Do not browse the web; read only the files named here.
Final reply: cards per topic, and any point where you were unsure the simplified wording kept the meaning.
