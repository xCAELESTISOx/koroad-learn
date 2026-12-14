import { Car, Fig, T } from "./kit";

// speed · card 4: 공주거리 + 제동거리 = 정지거리; 안전거리 is at least 정지거리.

export function StoppingDistance() {
  const y = 64;
  const a = 34, b = 140, c = 316; // saw the danger, brakes start working, stopped
  return (
    <Fig h={212} label="Остановочный путь равен пути реакции плюс тормозной путь">
      {[
        [a, "увидел"],
        [b, "тормоз сработал"],
        [c, "стоп"],
      ].map(([x, t]) => (
        <g key={t as string}>
          <line x1={x as number} x2={x as number} y1={22} y2={y + 52} className="d-dim" strokeDasharray="3 3" />
          <T x={x as number} y={16} anchor={x === a ? "start" : x === c ? "end" : "middle"} size={11} weight={700}>
            {t}
          </T>
        </g>
      ))}
      <rect x={0} y={y - 20} width={360} height={40} className="d-road" />
      <Car x={a + 2} y={y} dir={90} kind="me" ghost />
      <Car x={b} y={y} dir={90} kind="me" ghost />
      <Car x={c - 16} y={y} dir={90} kind="me" />
      <rect x={a} y={y + 30} width={b - a} height={20} rx={5} fill="#7aa7ff" />
      <rect x={b} y={y + 30} width={c - b} height={20} rx={5} fill="#f6b73c" />
      <text x={(a + b) / 2} y={y + 44} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0c1a33">
        реакция
      </text>
      <text x={(b + c) / 2} y={y + 44} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1a1406">
        торможение
      </text>
      <T x={(a + b) / 2} y={y + 68} anchor="middle" size={12} ko weight={700}>
        공주거리
      </T>
      <T x={(b + c) / 2} y={y + 68} anchor="middle" size={12} ko weight={700}>
        제동거리
      </T>
      <line x1={a} x2={c} y1={y + 82} y2={y + 82} className="d-dim" markerStart="url(#d-tick)" markerEnd="url(#d-tick)" />
      <T x={(a + c) / 2} y={y + 102} anchor="middle" size={13} weight={800} tone="accent">
        정지거리 — остановочный путь
      </T>
      <T x={180} y={y + 126} anchor="middle" size={11} tone="muted">
        Дистанция до передней машины (안전거리) — не меньше него
      </T>
    </Fig>
  );
}
