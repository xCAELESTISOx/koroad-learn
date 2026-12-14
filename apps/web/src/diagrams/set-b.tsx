import type { ComponentType, ReactNode } from "react";
import { Car, Fig, Mark, NoZone, Path, Person, T } from "./kit";

// Diagrams of set b. Keys: "<topic id>.<card index>" (see index.tsx).

/* ---------- small local helpers ---------- */

/** Horizontal lane markings between y-levels; `kind` per line. */
function HLine({ y, x1 = 0, x2 = 360, kind }: { y: number; x1?: number; x2?: number; kind: "dash" | "solid" | "yellow" | "double" }) {
  const cls = kind === "dash" ? "d-lw dash" : kind === "solid" ? "d-lw" : kind === "yellow" ? "d-ly" : "d-ly double";
  return <line x1={x1} x2={x2} y1={y} y2={y} className={cls} />;
}

/** Short stop bar across a lane at x, from y1 to y2. */
function StopBar({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return <line x1={x} x2={x} y1={y1} y2={y2} className="d-stopline" />;
}

/** Zebra across a horizontal road at x. */
function Zebra({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return <line x1={x} x2={x} y1={y1} y2={y2} className="d-zebra" strokeWidth={18} />;
}

/** Flashing red lights at the corners of a horizontal bus centred at (x, y). */
function Flashers({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#e53e3e" stroke="#fff" strokeWidth={1}>
      {[-22, 22].flatMap((dx) => [-8, 8].map((dy) => <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r={3} />))}
    </g>
  );
}

/* ---------- roundabout · card 0 ---------- */

export function RoundaboutPriority() {
  const cx = 180, cy = 132, R = 88, ri = 38, rm = 63;
  const p = (a: number, r = rm) => {
    const t = (a * Math.PI) / 180;
    return `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
  };
  // counter-clockwise on screen = the angle decreases; sweep flag 0
  const arc = (a1: number, a2: number) => `M${p(a1)} A${rm} ${rm} 0 0 0 ${p(a2)}`;
  const carA = 158;
  const ct = (carA * Math.PI) / 180;
  return (
    <Fig h={338} label="Круговое движение: по кольцу едут против часовой стрелки; машина, которая уже едет по кольцу, проезжает первой, а въезжающий снижает скорость или останавливается у линии уступки и ждёт">
      {/* arms */}
      <rect x={152} y={0} width={56} height={272} className="d-road" />
      <rect x={0} y={cy - 28} width={360} height={56} className="d-road" />
      <circle cx={cx} cy={cy} r={R} className="d-road" />
      <circle cx={cx} cy={cy} r={ri} className="d-grass" />
      <circle cx={cx} cy={cy} r={ri} fill="none" stroke="var(--d-line)" strokeWidth={2} />
      <line x1={180} x2={180} y1={0} y2={cy - R} className="d-ly" />
      <line x1={180} x2={180} y1={cy + R} y2={272} className="d-ly" />
      <line x1={0} x2={cx - R} y1={cy} y2={cy} className="d-ly" />
      <line x1={cx + R} x2={360} y1={cy} y2={cy} className="d-ly" />
      {/* flow around the ring */}
      <Path d={arc(28, -14)} />
      <Path d={arc(-62, -106)} />
      <Path d={arc(carA - 22, 96)} />
      {/* the car already on the ring */}
      <Car x={cx + rm * Math.cos(ct)} y={cy + rm * Math.sin(ct)} dir={carA} />
      {/* yield line and the learner waiting */}
      <line x1={182} x2={207} y1={226} y2={226} className="d-lw" strokeWidth={4} strokeDasharray="5 4" />
      <Car x={195} y={250} kind="me" />
      {/* yield sign on the right of the entry */}
      <line x1={222} x2={222} y1={244} y2={262} className="d-dim" />
      <path d="M213 236 h18 l-9 15z" fill="#fff" stroke="#e53e3e" strokeWidth={3} strokeLinejoin="round" />
      {/* leader from the label to the car already on the ring */}
      <path d="M62 230 L112 170" fill="none" className="d-dim" />
      <circle cx={112} cy={170} r={2.5} className="d-dim" style={{ fill: "var(--text)" }} />
      <T x={12} y={244} weight={700}>
        Уже в кольце —
      </T>
      <T x={12} y={260} weight={700}>
        едет первым
      </T>
      <T x={236} y={244} size={11} weight={700}>
        Въезд — уступить:
      </T>
      <T x={236} y={260} size={11}>
        서행 / 일시정지 у 양보선
      </T>
      <Mark x={20} y={294} ok />
      <T x={36} y={298}>
        Против часовой стрелки (반시계방향)
      </T>
      <Mark x={20} y={320} ok={false} />
      <T x={36} y={324}>
        По часовой (시계방향) — нарушение, 6만원
      </T>
    </Fig>
  );
}

/* ---------- parking · card 3 ---------- */

/** The learner's car from above, nose up, with visible wheels; front wheels turned by `steer` degrees
 *  (positive = to the right, i.e. toward the kerb). Chocks sit on the downhill (front, top) side. */
function WheelCar({ x, y, steer, chocks }: { x: number; y: number; steer: number; chocks?: boolean }) {
  const wheels: [number, number, number][] = [
    [-12, -12, steer],
    [12, -12, steer],
    [-12, 12, 0],
    [12, 12, 0],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(1.3)`}>
      <g className="d-veh me">
        <rect x={-11} y={-21} width={22} height={42} rx={5} className="body" />
        <rect x={-8} y={-15} width={16} height={7} rx={2} className="glass" />
      </g>
      {wheels.map(([wx, wy, r]) => (
        <rect key={`${wx}${wy}`} x={wx - 2.5} y={wy - 6} width={5} height={12} rx={1.5} fill="#1d2027" stroke="#fff" strokeWidth={0.8} transform={`rotate(${r} ${wx} ${wy})`} />
      ))}
      {chocks &&
        wheels.map(([wx, wy]) => <path key={`c${wx}${wy}`} d={`M${wx - 6} ${wy - 13} h12 l-3 6 h-6z`} fill="#c98a2b" stroke="#5a3a10" strokeWidth={0.8} />)}
    </g>
  );
}

function SlopePanel({ i, steer, chocks, ok, lines }: { i: number; steer: number; chocks?: boolean; ok: boolean; lines: ReactNode[] }) {
  const px = 4 + i * 119;
  return (
    <g>
      <rect x={px} y={30} width={92} height={172} className="d-road" />
      <rect x={px + 92} y={30} width={22} height={172} className="d-walk" />
      <line x1={px + 92} x2={px + 92} y1={30} y2={202} className="d-lw" />
      <T x={px + 8} y={48} size={11} tone="onroad" weight={700}>
        ↑ спуск
      </T>
      {[66, 98, 130, 162].map((cy) => (
        <path key={cy} d={`M${px + 16} ${cy + 9} l9 -9 9 9`} fill="none" stroke="#f2f3f5" strokeOpacity={0.55} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <WheelCar x={px + 69} y={124} steer={steer} chocks={chocks} />
      <Mark x={px + 10} y={222} ok={ok} />
      {lines.map((l, k) => (
        <T key={k} x={k === 0 ? px + 24 : px + 2} y={226 + k * 16} size={11} weight={k === 0 ? 700 : undefined} tone={k === 0 ? undefined : "muted"}>
          {l}
        </T>
      ))}
    </g>
  );
}

export function SlopeParking() {
  return (
    <Fig h={296} label="Стоянка на уклоне, машина стоит носом вниз по склону у правого края: после стояночного тормоза повернуть передние колёса к ближнему краю дороги, чтобы, покатившись, машина упёрлась колесом в бордюр, или подложить упоры под колёса со стороны спуска; поворачивать колёса к дороге неправильно — машина выкатится на дорогу">
      <T x={6} y={18} size={11.5} weight={700}>
        Сначала стояночный тормоз (주차 제동장치), затем:
      </T>
      <SlopePanel i={0} steer={28} ok lines={["Руль к краю", "가장자리 쪽"]} />
      <SlopePanel i={1} steer={0} chocks ok lines={["или упоры", "고임목 — под колёса", "со стороны спуска"]} />
      <SlopePanel i={2} steer={-28} ok={false} lines={["Руль к дороге", "도로 쪽 — неверно"]} />
      <T x={6} y={286} size={11} tone="muted">
        Механика в нейтрали на уклоне — нельзя.
      </T>
    </Fig>
  );
}

/* ---------- highway · card 0 ---------- */

function MergeRoad({ y0, children }: { y0: number; children: ReactNode }) {
  const a = y0 + 26, l2 = y0 + 56, ac = y0 + 86, bot = y0 + 114;
  return (
    <g>
      <rect x={0} y={a} width={360} height={ac - a} className="d-road" />
      <path d={`M0 ${ac} H300 L240 ${bot} H0z`} className="d-road" />
      <rect x={240} y={ac} width={120} height={16} className="d-road" />
      <HLine y={a + 1} kind="double" />
      <HLine y={l2} kind="dash" />
      <HLine y={ac} x2={272} kind="dash" />
      <HLine y={ac} x1={272} kind="solid" />
      <T x={6} y={a + 19} size={11} tone="onroad" weight={700}>
        1
      </T>
      <T x={6} y={l2 + 19} size={11} tone="onroad" weight={700}>
        2
      </T>
      <T x={6} y={ac + 19} size={11} tone="onroad" weight={700} ko>
        가속차로
      </T>
      <T x={350} y={ac + 12} size={10} tone="onroad" anchor="end" ko>
        갓길
      </T>
      {children}
    </g>
  );
}

export function HighwayEntry() {
  const y1 = 0, y2 = 136;
  const lane = (y0: number, n: number) => y0 + 26 + 15 + 30 * (n - 1);
  return (
    <Fig h={302} label="Въезд на скоростную дорогу: постепенно разгоняться по полосе разгона и въезжать, пропустив машину на дороге; нельзя сразу пересекать все полосы до первой и останавливаться в конце полосы разгона">
      <T x={6} y={y1 + 16} weight={700} tone="ok">
        ✓ Разгон по 가속차로, пропусти и въезжай
      </T>
      <MergeRoad y0={y1}>
        {/* speed lines: the car is accelerating along the lane */}
        {[-6, 0, 6].map((d) => (
          <line key={d} x1={88 + Math.abs(d)} x2={126} y1={lane(y1, 3) + d} y2={lane(y1, 3) + d} stroke="#e8a317" strokeOpacity={0.7} strokeWidth={2} strokeLinecap="round" />
        ))}
        <Car x={150} y={lane(y1, 3)} dir={90} kind="me" />
        <Path d={`M168 ${lane(y1, 3)} C186 ${lane(y1, 3)} 190 ${lane(y1, 2)} 208 ${lane(y1, 2)}`} />
        <Car x={244} y={lane(y1, 2)} dir={90} />
        <T x={354} y={lane(y1, 2) + 4} size={11} tone="onroad" anchor="end" weight={700}>
          ← пропусти
        </T>
      </MergeRoad>
      <T x={6} y={y2 + 16} weight={700} tone="bad">
        ✕ Сразу в 1-ю полосу · ✕ стоять в конце
      </T>
      <MergeRoad y0={y2}>
        <Car x={100} y={lane(y2, 3)} dir={90} kind="me" />
        <Path bad d={`M118 ${lane(y2, 3)} C150 ${lane(y2, 3)} 160 ${lane(y2, 1)} 214 ${lane(y2, 1)}`} />
        <Path bad d={`M118 ${lane(y2, 3) + 6} L196 ${lane(y2, 3) + 6}`} />
        <Car x={222} y={lane(y2, 3)} dir={90} kind="me" ghost />
      </MergeRoad>
      <T x={6} y={y2 + 140} size={11} tone="muted">
        Въезжающий уступает машинам на дороге, а не они ему.
      </T>
      <T x={6} y={y2 + 156} size={11} tone="muted">
        По обочине (갓길) ехать тоже нельзя.
      </T>
    </Fig>
  );
}

/* ---------- highway · card 2 ---------- */

function ThreeLanes({ y0, children }: { y0: number; children: ReactNode }) {
  const top = y0 + 24;
  const roles: [string, string?][] = [["1 — обгон"], ["2 — легковые"], ["3 — грузовики,", "автобусы"]];
  return (
    <g>
      <rect x={98} y={top} width={262} height={102} className="d-road" />
      <HLine y={top + 1} x1={98} kind="double" />
      <HLine y={top + 34} x1={98} kind="dash" />
      <HLine y={top + 68} x1={98} kind="dash" />
      <HLine y={top + 101} x1={98} kind="solid" />
      {roles.map(([a, b], i) => (
        <g key={a}>
          <T x={4} y={top + 21 + i * 34 - (b ? 6 : 0)} size={11} weight={700}>
            {a}
          </T>
          {b && (
            <T x={4} y={top + 21 + i * 34 + 8} size={11} weight={700}>
              {b}
            </T>
          )}
        </g>
      ))}
      {children}
    </g>
  );
}

export function HighwayLanes() {
  const y1 = 0, y2 = 140;
  const L = (y0: number, n: number) => y0 + 24 + 17 + 34 * (n - 1);
  return (
    <Fig h={336} label="Полосы на дороге с тремя полосами в одну сторону: первая — для обгона, вторая — для легковых, третья — для грузовиков и больших автобусов; обгоняют по соседней левой полосе: легковой из второй по первой, грузовик из третьей по второй, а не по первой">
      <T x={4} y={y1 + 15} weight={700}>
        Легковой: обгон по 1-й и назад во 2-ю
      </T>
      <ThreeLanes y0={y1}>
        <Car x={148} y={L(y1, 2)} dir={90} kind="me" />
        <Car x={250} y={L(y1, 2)} dir={90} />
        <Path d={`M166 ${L(y1, 2)} C188 ${L(y1, 2)} 192 ${L(y1, 1)} 214 ${L(y1, 1)} L282 ${L(y1, 1)} C304 ${L(y1, 1)} 308 ${L(y1, 2)} 336 ${L(y1, 2)}`} />
      </ThreeLanes>
      <T x={4} y={y2 + 15} weight={700}>
        Грузовик, большой автобус: обгон по 2-й
      </T>
      <ThreeLanes y0={y2}>
        <Car x={140} y={L(y2, 3)} dir={90} kind="truck" />
        <Car x={262} y={L(y2, 3)} dir={90} kind="truck" />
        <Path bad d={`M168 ${L(y2, 3) - 4} C196 ${L(y2, 3) - 4} 206 ${L(y2, 1)} 236 ${L(y2, 1)} L296 ${L(y2, 1)}`} />
        <Mark x={314} y={L(y2, 1)} ok={false} />
        <Path d={`M168 ${L(y2, 3)} C192 ${L(y2, 3)} 196 ${L(y2, 2)} 220 ${L(y2, 2)} L294 ${L(y2, 2)} C314 ${L(y2, 2)} 318 ${L(y2, 3)} 340 ${L(y2, 3)}`} />
        <Mark x={262} y={L(y2, 2)} ok />
      </ThreeLanes>
      <T x={4} y={y2 + 150} size={13} tone="muted">
        Правее своей полосы — можно всем,
      </T>
      <T x={4} y={y2 + 168} size={13} tone="muted">
        левее — только для обгона.
      </T>
      <T x={4} y={y2 + 186} size={13} tone="muted">
        После обгона — вернуться в свою полосу.
      </T>
    </Fig>
  );
}

/* ---------- emergency · card 0 ---------- */

/** Emergency vehicle with a red/blue light bar on the roof. */
function Ambulance({ x, y, dir = 0 }: { x: number; y: number; dir?: number }) {
  return (
    <g>
      <Car x={x} y={y} dir={dir} kind="emergency" />
      <g transform={`translate(${x} ${y}) rotate(${dir})`} stroke="#1d2027" strokeWidth={0.6}>
        <rect x={-7} y={-3} width={7} height={5} rx={1} fill="#e53e3e" />
        <rect x={0} y={-3} width={7} height={5} rx={1} fill="#2f7bf6" />
      </g>
    </g>
  );
}

function CrossRoad({ ox, iy }: { ox: number; iy: number }) {
  return (
    <g>
      <rect x={ox + 40} y={24} width={96} height={226} className="d-road" />
      <rect x={ox} y={iy} width={176} height={56} className="d-road" />
      <line x1={ox + 88} x2={ox + 88} y1={24} y2={iy} className="d-ly" />
      <line x1={ox + 88} x2={ox + 88} y1={iy + 56} y2={250} className="d-ly" />
      <line x1={ox + 89} x2={ox + 136} y1={iy + 60} y2={iy + 60} className="d-stopline" />
    </g>
  );
}

export function EmergencyYield() {
  const a = 0, b = 184, cy0 = 308;
  return (
    <Fig h={446} label="Как уступать экстренной машине: перед перекрёстком — остановиться у правого края, не въезжая на перекрёсток; если уже на перекрёстке — не останавливаться в нём, выехать и встать у правого края; вне перекрёстка — прижаться к краю дороги влево или вправо и пропустить">
      <T x={a + 88} y={15} anchor="middle" weight={700}>
        Перед перекрёстком
      </T>
      <CrossRoad ox={a} iy={40} />
      <Car x={a + 124} y={146} kind="me" />
      <Mark x={a + 158} y={146} ok />
      <Ambulance x={a + 100} y={226} />
      <Path d={`M${a + 100} 204 L${a + 100} 32`} />
      <T x={a + 4} y={270} size={11} weight={700}>
        Стоп у правого края,
      </T>
      <T x={a + 4} y={285} size={11} weight={700}>
        не въезжая (일시정지)
      </T>
      <T x={a + 4} y={300} size={11} tone="muted">
        даже на зелёный
      </T>

      <T x={b + 88} y={15} anchor="middle" weight={700}>
        Уже на перекрёстке
      </T>
      <CrossRoad ox={b} iy={112} />
      <Car x={b + 112} y={140} kind="me" ghost />
      <Mark x={b + 152} y={140} ok={false} />
      <Path d={`M${b + 112} 120 C${b + 112} 100 ${b + 124} 100 ${b + 124} 78`} />
      <Car x={b + 124} y={56} kind="me" />
      <Mark x={b + 158} y={56} ok />
      <Ambulance x={b + 100} y={226} />
      <Path d={`M${b + 100} 204 L${b + 100} 184`} />
      <T x={b + 4} y={270} size={11} weight={700}>
        Не стоять внутри:
      </T>
      <T x={b + 4} y={285} size={11} weight={700}>
        выехать и встать
      </T>
      <T x={b + 4} y={300} size={11} weight={700}>
        у правого края
      </T>

      <T x={4} y={cy0 + 14} weight={700}>
        Вне перекрёстка — уступить (진로 양보)
      </T>
      <rect x={0} y={cy0 + 24} width={360} height={80} className="d-road" />
      <HLine y={cy0 + 25} kind="solid" />
      <HLine y={cy0 + 64} kind="dash" />
      <HLine y={cy0 + 103} kind="solid" />
      <Ambulance x={60} y={cy0 + 64} dir={90} />
      <Path d={`M82 ${cy0 + 64} L344 ${cy0 + 64}`} />
      <Path d={`M140 ${cy0 + 46} C162 ${cy0 + 46} 168 ${cy0 + 37} 190 ${cy0 + 37}`} />
      <Car x={210} y={cy0 + 37} dir={90} kind="me" />
      <Path d={`M140 ${cy0 + 82} C162 ${cy0 + 82} 168 ${cy0 + 91} 190 ${cy0 + 91}`} />
      <Car x={210} y={cy0 + 91} dir={90} />
      <T x={232} y={cy0 + 41} size={11} tone="onroad" weight={700}>
        к левому краю
      </T>
      <T x={232} y={cy0 + 95} size={11} tone="onroad" weight={700}>
        к правому краю
      </T>
      <T x={4} y={cy0 + 126} size={11} tone="muted">
        Пропустив, проверь: следом может ехать ещё одна.
      </T>
    </Fig>
  );
}

/* ---------- schoolbus · card 3 ---------- */

export function SchoolBusStop() {
  const b = 150;
  return (
    <Fig h={318} label="Школьный автобус стоит с мигающими огнями, дети выходят: на дороге с тремя полосами останавливаются машины в полосе автобуса и в соседней, машина в первой полосе не обязана; на дороге с одной полосой в каждую сторону останавливается и встречная машина; затем все едут медленно">
      <T x={4} y={15} weight={700}>
        3 полосы в одну сторону: кто делает 일시정지
      </T>
      <rect x={0} y={24} width={360} height={102} className="d-road" />
      <rect x={0} y={126} width={360} height={16} className="d-walk" />
      <HLine y={25} kind="double" />
      <HLine y={58} kind="dash" />
      <HLine y={92} kind="dash" />
      <Car x={286} y={109} dir={90} kind="schoolbus" />
      <Flashers x={286} y={109} />
      <Person x={296} y={134} kind="child" />
      <Car x={190} y={41} dir={90} />
      <Path d={`M208 41 L344 41`} />
      <Car x={190} y={75} dir={90} kind="me" />
      <StopBar x={222} y1={61} y2={89} />
      <Car x={190} y={109} dir={90} />
      <StopBar x={222} y1={95} y2={123} />
      <T x={6} y={45} size={11} tone="onroad" weight={700}>
        1 — не обязан (не соседняя)
      </T>
      <T x={6} y={79} size={11} tone="onroad" weight={700}>
        2 (соседняя) — 일시정지
      </T>
      <T x={6} y={113} size={11} tone="onroad" weight={700}>
        3 — 일시정지
      </T>

      <T x={4} y={b + 15} weight={700}>
        Одна полоса в каждую сторону (편도 1차로)
      </T>
      <rect x={0} y={b + 24} width={360} height={64} className="d-road" />
      <rect x={0} y={b + 88} width={360} height={16} className="d-walk" />
      <HLine y={b + 56} kind="yellow" />
      <Car x={236} y={b + 72} dir={90} kind="schoolbus" />
      <Flashers x={236} y={b + 72} />
      <Person x={246} y={b + 96} kind="child" />
      <Car x={150} y={b + 72} dir={90} kind="me" />
      <StopBar x={176} y1={b + 59} y2={b + 86} />
      <Car x={322} y={b + 40} dir={270} />
      <StopBar x={296} y1={b + 26} y2={b + 53} />
      <T x={6} y={b + 44} size={11} tone="onroad" weight={700}>
        встречная — тоже 일시정지
      </T>
      <T x={6} y={b + 76} size={11} tone="onroad" weight={700}>
        сзади — 일시정지
      </T>
      <T x={4} y={b + 122} size={11} tone="muted">
        Так же на дороге без центральной линии. Затем — 서행.
      </T>
      <T x={4} y={b + 138} size={11} tone="muted">
        Нарушение: встречной лишь 서행 без остановки, обгон, сигнал.
      </T>
      <circle cx={10} cy={b + 154} r={3.5} fill="#e53e3e" stroke="#fff" strokeWidth={1} />
      <T x={20} y={b + 158} size={11} tone="muted">
        — мигают огни: дети садятся или выходят
      </T>
    </Fig>
  );
}

/* ---------- pedestrians · card 4 ---------- */

function CrossPanel({ y0, title, oneWay, children }: { y0: number; title: ReactNode; oneWay?: boolean; children: ReactNode }) {
  return (
    <g>
      <T x={4} y={y0 + 15} weight={700}>
        {title}
      </T>
      <rect x={0} y={y0 + 22} width={360} height={8} className="d-walk" />
      <rect x={0} y={y0 + 30} width={360} height={64} className="d-road" />
      <rect x={0} y={y0 + 94} width={360} height={8} className="d-walk" />
      {oneWay ? <HLine y={y0 + 62} kind="dash" /> : <HLine y={y0 + 62} kind="yellow" />}
      <Zebra x={258} y1={y0 + 30} y2={y0 + 94} />
      <StopBar x={232} y1={oneWay ? y0 + 32 : y0 + 64} y2={y0 + 92} />
      {children}
    </g>
  );
}

export function CrosswalkStop() {
  const a = 0, b = 114, c = 228;
  return (
    <Fig h={364} label="Водитель у пешеходного перехода: если пешеход идёт или собирается переходить — полная остановка перед стоп-линией; если машина в соседней полосе остановилась перед переходом — не обгонять её; на переходе без светофора в зоне защиты детей — останавливаться всегда, даже если никого нет">
      <CrossPanel y0={a} title="Пешеход идёт или собирается — 일시정지">
        <Car x={208} y={a + 78} dir={90} kind="me" />
        <Mark x={178} y={a + 78} ok />
        <Person x={258} y={a + 70} />
        <Person x={272} y={a + 98} />
        <T x={6} y={a + 82} size={11} tone="onroad" weight={700}>
          стоп перед стоп-линией
        </T>
      </CrossPanel>
      <CrossPanel y0={b} title="Соседняя машина встала у перехода — не обгонять" oneWay>
        <Car x={208} y={b + 78} dir={90} />
        <Person x={258} y={b + 80} />
        <Car x={110} y={b + 46} dir={90} kind="me" />
        <Path bad d={`M128 ${b + 46} L322 ${b + 46}`} />
        <Mark x={342} y={b + 46} ok={false} />
        <T x={6} y={b + 82} size={11} tone="onroad">
          пешехода не видно
        </T>
      </CrossPanel>
      <CrossPanel y0={c} title="어린이 보호구역, переход без светофора">
        <Car x={208} y={c + 78} dir={90} kind="me" />
        <Mark x={178} y={c + 78} ok />
        <T x={6} y={c + 82} size={11} tone="onroad" weight={700}>
          пусто — всё равно стоп
        </T>
      </CrossPanel>
      <T x={4} y={c + 122} size={11} tone="muted">
        Только 서행 или «не стоять, если пусто» — неверно.
      </T>
    </Fig>
  );
}

/* ---------- children · card 3 ---------- */

export function ChildZoneDriving() {
  const r = 92; // top of the roadway
  return (
    <Fig h={262} label="Езда в зоне защиты детей: перед каждым переходом без светофора — полная остановка, у перехода A и снова у перехода B; скорость не выше указанной знаком; останавливаться и ставить машину у края дороги в зоне нельзя, даже школьным автобусам">
      <T x={4} y={15} weight={700}>
        Зона защиты детей (어린이 보호구역)
      </T>
      <circle cx={20} cy={38} r={13} fill="#fff" stroke="#e53e3e" strokeWidth={3.5} />
      <text x={20} y={42.5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1a1406">
        30
      </text>
      <T x={40} y={42} size={11}>
        Скорость — по знаку (бывает и 20)
      </T>
      <T x={150} y={74} size={11.5} anchor="middle" weight={700}>
        A: 일시정지
      </T>
      <T x={300} y={74} size={11.5} anchor="middle" weight={700}>
        B: снова 일시정지
      </T>
      <rect x={0} y={r - 10} width={360} height={10} className="d-walk" />
      <rect x={0} y={r} width={360} height={64} className="d-road" />
      <rect x={0} y={r + 64} width={360} height={12} className="d-walk" />
      <HLine y={r + 32} kind="yellow" />
      <Zebra x={150} y1={r} y2={r + 64} />
      <Zebra x={300} y1={r} y2={r + 64} />
      <StopBar x={128} y1={r + 34} y2={r + 62} />
      <StopBar x={278} y1={r + 34} y2={r + 62} />
      {/* no stopping / parking along our kerb between the crossings */}
      <rect x={170} y={r + 60} width={98} height={12} rx={2} fill="#ff4d4d" fillOpacity={0.6} stroke="#ff6b6b" strokeWidth={2} />
      <Car x={104} y={r + 48} dir={90} kind="me" />
      <Path d={`M122 ${r + 48} L236 ${r + 48}`} />
      <Car x={254} y={r + 48} dir={90} kind="me" ghost />
      <T x={219} y={r + 94} size={11.5} anchor="middle" weight={700} tone="bad">
        у края: 주·정차 금지
      </T>
      <T x={4} y={r + 128} size={11} tone="muted">
        Перед каждым переходом — заново, даже за другой машиной.
      </T>
      <T x={4} y={r + 146} size={11} tone="muted">
        Останавливаться и стоять в зоне нельзя — даже
      </T>
      <T x={4} y={r + 162} size={11} tone="muted">
        школьным автобусам (кроме разрешённых мест).
      </T>
    </Fig>
  );
}

export const SET_B: Record<string, ComponentType> = {
  "roundabout.0": RoundaboutPriority,
  "parking.3": SlopeParking,
  "highway.0": HighwayEntry,
  "highway.2": HighwayLanes,
  "emergency.0": EmergencyYield,
  "schoolbus.3": SchoolBusStop,
  "pedestrians.4": CrosswalkStop,
  "children.3": ChildZoneDriving,
};
