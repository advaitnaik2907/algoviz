import { LINEAR_CAPACITY } from "./dsEngine";

export function createLinearAdvancedState(topicId) {
  switch (topicId) {
    case "circularLinkedList":
      return { items: [10, 22, 35, 48] };
    case "linkedListTechniques":
      return { items: [10, 20, 30, 40, 50, 60], cycleTarget: 2, slow: 0, fast: 0 };
    case "monotonicStack":
      return { input: [4, 5, 2, 10, 8], stack: [], result: [-1, -1, -1, -1, -1], cursor: -1 };
    case "minMaxStack":
      return { vals: [5, 2, 8], mins: [5, 2, 2], maxs: [5, 5, 8] };
    case "expressionStack":
      return { tokens: ["3", "4", "+", "2", "*"], cursor: -1, stack: [], output: null };
    case "deque":
      return { items: [14, 28, 42] };
    case "openAddressing":
      return { mode: "linear", slots: [null, null, null, 10, 17, null, null] };
    case "rehashing":
      return { cap: 4, count: 2, buckets: [[], [5], [10], []] };
    case "skipList":
      return {
        levels: [
          [3, 24, 52],
          [3, 12, 24, 38, 52],
          [3, 12, 24, 31, 38, 52, 70],
        ],
        path: [],
      };
    case "lruLfuCache":
      return {
        capacity: 3,
        entries: [
          { key: 3, val: "C" },
          { key: 2, val: "B" },
          { key: 1, val: "A" },
        ],
      };
    default:
      return { items: [] };
  }
}

export function buildMonotonicStackSteps(input = [4, 5, 2, 10, 8]) {
  const st = [];
  const res = Array(input.length).fill(-1);
  const steps = [];

  for (let i = 0; i < input.length; i++) {
    steps.push({
      type: "compare",
      state: { input, stack: [...st], result: [...res], cursor: i },
      message: `Inspecting arr[${i}] = ${input[i]}`,
    });
    while (st.length && input[i] > input[st[st.length - 1]]) {
      const idx = st.pop();
      res[idx] = input[i];
      steps.push({
        type: "pop",
        state: { input, stack: [...st], result: [...res], cursor: i },
        message: `${input[i]} > arr[${idx}] (${input[idx]}) -> NGE[${idx}] = ${input[i]}`,
      });
    }
    st.push(i);
    steps.push({
      type: "push",
      state: { input, stack: [...st], result: [...res], cursor: i },
      message: `Pushed index ${i} (val ${input[i]}) onto monotonic stack.`,
    });
  }
  steps.push({
    type: "done",
    state: { input, stack: [...st], result: [...res], cursor: -1 },
    message: `Done! Next Greater Elements: [${res.join(", ")}]`,
  });
  return steps;
}

export function buildMinMaxStackSteps(state, op, val) {
  const vals = [...state.vals];
  const mins = [...state.mins];
  const maxs = [...state.maxs];

  if (op === "push") {
    if (vals.length >= LINEAR_CAPACITY) {
      return [{ type: "peek", state, message: `Capacity (${LINEAR_CAPACITY}) reached.` }];
    }
    vals.push(val);
    mins.push(mins.length ? Math.min(val, mins[mins.length - 1]) : val);
    maxs.push(maxs.length ? Math.max(val, maxs[maxs.length - 1]) : val);
    return [
      {
        type: "push",
        state: { vals, mins, maxs },
        activeIndex: vals.length - 1,
        message: `Pushed ${val}. Current Min=${mins[mins.length - 1]}, Max=${maxs[maxs.length - 1]}.`,
      },
    ];
  }

  if (op === "pop") {
    if (!vals.length) {
      return [{ type: "peek", state, message: "Stack is empty." }];
    }
    const removed = vals.pop();
    mins.pop();
    maxs.pop();
    return [
      {
        type: "pop",
        state: { vals, mins, maxs },
        activeIndex: vals.length ? vals.length - 1 : null,
        message: `Popped ${removed}. ${vals.length ? `Min=${mins[mins.length - 1]}, Max=${maxs[maxs.length - 1]}` : "Empty stack."}`,
      },
    ];
  }

  if (!vals.length) {
    return [{ type: "peek", state, message: "Stack is empty." }];
  }
  return [
    {
      type: "peek",
      state,
      activeIndex: vals.length - 1,
      message: `O(1) Query -> Top=${vals[vals.length - 1]}, Min=${mins[mins.length - 1]}, Max=${maxs[maxs.length - 1]}.`,
    },
  ];
}

