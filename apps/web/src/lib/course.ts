import { COURSE } from "./data";
import { shuffle } from "./queue";
import { isDue } from "./srs";
import type { Progress } from "./store";
import type { Block, Topic } from "./types";

// The course goes like a driving-school syllabus: topic by topic, each topic a short lesson of
// rules, practice on the topic's real exam questions, then a short test; after each block of
// topics a longer block test mixing them; the mock exam at the end. A step opens when the step
// before it is passed (unless the learner turned on free order). Every answer also feeds the
// spaced-repetition schedule, so passed topics keep coming back in the daily review.

/** Share of right answers that passes a test. */
export const PASS = 80;
export const TOPIC_TEST_SIZE = 10;
export const BLOCK_TEST_SIZE = 20;
/** Questions per practice round: short enough for a few minutes. */
export const PRACTICE_SIZE = 10;

export type Step = { kind: "topic"; topic: Topic; block: Block } | { kind: "block"; block: Block };

export const STEPS: Step[] = COURSE.flatMap((block) => [
  ...block.topics.map((topic) => ({ kind: "topic" as const, topic, block })),
  { kind: "block" as const, block },
]);
export const TOPIC_BY_ID = new Map(COURSE.flatMap((b) => b.topics.map((t) => [t.id, t] as const)));
export const BLOCK_BY_ID = new Map(COURSE.map((b) => [b.id, b]));
export const TOPIC_COUNT = TOPIC_BY_ID.size;

export const stepId = (s: Step) => (s.kind === "topic" ? s.topic.id : s.block.id);
export const isPassed = (p: Progress, id: string) => !!p.course.tests[id]?.passed;

export function isUnlocked(p: Progress, index: number, steps = STEPS): boolean {
  if (index <= 0 || p.settings.freeOrder) return true;
  return isPassed(p, stepId(steps[index - 1]!));
}
export const stepIndex = (id: string, steps = STEPS) => steps.findIndex((s) => stepId(s) === id);

export interface TopicState {
  read: boolean;
  /** Questions of the topic answered at least once. */
  seen: number;
  total: number;
  /** Questions of the topic due for review now. */
  due: number;
}

export function topicState(p: Progress, topic: Topic, now = Date.now()): TopicState {
  let seen = 0,
    due = 0;
  for (const id of topic.qs) {
    const s = p.q[id];
    if (!s) continue;
    seen++;
    if (isDue(s, now)) due++;
  }
  return { read: !!p.course.read[topic.id], seen, total: topic.qs.length, due };
}

export type Action = "lesson" | "practice" | "test";

/** What to do next inside a step: read the lesson, practise its questions, then take the test. */
export function nextAction(p: Progress, step: Step): Action {
  if (step.kind === "block") return "test";
  const st = topicState(p, step.topic);
  if (!st.read) return "lesson";
  return st.seen < st.total ? "practice" : "test";
}

/** The first step not passed yet, or undefined when the whole course is passed. */
export function currentStep(p: Progress, steps = STEPS): Step | undefined {
  return steps.find((s) => !isPassed(p, stepId(s)));
}

/** A practice round: the topic's questions due for review first, then new ones in bank order. */
export function practiceQueue(p: Progress, topic: Topic, now = Date.now(), size = PRACTICE_SIZE): string[] {
  const due = topic.qs.filter((id) => isDue(p.q[id], now)).sort((a, b) => p.q[a]!.due - p.q[b]!.due);
  const fresh = topic.qs.filter((id) => !p.q[id]);
  const queue = [...due, ...fresh].slice(0, size);
  // Everything seen and nothing due: a round of the questions answered wrong most often.
  if (!queue.length) return [...topic.qs].sort((a, b) => (p.q[b]?.wrong ?? 0) - (p.q[a]?.wrong ?? 0)).slice(0, size);
  return queue;
}

/** A test draws evenly from every topic it covers, in random order. */
export function testQueue(id: string, random = Math.random): string[] {
  const topic = TOPIC_BY_ID.get(id);
  const block = BLOCK_BY_ID.get(id);
  const pools = topic ? [topic.qs] : block ? block.topics.map((t) => t.qs) : [];
  const size = topic ? TOPIC_TEST_SIZE : BLOCK_TEST_SIZE;
  const shuffled = pools.map((pool) => shuffle(pool, random));
  const picked: string[] = [];
  for (let round = 0; picked.length < size && shuffled.some((s) => s.length > round); round++) {
    for (const s of shuffled) if (s[round] && picked.length < size) picked.push(s[round]!);
  }
  return shuffle(picked, random);
}

/** The daily review: every question answered before whose time has come, most overdue first. */
export function reviewQueue(p: Progress, now = Date.now(), size = 20): string[] {
  return Object.keys(p.q)
    .filter((id) => isDue(p.q[id], now))
    .sort((a, b) => p.q[a]!.due - p.q[b]!.due)
    .slice(0, size);
}
export const dueCount = (p: Progress, now = Date.now()) => Object.values(p.q).filter((s) => isDue(s, now)).length;

/** Records a finished test; the best try counts. */
export function recordTest(p: Progress, id: string, right: number, total: number, now = Date.now()) {
  const pct = total ? Math.round((right / total) * 100) : 0;
  const prev = p.course.tests[id];
  p.course.tests[id] = {
    best: Math.max(prev?.best ?? 0, pct),
    passed: !!prev?.passed || pct >= PASS,
    at: now,
    tries: (prev?.tries ?? 0) + 1,
  };
  return pct;
}
