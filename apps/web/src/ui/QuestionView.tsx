import { useState } from "react";
import { META } from "../lib/data";
import { useProgress } from "../lib/store";
import type { Question } from "../lib/types";

export type Mark = "right" | "wrong" | "missed" | undefined;

/**
 * A question as in the bank: picture, the Russian text (the exam is taken in Russian or English), the Korean
 * original on demand, and the options as big full-width buttons. `order` is the option order on screen.
 */
export function QuestionView({
  q,
  order,
  picked,
  marks,
  locked,
  onPick,
}: {
  q: Question;
  order: number[];
  picked: number[];
  marks?: Record<number, Mark>;
  locked?: boolean;
  onPick: (option: number) => void;
}) {
  const { settings } = useProgress();
  const [ko, setKo] = useState(settings.ko === "always");
  const two = q.ans.length > 1;
  return (
    <>
      <div className="qmeta">
        <span className="chip">{META.kinds[q.kind]}</span>
        {two && <span className="chip warn">2 ответа</span>}
        <span>№ {q.no}</span>
        {q.srcNote && (
          <span className="chip" title={q.srcNote}>
            ⓘ особенность источника
          </span>
        )}
        {q.flag && (
          <span className="chip warn" title={q.flag}>
            ⚠ перевод под вопросом
          </span>
        )}
      </div>
      {q.img && <img className={q.kind === "sign" ? "qimg sign" : "qimg"} src={q.img} alt={`Иллюстрация к вопросу ${q.no}`} />}
      {q.ru.notes && (
        <ul className="notes" aria-label="Условия">
          {q.ru.notes.map((n, i) => (
            <li key={i}>
              {n}
              {ko && q.ko.notes?.[i] && (
                <span className="muted" lang="ko">
                  {" "}
                  — {q.ko.notes[i]}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="qtext">{q.ru.q}</p>
      {ko && (
        <div className="qalt" lang="ko">
          {q.ko.q}
        </div>
      )}
      <div className="row" style={{ gap: 10 }}>
        <button className="pill" aria-pressed={ko} onClick={() => setKo(!ko)}>
          Оригинал 한국어
        </button>
      </div>
      {two && <p className="hint-two">Выбери два правильных ответа</p>}
      <div className={`opts${locked ? " locked" : ""}`} role="group" aria-label="Варианты ответа">
        {order.map((k, n) => {
          const mark = marks?.[k];
          return (
            <button
              key={k}
              className={`opt${picked.includes(k) && !mark ? " sel" : ""}${mark ? ` ${mark}` : ""}`}
              aria-pressed={picked.includes(k)}
              onClick={() => onPick(k)}
            >
              <span className="num">{mark === "right" || mark === "missed" ? "✓" : mark === "wrong" ? "✗" : n + 1}</span>
              <span className="txt">
                <div className="main">{q.ru.opts[k]}</div>
                {ko && (
                  <div className="alt" lang="ko">
                    {q.ko.opts[k]}
                  </div>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

export function Explanation({ q, right, order }: { q: Question; right: boolean; order: number[] }) {
  const answer = q.ans.map((k) => order.indexOf(k) + 1).join(" и ");
  return (
    <div className={`feedback ${right ? "ok pop" : "bad"}`} role="status">
      <h3>{right ? "✓ Верно" : `✗ Неверно. Правильно: ${answer}`}</h3>
      {q.ru.exp && <p className="exp">{q.ru.exp}</p>}
      {q.ko.exp && (
        <details className="exp-ko">
          <summary>Пояснение в оригинале</summary>
          <p className="exp" lang="ko">
            {q.ko.exp}
          </p>
        </details>
      )}
      <p className="src">
        {META.source.short}, вопрос № {q.no}
        {q.src.page ? `, стр. ${q.src.page}` : ""}
      </p>
    </div>
  );
}
