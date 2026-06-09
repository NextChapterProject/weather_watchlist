import { describe, expect, it } from "vitest";
import { addCity, type City } from "./watchlist";

describe("addCity", () => {
  it("adds a city to an empty list", () => {
    expect(addCity([], "Austin")).toEqual([{ name: "Austin" }]);
  });

  it("rejects an empty or whitespace-only name", () => {
    expect(() => addCity([], "")).toThrow();
    expect(() => addCity([], "   ")).toThrow();
  });

  it("rejects a duplicate name case-insensitively", () => {
    const list: City[] = [{ name: "Austin" }];

    expect(() => addCity(list, "austin")).toThrow();
  });

  it("does not mutate the input array", () => {
    const list: City[] = [{ name: "Austin" }];

    const result = addCity(list, "Dallas");

    expect(list).toEqual([{ name: "Austin" }]);
    expect(result).not.toBe(list);
  });
});
