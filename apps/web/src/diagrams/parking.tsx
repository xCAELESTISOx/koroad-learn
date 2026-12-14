import type { ReactNode } from "react";
import { Car, Dim, Fig, Mark, NoZone, T } from "./kit";

// parking · card 1: no stopping or parking within these distances. One strip per object: the
// kerb lane seen from above, the object at the kerb, the red zone where a car may not stop.

const S = 6.5; // px per metre
const ROW = 96;

function Strip({ i, title, ko, children }: { i: number; title: string; ko: string; children: ReactNode }) {
  const y = 8 + i * ROW;
  return (
    <g transform={`translate(0 ${y})`}>
      <T x={14} y={13} weight={700} size={13}>
        {title}
      </T>
      <T x={346} y={13} anchor="end" tone="accent" ko size={12} weight={700}>
        {ko}
      </T>
      <rect x={0} y={22} width={360} height={36} className="d-road" />
      <line x1={0} x2={360} y1={24} y2={24} className="d-lw dash" />
      <rect x={0} y={58} width={360} height={10} className="d-walk" />
      {children}
    </g>
  );
}

/** Red zone `m` metres to both sides of x (or only after it with `oneSide`), with its measure. */
function Zone({ x, m, oneSide }: { x: number; m: number; oneSide?: boolean }) {
  const from = oneSide ? x : x - m * S;
  return (
    <>
      <NoZone x={from} y={28} w={oneSide ? m * S : m * S * 2} h={28} />
      <Dim x1={x} y1={80} x2={x + m * S} y2={80} text={`${m} м`} dy={-5} />
      {!oneSide && <Dim x1={x - m * S} y1={80} x2={x} y2={80} text={`${m} м`} dy={-5} />}
    </>
  );
}

export function ParkingDistances() {
  return (
    <Fig h={8 + 4 * ROW + 40} label="Нельзя останавливаться и стоять: 5 м от перекрёстка и пожарного гидранта, 10 м от пешеходного перехода, ж/д переезда и автобусной остановки">
      <Strip i={0} title="Край перекрёстка, угол дороги" ko="5m 이내">
        {/* the crossing road */}
        <rect x={0} y={58} width={84} height={30} className="d-road" />
        <T x={42} y={80} anchor="middle" size={10} tone="onroad" weight={700}>
          перекрёсток
        </T>
        <Zone x={84} m={5} oneSide />
        <Car x={190} y={42} dir={90} kind="me" />
        <Mark x={218} y={42} ok />
      </Strip>
      <Strip i={1} title="Пешеходный переход, ж/д переезд" ko="10m 이내">
        <Zone x={180} m={10} />
        <line x1={180} x2={180} y1={26} y2={56} className="d-zebra" />
      </Strip>
      <Strip i={2} title="Автобусная остановка (от столба)" ko="10m 이내">
        <Zone x={180} m={10} />
        <line x1={180} x2={180} y1={58} y2={46} className="d-dim" />
        <rect x={168} y={36} width={24} height={12} rx={3} fill="#2b6cb0" />
        <T x={180} y={45.5} anchor="middle" size={9} tone="onroad" weight={800}>
          BUS
        </T>
      </Strip>
      <Strip i={3} title="Гидрант, пожарное оборудование" ko="5m 이내">
        <Zone x={130} m={5} />
        <circle cx={130} cy={63} r={6} fill="#e53e3e" stroke="#fff" strokeWidth={1.5} />
        <Car x={130 + 7 * S + 18} y={42} dir={90} kind="me" />
        <T x={130 + 7 * S + 40} y={46} size={12} weight={700} tone="onroad">
          ✓ в 7 м можно
        </T>
      </Strip>
      <T x={14} y={8 + 4 * ROW + 6} size={11} tone="muted">
        Красное — ни остановка (정차), ни стоянка (주차).
      </T>
      <T x={14} y={8 + 4 * ROW + 22} size={11} tone="muted">
        Зона безопасности (안전지대) — 10 м с каждой стороны.
      </T>
    </Fig>
  );
}
