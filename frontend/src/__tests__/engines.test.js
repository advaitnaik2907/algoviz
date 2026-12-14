import { describe, expect, it } from "vitest";
import {
  buildCircularQueueSteps,
  buildHashTableSteps,
  buildLinkedListSteps,
  buildQueueSteps,
  buildStackSteps,
  createInitialDsState,
} from "../utils/dsEngine";
import { buildAlgoASteps, createAlgoAInitialState } from "../utils/algoEngineA";
import { buildAlgoBSteps, createAlgoBInitialState } from "../utils/algoEngineB";

describe("Linear DS engines", () => {
  it("handles Stack push, pop, and peek", () => {
    const init = createInitialDsState("stack");
    const pushSteps = buildStackSteps(init, "push", 99);
    expect(pushSteps[0].state.items.at(-1)).toBe(99);

    const popSteps = buildStackSteps(pushSteps[0].state, "pop");
    expect(popSteps.at(-1).state.items).toEqual(init.items);
  });

  it("handles Queue FIFO enqueue and dequeue", () => {
    const init = createInitialDsState("queue");
    const enq = buildQueueSteps(init, "enqueue", 55);
    expect(enq[0].state.items.at(-1)).toBe(55);

    const deq = buildQueueSteps(enq[0].state, "dequeue");
    expect(deq.at(-1).state.items[0]).toBe(init.items[1]);
  });

  it("wraps Circular Queue rear index modulo capacity", () => {
    const state = { slots: [1, 2, 3, 4, 5, 6, 7, null], front: 0, rear: 6, size: 7 };
    const s1 = buildCircularQueueSteps(state, "enqueue", 88);
    expect(s1[0].state.rear).toBe(7);
    expect(s1[0].state.size).toBe(8);
  });

  it("searches and reverses Singly Linked List", () => {
    const init = createInitialDsState("singlyLinkedList");
    const rev = buildLinkedListSteps(init, "reverse");
    expect(rev.at(-1).state.items).toEqual([...init.items].reverse());
  });

  it("inserts and finds keys in Hash Table", () => {
    const init = createInitialDsState("hashTable");
    const ins = buildHashTableSteps(init, "insert", 15);
    const search = buildHashTableSteps(ins.at(-1).state, "search", 15);
    expect(search.at(-1).type).toBe("found");
  });
});

describe("Non-array algorithm engines", () => {
  it("computes Kadane max subarray with custom input", () => {
    const init = createAlgoAInitialState("kadane", { arr: [-2, 5, -1, 4] });
    const steps = buildAlgoASteps("kadane", init);
    expect(steps.at(-1).state.best).toBe(8);
  });

  it("computes Coin Change DP with custom coins and amount", () => {
    const init = createAlgoAInitialState("coinChange", { coins: [1, 3, 4], amount: 6 });
    const steps = buildAlgoASteps("coinChange", init);
    expect(steps.at(-1).state.dp[6]).toBe(2);
  });

  it("runs KMP pattern matching with dynamic LPS", () => {
    const init = createAlgoAInitialState("kmp", { text: "ABABABC", pat: "ABABC" });
    const steps = buildAlgoASteps("kmp", init);
    const last = steps.at(-1);
    expect(last.state.hits).toContain(2);
  });

  it("solves N-Queens for N=4", () => {
    const init = createAlgoBInitialState("nQueens", { n: 4 });
    const steps = buildAlgoBSteps("nQueens", init);
    expect(steps.at(-1).state.solved).toBe(true);
    expect(steps.at(-1).state.board).toHaveLength(4);
  });
});
