# Brief: draw lesson diagrams (SVG in React) for the driving-exam course

The app (Russian UI, Korean driving written exam) has lessons: rule cards in
/home/user/koroad-learn/apps/web/src/data/course.json (blocks → topics → cards → points {t, src}).
The user asked for "clear, well-drawn diagrams so the material is easier to understand". You draw
diagrams for specific cards.

## Hard rules
1. A diagram shows ONLY what its card's points say (they were verified against the official Korean
   bank). Do not add rules, numbers or situations from your own knowledge of traffic law. If a point
   is ambiguous, read the cited bank questions (by "no") in /home/user/koroad-learn/apps/web/src/data/questions.json
   (field ko = Korean original, ans = keyed options, ko.exp = official explanation) and draw only what is certain.
   If you cannot draw a card faithfully, skip it and say why.
2. Korea drives on the RIGHT. Top-down view. North = up. Steering-wheel side irrelevant.
3. Use the kit: /home/user/koroad-learn/apps/web/src/diagrams/kit.tsx (Fig, Car, Person, Path, Dim, T,
   NoZone, Mark) and the CSS classes in apps/web/src/theme.css section "Lesson diagrams" (d-road, d-walk,
   d-grass, d-lw [dash], d-ly [dash|double], d-zebra, d-stopline, d-box, d-dim, d-nozone…). You may add small
   local helpers in your file. Do NOT edit kit.tsx, theme.css, index.tsx or other files: if you truly need a
   new shared style, use inline fill/stroke attributes in your file. Colours must work in dark AND light
   (use the classes / T tones; for text on asphalt use tone="onroad").
4. Reference quality: look at the finished examples parking.tsx and speed.tsx in the same folder.
5. Readability on a phone: diagram coordinate width is 360 (rendered ~350 px wide). Text ≥ 11 units,
   no text overlapping anything, nothing clipped at the edges, generous spacing, at most ~12 labels.
   Russian labels; add the Korean exam term where it helps (short). One idea per diagram; a diagram
   may combine 2–3 small panels (e.g. ✓ allowed vs ✕ forbidden). The learner's car is kind="me" (amber).
   Use Mark ✓/✕ and Path (bad = forbidden move) to make right/wrong obvious.
6. Every component: `<Fig h={...} label="full Russian description of what the diagram shows">`.

## Where to write
Only your file apps/web/src/diagrams/set-<x>.tsx. Export components and fill the record, e.g.
`export const SET_A: Record<string, ComponentType> = { "road.1": RoadParts, ... }` with keys
"<topic id>.<card index (0-based)>". Remove the `void [...]` placeholder line once you use the imports
(unused imports fail the typecheck). Keep the file compiling at every save: a dev server (port 5173) is
shared with other agents working on other files, and a syntax error breaks the page for them too.

## Check your work visually (required, iterate until it looks professional)
`node /tmp/shotscript/diag-tool.cjs <your scratch dir> <key> [<key>...]` writes <key>-dark.png,
<key>-light.png (diagram) and *-card.png (whole card) at 2× scale. Look at every PNG with the Read tool,
fix overlaps, clipping, misalignment, illegible text, wrong directions; repeat. Then run
`cd /home/user/koroad-learn/apps/web && npx tsc -b --noEmit` and fix errors in your file only.
Do not run pnpm build (other agents share dist). Do not commit. Do not browse the web.

Final reply: keys drawn, keys skipped (why), and for each diagram one line on what it shows and which
point(s) it illustrates.
