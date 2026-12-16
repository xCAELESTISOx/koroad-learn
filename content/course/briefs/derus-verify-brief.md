# Brief: verify a Russian→Russian edit of lesson cards

Writers edited lesson cards of one block to remove Korean words from the Russian text (the user takes the
exam in Russian/English; Korean may stay only as short labels in parentheses and in "terms").
Your job: independently check that NOTHING FACTUAL CHANGED and the new text is correct.

Files (read only these; no web):
- Before: /tmp/derus/in/<block>.json  After: /tmp/derus/out/<block>.json
  ({block, topics:[{id,intro,cards:[{title,why,points:[{t,src}],terms,img?}]}]})
- Source bank: /home/user/koroad-learn/apps/web/src/data/questions.json (list; "no", "ko"/"ru" {q,opts,exp}, "ans" 0-based correct options).
  Points' src = question "no".

For every changed intro/title/why/point/term (compare before vs after with a script; check each pair by eye):
1. Same facts: numbers, units, limits, periods, ages, who/where/when, exceptions, negations.
2. Money conversions correct (만 = 10 000, 천만 = 10 000 000, 억 = 100 000 000; «3만 원» = «30 000 вон»).
3. Translations of Korean words are correct; boundaries kept: 이상 = не менее/и больше, 이하 = не более/и меньше,
   초과 = более, 미만 = менее. Where the writer translated a term or added a qualifier (e.g. «штраф по приговору
   суда» for 벌금, «штраф за нарушение» for 범칙금, «административный штраф» for 과태료), confirm it against
   the src questions' Korean (ko.q/opts/exp). If the src questions don't support the qualifier, fix it.
4. No Korean word stands in for a Russian one in the text; Korean only in short parentheses or terms.
5. Structure: same ids, card counts, point counts, src, img.

Fix problems directly in /tmp/derus/out/<block>.json (minimal edits; keep limits: point ≤ 260, why/intro ≤ 300 chars),
using a script in your private folder /tmp/derus/ver/<block>/. Re-run the structure check after fixing.
Final reply (short): how many changed items you checked, a list of every fix you made (card, before → after,
why), and anything you were unsure of.
