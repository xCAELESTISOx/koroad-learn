import type { ReactNode } from "react";

// Drawing kit for lesson diagrams: one visual language for every scheme. Top-down view, traffic
// keeps to the right (Korea). Colours come from theme.css (--d-*) so the schemes read in both
// themes; asphalt, markings and vehicles keep the same colours everywhere.
//
// Rules for a diagram: show only what its lesson card says (the card's rules are checked against
// the bank); label in Russian with the exam's Korean term where it helps; keep text ≥ 11 px at the
// 360-unit width the diagrams are drawn at.

/** Frame: a responsive SVG drawn in a 360-unit wide coordinate system. */
export function Fig({ h, label, children }: { h: number; label: string; children: ReactNode }) {
  return (
    <svg className="diagram" viewBox={`0 0 360 ${h}`} role="img" aria-label={label}>
      <defs>
        <marker id="d-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="d-arrowhead" />
        </marker>
        <marker id="d-arrow-bad" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="d-arrowhead bad" />
        </marker>
        <marker id="d-tick" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M5 0v10" className="d-dim" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}

export type CarKind = "me" | "car" | "bus" | "truck" | "emergency" | "schoolbus" | "bike";

const SIZE: Record<CarKind, [number, number]> = {
  me: [18, 32],
  car: [18, 32],
  emergency: [19, 36],
  bus: [22, 56],
  schoolbus: [22, 50],
  truck: [22, 52],
  bike: [6, 16],
};

/**
 * A vehicle seen from above, centred on (x, y), nose pointing `dir` degrees: 0 = up (north),
 * 90 = right, 180 = down, 270 = left. "me" is the learner's car (amber).
 */
export function Car({ x, y, dir = 0, kind = "car", ghost }: { x: number; y: number; dir?: number; kind?: CarKind; ghost?: boolean }) {
  const [w, h] = SIZE[kind];
  return (
    <g transform={`translate(${x} ${y}) rotate(${dir})`} className={`d-veh ${kind}${ghost ? " ghost" : ""}`}>
      {kind === "bike" ? (
        <>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} className="body" />
          <circle cx={0} cy={-2} r={3.5} className="rider" />
        </>
      ) : (
        <>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={kind === "car" || kind === "me" || kind === "emergency" ? 5 : 3} className="body" />
          {/* windscreen shows which way it faces */}
          <rect x={-w / 2 + 3} y={-h / 2 + 5} width={w - 6} height={kind === "bus" || kind === "schoolbus" ? 5 : 7} rx={2} className="glass" />
          {kind === "emergency" && <rect x={-w / 2 + 3} y={-2} width={w - 6} height={4} className="beacon" />}
          {kind === "truck" && <line x1={-w / 2} x2={w / 2} y1={-h / 2 + 15} y2={-h / 2 + 15} className="seam" />}
        </>
      )}
    </g>
  );
}

/** A pedestrian seen from above. */
export function Person({ x, y, kind = "adult" }: { x: number; y: number; kind?: "adult" | "child" | "elder" }) {
  const r = kind === "child" ? 4.5 : 5.5;
  return (
    <g className={`d-person ${kind}`}>
      <circle cx={x} cy={y} r={r + 2.5} className="halo" />
      <circle cx={x} cy={y} r={r} className="head" />
    </g>
  );
}

/** A movement path: `d` is an SVG path; bad = a wrong or forbidden move (red, dashed). */
export function Path({ d, bad }: { d: string; bad?: boolean }) {
  return <path d={d} className={`d-path${bad ? " bad" : ""}`} markerEnd={`url(#${bad ? "d-arrow-bad" : "d-arrow"})`} />;
}

/** A measured distance between two points with its value written beside it. */
export function Dim({ x1, y1, x2, y2, text, dx = 0, dy = -6, anchor = "middle" }: { x1: number; y1: number; x2: number; y2: number; text: string; dx?: number; dy?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <g className="d-dimg">
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="d-dim" markerStart="url(#d-tick)" markerEnd="url(#d-tick)" />
      <text x={(x1 + x2) / 2 + dx} y={(y1 + y2) / 2 + dy} textAnchor={anchor} className="d-dimtext">
        {text}
      </text>
    </g>
  );
}

/** A text label; `tone` colours it (ok = allowed, bad = forbidden, muted = secondary). */
export function T({ x, y, children, anchor = "start", size = 12, tone, weight, ko }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; size?: number; tone?: "ok" | "bad" | "muted" | "accent" | "onroad"; weight?: number; ko?: boolean }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} className={`d-text${tone ? ` ${tone}` : ""}`} lang={ko ? "ko" : undefined}>
      {children}
    </text>
  );
}

/** A red "no" zone over part of the road (hatched). */
export function NoZone({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} className="d-nozone" />;
}

/** Badge with ✓ or ✕ to mark an allowed or forbidden option. */
export function Mark({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return (
    <g className={`d-mark ${ok ? "ok" : "bad"}`}>
      <circle cx={x} cy={y} r={9} />
      <path d={ok ? `M${x - 4} ${y}l3 3 5-6` : `M${x - 3.5} ${y - 3.5}l7 7m0-7-7 7`} />
    </g>
  );
}
