import { nextAction, PASS, PRACTICE_SIZE, STEPS, stepIndex, TOPIC_BY_ID, TOPIC_TEST_SIZE, isUnlocked, topicState } from "../lib/course";
import { plural } from "../lib/plural";
import { href } from "../lib/router";
import { useProgress } from "../lib/store";
import { BackIcon } from "../ui/icons";

export function TopicScreen({ id }: { id?: string }) {
  const p = useProgress();
  const topic = id ? TOPIC_BY_ID.get(id) : undefined;
  if (!topic) {
    return (
      <main className="screen">
        <div className="empty">
          <b>Тема не найдена</b>
          <a href={href("today")}>К курсу</a>
        </div>
      </main>
    );
  }
  const i = stepIndex(topic.id);
  const step = STEPS[i]!;
  const st = topicState(p, topic);
  const test = p.course.tests[topic.id];
  const action = nextAction(p, step);
  const open = isUnlocked(p, i);
  const blockNo = Number(step.block.id.slice(1));
  const left = st.total - st.seen;
  return (
    <main className="screen">
      <header className="topbar">
        <a className="iconbtn" href={href("today")} aria-label="Назад">
          <BackIcon />
        </a>
        <h1 className="title-sm">Тема</h1>
      </header>
      <section className="topic-head">
        <p className="faint small">
          Блок {blockNo} · {step.block.title}
        </p>
        <h2>{topic.title}</h2>
        <p className="ko-label" lang="ko">
          {topic.ko}
        </p>
        <p className="muted">{topic.intro}</p>
        {!open && <p className="chip warn">Сначала сдай тест предыдущей темы: так материал ложится по порядку</p>}
      </section>
      <ol className="list steps plan">
        <li>
          <a href={href("lesson", topic.id)} className={action === "lesson" ? "cur" : undefined}>
            <span className={`dot${st.read ? " ok" : action === "lesson" ? " cur" : ""}`} aria-hidden="true">
              {st.read ? "✓" : 1}
            </span>
            <span className="grow">
              <span className="t">Правила</span>
              <span className="d">
                {topic.cards.length} {plural(topic.cards.length, "карточка", "карточки", "карточек")} · 3–5 минут
              </span>
            </span>
            <span className="chev">›</span>
          </a>
        </li>
        <li>
          <a href={href("study", `topic-${topic.id}`)} className={action === "practice" ? "cur" : undefined}>
            <span className={`dot${st.seen === st.total ? " ok" : action === "practice" ? " cur" : ""}`} aria-hidden="true">
              {st.seen === st.total ? "✓" : 2}
            </span>
            <span className="grow">
              <span className="t">Практика</span>
              <span className="d">
                {st.seen} из {st.total} вопросов темы · по {PRACTICE_SIZE} за раунд
              </span>
              <span className="progress thin" aria-hidden="true">
                <i style={{ width: `${(st.seen / st.total) * 100}%` }} />
              </span>
            </span>
            <span className="chev">›</span>
          </a>
        </li>
        <li>
          <a href={href("study", `test-${topic.id}`)} className={action === "test" ? "cur" : undefined}>
            <span className={`dot${test?.passed ? " ok" : action === "test" ? " cur" : ""}`} aria-hidden="true">
              {test?.passed ? "✓" : 3}
            </span>
            <span className="grow">
              <span className="t">Тест темы</span>
              <span className="d">
                {TOPIC_TEST_SIZE} вопросов, нужно {PASS}%{test ? ` · лучший ${test.best}%` : ""}
              </span>
            </span>
            <span className="chev">›</span>
          </a>
        </li>
      </ol>
      <div className="stack">
        {action === "lesson" && (
          <a className="btn primary" href={href("lesson", topic.id)}>
            Читать правила
          </a>
        )}
        {action === "practice" && (
          <a className="btn primary" href={href("study", `topic-${topic.id}`)}>
            {st.seen ? "Продолжить практику" : "Начать практику"} <span className="badge">{Math.min(PRACTICE_SIZE, left + st.due)}</span>
          </a>
        )}
        {action === "test" && (
          <a className="btn primary" href={href("study", `test-${topic.id}`)}>
            {test ? "Пройти тест ещё раз" : "Пройти тест"}
          </a>
        )}
        {action !== "practice" && st.seen > 0 && (
          <a className="btn" href={href("study", `topic-${topic.id}`)}>
            {st.due ? (
              <>
                Повторить вопросы темы <span className="badge">{st.due}</span>
              </>
            ) : (
              "Ещё практика"
            )}
          </a>
        )}
        {action === "practice" && st.seen > 0 && (
          <a className="btn ghost" href={href("study", `test-${topic.id}`)}>
            Готов? Сразу к тесту
          </a>
        )}
      </div>
    </main>
  );
}
