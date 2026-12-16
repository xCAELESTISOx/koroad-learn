# Brief: take the Korean-word drilling out of the lessons

The app teaches the Korean driving written exam to a Russian speaker as a course of topics; each topic
has rule cards in Russian. The user will take the exam IN RUSSIAN OR ENGLISH, not in Korean. Their feedback:
«Приложение (тексты) слишком сильный упор делает на изучение слов. Это не нужно. Сноски с названием на
корейском это хорошо, но я экзамен буду проходить на русском или английском».
An earlier pass told writers "keep the Korean exam term because the exam is in Korean" — that is now wrong.
You edit the cards of ONE block, Russian → Russian. The facts in the cards were already checked; keep them.

Files (read only these; do not browse the web):
- Input: /tmp/derus/in/<block>.json — {block, topics: [{id, intro, cards: [{title, why, points: [{t, src}], terms: [{ko, ru}], img?}]}]}
- Reference if a Korean term's meaning is unclear: /home/user/koroad-learn/apps/web/src/data/questions.json
  (list; each has "no", "ko" and "ru" {q, opts, exp}); `src` numbers in points are these "no" values.
- Shared glossary: /tmp/derus/glossary.md — use these Russian renderings so all blocks agree.

## What to change
1. The text must read fully in Russian. A Korean word must NEVER stand in for a Russian one
   («штраф 범칙금 3만 원», «едет по 비보호», «2 года 징역», «по 해설» are all wrong).
   Translate every Korean word/phrase in intro, title, why and points.
2. Korean is allowed only as a short footnote-style label in parentheses right after the Russian term it names:
   «полная остановка (일시정지)». Only for a real named term/sign/document/organisation, ≤ ~4 Korean words,
   and only the first time it appears in a card. Drop Korean parentheticals that are whole phrases, numbers
   or sentences («(배기량 125시시 이하)», «(사회적으로 중요한 행사에 따라 시가행진)»), and Korean that only
   repeats an obvious everyday word («(도로 쪽)», «(천천히)»). Titles: Russian only, no Korean.
3. Remove word-learning framing: «запомни слово…», «смотрите на слово 이하/미만», «слово 전용 значит…»,
   «названия легко понять по словам…», «запомни три слова: 형사, 행정, 민사», «не путайте эти два слова»,
   «термины: 토크 — …». Turn each into the rule/concept itself in Russian: e.g. instead of
   «в законе 이하, а не 미만» say «ровно 125 cc — ещё мопед (граница «не более», а не «менее»)».
   Memory hooks about rules and numbers («помеха справа», «вверх — уступи») are fine and stay.
4. Money in Russian format: «3만 원» → «30 000 вон», «1천만 원» → «10 млн вон», «1,500만» → «15 млн вон».
   Check each conversion carefully (만 = 10 000, 천만 = 10 000 000, 억 = 100 000 000).
5. "terms" (the Korean footnote chips under a card) stay. If you removed a useful Korean name for a key
   term from the text and it is not in that card's terms, add it there as {ko, ru}. Don't add more than ~4 per card.
   Fix a term's "ru" if it isn't plain Russian. Leave other fields (img, src) exactly as they are.

## Hard rules
- SAME topics, SAME number of cards in the SAME order, SAME number of points per card in the same order
  (diagrams and verification are keyed by position). Keep src arrays exactly.
- Facts unchanged: every number, limit, fine, period, who/where/when, exception and negation stays.
  No new facts from your own knowledge. Keep the exact meaning of boundaries: 이상 «не менее/… и больше»,
  이하 «не более/… и меньше», 초과 «более», 미만 «менее».
- Plain simple Russian, as now. Points ≤ 260 characters, why ≤ 300, intro ≤ 300.
- Don't rewrite text that has no Korean-word problem; minimal edits.

## Output
/tmp/derus/out/<block>.json, same structure. Then check with python3 -I: parses; same topic ids, card
counts and point counts; src and img identical to input; lengths within limits; and print every place
where Hangul remains outside parentheses or a parenthetical has more than 4 Korean words (should be none,
except inside "terms"). Use the private scratch folder /tmp/derus/scratch-<block>/ for temp files.
Final reply (short): number of points edited, any glossary choices you had to add yourself, and any point
where you were unsure the meaning stayed the same.
