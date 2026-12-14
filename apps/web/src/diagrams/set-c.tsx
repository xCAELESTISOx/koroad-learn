import type { ComponentType, ReactNode } from "react";
import { Car, Fig, Mark, Path, T } from "./kit";

// Diagrams of set c. Keys: "<topic id>.<card index>" (see index.tsx).
// Most of these cards are numbers (limits, thresholds, penalties), so they are drawn as small
// infographics: range bars on a scale, a threshold gauge, bar charts. Road scenes follow the kit.

const AMBER = "#f6b73c";
const BLUE = "#7aa7ff";
const INK = "#1a1406"; // text on amber / blue fills
const TRACK = "rgb(128 136 156 / 0.22)";
const BAD = { fill: "var(--d-bad)" };
const OK = { fill: "var(--d-ok)" };

/** Dark text drawn on a coloured bar. */
function In({ x, y, children, anchor = "start", size = 11 }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; size?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={800} fill={INK}>
      {children}
    </text>
  );
}

/* ---------------- speed · card 0: limits by road type ---------------- */

const SX0 = 14;
const SX1 = 346;
const kmh = (v: number) => SX0 + ((SX1 - SX0) * v) / 120;

function Range({ y, min, max, h = 20, fill = AMBER, noMin }: { y: number; min: number; max: number; h?: number; fill?: string; noMin?: boolean }) {
  const a = kmh(min);
  const b = kmh(max);
  return (
    <g>
      <rect x={SX0} y={y} width={SX1 - SX0} height={h} rx={h / 2} fill={TRACK} />
      <rect x={a} y={y} width={b - a} height={h} rx={h / 2} fill={fill} />
      <In x={a + 9} y={y + h / 2 + 4}>
        {noMin ? "минимума нет" : String(min)}
      </In>
      <In x={b - 9} y={y + h / 2 + 4} anchor="end">
        {String(max)}
      </In>
    </g>
  );
}

function SpeedRow({ y, title, ko, children }: { y: number; title: string; ko: string; children: ReactNode }) {
  return (
    <g>
      <T x={SX0} y={y} size={12} weight={700}>
        {title}
      </T>
      <T x={SX1} y={y} anchor="end" size={12} weight={700} tone="accent" ko>
        {ko}
      </T>
      {children}
    </g>
  );
}

export function SpeedByRoad() {
  const grid = [0, 20, 40, 60, 80, 100, 120];
  const top = 14;
  const bottom = 318;
  return (
    <Fig h={392} label="Скорость по типу дороги, км/ч: обычная дорога с 2 полосами в одну сторону — максимум 80, минимума нет; дорога только для автомобилей — от 30 до 90; скоростная дорога с 1 полосой — от 50 до 80; скоростная с 2 и более полосами — от 50 до 100, грузовик с загрузкой более 1,5 т — до 80; 서해안 고속도로 — от 50 до 110">
      {grid.map((g) => (
        <g key={g}>
          <line x1={kmh(g)} x2={kmh(g)} y1={top} y2={bottom} stroke="var(--border-strong)" strokeDasharray="2 4" />
          <T x={kmh(g)} y={bottom + 16} anchor={g === 0 ? "start" : g === 120 ? "end" : "middle"} size={11} tone="muted">
            {g}
          </T>
        </g>
      ))}
      <SpeedRow y={28} title="Обычная, 2 полосы в одну сторону" ko="일반도로">
        <Range y={36} min={0} max={80} fill={BLUE} noMin />
      </SpeedRow>
      <SpeedRow y={84} title="Только для автомобилей" ko="자동차전용도로">
        <Range y={92} min={30} max={90} />
      </SpeedRow>
      <SpeedRow y={140} title="Скоростная, 1 полоса" ko="고속도로">
        <Range y={148} min={50} max={80} />
      </SpeedRow>
      <SpeedRow y={196} title="Скоростная, 2+ полосы" ko="고속도로">
        <Range y={204} min={50} max={100} />
        <Range y={230} min={50} max={80} h={18} fill={BLUE} />
        <T x={kmh(80) + 8} y={243} size={11} weight={700}>
          грузовик &gt; 1,5 т
        </T>
      </SpeedRow>
      <SpeedRow y={276} title="Скоростная 서해안" ko="서해안 고속도로">
        <Range y={284} min={50} max={110} />
      </SpeedRow>
      <T x={180} y={362} anchor="middle" size={11} tone="muted">
        км/ч: слева минимум (최저), справа максимум (최고)
      </T>
      <T x={180} y={380} anchor="middle" size={11} tone="muted">
        Минимум — только на 자동차전용도로 и 고속도로
      </T>
    </Fig>
  );
}

