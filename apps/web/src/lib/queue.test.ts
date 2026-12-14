import { describe, expect, it } from "vitest";
import { requeue, shuffle } from "./queue";

describe("queue helpers", () => {
  it("requeues a miss a few places later", () => {
    expect(requeue(["a", "b", "c", "d"], 0, "a", 2)).toEqual(["a", "b", "c", "a", "d"]);
  });
  it("shuffles without losing items", () => {
    expect(shuffle([1, 2, 3, 4]).sort()).toEqual([1, 2, 3, 4]);
  });
});
