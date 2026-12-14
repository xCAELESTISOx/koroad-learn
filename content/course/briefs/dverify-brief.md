# Brief: verify lesson diagrams

A Korean driving-exam course (Russian UI) has lesson cards with diagrams drawn in SVG by other agents.
Each diagram must show only what its card says, correctly, and be easy to read on a phone. You check them
independently. Korea drives on the RIGHT; diagrams are top-down, north up.

For each key you are given ("<topic>.<card index>"):
- Picture: /tmp/course/dshots/<key>-dark.png and <key>-light.png (2× scale), and <key>-dark-card.png (card
  around it). Look at them with the Read tool.
- Card text: /tmp/course/lessons2/<block>.json → topic → cards[index] (title, why, points). Blocks: b1 road
  signals speed; b2 lanechange intersection roundabout parking highway emergency; b3 pedestrians children
  schoolbus elderly bikes; b4 signs-warn signs-reg signs-ind markings; b5 attitude alcohol weather
  conditions crisis; b6 license penalties crime; b7 car eco admin heavy towing.
- Source for doubts: /tmp/course/les-in-<block>.json (Korean bank questions, keys, 해설), by the src numbers.
- Code: /home/user/koroad-learn/apps/web/src/diagrams/ (read-only for you).

Check: (1) correctness — every element agrees with the card and source (directions of travel on the
right, which lane, who yields, distances and numbers, ✓/✕ on the right things, Korean terms right);
(2) nothing drawn that the card/source does not support; (3) readability — overlaps, clipped or tiny
text, confusing arrows, poor contrast in either theme.

Output /tmp/course/dverify/<your name>.json: [{"key": "...", "verdict": "ok" | "fix", "problems":
["concrete problem + concrete fix, e.g. 'label X overlaps car at top right; move label to y=40'"]}].
Do not edit code. Do not browse. Final reply: per key ok/fix in one line, the most serious problems first.
