import { BLOCK_BY_ID, currentStep, PASS, stepId, TOPIC_BY_ID } from "../lib/course";
import { href, type Route } from "../lib/router";
import { useProgress } from "../lib/store";

export function Finished({ right, done, onAgain, back }: { right: number; done: number; onAgain?: () => void; back: [Route, string?] }) {
  return (
    <main className="screen focus">
      {done ? (
        <div className="empty pop" style={{ marginTop: "20vh" }}>
          <b>
            {right} из {done} верно
          </b>
          Ошибки вернутся в повторении по расписанию.
        </div>
      ) : (
        <div className="empty" style={{ marginTop: "20vh" }}>
          <b>Пока нечего повторять</b>
          Вопросы приходят в повторение из пройденных тем, когда подходит их срок.
        </div>
      )}
      <div className="actionbar stack">
        {onAgain && done > 0 && (
          <button className="btn primary" onClick={onAgain}>
            Ещё раунд
          </button>
        )}
        <a className="btn" href={href(...back)}>
          {back[0] === "topic" ? "К теме" : "К курсу"}
        </a>
      </div>
    </main>
  );
}

/** Result of a topic or block test: passed opens the next step, failed sends back to the rules. */
export function TestFinished({ id, pct, right, done, onRetry }: { id: string; pct: number; right: number; done: number; onRetry: () => void }) {
  const p = useProgress();
  const topic = TOPIC_BY_ID.get(id);
  const block = BLOCK_BY_ID.get(id);
  const passed = pct >= PASS;
  const next = currentStep(p);
  const nextTitle = next ? (next.kind === "topic" ? next.topic.title : `Тест блока «${next.block.title}»`) : undefined;
  return (
    <main className="screen focus">
      <div className={`result ${passed ? "ok pop" : "bad"}`} role="status">
        <div className="pct">{pct}%</div>
        <b>{passed ? "Тест сдан" : "Пока не сдан"}</b>
        <p>
          {right} из {done} верно · нужно {PASS}%
        </p>
        <p className="muted small">
          {topic ? `Тема «${topic.title}»` : block ? `Блок «${block.title}»` : ""}
          {passed
            ? ". Вопросы этой темы будут возвращаться в повторении, чтобы не забылись."
            : ". Ошибки уже в повторении. Перечитай правила и попробуй снова: вопросы будут другие."}
        </p>
      </div>
      <div className="actionbar stack">
        {passed ? (
          next ? (
            <a className="btn primary" href={next.kind === "topic" ? href("topic", stepId(next)) : href("study", `test-${stepId(next)}`)}>
              Дальше: {nextTitle}
            </a>
          ) : (
            <a className="btn primary" href={href("exam")}>
              К пробному экзамену
            </a>
          )
        ) : topic ? (
          <a className="btn primary" href={href("lesson", topic.id)}>
            Перечитать правила
          </a>
        ) : null}
        <button className="btn" onClick={onRetry}>
          Пройти тест ещё раз
        </button>
        <a className="btn ghost" href={topic ? href("topic", topic.id) : href("today")}>
          {topic ? "К теме" : "К курсу"}
        </a>
      </div>
    </main>
  );
}