/* ---------------- speed · card 2, weather · card 0: how much to slow down ---------------- */

function Drop({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y - 7}c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9z`} fill="#5b9bf0" />;
}
function Flake({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#3f86e0" strokeWidth={2} strokeLinecap="round">
      <line x1={x - 6} y1={y} x2={x + 6} y2={y} />
      <line x1={x - 3} y1={y - 5.2} x2={x + 3} y2={y + 5.2} />
      <line x1={x - 3} y1={y + 5.2} x2={x + 3} y2={y - 5.2} />
    </g>
  );
}
function Fog({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="var(--text-muted)" strokeWidth={2} strokeLinecap="round" fill="none">
      <path d={`M${x - 7} ${y - 4}h14M${x - 7} ${y + 1}h14M${x - 5} ${y + 6}h10`} />
    </g>
  );
}
function Ice({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 7} y={y - 6} width={14} height={12} rx={3} fill="#9fd0fa" stroke="#3f86e0" strokeWidth={1.4} />
      <path d={`M${x - 3} ${y - 3}l3 3m1-2l2 2`} stroke="#fff" strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
}

const ICONS = { drop: Drop, flake: Flake, fog: Fog, ice: Ice };
type Cond = { icon: keyof typeof ICONS; text: string };

/** One tier: heading, a bar of the remaining share of the maximum, and the conditions. */
function Tier({ y, pct, ko, conds }: { y: number; pct: number; ko: string; conds: Cond[] }) {
  const x0 = 14;
  const w = 332;
  const keep = (w * (100 - pct)) / 100;
  return (
    <g>
      <T x={x0} y={y + 14} size={15} weight={800}>
        {`Снизить на ${pct}%`}
      </T>
      <T x={x0 + w} y={y + 14} anchor="end" size={13} weight={800} tone="accent" ko>
        {ko}
      </T>
      <rect x={x0} y={y + 24} width={keep} height={22} rx={6} fill={AMBER} />
      <In x={x0 + 10} y={y + 39.5}>
        {`едем ${100 - pct}% от максимума`}
      </In>
      <rect x={x0 + keep + 2} y={y + 24} width={w - keep - 2} height={22} rx={6} className="d-nozone" />
      <T x={x0 + keep + (w - keep) / 2 + 1} y={y + 39.5} anchor="middle" size={12} weight={800} tone="bad">
        {`−${pct}%`}
      </T>
      {conds.map((c, i) => {
        const Icon = ICONS[c.icon];
        const cy = y + 66 + i * 21;
        return (
          <g key={c.text}>
            <Icon x={x0 + 9} y={cy - 4} />
            <T x={x0 + 24} y={cy} size={12}>
              {c.text}
            </T>
          </g>
        );
      })}
    </g>
  );
}

export function BadWeatherSpeed() {
  return (
    <Fig h={322} label="Плохая погода. Снизить на 20/100: мокрая от дождя дорога, снега менее 20 мм. Снизить на 50/100: видимость 100 м и менее из-за ливня, снегопада или тумана, гололёд, снега 20 мм и более. Пример: 90 км/ч, дождь — 72 км/ч">
      <Tier
        y={6}
        pct={20}
        ko="100분의 20"
        conds={[
          { icon: "drop", text: "Дорога мокрая от дождя" },
          { icon: "flake", text: "Снега менее 20 мм (20mm 미만)" },
        ]}
      />
      <line x1={14} x2={346} y1={124} y2={124} stroke="var(--border-strong)" />
      <Tier
        y={132}
        pct={50}
        ko="100분의 50"
        conds={[
          { icon: "fog", text: "Видимость ≤ 100 м: ливень, снег, туман" },
          { icon: "ice", text: "Дорога обледенела" },
          { icon: "flake", text: "Снега 20 мм и более (20mm 이상)" },
        ]}
      />
      <rect x={14} y={268} width={332} height={46} rx={8} className="d-box" />
      <T x={26} y={287} size={12} weight={700}>
        Пример: 자동차전용도로, дождь
      </T>
      <T x={26} y={305} size={12}>
        90 − 20% =
      </T>
      <T x={98} y={305} size={13} weight={800} tone="accent">
        72 км/ч
      </T>
      <T x={334} y={305} anchor="end" size={11} tone="muted">
        видимость 50 м → −50%
      </T>
    </Fig>
  );
}

export function WeatherSlowDown() {
  return (
    <Fig h={270} label="На сколько снижать скорость. На 20/100: дорога мокрая от дождя. На 50/100, то есть вдвое: видимость 100 м и менее из-за ливня, снегопада или тумана, обледенелая дорога, снег 20 мм и более — даже с цепями">
      <Tier y={6} pct={20} ko="100분의 20" conds={[{ icon: "drop", text: "Дорога мокрая от дождя" }]} />
      <line x1={14} x2={346} y1={102} y2={102} stroke="var(--border-strong)" />
      <Tier
        y={110}
        pct={50}
        ko="100분의 50"
        conds={[
          { icon: "fog", text: "Видимость ≤ 100 м: ливень, снег, туман" },
          { icon: "ice", text: "Дорога обледенела (노면이 얼어붙은)" },
          { icon: "flake", text: "Снег 20 мм и более — даже с цепями" },
        ]}
      />
      <T x={180} y={260} anchor="middle" size={11} tone="muted">
        Цепи (스노우체인) не отменяют снижения скорости
      </T>
    </Fig>
  );
}

/* ---------------- alcohol · card 0: what counts as drunk ---------------- */

const PICT = "var(--text)";

/** E-scooter, side view: two small wheels, low deck, tall stem with handlebar. */
function Scooter({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={PICT} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx={-15} cy={11} r={5.5} />
      <circle cx={15} cy={11} r={5.5} />
      <path d="M-15 5h22" strokeWidth={3.4} />
      <path d="M15 11L9 -17" />
      <path d="M4 -17h10" />
    </g>
  );
}

/** Bicycle, side view. */
function Bicycle({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={PICT} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx={-15} cy={7} r={10} />
      <circle cx={15} cy={7} r={10} />
      <path d="M-15 7L-4 7L-9 -7M-4 7L10 -7L-9 -7M15 7L9 -13" />
      <path d="M5 -13h8" />
      <path d="M-13 -8h8" strokeWidth={3} />
    </g>
  );
}

export function DrunkThreshold() {
  const x0 = 20;
  const x1 = 340;
  const thr = x0 + (x1 - x0) * 0.3; // 0.03% on a 0–0.1 scale
  const by = 58;
  const vy = 214; // vehicle row
  return (
    <Fig h={290} label="Состояние опьянения — алкоголь в крови 0,03% и выше; ровно 0,03% — уже опьянение. Меньше — по закону ещё не опьянение; выпил — не за руль. Пьяным нельзя управлять ни автомобилем, ни электросамокатом, ни велосипедом, даже переставить машину на парковке; правильно — такси">
      <T x={x0} y={20} size={13} weight={800}>
        Алкоголь в крови
      </T>
      <T x={x1} y={20} anchor="end" size={12} weight={700} tone="accent" ko>
        혈중알코올농도
      </T>
      <rect x={x0} y={by - 16} width={thr - x0} height={30} rx={8} fill={TRACK} stroke="var(--border-strong)" />
      <rect x={thr} y={by - 16} width={x1 - thr} height={30} rx={8} style={BAD} />
      <rect x={thr} y={by - 16} width={10} height={30} style={BAD} />
      <T x={x0 + (thr - x0) / 2} y={by + 4} anchor="middle" size={12} weight={700} tone="muted">
        меньше
      </T>
      <text x={thr + 12} y={by + 4} fontSize={12} fontWeight={800} fill="#fff">
        опьянение — нельзя за руль
      </text>
      <path d={`M${x1 - 20} ${by - 6}l8 7-8 7`} stroke="#fff" strokeWidth={2} fill="none" />
      <line x1={thr} x2={thr} y1={by - 24} y2={by + 22} stroke="var(--text)" strokeWidth={2.5} />
      <T x={thr} y={by + 40} anchor="middle" size={16} weight={800}>
        0.03%
      </T>
      <T x={thr + 34} y={by + 40} size={12} weight={700} tone="accent" ko>
        이상
      </T>
      <T x={180} y={by + 62} anchor="middle" size={11} tone="muted">
        Ровно 0.03% — уже опьянение (술에 취한 상태)
      </T>
      <T x={180} y={by + 78} anchor="middle" size={11} tone="muted">
        Меньше — по закону ещё не опьянение; выпил — не за руль
      </T>

      <line x1={14} x2={346} y1={152} y2={152} stroke="var(--border-strong)" />
      <T x={180} y={174} anchor="middle" size={13} weight={700}>
        В таком состоянии нельзя управлять
      </T>
      {[
        { x: 66, label: "автомобиль", ko: "", el: <Car x={66} y={vy} kind="me" /> },
        { x: 180, label: "электросамокат", ko: "전동킥보드", el: <Scooter x={180} y={vy} /> },
        { x: 294, label: "велосипед", ko: "", el: <Bicycle x={294} y={vy} /> },
      ].map((v) => (
        <g key={v.label}>
          {v.el}
          <Mark x={v.x + 30} y={vy - 16} ok={false} />
          <T x={v.x} y={vy + 38} anchor="middle" size={12} weight={700}>
            {v.label}
          </T>
          {v.ko && (
            <T x={v.x} y={vy + 52} anchor="middle" size={11} tone="muted" ko>
              {v.ko}
            </T>
          )}
        </g>
      ))}
      <T x={180} y={282} anchor="middle" size={11} tone="muted">
        Даже переставить машину на парковке. Верно — такси.
      </T>
    </Fig>
  );
}

/* ---------------- alcohol · card 1: penalties by level ---------------- */

const JX = 120; // prison chart, 0–5 years
const JW = 104;
const FX = 242; // fine chart, 0–2000 만 원
const FW = 104;
const yr = (v: number) => JX + (JW * v) / 5;
const man = (v: number) => FX + (FW * v) / 2000;

function PenaltyRow({ y, label, sub, j, f, jt, ft, fill }: { y: number; label: string; sub: string; j: [number, number]; f: [number, number]; jt: string; ft: string; fill: string }) {
  const bar = (a: number, b: number, key: string) => (
    <g key={key}>
      <rect x={a} y={y + 10} width={Math.max(b - a, 4)} height={12} rx={4} fill={fill} />
    </g>
  );
  return (
    <g>
      <T x={14} y={y + 4} size={12} weight={800}>
        {label}
      </T>
      <T x={14} y={y + 20} size={11} tone="muted" ko>
        {sub}
      </T>
      <rect x={JX} y={y + 10} width={JW} height={12} rx={4} fill={TRACK} />
      <rect x={FX} y={y + 10} width={FW} height={12} rx={4} fill={TRACK} />
      {bar(yr(j[0]), yr(j[1]), "j")}
      {bar(man(f[0]), man(f[1]), "f")}
      <T x={JX + JW / 2} y={y + 4} anchor="middle" size={11} weight={700}>
        {jt}
      </T>
      <T x={FX + FW / 2} y={y + 4} anchor="middle" size={11} weight={700}>
        {ft}
      </T>
    </g>
  );
}

export function DrunkPenalties() {
  const rows: [string, string, [number, number], [number, number], string, string, string][] = [
    ["0.03–0.08%", "이상 ~ 미만", [0, 1], [0, 500], "до 1 года", "до 500만", "#f6d36b"],
    ["0.08–0.2%", "이상 ~ 미만", [1, 2], [500, 1000], "1–2 года", "500만–1천만", AMBER],
    ["0.2% и выше", "이상", [2, 5], [1000, 2000], "2–5 лет", "1천만–2천만", "#f07a4a"],
  ];
  return (
    <Fig h={268} label="Наказание за вождение в опьянении (впервые за 10 лет): 0,03–0,08% — до 1 года или до 5 млн вон; 0,08–0,2% — 1–2 года или 5–10 млн вон; 0,2% и выше — 2–5 лет или 10–20 млн вон; отказ от проверки — 1–5 лет или 5–20 млн вон, не тяжелее, чем при 0,2% и выше">
      <T x={JX + JW / 2} y={18} anchor="middle" size={12} weight={800}>
        Лишение свободы
      </T>
      <T x={JX + JW / 2} y={33} anchor="middle" size={11} tone="accent" ko>
        징역 · 0–5 лет
      </T>
      <T x={FX + FW / 2} y={18} anchor="middle" size={12} weight={800}>
        или штраф, вон
      </T>
      <T x={FX + FW / 2} y={33} anchor="middle" size={11} tone="accent" ko>
        벌금 · 0–2천만
      </T>
      <T x={14} y={26} size={12} weight={800} tone="muted">
        Уровень
      </T>
      {rows.map((r, i) => (
        <PenaltyRow key={r[0]} y={62 + i * 46} label={r[0]} sub={r[1]} j={r[2]} f={r[3]} jt={r[4]} ft={r[5]} fill={r[6]} />
      ))}
      <line x1={14} x2={346} y1={190} y2={190} stroke="var(--border-strong)" />
      <PenaltyRow y={212} label="Отказ" sub="측정 불응" j={[1, 5]} f={[500, 2000]} jt="1–5 лет" ft="500만–2천만" fill="#b88cf0" />
      {/* refusal tops out at the same maximum as 0.2%+ */}
      <line x1={yr(5)} x2={yr(5)} y1={156} y2={238} stroke="var(--text)" strokeDasharray="3 3" />
      <line x1={man(2000)} x2={man(2000)} y1={156} y2={238} stroke="var(--text)" strokeDasharray="3 3" />
      <T x={180} y={258} anchor="middle" size={11} tone="muted">
        Отказ от проверки — не тяжелее, чем 0.2% и выше
      </T>
    </Fig>
  );
}

/* ---------------- penalties · card 6: accumulated points ---------------- */

export function PointsCancel() {
  const base = 250;
  const k = 190 / 300; // px per point
  const bars: [string, number][] = [
    ["за 1 год", 121],
    ["за 2 года", 201],
    ["за 3 года", 271],
  ];
  const y40 = base - 40 * k;
  return (
    <Fig h={316} label="Отмена прав за сумму баллов (누산점수): за 1 год — от 121, за 2 года — от 201, за 3 года — от 271. Порог приостановки (처분벌점) — 40 баллов">
      <T x={14} y={20} size={13} weight={800}>
        Отмена прав за сумму баллов
      </T>
      <T x={346} y={20} anchor="end" size={12} weight={700} tone="accent" ko>
        누산점수 → 취소
      </T>
      <line x1={14} x2={346} y1={base} y2={base} stroke="var(--text-muted)" strokeWidth={1.5} />
      {bars.map(([label, v], i) => {
        const cx = 156 + i * 76;
        const top = base - v * k;
        return (
          <g key={label}>
            <rect x={cx - 25} y={top} width={50} height={v * k} rx={6} style={BAD} />
            <T x={cx} y={top - 22} anchor="middle" size={11} tone="muted">
              от
            </T>
            <T x={cx} y={top - 6} anchor="middle" size={16} weight={800}>
              {String(v)}
            </T>
            <T x={cx} y={base + 18} anchor="middle" size={12} weight={700}>
              {label}
            </T>
          </g>
        );
      })}
      <line x1={14} x2={346} y1={y40} y2={y40} stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" />
      <T x={14} y={y40 - 26} size={16} weight={800} tone="accent">
        40
      </T>
      <T x={14} y={y40 - 9} size={11} weight={700}>
        приостановка
      </T>
      <T x={14} y={y40 + 16} size={11} tone="muted" ko>
        처분벌점
      </T>
      <T x={180} y={292} anchor="middle" size={11} tone="muted">
        Высота столбика — сколько баллов за период
      </T>
      <T x={180} y={308} anchor="middle" size={11} tone="muted">
        достаточно для отмены прав
      </T>
    </Fig>
  );
}

/* ---------------- markings · card 1: solid and dashed lane lines ---------------- */

const MY = 40; // road top
const MH = 176; // road height
const LW = 38; // lane width

function MPanel({ cx, title, ko, children }: { cx: number; title: string; ko: string; children: ReactNode }) {
  return (
    <g>
      <T x={cx} y={16} anchor="middle" size={12} weight={800}>
        {title}
      </T>
      <T x={cx} y={32} anchor="middle" size={12} weight={700} tone="accent" ko>
        {ko}
      </T>
      <rect x={cx - LW} y={MY} width={LW * 2} height={MH} className="d-road" />
      {children}
    </g>
  );
}

export function SolidDashed() {
  const c1 = 62;
  const c2 = 180;
  const c3 = 298;
  const l = (c: number) => c - LW / 2;
  const r = (c: number) => c + LW / 2;
  return (
    <Fig h={262} label="Прерывистая линия между полосами — перестраиваться можно; сплошная — нельзя. Если сплошная идёт рядом с прерывистой, перестраиваться можно только со стороны прерывистой">
      <MPanel cx={c1} title="Прерывистая" ko="점선">
        <line x1={c1} x2={c1} y1={MY} y2={MY + MH} className="d-lw dash" />
        <Car x={r(c1)} y={176} kind="me" />
        <Path d={`M${r(c1)} 158 C${r(c1)} 128 ${l(c1)} 128 ${l(c1)} 92`} />
        <Mark x={c1} y={68} ok />
      </MPanel>
      <MPanel cx={c2} title="Сплошная" ko="실선">
        <line x1={c2} x2={c2} y1={MY} y2={MY + MH} className="d-lw" />
        <Car x={r(c2)} y={176} kind="me" />
        <Path bad d={`M${r(c2)} 158 C${r(c2)} 128 ${l(c2)} 128 ${l(c2)} 92`} />
        <Mark x={c2} y={68} ok={false} />
      </MPanel>
      <MPanel cx={c3} title="Обе рядом" ko="실선 + 점선">
        <line x1={c3 - 3} x2={c3 - 3} y1={MY} y2={MY + MH} className="d-lw" />
        <line x1={c3 + 3} x2={c3 + 3} y1={MY} y2={MY + MH} className="d-lw dash" />
        {/* right lane: the dashed line is on its side → may cross */}
        <Car x={r(c3)} y={186} kind="me" />
        <Path d={`M${r(c3)} 168 C${r(c3)} 150 ${l(c3)} 150 ${l(c3)} 130`} />
        <Mark x={r(c3) + 4} y={136} ok />
        {/* left lane: the solid line is on its side → may not cross */}
        <Car x={l(c3)} y={98} kind="car" />
        <Path bad d={`M${l(c3)} 80 C${l(c3)} 64 ${r(c3)} 64 ${r(c3)} 48`} />
        <Mark x={l(c3) - 2} y={56} ok={false} />
      </MPanel>
      <T x={c1} y={234} anchor="middle" size={12} weight={700} tone="ok">
        можно
      </T>
      <T x={c2} y={234} anchor="middle" size={12} weight={700} tone="bad">
        нельзя
      </T>
      <T x={c3} y={234} anchor="middle" size={11} weight={700}>
        можно со стороны
      </T>
      <T x={c3} y={250} anchor="middle" size={11} weight={700}>
        прерывистой
      </T>
    </Fig>
  );
}

/* ---------------- lanechange · card 8: U-turn ---------------- */

export function UTurn() {
  const cy = 120; // centre line
  const zone: [number, number] = [190, 290];
  const e1 = cy + 20; // eastbound lane 1 (south half: Korea keeps right)
  const w1 = cy - 20; // westbound lane 1
  return (
    <Fig h={300} label="Разворот: по сигналу, в зоне разворота с белой прерывистой линией (유턴구역), по очереди — сначала передняя машина, потом вы. Встречные могут ехать на красный — проверьте сами. Если на светофоре только три цвета и нет знака разворота, разворачиваться нельзя">
      <rect x={0} y={cy - 80} width={360} height={160} className="d-road" />
      <line x1={0} x2={360} y1={cy - 40} y2={cy - 40} className="d-lw dash" />
      <line x1={0} x2={360} y1={cy + 40} y2={cy + 40} className="d-lw dash" />
      <line x1={0} x2={zone[0]} y1={cy} y2={cy} className="d-ly double" />
      <line x1={zone[1]} x2={360} y1={cy} y2={cy} className="d-ly double" />
      <line x1={zone[0]} x2={zone[1]} y1={cy} y2={cy} className="d-lw dash" strokeWidth={3} />
      {/* zone label above the road */}
      <line x1={zone[0]} x2={zone[0]} y1={24} y2={cy - 80} stroke="var(--text)" strokeDasharray="2 3" />
      <line x1={zone[1]} x2={zone[1]} y1={24} y2={cy - 80} stroke="var(--text)" strokeDasharray="2 3" />
      <T x={(zone[0] + zone[1]) / 2} y={14} anchor="middle" size={12} weight={800} tone="accent" ko>
        유턴구역
      </T>
      <T x={(zone[0] + zone[1]) / 2} y={30} anchor="middle" size={11} weight={700}>
        белая прерывистая
      </T>
      <T x={10} y={cy - 54} size={11} tone="onroad">
        ← встречное направление
      </T>
      <T x={10} y={cy + 66} size={11} tone="onroad">
        ваше направление →
      </T>

      {/* front car turns first */}
      <Car x={168} y={e1} dir={90} kind="car" />
      <text x={164} y={e1 + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill={INK}>
        1
      </text>
      <Path d={`M186 ${e1} L230 ${e1} A20 20 0 0 0 230 ${w1} L204 ${w1}`} />
      <Mark x={272} y={cy + 28} ok />
      {/* the learner waits for it */}
      <Car x={112} y={e1} dir={90} kind="me" />
      <text x={108} y={e1 + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill={INK}>
        2
      </text>
      {/* oncoming car may run the red */}
      <Car x={330} y={w1} dir={270} kind="car" />
      <T x={346} y={cy - 54} anchor="end" size={11} weight={700} tone="onroad">
        встречный на красный?
      </T>

      <T x={14} y={228} size={12} weight={700}>
        Сначала 1, потом 2: по сигналу, по очереди
      </T>
      <T x={14} y={248} size={12}>
        Встречные могут ехать на красный — смотрите сами
      </T>
      <T x={14} y={272} size={11} tone="muted">
        Светофор только из 3 цветов и нет знака разворота —
      </T>
      <T x={14} y={288} size={11} tone="muted">
        на перекрёстке разворачиваться нельзя
      </T>
    </Fig>
  );
}

export const SET_C: Record<string, ComponentType> = {
  "speed.0": SpeedByRoad,
  "speed.2": BadWeatherSpeed,
  "weather.0": WeatherSlowDown,
  "alcohol.0": DrunkThreshold,
  "alcohol.1": DrunkPenalties,
  "penalties.6": PointsCancel,
  "markings.1": SolidDashed,
  "lanechange.8": UTurn,
};
