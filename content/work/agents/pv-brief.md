# Brief: independently verify edits to the Russian translation of exam questions

The app teaches a Russian speaker the official Korean driving written exam (도로교통공단 학과시험 문제은행).
An editor (not you) rewrote Russian fields that were wrong or hard to understand. You check every edit.
Your job is to catch mistakes, not to approve: an edit can drop a condition, flip a negation, change a number,
make a wrong option look right, or introduce a term that misleads. A learner memorises rules from this text.

Input `content/work/agents/pv-in-NN.json`: an array of
{id, no, kind, ko: {q, opts[], notes?[], exp?}, ans: [0-based correct options], ru_current: {…current Russian…},
 img?: picture path (open with Read when the meaning depends on it),
 changes: [{field: "q" | "exp" | "opts[i]" | "notes[i]", old, new, editor_why}]}
The Korean and the key are authoritative (verbatim from the official PDF). `editor_why` is the editor's claim; verify it.

For each change decide:
- **accept** — `new` says exactly what the Korean says (no dropped/added facts, same numbers, ranges
  이상 = не менее, 이하 = не более, 초과 = более, 미만 = менее, same negation), it is clear natural Russian,
  and it is at least as good as `old`.
- **amend** — the edit is an improvement but has a defect; give the corrected full string.
- **reject** — `new` is worse than or no better than `old` (meaning changed, less clear, or a pointless rewording); `old` stays.
Then read the whole question as it would look after the accepted edits: reading ONLY the Russian, would a careful
learner pick exactly the options in `ans`? Do the stem, options and explanation agree with each other and use the
same terms? If an unchanged field is now inconsistent with an edit, or is itself wrong, add a change for it with
verdict "amend" and old = the current text.
Terms: /home/user/koroad-learn/content/work/agents/glossary-core.md. Keep option order, labels (A, ㉠, ①), the
«НЕВЕРНО»/«НЕ» capitals of negative stems, and «(2 ответа)» where the key has two answers.

Output `content/work/agents/pv-out-NN.json`: an array with one entry per change (plus any you add):
{"id": "q0006", "field": "…", "verdict": "accept" | "amend" | "reject", "text": "final full string (only for amend)",
 "why": "short reason in Russian (required for amend/reject)"}
Write the output in parts as you go. At the end validate with python3: it parses, every input change has exactly one
entry, every amend has `text`.

Do not browse. Do not read other chunks, the editor's output files, or other agents' outputs.
Temp files: only in your own private folder given in your task — other agents run at the same time.

Final reply (short): changes checked; counts accept/amend/reject; the 5 most serious problems you caught.
