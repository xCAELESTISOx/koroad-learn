import { describe, expect, it } from "vitest";
import { COURSE, QUESTION_IDS } from "./data";
import { currentStep, isUnlocked, nextAction, practiceQueue, recordTest, STEPS, testQueue, TOPIC_BY_ID } from "./course";
import { review, Rating } from "./srs";
import { normalize } from "./store";

describe("course data", () => {
  it("puts every question of the bank in exactly one topic", () => {
    const all = COURSE.flatMap((b) => b.topics.flatMap((t) => t.qs));
    expect(new Set(all).size).toBe(all.length);
    expect(all.sort()).toEqual([...QUESTION_IDS].sort());
  });
  it("has a lesson for every topic, every rule tied to the topic's own questions", () => {
    for (const t of TOPIC_BY_ID.values()) {
      expect(t.cards.length).toBeGreaterThan(0);
      const nos = new Set(t.qs.map((id) => Number(id.slice(1))));
      for (const c of t.cards) for (const pt of c.points) for (const n of pt.src) expect(nos.has(n)).toBe(true);
    }
  });
});

describe("course flow", () => {
  it("opens steps one after another, or all with free order", () => {
    const p = normalize(null);
    expect(isUnlocked(p, 0)).toBe(true);
    expect(isUnlocked(p, 1)).toBe(false);
    recordTest(p, STEPS[0]!.kind === "topic" ? STEPS[0]!.topic.id : "", 9, 10);
    expect(isUnlocked(p, 1)).toBe(true);
    expect(currentStep(p)).toBe(STEPS[1]);
    p.settings.freeOrder = true;
    expect(isUnlocked(p, 5)).toBe(true);
  });
  it("keeps the best try and passes at 80 %", () => {
    const p = normalize(null);
    expect(recordTest(p, "x", 7, 10)).toBe(70);
    expect(p.course.tests.x!.passed).toBe(false);
    recordTest(p, "x", 8, 10);
    recordTest(p, "x", 2, 10);
    expect(p.course.tests.x).toMatchObject({ best: 80, passed: true, tries: 3 });
  });
  it("goes lesson → practice → test", () => {
    const p = normalize(null);
    const step = STEPS[0]!;
    if (step.kind !== "topic") throw new Error();
    expect(nextAction(p, step)).toBe("lesson");
    p.course.read[step.topic.id] = 1;
    expect(nextAction(p, step)).toBe("practice");
    for (const id of step.topic.qs) p.q[id] = review(undefined, Rating.Good, 0);
    expect(nextAction(p, step)).toBe("test");
  });
  it("practises due questions before new ones", () => {
    const p = normalize(null);
    const topic = [...TOPIC_BY_ID.values()][0]!;
    const id = topic.qs[5]!;
    p.q[id] = review(undefined, Rating.Again, 0);
    const q = practiceQueue(p, topic, 10 * 86_400_000);
    expect(q[0]).toBe(id);
    expect(q).toHaveLength(10);
  });
  it("draws block tests from every topic of the block", () => {
    const block = COURSE[1]!;
    const q = testQueue(block.id);
    expect(q).toHaveLength(20);
    for (const t of block.topics) expect(q.some((id) => t.qs.includes(id))).toBe(true);
    expect(testQueue(block.topics[0]!.id)).toHaveLength(10);
  });
});
