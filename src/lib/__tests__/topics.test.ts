import { describe, expect, it } from "vitest";
import { groupByTopic, type Topic } from "../topics";

const post = (id: string, topic: Topic | undefined, date: string) => ({ id, data: { topic, pubDate: new Date(date) } });

describe("groupByTopic", () => {
  it("keeps the fixed topic order, newest first, Notes last, and drops empty topics", () => {
    const groups = groupByTopic([
      post("untagged", undefined, "2026-05-01"),
      post("old", "Money and work", "2026-01-01"),
      post("faith", "Faith and character", "2026-01-01"),
      post("new", "Money and work", "2026-02-01"),
    ]);
    expect(groups.map((g) => [g.name, g.posts.map((p) => p.id)])).toEqual([
      ["Faith and character", ["faith"]],
      ["Money and work", ["new", "old"]],
      ["Notes", ["untagged"]],
    ]);
  });
});
