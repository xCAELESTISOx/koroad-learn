import { TOPIC_BY_ID, practiceQueue, reviewQueue, testQueue } from "./course";
import { QUESTION_BY_ID, QUESTION_IDS } from "./data";
import { shuffle, SESSION_SIZE } from "./queue";
import type { Progress } from "./store";
import type { Kind } from "./types";

/**
 * Which questions a session goes through, from the route's parameter: none for the daily review,
 * "topic-<id>" for a practice round, "test-<id>" for a topic or block test, "mistakes",
 * "kind-sign", "ids-q1,q2" or one question id.
 */
export function questionQueue(param: string | undefined, p: Progress, now = Date.now()): string[] {
  if (!param) return reviewQueue(p, now);
  if (param.startsWith("topic-")) {
    const topic = TOPIC_BY_ID.get(param.slice(6));
    return topic ? practiceQueue(p, topic, now) : [];
  }
  if (param.startsWith("test-")) return testQueue(param.slice(5));
  if (param === "mistakes") {
    const wrong = QUESTION_IDS.filter((id) => p.q[id]?.wrong);
    return shuffle(wrong).slice(0, SESSION_SIZE);
  }
  if (param.startsWith("kind-")) {
    const kind = param.slice(5) as Kind;
    const pool = QUESTION_IDS.filter((id) => QUESTION_BY_ID.get(id)!.kind === kind);
    // Questions of this kind not seen yet first, in bank order; then the rest, shuffled.
    const unseen = pool.filter((id) => !p.q[id]);
    return [...unseen, ...shuffle(pool.filter((id) => p.q[id]))].slice(0, SESSION_SIZE);
  }
  if (param.startsWith("ids-")) return param.slice(4).split(",").filter((id) => QUESTION_BY_ID.has(id));
  if (QUESTION_BY_ID.has(param)) return [param];
  return [];
}
