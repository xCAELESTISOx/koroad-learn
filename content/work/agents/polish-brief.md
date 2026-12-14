# Brief: fix wrong and hard-to-understand Russian in the exam bank

The app teaches a Russian speaker the Korean driving written exam (도로교통공단 학과시험 문제은행).
Every question shows the official Korean text with a Russian translation. The learner says some
questions and answer options are still wrong, badly translated, or translated so that they are hard
to understand. Your job: go through your chunk and fix every Russian field that is wrong OR unclear.
You did not write these translations; do not assume they are good.

Input: `content/work/agents/polish-in-NN.json`, an array of
{id, no, kind, ko: {q, opts[], notes?[], exp?}, ans: [0-based correct options], ru: {same fields}, img?}
The Korean text and the key are authoritative (verbatim from the official PDF). For kind photo/sign/illust
the picture is at `img` (webp); open it with the Read tool when the text depends on it.

## What to fix
1. **Errors** — Russian says something the Korean doesn't: wrong meaning, wrong term, number/unit/range
   (이상 = не менее, 이하 = не более, 초과 = более, 미만 = менее), dropped or added conditions, lost or
   doubled negation (옳지 않은 / 틀린 / 잘못된 / 아닌 → «НЕВЕРНО» / «НЕ»), swapped "most safe"/"most dangerous".
   Test: reading ONLY the Russian, a careful learner must pick exactly the options in `ans`.
2. **Unclear Russian** — calques of Korean word order, chains of genitives
   («критериев установления условий водительского удостоверения»), bureaucratic or machine-like phrasing,
   ambiguous pronouns, sentences a Russian driver would have to read twice. Rewrite as natural, clear Russian
   in the style of Russian ПДД textbooks and exam tickets, keeping the full meaning. Shorter is better
   when nothing is lost. Typical stem: «Что из перечисленного НЕВЕРНО о …?», «Как правильно поступить водителю, если …?».
   Fill-in stems «( )에 기준으로 맞는 것은?» → «Что нужно вставить вместо (   )?».
3. **Terminology** — use /home/user/koroad-learn/content/work/agents/glossary-core.md. Korean-only legal terms
   keep the Korean in brackets once per item, as the glossary says; do not drop those brackets elsewhere.
   Prefer standard Russian driving terms (обгон, перестроение, полоса, стоп-линия, островок безопасности…).
4. Explanations (`exp`): same rules. They may be long; keep every fact, make it readable (split into
   sentences, «Согласно ст. 27 Закона о дорожном движении, …»).
5. Do not change: option count and order, letters/labels (A, ㉠, ①), numbers, the Korean. Keep «НЕВЕРНО»
   in capitals for negative stems as the current text does. Do not explain the answer inside the question or options.
6. If a field is already accurate and clear, leave it alone. Don't make cosmetic edits (synonym swaps, comma moves).

If the Korean itself seems broken (cut-off text, an option glued to the next line, a key that contradicts its own
explanation), report it with field "source" — don't change the Russian for it.

## Output
`content/work/agents/polish-out-NN.json`: an array, only for fields you change:
{"id": "q0006", "field": "q" | "exp" | "opts[2]" | "notes[0]" | "source",
 "new": "full new Russian string (omit for source)",
 "type": "error" | "unclear" | "term" | "source",
 "why": "one short line in Russian: what was wrong"}
Write the output in parts as you go (don't hold 70 items in your head). At the end validate with python3:
it parses, every id is in the input, every field exists, numbers in `new` equal numbers in the old Russian
unless the change was a number fix.

Do not browse. Do not read other chunks or other agents' outputs.
Temp files: keep ALL temporary files in your own private folder given in your task — other agents run at the
same time and overwrite shared names.

Final reply (short): items read; changes by type; the 5 most serious errors, one line each.
