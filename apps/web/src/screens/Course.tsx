import { COURSE, META, QUESTIONS } from "../lib/data";
import { BLOCK_TEST_SIZE, currentStep, dueCount, isPassed, isUnlocked, nextAction, STEPS, stepId, TOPIC_COUNT, topicState, type Step } from "../lib/course";
import { plural } from "../lib/plural";
import { href } from "../lib/router";
import { streak, useProgress } from "../lib/store";
import { InstallCard } from "../ui/InstallCard";
import { Tile } from "../ui/Tile";

const ACTION = { lesson: "правила", practice: "практика", test: "тест" } as const;

function stepHref(s: Step) {
  return s.kind === "topic" ? href("topic", s.topic.id) : href("study", `test-${s.block.id}`);
}

export function CourseScreen() {
  const p = useProgress();
  const days = streak(p.days);
  const passed = STEPS.filter((s) => s.kind === "topic" && isPassed(p, s.topic.id)).length;
  const pct = Math.round((passed / TOPIC_COUNT) * 100);
  const due = dueCount(p);
  const cur = currentStep(p);
  const mistakes = Object.values(p.q).filter((s) => s.wrong).length;
  let n = 0;
  return (
    <main className="screen">
      <header className="topbar">
        <h1>Курс</h1>
        {days > 0 && (
          <span className="chip" aria-label={`Серия: ${days} ${plural(days, "день", "дня", "дней")}`}>
            🔥 {days} {plural(days, "день", "дня", "дней")}
          </span>
        )}
      </header>
      <section className="card hero" aria-label="Прогресс курса">
        <div className="hero-top">
          <Ring pct={pct} />
          <div className="hero-text">
            <b>
              {passed} из {TOPIC_COUNT} тем
            </b>
            <span>сдано тестов по темам</span>
          </div>
        </div>
        {cur ? (
          <a className="btn primary continue" href={stepHref(cur)}>
            <span className="grow">
              <span className="k">{cur.kind === "topic" ? (p.course.read[cur.topic.id] || Object.keys(p.q).length ? "Продолжить" : "Начать") : "Тест блока"}</span>
              <span className="d">
                {cur.kind === "topic" ? `${cur.topic.title} · ${ACTION[nextAction(p, cur)]}` : `${cur.block.title} · ${BLOCK_TEST_SIZE} вопросов`}
              </span>
            </span>
            <span aria-hidden="true">›</span>
          </a>
        ) : (
          <a className="btn primary" href={href("exam")}>
            Курс пройден: пробный экзамен
          </a>
        )}
        {due > 0 && (
          <a className="btn" href={href("study")}>
            Повторение <span className="badge">{due}</span>
          </a>
        )}
      </section>
      <InstallCard />
      {COURSE.map((block, bi) => (
        <section key={block.id} className="stack" aria-label={block.title}>
          <p className="section-title">
            Блок {bi + 1} · {block.title}
          </p>
          <div className="list steps">
            {block.topics.map((topic) => {
              n++;
              const i = STEPS.findIndex((s) => stepId(s) === topic.id);
              const open = isUnlocked(p, i);
              const done = isPassed(p, topic.id);
              const st = topicState(p, topic);
              const test = p.course.tests[topic.id];
              const isCur = cur && stepId(cur) === topic.id;
              return (
                <a key={topic.id} href={open ? href("topic", topic.id) : undefined} aria-disabled={!open} className={isCur ? "cur" : undefined}>
                  <span className={`dot${done ? " ok" : isCur ? " cur" : ""}`} aria-hidden="true">
                    {done ? "✓" : open ? n : "🔒"}
                  </span>
                  <span className="grow">
                    <span className="t">{topic.title}</span>
                    <span className="d">
                      {st.total} {plural(st.total, "вопрос", "вопроса", "вопросов")}
                      {st.seen > 0 && !done ? ` · пройдено ${st.seen}` : ""}
                      {test ? ` · тест ${test.best}%` : ""}
                    </span>
                  </span>
                  {open && <span className="chev">›</span>}
                </a>
              );
            })}
            {(() => {
              const i = STEPS.findIndex((s) => stepId(s) === block.id);
              const open = isUnlocked(p, i);
              const done = isPassed(p, block.id);
              const test = p.course.tests[block.id];
              const isCur = cur && stepId(cur) === block.id;
              return (
                <a href={open ? href("study", `test-${block.id}`) : undefined} aria-disabled={!open} className={`blocktest${isCur ? " cur" : ""}`}>
                  <span className={`dot star${done ? " ok" : isCur ? " cur" : ""}`} aria-hidden="true">
                    {done ? "✓" : open ? "★" : "🔒"}
                  </span>
                  <span className="grow">
                    <span className="t">Тест блока</span>
                    <span className="d">{BLOCK_TEST_SIZE} вопросов по всем темам блока{test ? ` · ${test.best}%` : ""}</span>
                  </span>
                  {open && <span className="chev">›</span>}
                </a>
              );
            })()}
          </div>
        </section>
      ))}
      <p className="section-title">Финал и тренировки</p>
      <div className="stack">
        <Tile href={href("exam")} icon="⏱" title="Пробный экзамен" detail={`${META.exam.count} вопросов · ${META.exam.minutes} мин · проходной ${META.exam.pass}`} />
        <Tile href={href("mistakes")} icon="✗" title="Мои ошибки" detail={`${mistakes} ${plural(mistakes, "вопрос", "вопроса", "вопросов")}`} />
        <Tile href={href("bank")} icon="≡" title="Весь банк по типам" detail={`${QUESTIONS.length} вопросов: текст, знаки, фото, иллюстрации`} />
      </div>
    </main>
  );
}

const R = 45.5;
const C = 2 * Math.PI * R;

/** Share of topics passed: an SVG ring with the number stacked over it in the same grid cell. */
function Ring({ pct }: { pct: number }) {
  return (
    <div className="ring" role="img" aria-label={`Пройдено ${pct}% курса`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="track" cx="50" cy="50" r={R} />
        {pct > 0 && <circle className="bar" cx="50" cy="50" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} />}
      </svg>
      <div className="lbl" aria-hidden="true">
        <b>{pct}%</b>
        <small>курса</small>
      </div>
    </div>
  );
}
