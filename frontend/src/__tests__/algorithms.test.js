import { describe, expect, it } from "vitest";
import bubbleSort from "../algorithms/sorting/bubbleSort";
import quickSort from "../algorithms/sorting/quickSort";
import mergeSort from "../algorithms/sorting/mergeSort";
import heapSort from "../algorithms/sorting/heapSort";
import countingSort from "../algorithms/sorting/countingSort";
import radixSort from "../algorithms/sorting/radixSort";
import shellSort from "../algorithms/sorting/shellSort";
import cocktailSort from "../algorithms/sorting/cocktailSort";
import linearSearch from "../algorithms/searching/linearSearch";
import binarySearch from "../algorithms/searching/binarySearch";
import jumpSearch from "../algorithms/searching/jumpSearch";
import interpolationSearch from "../algorithms/searching/interpolationSearch";
import exponentialSearch from "../algorithms/searching/exponentialSearch";
import ternarySearch from "../algorithms/searching/ternarySearch";
import { computeArrayVisualState, generatePresetArray } from "../utils/arrayReplay";

describe("Sorting algorithms and replay", () => {
  const input = [42, 7, 19, 3, 88, 12];
  const expected = [3, 7, 12, 19, 42, 88];

  it.each([
    ["bubbleSort", bubbleSort],
    ["quickSort", quickSort],
    ["mergeSort", mergeSort],
    ["heapSort", heapSort],
    ["countingSort", countingSort],
    ["radixSort", radixSort],
    ["shellSort", shellSort],
    ["cocktailSort", cocktailSort],
  ])("%s sorts array accurately when replayed", (_, fn) => {
    const steps = fn(input);
    const finalSnapshot = computeArrayVisualState(input, steps, steps.length);
    expect(finalSnapshot.array).toEqual(expected);
    expect(finalSnapshot.comparisons + finalSnapshot.swaps).toBeGreaterThan(0);
  });

  it("supports scrubbing backward to step 0 cleanly", () => {
    const steps = bubbleSort(input);
    const mid = computeArrayVisualState(input, steps, 3);
    const start = computeArrayVisualState(input, steps, 0);
    expect(start.array).toEqual(input);
    expect(start.comparisons).toBe(0);
    expect(mid.comparisons).toBeGreaterThanOrEqual(0);
  });

  it("generates valid preset arrays", () => {
    const rev = generatePresetArray(10, "reversed");
    expect(rev).toHaveLength(10);
    expect(rev[0]).toBeGreaterThan(rev[9]);

    const few = generatePresetArray(12, "fewUnique");
    expect(few).toHaveLength(12);
    expect(new Set(few).size).toBeLessThanOrEqual(5);
  });
});

describe("Searching algorithms", () => {
  const sorted = [3, 7, 12, 19, 42, 88];

  it.each([
    ["linearSearch", linearSearch],
    ["binarySearch", binarySearch],
    ["jumpSearch", jumpSearch],
    ["interpolationSearch", interpolationSearch],
    ["exponentialSearch", exponentialSearch],
    ["ternarySearch", ternarySearch],
  ])("%s locates present and absent targets", (_, fn) => {
    const hitSteps = fn(sorted, 19);
    const hitLast = hitSteps[hitSteps.length - 1];
    expect(hitLast.type).toBe("found");
    expect(hitLast.index).toBe(3);

    const missSteps = fn(sorted, 999);
    const missLast = missSteps[missSteps.length - 1];
    expect(missLast.type).toBe("notFound");
  });
});
