import { describe, expect, it } from "vitest";
import { TOPIC_BY_ID } from "../lib/course";
import { DIAGRAMS } from ".";

describe("diagrams", () => {
  it("are attached to lesson cards that exist", () => {
    for (const key of Object.keys(DIAGRAMS)) {
      const [topic, card] = key.split(".");
      expect(TOPIC_BY_ID.get(topic!)?.cards[Number(card)], key).toBeDefined();
    }
  });
});
