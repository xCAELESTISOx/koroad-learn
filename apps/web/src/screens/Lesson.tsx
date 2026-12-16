import { useState } from "react";
import { TOPIC_BY_ID } from "../lib/course";
import { DIAGRAMS } from "../diagrams";
import { go, href } from "../lib/router";
import { update, useProgress } from "../lib/store";
import { SessionTop } from "../ui/SessionTop";

/** A topic's rules, one card per screen: short enough to read in one go before the practice. */
export function LessonScreen({ id }: { id?: string }) {
  // "parking.1" opens the topic's lesson at its second card.
  const [topicId, start] = (id ?? "").split(".");
  const topic = topicId ? TOPIC_BY_ID.get(topicId) : undefined;
  const p = useProgress();
  const [index, setIndex] = useState(() => Math.min(Number(start) || 0, (topic?.cards.length ?? 1) - 1));
  if (!topic) {
    return (
      <main className="screen focus">
        <div className="empty">
          <b>Тема не найдена</b>
          <a href={href("today")}>К курсу</a>
        </div>
      </main>
    );
  }
  const card = topic.cards[index]!;
  const Diagram = DIAGRAMS[`${topic.id}.${index}`];
  const last = index === topic.cards.length - 1;
  const read = !!p.course.read[topic.id];
  const move = (to: number) => {
    setIndex(to);
    scrollTo({ top: 0 });
  };
  const finish = () => {
    update((d) => void (d.course.read[topic.id] ??= Date.now()));
    go("study", `topic-${topic.id}`);
  };
  return (
    <main className="screen focus">
      <SessionTop done={index + 1} total={topic.cards.length} onClose={() => go("topic", topic.id)}>
        <span className="chip">
          {index + 1}/{topic.cards.length}
        </span>
      </SessionTop>
      {index === 0 && (
        <p className="lesson-intro">
          <b>{topic.title}.</b> {topic.intro}
        </p>
      )}
      <article className="card lesson" aria-live="polite">
        <h2>{card.title}</h2>
        {Diagram && <Diagram />}
        {card.img && <img className="qimg sign" src={card.img} alt="" />}
        <ul className="rules">
          {card.points.map((pt, i) => (
            <li key={i}>
              {pt.t}
              <a className="srcref" href={href("study", `ids-${pt.src.map((n) => `q${String(n).padStart(4, "0")}`).join(",")}`)}>
                № {pt.src.join(", ")}
              </a>
            </li>
          ))}
        </ul>
        {card.why && (
          <div className="why">
            <b>Почему так</b>
            <p>{card.why}</p>
          </div>
        )}
        {card.terms && card.terms.length > 0 && (
          <div className="terms" aria-label="Названия по-корейски">
            {card.terms.map((t) => (
              <span key={t.ko} className="term">
                <b lang="ko">{t.ko}</b> <span>{t.ru}</span>
              </span>
            ))}
          </div>
        )}
      </article>
      <p className="faint small" style={{ textAlign: "center" }}>
        Номера — вопросы официального банка, на которых основано правило. Нажми, чтобы решить их.
      </p>
      <div className="actionbar lesson-nav">
        {index > 0 && (
          <button className="btn" onClick={() => move(index - 1)} aria-label="Предыдущая карточка">
            ‹
          </button>
        )}
        {last ? (
          <button className="btn primary" onClick={finish}>
            {read ? "К практике" : "Понятно, к практике"}
          </button>
        ) : (
          <button className="btn primary" onClick={() => move(index + 1)}>
            Дальше
          </button>
        )}
      </div>
    </main>
  );
}
