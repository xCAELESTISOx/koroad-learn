import { useMemo, useRef, useState } from "react";
import { META, QUESTION_BY_ID } from "../lib/data";
import { optionOrder, pick } from "../lib/exam";
import { buzz, HAPTIC } from "../lib/haptics";
import { recordTest, TOPIC_BY_ID } from "../lib/course";
import { requeue } from "../lib/queue";
import { go, type Route } from "../lib/router";
import { questionQueue } from "../lib/session";
import { autoGrade, review } from "../lib/srs";
import { getProgress, localDay, update } from "../lib/store";
import { Explanation, QuestionView, type Mark } from "../ui/QuestionView";
import { SessionTop } from "../ui/SessionTop";
import { Finished, TestFinished } from "../ui/Finished";

/** Correct but slower than this counts as "hard" for the scheduler. */
const SLOW_MS = 45_000;

/** Where a session returns to: its topic for practice and topic tests, the course otherwise. */
function back(param?: string): [Route, string?] {
  const id = param?.replace(/^(topic|test)-/, "");
  return id && id !== param && TOPIC_BY_ID.has(id) ? ["topic", id] : ["today"];
}

export function StudyScreen({ param }: { param?: string }) {
  // A test counts first answers only: no misses put back, a score at the end.
  const testId = param?.startsWith("test-") ? param.slice(5) : undefined;
  const [queue, setQueue] = useState(() => questionQueue(param, getProgress()));
  const [result, setResult] = useState<number>();
  const [index, setIndex] = useState(0);
  const [tally, setTally] = useState({ right: 0, done: 0 });
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const shownAt = useRef(Date.now());
  const id = queue[index];
  const q = id ? QUESTION_BY_ID.get(id) : undefined;
  const order = useMemo(() => (q ? optionOrder(q) : []), [q, index]);

  if (testId && result !== undefined) {
    const retry = () => {
      setQueue(questionQueue(param, getProgress()));
      setIndex(0);
      setTally({ right: 0, done: 0 });
      setResult(undefined);
      shownAt.current = Date.now();
    };
    return <TestFinished id={testId} pct={result} right={tally.right} done={tally.done} onRetry={retry} />;
  }
  if (!q) {
    const again = () => {
      setQueue(questionQueue(param, getProgress()));
      setIndex(0);
      setTally({ right: 0, done: 0 });
      shownAt.current = Date.now();
    };
    const repeatable = !param || param === "mistakes" || param.startsWith("kind-") || param.startsWith("topic-");
    return <Finished right={tally.right} done={tally.done} onAgain={repeatable ? again : undefined} back={back(param)} />;
  }

  const right = picked.length === q.ans.length && picked.every((k) => q.ans.includes(k));
  const check = (answer: number[]) => {
    const ok = answer.length === q.ans.length && answer.every((k) => q.ans.includes(k));
    setChecked(true);
    buzz(ok ? HAPTIC.right : HAPTIC.wrong);
    update((p) => {
      p.q[q.id] = review(p.q[q.id], autoGrade(ok, Date.now() - shownAt.current, SLOW_MS));
      p.days[localDay()] = (p.days[localDay()] ?? 0) + 1;
    });
    setTally((t) => ({ right: t.right + (ok ? 1 : 0), done: t.done + 1 }));
    // A miss comes back a few questions later in the same session.
    if (!testId && !ok && queue.filter((x) => x === q.id).length < 2) setQueue(requeue(queue, index, q.id));
  };
  const next = () => {
    if (testId && index + 1 >= queue.length) {
      let pct = 0;
      update((p) => void (pct = recordTest(p, testId, tally.right, tally.done)));
      setResult(pct);
      return;
    }
    setIndex(index + 1);
    setPicked([]);
    setChecked(false);
    shownAt.current = Date.now();
    scrollTo({ top: 0 });
  };
  const marks: Record<number, Mark> | undefined = checked
    ? Object.fromEntries(
        order.map((k) => [k, q.ans.includes(k) ? (picked.includes(k) ? "right" : "missed") : picked.includes(k) ? "wrong" : undefined]),
      )
    : undefined;

  return (
    <main className="screen focus">
      <SessionTop done={index} total={queue.length} onClose={() => go(...back(param))}>
        {testId && (
          <span className="chip warn">
            Тест {index + 1}/{queue.length}
          </span>
        )}
      </SessionTop>
      <QuestionView
        key={`${q.id}:${index}`}
        q={q}
        order={order}
        picked={picked}
        marks={marks}
        locked={checked}
        revealRu={checked}
        onPick={(k) => {
          if (checked) return;
          const next = pick(picked, k, q.ans.length);
          setPicked(next);
          buzz(HAPTIC.tap);
          if (q.ans.length === 1) check(next);
        }}
      />
      {checked && <Explanation q={q} right={right} order={order} />}
      <div className="actionbar">
        {checked ? (
          <button className="btn primary" onClick={next} autoFocus>
            {index + 1 < queue.length ? "Дальше" : testId ? "Результат" : "Готово"}
          </button>
        ) : (
          <button className="btn primary" disabled={picked.length !== q.ans.length} onClick={() => check(picked)}>
            {q.ans.length > 1 ? `Проверить (${picked.length}/2)` : "Выбери ответ"}
          </button>
        )}
      </div>
      <p className="faint small" style={{ textAlign: "center" }}>
        {META.source.short}
      </p>
    </main>
  );
}
