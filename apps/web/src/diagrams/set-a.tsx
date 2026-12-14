import type { ReactNode } from "react";
import type { ComponentType } from "react";
import { Car, Fig, Mark, Path, Person, T } from "./kit";

// Diagrams of set a. Keys: "<topic id>.<card index>" (see index.tsx). Each draws only what its
// card's points say. Top-down, north = up, traffic keeps to the right.

const WHITE = "#f2f3f5";

/** Korean exam term after a Russian label, in the accent colour. */
function Ko({ children }: { children: ReactNode }) {
  return (
    <tspan className="d-text accent" fontWeight={700}>
      {children}
    </tspan>
  );
}

/** A thin bracket along y (from y1 to y2) at x, with ticks pointing left. */
function VBracket({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return <path d={`M${x - 5} ${y1}H${x}V${y2}H${x - 5}`} className="d-dim" />;
}

/** The yield sign shape (▽, red rim): marks the car that must give way. */
function Yield({ x, y, s = 9 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M${x - s} ${y - s * 0.75}H${x + s}L${x} ${y + s * 0.95}Z`}
      fill="#ffffff"
      stroke="#e53e3e"
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
  );
}

/** Horizontal traffic light (red, yellow, green); `on` is the lit lamp. */
function Light({ x, y, on }: { x: number; y: number; on: "red" | "yellow" | "green" }) {
  const lamps: [string, string][] = [
    ["red", "#ef4444"],
    ["yellow", "#f6c23c"],
    ["green", "#22c55e"],
  ];
  return (
    <g>
      <rect x={x} y={y} width={52} height={20} rx={5} fill="#1f2329" stroke="#5a606b" />
      {lamps.map(([k, c], i) => (
        <circle key={k} cx={x + 10 + i * 16} cy={y + 10} r={6} fill={k === on ? c : "#3a3f48"} />
      ))}
    </g>
  );
}

/** The 비보호 plate: white board, black letters. */
function BiboPlate({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={46} height={20} rx={3} fill="#ffffff" stroke="#1f2329" strokeWidth={1.5} />
      <text x={x + 23} y={y + 14.5} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#111" lang="ko">
        비보호
      </text>
    </g>
  );
}

/**
 * A simple crossroads inside a panel: vertical road of width rv through cx, horizontal of width rh
 * through cy, yellow centre lines outside the junction box.
 */
function Cross({ x0, y0, w, h, cx, cy, rv, rh }: { x0: number; y0: number; w: number; h: number; cx: number; cy: number; rv: number; rh: number }) {
  return (
    <g>
      <rect x={x0} y={cy - rh / 2} width={w} height={rh} className="d-road" />
      <rect x={cx - rv / 2} y={y0} width={rv} height={h} className="d-road" />
      <line x1={cx} x2={cx} y1={y0} y2={cy - rh / 2} className="d-ly" />
      <line x1={cx} x2={cx} y1={cy + rh / 2} y2={y0 + h} className="d-ly" />
      <line x1={x0} x2={cx - rv / 2} y1={cy} y2={cy} className="d-ly" />
      <line x1={cx + rv / 2} x2={x0 + w} y1={cy} y2={cy} className="d-ly" />
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// road · 1: parts of the road.

export function RoadParts() {
  const R = 232; // road drawn from x=0 to R, labels to the right
  const lx = 250;
  const d = 58; // lower panel shift
  return (
    <Fig h={322 + d} label="Части дороги: тротуар (보도), бордюрная линия (연석선) между тротуаром и проезжей частью (차도), полосы (차로) и линия между ними (차선); на дороге без тротуара — обочинная зона для пешеходов (길가장자리구역)">
      <T x={12} y={16} size={11} tone="muted" weight={700}>
        Дорога с тротуаром
      </T>
      {/* sidewalk, kerb, two lanes our way + one oncoming lane */}
      <rect x={0} y={24} width={R} height={46} className="d-walk" />
      <Person x={60} y={47} />
      <Person x={150} y={40} />
      <rect x={0} y={70} width={R} height={6} fill="#e6e8ec" stroke="#7a808c" strokeWidth={1} />
      <rect x={0} y={76} width={R} height={168} className="d-road" />
      <line x1={0} x2={R} y1={132} y2={132} className="d-lw dash" />
      <line x1={0} x2={R} y1={188} y2={188} className="d-ly double" />
      <Car x={172} y={104} dir={270} />
      <Car x={56} y={160} dir={270} kind="me" />
      <Car x={150} y={216} dir={90} />
      {/* lane (차로): a span across one lane */}
      <line x1={22} x2={22} y1={80} y2={128} stroke={WHITE} strokeWidth={1.3} markerStart="url(#d-tick)" markerEnd="url(#d-tick)" />
      <T x={30} y={108} size={12} tone="onroad" weight={700}>
        полоса · 차로
      </T>
      {/* lane line (차선) */}
      <T x={92} y={152} size={12} tone="onroad" weight={700}>
        ↑ линия полос · 차선
      </T>

      {/* right column */}
      <VBracket x={R + 10} y1={26} y2={68} />
      <T x={lx} y={44} size={12} weight={700}>
        Тротуар
      </T>
      <T x={lx} y={59} size={12} ko weight={700} tone="accent">
        보도
      </T>
      <line x1={R} x2={R + 12} y1={73} y2={73} className="d-dim" />
      <T x={lx} y={77} size={11} weight={700}>
        Бордюрная линия
      </T>
      <T x={lx} y={91} size={12} ko weight={700} tone="accent">
        연석선
      </T>
      <VBracket x={R + 10} y1={80} y2={242} />
      <T x={lx} y={168} size={11} weight={700}>
        Проезжая часть
      </T>
      <T x={lx} y={183} size={12} ko weight={700} tone="accent">
        차도
      </T>
      <T x={lx} y={200} size={11} tone="muted">
        (все полосы)
      </T>

      {/* road without a sidewalk */}
      <T x={12} y={216 + d} size={11} tone="muted" weight={700}>
        Дорога без тротуара
      </T>
      <rect x={0} y={224 + d} width={R} height={8} className="d-grass" />
      <rect x={0} y={232 + d} width={R} height={80} className="d-road" />
      <line x1={0} x2={R} y1={262 + d} y2={262 + d} className="d-lw" />
      <Person x={70} y={247 + d} />
      <Person x={150} y={247 + d} />
      <Car x={110} y={288 + d} dir={270} />
      <VBracket x={R + 10} y1={234 + d} y2={260 + d} />
      <T x={lx} y={243 + d} size={11} weight={700}>
        Обочинная зона
      </T>
      <T x={lx} y={258 + d} size={12} ko weight={700} tone="accent">
        길가장자리구역
      </T>
      <T x={lx} y={280 + d} size={11} tone="muted">
        для пешеходов,
      </T>
      <T x={lx} y={294 + d} size={11} tone="muted">
        граница — знаками;
      </T>
      <T x={lx} y={308 + d} size={11} tone="muted">
        это часть дороги
      </T>
    </Fig>
  );
}

// ---------------------------------------------------------------------------------------------
// road · 4: which lanes are "left" and "right".

const TINT_L = "#5b86d6";
const TINT_R = "#f0a500";

function LanePanel({ x0, title, sub, kinds, car, truck }: { x0: number; title: string; sub: string; kinds: ("L" | "R" | "1")[]; car: number; truck: number }) {
  const lw = 24;
  const n = kinds.length;
  const rx = x0 + (112 - n * lw) / 2;
  const top = 58;
  const bot = 206;
  return (
    <g>
      <T x={x0 + 56} y={16} anchor="middle" size={12} weight={700}>
        {title}
      </T>
      <T x={x0 + 56} y={31} anchor="middle" size={11} tone="muted">
        {sub}
      </T>
      <rect x={rx} y={top} width={n * lw} height={bot - top} className="d-road" />
      {kinds.map((k, i) =>
        k === "1" ? null : <rect key={i} x={rx + i * lw + 1} y={top} width={lw - 2} height={bot - top} fill={k === "L" ? TINT_L : TINT_R} fillOpacity={0.42} />,
      )}
      {kinds.map((_, i) =>
        i === 0 ? null : <line key={i} x1={rx + i * lw} x2={rx + i * lw} y1={top} y2={bot} className="d-lw dash" />,
      )}
      <line x1={rx + 1.5} x2={rx + 1.5} y1={top} y2={bot} className="d-ly double" />
      <line x1={rx + n * lw} x2={rx + n * lw} y1={top} y2={bot} className="d-lw" />
      {kinds.map((_, i) => (
        <T key={i} x={rx + i * lw + lw / 2} y={51} anchor="middle" size={11} weight={700} tone="muted">
          {i + 1}
        </T>
      ))}
      <Car x={rx + car * lw + lw / 2} y={110} />
      <Car x={rx + truck * lw + lw / 2} y={168} kind="truck" />
    </g>
  );
}

function Swatch({ y, fill, children }: { y: number; fill: string; children: ReactNode }) {
  return (
    <g>
      <rect x={12} y={y - 10} width={14} height={14} rx={3} className="d-road" />
      <rect x={12} y={y - 10} width={14} height={14} rx={3} fill={fill} fillOpacity={0.42} stroke="var(--border-strong)" />
      <T x={34} y={y + 1} size={11}>
        {children}
      </T>
    </g>
  );
}

export function LaneUse() {
  return (
    <Fig h={386} label="Левые и правые полосы: на обычной дороге левые — ближняя к 1-й половина полос (при нечётном числе средняя не входит), правые — остальные; на скоростной 1-я полоса отдельно, левые — ближняя половина остальных. Кому какие полосы">
      <LanePanel x0={4} title="Обычная" sub="4 полосы" kinds={["L", "L", "R", "R"]} car={0} truck={3} />
      <LanePanel x0={124} title="Обычная" sub="3 полосы" kinds={["L", "R", "R"]} car={0} truck={2} />
      <LanePanel x0={244} title="Скоростная" sub="4 полосы" kinds={["1", "L", "R", "R"]} car={1} truck={3} />
      <Swatch y={232} fill={TINT_L}>
        Левые <Ko>왼쪽 차로</Ko>: легковые, малые и средние
      </Swatch>
      <T x={34} y={247} size={11}>
        автобусы
      </T>
      <Swatch y={270} fill={TINT_R}>
        Правые <Ko>오른쪽 차로</Ko>: грузовики, большие
      </Swatch>
      <T x={34} y={285} size={11}>
        автобусы, спецтехника, мотоциклы
      </T>
      <Swatch y={308} fill="none">
        1-я полоса скоростной — отдельно: ни в левые,
      </Swatch>
      <T x={34} y={323} size={11}>
        ни в правые не входит
      </T>
      <T x={12} y={344} size={11} tone="muted">
        Средняя из 3 полос не входит в левые — она правая.
      </T>
      <T x={12} y={362} size={11} tone="muted">
        Самая правая (вне скоростных): велосипеды, электро-
      </T>
      <T x={12} y={376} size={11} tone="muted">
        самокаты, тележки шире 1 м
      </T>
    </Fig>
  );
}

// ---------------------------------------------------------------------------------------------
// lanechange · 0: overtaking only on the left.

function TwoLanes({ x0, top, bot }: { x0: number; top: number; bot: number }) {
  // two lanes going north, 40 wide each, road from x0 to x0+80
  return (
    <g>
      <rect x={x0} y={top} width={80} height={bot - top} className="d-road" />
      <line x1={x0 + 2} x2={x0 + 2} y1={top} y2={bot} className="d-ly double" />
      <line x1={x0 + 40} x2={x0 + 40} y1={top} y2={bot} className="d-lw dash" />
      <line x1={x0 + 79} x2={x0 + 79} y1={top} y2={bot} className="d-lw" />
    </g>
  );
}

export function Overtake() {
  const top = 40;
  const bot = 262;
  const a = 50; // left panel road x
  const b = 230; // right panel road x
  return (
    <Fig h={316} label="Обгон (앞지르기): проехать мимо впереди идущей машины слева и выйти перед ней. Обгон справа — неправильно">
      <T x={a + 40} y={18} anchor="middle" size={13} weight={700} tone="ok">
        Слева — правильно
      </T>
      <T x={b + 40} y={18} anchor="middle" size={13} weight={700} tone="bad">
        Справа — нельзя
      </T>
      <TwoLanes x0={a} top={top} bot={bot} />
      <TwoLanes x0={b} top={top} bot={bot} />
      {/* left: me passes the slow car on its left and returns in front */}
      <Car x={a + 60} y={150} />
      <Car x={a + 60} y={236} kind="me" ghost />
      <Path d={`M${a + 60} 216 C${a + 60} 196, ${a + 20} 200, ${a + 20} 176 V124 C${a + 20} 100, ${a + 60} 104, ${a + 60} 84`} />
      <Car x={a + 60} y={58} kind="me" />
      <Mark x={a + 100} y={150} ok />
      {/* right: passing on the right */}
      <Car x={b + 20} y={150} />
      <Car x={b + 20} y={236} kind="me" ghost />
      <Path bad d={`M${b + 20} 216 C${b + 20} 196, ${b + 60} 200, ${b + 60} 176 V124 C${b + 60} 100, ${b + 20} 104, ${b + 20} 80`} />
      <Mark x={b + 100} y={150} ok={false} />
      {[a + 60, b + 20].map((x) => (
        <T key={x} x={x} y={182} anchor="middle" size={11} tone="onroad" weight={700} ko>
          앞차
        </T>
      ))}
      <T x={180} y={284} anchor="middle" size={12} weight={700}>
        Обгон <Ko>앞지르기</Ko> — только слева от <Ko>앞차</Ko>
      </T>
      <T x={180} y={302} anchor="middle" size={11} tone="muted">
        Место слева — заранее; скорость — не выше разрешённой
      </T>
    </Fig>
  );
}

// ---------------------------------------------------------------------------------------------
// lanechange · 4: white dashed, solid, and solid + dashed lines.

function LinePanel({ x0, title, ko, kind }: { x0: number; title: string; ko: string; kind: "dash" | "solid" | "double" }) {
  const rl = x0 + 19; // road left edge, two lanes of 38
  const mid = rl + 38;
  const top = 50;
  const bot = 250;
  const L = rl + 19;
  const R = rl + 57;
  return (
    <g>
      <T x={x0 + 57} y={18} anchor="middle" size={12} weight={700}>
        {title}
      </T>
      <T x={x0 + 57} y={35} anchor="middle" size={12} weight={700} ko tone="accent">
        {ko}
      </T>
      <rect x={rl} y={top} width={76} height={bot - top} className="d-road" />
      <line x1={rl + 1} x2={rl + 1} y1={top} y2={bot} className="d-lw" />
      <line x1={rl + 75} x2={rl + 75} y1={top} y2={bot} className="d-lw" />
      {kind === "dash" && <line x1={mid} x2={mid} y1={top} y2={bot} className="d-lw dash" />}
      {kind === "solid" && <line x1={mid} x2={mid} y1={top} y2={bot} className="d-lw" />}
      {kind === "double" && (
        <>
          <line x1={mid - 6} x2={mid - 6} y1={top} y2={bot} className="d-lw" style={{ strokeWidth: 3 }} />
          <line x1={mid + 6} x2={mid + 6} y1={top} y2={bot} className="d-lw dash" style={{ strokeWidth: 3 }} />
        </>
      )}
      {kind !== "double" ? (
        <>
          <Car x={R} y={222} kind="me" />
          <Path bad={kind === "solid"} d={`M${R} 202 C${R} 170, ${L} 176, ${L} 140 V110`} />
          <Mark x={x0 + 57} y={270} ok={kind === "dash"} />
        </>
      ) : (
        <>
          <Car x={R} y={222} kind="me" />
          <Path d={`M${R} 202 C${R} 180, ${L} 186, ${L} 160`} />
          <Mark x={R + 26} y={196} ok />
          <Car x={L} y={128} />
          <Path bad d={`M${L} 108 C${L} 86, ${R} 92, ${R} 66`} />
          <Mark x={rl - 15} y={98} ok={false} />
        </>
      )}
    </g>
  );
}

export function LineTypes() {
  return (
    <Fig h={334} label="Перестроение: через белую прерывистую можно, через белую сплошную нельзя; у двойной (сплошная + прерывистая) — только со стороны прерывистой">
      <LinePanel x0={3} title="Прерывистая" ko="백색점선" kind="dash" />
      <LinePanel x0={123} title="Сплошная" ko="백색실선" kind="solid" />
      <LinePanel x0={243} title="Двойная" ko="실선 + 점선" kind="double" />
      <T x={300} y={268} anchor="middle" size={11} weight={700}>
        можно только
      </T>
      <T x={300} y={282} anchor="middle" size={11} weight={700}>
        со стороны
      </T>
      <T x={300} y={296} anchor="middle" size={11} weight={700}>
        прерывистой
      </T>
      <T x={60} y={296} anchor="middle" size={11} weight={700}>
        можно
      </T>
      <T x={180} y={296} anchor="middle" size={11} weight={700}>
        нельзя
      </T>
      <T x={180} y={322} anchor="middle" size={11} tone="muted">
        Нарушение — даже если перестроились безопасно
      </T>
    </Fig>
  );
}

// ---------------------------------------------------------------------------------------------
// intersection · 0: right turn.

export function RightTurn() {
  const H = 346;
  // vertical road x 132..228 (centre 180), horizontal road y 70..166 (centre 118); lanes 24
  return (
    <Fig h={H} label="Правый поворот (우회전): заранее в крайней правой полосе, поворотник не менее чем за 30 м, поворачивать медленно; пропустить пешеходов и не мешать машинам слева. Из 1-й (левой) полосы направо — нельзя">
      <rect x={0} y={0} width={360} height={H} className="d-walk" />
      <rect x={0} y={70} width={360} height={96} className="d-road" />
      <rect x={132} y={0} width={96} height={H} className="d-road" />
      {/* centre lines and lane lines outside the box */}
      <line x1={180} x2={180} y1={0} y2={70} className="d-ly double" />
      <line x1={180} x2={180} y1={176} y2={H} className="d-ly double" />
      <line x1={0} x2={124} y1={118} y2={118} className="d-ly double" />
      <line x1={252} x2={360} y1={118} y2={118} className="d-ly double" />
      <line x1={204} x2={204} y1={180} y2={H} className="d-lw dash" />
      <line x1={156} x2={156} y1={0} y2={60} className="d-lw dash" />
      <line x1={0} x2={124} y1={142} y2={142} className="d-lw dash" />
      <line x1={0} x2={124} y1={94} y2={94} className="d-lw dash" />
      <line x1={252} x2={360} y1={142} y2={142} className="d-lw dash" />
      <line x1={252} x2={360} y1={94} y2={94} className="d-lw dash" />
      <line x1={180} x2={228} y1={178} y2={178} className="d-stopline" />
      {/* crosswalk on the road we turn into */}
      <line x1={240} x2={240} y1={72} y2={164} className="d-zebra" />
      <Person x={240} y={84} />
      <g transform="translate(240 106) scale(1.5)">
        <Car x={0} y={0} dir={180} kind="bike" />
      </g>
      {/* car approaching from the left */}
      <Car x={60} y={154} dir={90} />
      {/* wrong: right turn from lane 1 */}
      <Car x={192} y={250} kind="me" ghost />
      <Path bad d="M192 232 V196 C192 156, 206 130, 246 130 H296" />
      {/* right: from the rightmost lane, close to the edge */}
      <Car x={216} y={300} kind="me" />
      <Path d="M216 282 V196 C216 172, 226 154, 252 154 H300" />
      {/* 30 m */}
      <line x1={238} x2={238} y1={180} y2={300} className="d-dim" markerStart="url(#d-tick)" markerEnd="url(#d-tick)" />
      <T x={246} y={232} size={12} weight={800}>
        ≥ 30 м
      </T>
      <T x={246} y={248} size={11}>
        поворотник
      </T>
      <T x={246} y={262} size={11}>
        заранее
      </T>
      <T x={246} y={296} size={12} weight={700}>
        крайняя правая,
      </T>
      <T x={246} y={311} size={12} weight={700}>
        медленно <Ko>서행</Ko>
      </T>
      <Mark x={246} y={330} ok />
      <T x={258} y={334} size={11} weight={700} tone="ok">
        <Ko>우회전</Ko>
      </T>
      <T x={256} y={28} size={11} weight={700}>
        Пропустить
      </T>
      <T x={256} y={42} size={11} weight={700}>
        пешеходов
      </T>
      <T x={256} y={56} size={11} weight={700}>
        и велосипеды
      </T>
      <T x={8} y={188} size={11} weight={700}>
        машинам слева
      </T>
      <T x={8} y={202} size={11} weight={700}>
        не мешать
      </T>
      <T x={124} y={262} anchor="end" size={11} weight={700} tone="bad">
        из 1-й
      </T>
      <T x={124} y={276} anchor="end" size={11} weight={700} tone="bad">
        полосы —
      </T>
      <T x={124} y={290} anchor="end" size={11} weight={700} tone="bad">
        нельзя
      </T>
      <Mark x={110} y={240} ok={false} />
      <T x={192} y={340} anchor="middle" size={11} weight={700} tone="onroad">
        1
      </T>
      <T x={216} y={340} anchor="middle" size={11} weight={700} tone="onroad">
        2
      </T>
    </Fig>
  );
}

// ---------------------------------------------------------------------------------------------
// intersection · 3: left turn.

export function LeftTurn() {
  const H = 350;
  // vertical road x 108..252 (centre 180, 3 lanes each way), horizontal y 68..212 (centre 140)
  return (
    <Fig h={H} label="Левый поворот (좌회전): заранее вдоль осевой линии, медленно, проходя внутри центра перекрёстка (중심 안쪽); по направляющей из 1-й полосы в 1-ю, из 2-й во 2-ю; большой автобус поворачивает только из 2-й">
      <rect x={0} y={0} width={360} height={H} className="d-walk" />
      <rect x={0} y={68} width={360} height={144} className="d-road" />
      <rect x={108} y={0} width={144} height={H} className="d-road" />
      <line x1={180} x2={180} y1={0} y2={60} className="d-ly double" />
      <line x1={180} x2={180} y1={222} y2={H} className="d-ly double" />
      <line x1={0} x2={98} y1={140} y2={140} className="d-ly double" />
      <line x1={262} x2={360} y1={140} y2={140} className="d-ly double" />
      {[132, 156, 204, 228].map((x) => (
        <g key={x}>
          <line x1={x} x2={x} y1={224} y2={H} className="d-lw dash" />
          <line x1={x} x2={x} y1={0} y2={58} className="d-lw dash" />
        </g>
      ))}
      {[92, 116, 164, 188].map((y) => (
        <g key={y}>
          <line x1={0} x2={98} y1={y} y2={y} className="d-lw dash" />
          <line x1={262} x2={360} y1={y} y2={y} className="d-lw dash" />
        </g>
      ))}
      <line x1={180} x2={252} y1={220} y2={220} className="d-stopline" />
      {/* centre of the junction */}
      <circle cx={180} cy={140} r={5} fill="none" stroke={WHITE} strokeWidth={2} />
      <circle cx={180} cy={140} r={1.6} fill={WHITE} />
      <T x={190} y={130} size={11} tone="onroad" weight={700}>
        центр
      </T>
      <T x={190} y={144} size={11} tone="onroad">
        перекрёстка
      </T>
      {/* paths: lane 1 → lane 1, lane 2 → lane 2, inside the centre */}
      <Path d="M192 262 V214 Q192 206 186 200 L130 144 Q114 128 98 128 H40" />
      <Path d="M216 262 V214 Q216 206 210 200 L130 120 Q114 104 98 104 H40" />
      <Car x={192} y={282} kind="me" />
      <Car x={216} y={300} kind="bus" />
      <T x={18} y={132} anchor="middle" size={11} tone="onroad" weight={700}>
        1
      </T>
      <T x={18} y={108} anchor="middle" size={11} tone="onroad" weight={700}>
        2
      </T>
      {[1, 2, 3].map((n) => (
        <T key={n} x={168 + n * 24} y={344} anchor="middle" size={11} tone="onroad" weight={700}>
          {n}
        </T>
      ))}
      {/* notes on the sidewalks */}
      <T x={8} y={234} size={12} weight={700}>
        вдоль осевой,
      </T>
      <T x={8} y={249} size={12} weight={700}>
        медленно
      </T>
      <T x={8} y={270} size={11}>
        внутри центра
      </T>
      <T x={8} y={285} size={12} ko weight={700} tone="accent">
        중심 안쪽
      </T>
      <T x={8} y={312} size={11}>
        1-я → в 1-ю,
      </T>
      <T x={8} y={327} size={11}>
        2-я → во 2-ю
      </T>
      <T x={260} y={252} size={11} weight={700}>
        Большой
      </T>
      <T x={260} y={266} size={11} weight={700}>
        автобус —
      </T>
      <T x={260} y={280} size={11} weight={700}>
        только из 2-й
      </T>
      <T x={262} y={22} size={11} weight={700}>
        Полосы 1 и 2 —
      </T>
      <T x={262} y={36} size={11} weight={700}>
        для левого
      </T>
      <T x={262} y={50} size={11} weight={700}>
        поворота
      </T>
    </Fig>
  );
}

// ---------------------------------------------------------------------------------------------
// intersection · 4: unprotected left turn (비보호좌회전).

function BiboPanel({ i, light, oncoming, ok, l1, l2 }: { i: number; light: "red" | "yellow" | "green"; oncoming?: boolean; ok: boolean; l1: string; l2: string }) {
  const x0 = 3 + i * 119;
  const cx = x0 + 57;
  const cy = 118;
  return (
    <g>
      <Light x={x0 + 4} y={8} on={light} />
      <BiboPlate x={x0 + 64} y={8} />
      <Cross x0={x0} y0={38} w={114} h={160} cx={cx} cy={cy} rv={44} rh={44} />
      <Car x={cx + 11} y={166} kind="me" />
      <Path bad={!ok} d={`M${cx + 11} 148 V138 C${cx + 11} 116, ${cx - 4} 107, ${x0 + 30} 107 H${x0 + 6}`} />
      {oncoming && (
        <>
          <Car x={cx - 11} y={68} dir={180} />
          <Path d={`M${cx - 11} 86 V150`} />
        </>
      )}
      <Mark x={cx} y={212} ok={ok} />
      <T x={cx} y={238} anchor="middle" size={11} weight={700}>
        {l1}
      </T>
      <T x={cx} y={252} anchor="middle" size={11} weight={700}>
        {l2}
      </T>
    </g>
  );
}

export function UnprotectedLeft() {
  return (
    <Fig h={296} label="Незащищённый левый поворот (비보호좌회전): налево можно на зелёный круглый сигнал, когда нет встречных и вы им не мешаете; если едет встречная — нельзя; на красный или жёлтый — нельзя даже со знаком">
      <BiboPanel i={0} light="green" ok l1="Зелёный," l2="встречных нет" />
      <BiboPanel i={1} light="green" oncoming ok={false} l1="Зелёный, но" l2="едет встречная" />
      <BiboPanel i={2} light="red" ok={false} l1="Красный" l2="(и жёлтый тоже)" />
      <T x={180} y={276} anchor="middle" size={11} tone="muted">
        Столкнулись со встречной на зелёный —
      </T>
      <T x={180} y={290} anchor="middle" size={11} tone="muted">
        виноват поворачивающий налево
      </T>
    </Fig>
  );
}

// ---------------------------------------------------------------------------------------------
// intersection · 5: who gives way at a junction without signals.

function YieldPanel({ col, row, title, sub, children }: { col: number; row: number; title: string; sub: string; children: (cx: number, cy: number) => ReactNode }) {
  const x0 = 4 + col * 178;
  const y0 = 4 + row * 186;
  const cx = x0 + 86;
  const cy = y0 + 104;
  return (
    <g>
      <T x={x0 + 4} y={y0 + 14} size={12} weight={700}>
        {title}
      </T>
      <T x={x0 + 4} y={y0 + 30} size={12} tone="muted">
        {sub}
      </T>
      {children(cx, cy)}
    </g>
  );
}

export function YieldUnsignalled() {
  const W = 174;
  const top = 38;
  const h = 142;
  return (
    <Fig h={402} label="Кто уступает на перекрёстке без регулировки: въезжающий — машине, уже въехавшей на перекрёсток; поворачивающий налево — едущим прямо и направо; при одновременном въезде — машине справа; с узкой дороги — машинам с широкой">
      <YieldPanel col={0} row={0} title="Уже въехавший — первый" sub="даже если он едет налево">
        {(cx, cy) => (
          <>
            <Cross x0={cx - 86} y0={cy - 66} w={W} h={h} cx={cx} cy={cy} rv={44} rh={44} />
            <Car x={cx - 3} y={cy - 3} dir={135} />
            <Path d={`M${cx + 9} ${cy + 9} C${cx + 13} ${cy + 12}, ${cx + 22} ${cy + 11}, ${cx + 62} ${cy + 11}`} />
            <Mark x={cx - 34} y={cy - 22} ok />
            <Car x={cx + 11} y={cy + 52} kind="me" />
            <Yield x={cx + 40} y={cy + 50} />
          </>
        )}
      </YieldPanel>
      <YieldPanel col={1} row={0} title="Налево — уступи" sub="едущим прямо и направо">
        {(cx, cy) => (
          <>
            <Cross x0={cx - 86} y0={cy - 66} w={W} h={h} cx={cx} cy={cy} rv={44} rh={44} />
            <Car x={cx - 11} y={cy - 46} dir={180} />
            <Path d={`M${cx - 11} ${cy - 28} V${cy + 56}`} />
            <Mark x={cx - 38} y={cy - 46} ok />
            <Car x={cx + 11} y={cy + 52} kind="me" />
            <Path d={`M${cx + 11} ${cy + 34} V${cy + 28} C${cx + 11} ${cy + 6}, ${cx - 6} ${cy - 11}, ${cx - 30} ${cy - 11}`} />
            <Yield x={cx + 40} y={cy + 50} />
          </>
        )}
      </YieldPanel>
      <YieldPanel col={0} row={1} title="Въехали одновременно" sub="уступи машине справа">
        {(cx, cy) => (
          <>
            <Cross x0={cx - 86} y0={cy - 66} w={W} h={h} cx={cx} cy={cy} rv={44} rh={44} />
            <Car x={cx + 48} y={cy - 11} dir={270} />
            <Path d={`M${cx + 30} ${cy - 11} H${cx - 40}`} />
            <Mark x={cx + 48} y={cy - 40} ok />
            <Car x={cx + 11} y={cy + 48} kind="me" />
            <Yield x={cx + 40} y={cy + 50} />
          </>
        )}
      </YieldPanel>
      <YieldPanel col={1} row={1} title="Узкая уступает широкой" sub="и сбавляет скорость (서행)">
        {(cx, cy) => (
          <>
            <Cross x0={cx - 86} y0={cy - 66} w={W} h={h} cx={cx} cy={cy} rv={30} rh={68} />
            <line x1={cx - 86} x2={cx - 15} y1={cy + 17} y2={cy + 17} className="d-lw dash" />
            <line x1={cx - 86} x2={cx - 15} y1={cy - 17} y2={cy - 17} className="d-lw dash" />
            <line x1={cx + 15} x2={cx + 88} y1={cy + 17} y2={cy + 17} className="d-lw dash" />
            <line x1={cx + 15} x2={cx + 88} y1={cy - 17} y2={cy - 17} className="d-lw dash" />
            <Car x={cx - 54} y={cy + 9} dir={90} />
            <Path d={`M${cx - 36} ${cy + 9} H${cx + 50}`} />
            <Mark x={cx - 54} y={cy + 44} ok />
            <Car x={cx + 7.5} y={cy + 56} kind="me" />
            <Yield x={cx + 36} y={cy + 52} />
          </>
        )}
      </YieldPanel>
      <line x1={180} x2={180} y1={8} y2={364} stroke="var(--border-strong)" strokeWidth={1} />
      <line x1={8} x2={352} y1={188} y2={188} stroke="var(--border-strong)" strokeWidth={1} />
      <Yield x={16} y={385} s={8} />
      <T x={30} y={390} size={12.5}>
        — вы уступаете; то же, если у вас знак <Ko>양보</Ko>
      </T>
    </Fig>
  );
}

export const SET_A: Record<string, ComponentType> = {
  "road.1": RoadParts,
  "road.4": LaneUse,
  "lanechange.0": Overtake,
  "lanechange.4": LineTypes,
  "intersection.0": RightTurn,
  "intersection.3": LeftTurn,
  "intersection.4": UnprotectedLeft,
  "intersection.5": YieldUnsignalled,
};
