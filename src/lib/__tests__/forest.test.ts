import { describe, expect, it } from "vitest";
import { backgroundLayers, grove, GROVE_HEIGHT, treeSize, wordCount } from "../forest";

describe("forest", () => {
  it("counts words, but never for a protected post", () => {
    expect(wordCount("  one two\n\nthree ")).toBe(3);
    expect(wordCount("")).toBe(0);
    expect(wordCount("v1.abc.def.ghi", true)).toBeUndefined();
  });

  it("grows trees with length, within the scene", () => {
    expect(treeSize(700).height).toBeGreaterThan(treeSize(200).height);
    expect(treeSize(7).height).toBeGreaterThan(40);
    expect(treeSize(5000)).toEqual(treeSize(800));
    expect(treeSize(5000).height).toBeLessThan(GROVE_HEIGHT);
  });

  it("draws a cabin for a protected post and at most five posts", () => {
    const svg = grove([{ words: undefined }, ...Array(8).fill({ words: 100 })]);
    expect(svg.match(/class="cabin"/g)).toHaveLength(1);
    expect(svg.match(/class="pine"/g)).toHaveLength(4);
  });

  it("draws the same forest on every build", () => {
    expect(backgroundLayers()).toEqual(backgroundLayers());
  });
});