export function buildExpressionSteps(tokens = ["3", "4", "+", "2", "*"]) {
  const st = [];
  const steps = [];

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!Number.isNaN(Number(tok))) {
      st.push(Number(tok));
      steps.push({
        type: "push",
        state: { tokens, cursor: i, stack: [...st], output: null },
        message: `Token '${tok}' is an operand -> push ${tok}.`,
      });
    } else {
      const b = st.pop();
      const a = st.pop();
      const res = tok === "+" ? a + b : tok === "-" ? a - b : a * b;
      steps.push({
        type: "pop",
        state: { tokens, cursor: i, stack: [...st], output: null },
        message: `Operator '${tok}': popped ${a} and ${b}.`,
      });
      st.push(res);
      steps.push({
        type: "compute",
        state: { tokens, cursor: i, stack: [...st], output: null },
        message: `Computed ${a} ${tok} ${b} = ${res} -> pushed ${res}.`,
      });
    }
  }

  const finalVal = st[0] ?? 0;
  steps.push({
    type: "done",
    state: { tokens, cursor: -1, stack: [...st], output: finalVal },
    message: `Evaluation complete! Final result = ${finalVal}.`,
  });
  return steps;
}

export function buildDequeSteps(state, op, val) {
  const items = [...state.items];
  if (op === "pushFront") {
    if (items.length >= LINEAR_CAPACITY) {
      return [{ type: "pushFront", state, message: "Deque capacity reached." }];
    }
    const next = [val, ...items];
    return [
      {
        type: "pushFront",
        state: { items: next },
        activeIndex: 0,
        message: `Pushed ${val} at FRONT.`,
      },
    ];
  }
  if (op === "pushBack") {
    if (items.length >= LINEAR_CAPACITY) {
      return [{ type: "pushBack", state, message: "Deque capacity reached." }];
    }
    const next = [...items, val];
    return [
      {
        type: "pushBack",
        state: { items: next },
        activeIndex: next.length - 1,
        message: `Pushed ${val} at BACK.`,
      },
    ];
  }
  if (op === "popFront") {
    if (!items.length) return [{ type: "popFront", state, message: "Deque is empty." }];
    const removed = items[0];
    return [
      {
        type: "popFront",
        state: { items: items.slice(1) },
        activeIndex: items.length > 1 ? 0 : null,
        message: `Popped ${removed} from FRONT.`,
      },
    ];
  }
  if (op === "popBack") {
    if (!items.length) return [{ type: "popBack", state, message: "Deque is empty." }];
    const removed = items[items.length - 1];
    const next = items.slice(0, -1);
    return [
      {
        type: "popBack",
        state: { items: next },
        activeIndex: next.length ? next.length - 1 : null,
        message: `Popped ${removed} from BACK.`,
      },
    ];
  }
  return [];
}

export function buildFloydSteps(state) {
  const items = state.items;
  const n = items.length;
  const cycleTarget = state.cycleTarget;
  const nextOf = (idx) => (idx === n - 1 ? cycleTarget : idx + 1);

  let slow = 0;
  let fast = 0;
  const steps = [];

  for (let step = 0; step < 12; step++) {
    slow = nextOf(slow);
    fast = nextOf(nextOf(fast));
    const met = slow === fast;
    steps.push({
      type: met ? "found" : "step",
      state: { items, cycleTarget, slow, fast },
      activeIndex: slow,
      foundIndex: met ? slow : null,
      message: met
        ? `slow and fast met at node ${slow} (${items[slow]}) -> Cycle Detected!`
        : `slow -> node ${slow} (${items[slow]}), fast -> node ${fast} (${items[fast]})`,
    });
    if (met) break;
  }
  return steps;
}

export function buildOpenAddressingSteps(state, op, key) {
  const slots = [...state.slots];
  const m = slots.length;
  const mode = state.mode;
  const h1 = Math.abs(key) % m;
  const h2 = 5 - (Math.abs(key) % 5);
  const steps = [];

  for (let i = 0; i < m; i++) {
    const offset = mode === "linear" ? i : mode === "quadratic" ? i * i : i * h2;
    const idx = (h1 + offset) % m;

    if (op === "insert") {
      if (slots[idx] === key) {
        steps.push({
          type: "found",
          state: { mode, slots },
          activeIndex: idx,
          foundIndex: idx,
          message: `Key ${key} already at slot ${idx}.`,
        });
        return steps;
      }
      if (slots[idx] === null || slots[idx] === "DEL") {
        const nextSlots = [...slots];
        nextSlots[idx] = key;
        steps.push({
          type: "insert",
          state: { mode, slots: nextSlots },
          activeIndex: idx,
          foundIndex: idx,
          message: `${mode} probe i=${i}: inserted ${key} into slot ${idx}.`,
        });
        return steps;
      }
      steps.push({
        type: "probe",
        state: { mode, slots },
        activeIndex: idx,
        message: `Collision at slot ${idx} (holds ${slots[idx]}), advancing ${mode} probe...`,
      });
    } else if (op === "search") {
      if (slots[idx] === key) {
        steps.push({
          type: "found",
          state: { mode, slots },
          activeIndex: idx,
          foundIndex: idx,
          message: `Found ${key} at slot ${idx} after ${i + 1} probe(s).`,
        });
        return steps;
      }
      if (slots[idx] === null) {
        steps.push({
          type: "notFound",
          state: { mode, slots },
          activeIndex: idx,
          message: `Hit empty slot ${idx} -> ${key} is not in table.`,
        });
        return steps;
      }
      steps.push({
        type: "probe",
        state: { mode, slots },
        activeIndex: idx,
        message: `Slot ${idx} holds ${slots[idx]}; continuing probe...`,
      });
    } else if (op === "delete") {
      if (slots[idx] === key) {
        const nextSlots = [...slots];
        nextSlots[idx] = "DEL";
        steps.push({
          type: "delete",
          state: { mode, slots: nextSlots },
          activeIndex: idx,
          message: `Marked slot ${idx} as DEL (tombstone) so future probes do not break.`,
        });
        return steps;
      }
      if (slots[idx] === null) {
        steps.push({
          type: "notFound",
          state: { mode, slots },
          activeIndex: idx,
          message: `Key ${key} not found.`,
        });
        return steps;
      }
      steps.push({
        type: "probe",
        state: { mode, slots },
        activeIndex: idx,
        message: `Checking slot ${idx}...`,
      });
    }
  }
  steps.push({
    type: "notFound",
    state: { mode, slots },
    activeIndex: null,
    message: "Table full — probe sequence exhausted.",
  });
  return steps;
}

export function buildRehashSteps(state, key) {
  const buckets = state.buckets.map((b) => [...b]);
  let { cap, count } = state;
  const idx = Math.abs(key) % cap;
  if (!buckets[idx].includes(key)) {
    buckets[idx].push(key);
    count++;
  }
  const steps = [
    {
      type: "insert",
      state: { cap, count, buckets: buckets.map((b) => [...b]) },
      activeBucket: idx,
      message: `Inserted ${key} into bucket ${idx}. Load factor α = ${count}/${cap} = ${(count / cap).toFixed(2)}.`,
    },
  ];

  if (count / cap > 0.75 && cap < 16) {
    const nextCap = cap * 2;
    const nextBuckets = Array.from({ length: nextCap }, () => []);
    for (const b of buckets) {
      for (const k of b) {
        nextBuckets[Math.abs(k) % nextCap].push(k);
      }
    }
    steps.push({
      type: "rehash",
      state: { cap: nextCap, count, buckets: nextBuckets },
      activeBucket: Math.abs(key) % nextCap,
      message: `α > 0.75! Rehashed capacity ${cap} -> ${nextCap} (new α = ${(count / nextCap).toFixed(2)}).`,
    });
  }
  return steps;
}

export function buildSkipListSteps(state, op, key) {
  const levels = state.levels.map((l) => [...l]);
  const steps = [];

  if (op === "search") {
    const path = [];
    for (let lvl = 0; lvl < levels.length; lvl++) {
      const row = levels[lvl];
      let chosen = row[0];
      for (const v of row) {
        if (v <= key) chosen = v;
      }
      path.push({ lvl, val: chosen });
      steps.push({
        type: chosen === key ? "found" : "step",
        state: { levels, path: [...path] },
        message:
          chosen === key
            ? `Found ${key} at Level ${levels.length - 1 - lvl}!`
            : `Level ${levels.length - 1 - lvl}: scanned right up to ${chosen}, dropping down.`,
      });
      if (chosen === key) return steps;
    }
    steps.push({
      type: "step",
      state: { levels, path },
      message: `${key} not found in Skip List.`,
    });
    return steps;
  }

  // insert into base level + probabilistic upper levels
  if (!levels[2].includes(key)) {
    levels[2] = [...levels[2], key].sort((a, b) => a - b);
    if (key % 2 === 0 && !levels[1].includes(key)) {
      levels[1] = [...levels[1], key].sort((a, b) => a - b);
      if (key % 4 === 0 && !levels[0].includes(key)) {
        levels[0] = [...levels[0], key].sort((a, b) => a - b);
      }
    }
  }
  return [
    {
      type: "found",
      state: { levels, path: [{ lvl: 2, val: key }] },
      message: `Inserted ${key} in sorted order (promoted to express lanes by coin flip).`,
    },
  ];
}

export function buildLruSteps(state, op, key, val = "X") {
  const { capacity } = state;
  let entries = state.entries.map((e) => ({ ...e }));

  if (op === "get") {
    const found = entries.find((e) => e.key === key);
    if (!found) {
      return [{ type: "miss", state, activeIndex: null, message: `Cache MISS for key ${key} -> returns -1.` }];
    }
    entries = [found, ...entries.filter((e) => e.key !== key)];
    return [
      {
        type: "hit",
        state: { capacity, entries },
        activeIndex: 0,
        foundIndex: 0,
        message: `Cache HIT (${key}: ${found.val}) -> moved to MRU front!`,
      },
    ];
  }

  const existing = entries.find((e) => e.key === key);
  if (existing) {
    entries = [{ key, val }, ...entries.filter((e) => e.key !== key)];
    return [
      {
        type: "insert",
        state: { capacity, entries },
        activeIndex: 0,
        foundIndex: 0,
        message: `Updated key ${key} -> '${val}' and moved to MRU front.`,
      },
    ];
  }

  const steps = [];
  if (entries.length >= capacity) {
    const evicted = entries[entries.length - 1];
    entries = entries.slice(0, -1);
    steps.push({
      type: "evict",
      state: { capacity, entries: [...entries] },
      activeIndex: entries.length - 1,
      message: `Cache full! Evicted LRU tail key ${evicted.key}.`,
    });
  }
  entries = [{ key, val }, ...entries];
  steps.push({
    type: "insert",
    state: { capacity, entries },
    activeIndex: 0,
    foundIndex: 0,
    message: `Inserted (${key}: ${val}) at MRU front.`,
  });
  return steps;
}
