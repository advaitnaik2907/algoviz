export const LINEAR_CAPACITY = 8;
export const HASH_BUCKET_COUNT = 7;

export function createInitialDsState(id) {
  switch (id) {
    case "stack":
      return { items: [14, 29, 42] };
    case "queue":
      return { items: [10, 24, 38] };
    case "circularQueue": {
      const slots = Array(LINEAR_CAPACITY).fill(null);
      slots[0] = 15;
      slots[1] = 27;
      slots[2] = 44;
      return { slots, front: 0, rear: 2, size: 3 };
    }
    case "singlyLinkedList":
    case "doublyLinkedList":
      return { items: [12, 25, 37, 51] };
    case "hashTable": {
      const buckets = Array.from({ length: HASH_BUCKET_COUNT }, () => []);
      [10, 17, 23, 35].forEach((k) => {
        buckets[Math.abs(k) % HASH_BUCKET_COUNT].push(k);
      });
      return { buckets };
    }
    default:
      return { items: [] };
  }
}

export function createEmptyDsState(id) {
  switch (id) {
    case "circularQueue":
      return {
        slots: Array(LINEAR_CAPACITY).fill(null),
        front: 0,
        rear: -1,
        size: 0,
      };
    case "hashTable":
      return {
        buckets: Array.from({ length: HASH_BUCKET_COUNT }, () => []),
      };
    default:
      return { items: [] };
  }
}

export function buildStackSteps(state, op, value) {
  const items = [...state.items];
  if (op === "push") {
    if (items.length >= LINEAR_CAPACITY) {
      return [
        {
          type: "overflow",
          state: { items },
          activeIndex: items.length - 1,
          message: `Stack Overflow! Capacity (${LINEAR_CAPACITY}) reached.`,
        },
      ];
    }
    const next = [...items, value];
    return [
      {
        type: "push",
        state: { items: next },
        activeIndex: next.length - 1,
        message: `Pushed ${value} onto the top of the stack (index ${next.length - 1}).`,
      },
    ];
  }

  if (op === "pop") {
    if (items.length === 0) {
      return [
        {
          type: "underflow",
          state: { items },
          activeIndex: null,
          message: "Stack Underflow! Cannot pop from an empty stack.",
        },
      ];
    }
    const topVal = items[items.length - 1];
    const next = items.slice(0, -1);
    return [
      {
        type: "peek",
        state: { items },
        activeIndex: items.length - 1,
        message: `Targeting top element ${topVal} for removal.`,
      },
      {
        type: "pop",
        state: { items: next },
        activeIndex: next.length > 0 ? next.length - 1 : null,
        message: `Popped ${topVal}. ${next.length > 0 ? `New top is ${next[next.length - 1]}.` : "Stack is now empty."}`,
      },
    ];
  }

  if (op === "peek") {
    if (items.length === 0) {
      return [
        {
          type: "peekEmpty",
          state: { items },
          activeIndex: null,
          message: "Stack is empty (peek returns null).",
        },
      ];
    }
    return [
      {
        type: "peek",
        state: { items },
        activeIndex: items.length - 1,
        message: `Peek: top element is ${items[items.length - 1]}.`,
      },
    ];
  }

  return [];
}

export function buildQueueSteps(state, op, value) {
  const items = [...state.items];
  if (op === "enqueue") {
    if (items.length >= LINEAR_CAPACITY) {
      return [
        {
          type: "overflow",
          state: { items },
          activeIndex: items.length - 1,
          message: `Queue is full! Capacity (${LINEAR_CAPACITY}) reached.`,
        },
      ];
    }
    const next = [...items, value];
    return [
      {
        type: "enqueue",
        state: { items: next },
        activeIndex: next.length - 1,
        message: `Enqueued ${value} at the rear (index ${next.length - 1}).`,
      },
    ];
  }

  if (op === "dequeue") {
    if (items.length === 0) {
      return [
        {
          type: "underflow",
          state: { items },
          activeIndex: null,
          message: "Queue Underflow! Cannot dequeue from an empty queue.",
        },
      ];
    }
    const frontVal = items[0];
    const next = items.slice(1);
    return [
      {
        type: "peek",
        state: { items },
        activeIndex: 0,
        message: `Selecting front element ${frontVal} to dequeue.`,
      },
      {
        type: "dequeue",
        state: { items: next },
        activeIndex: next.length > 0 ? 0 : null,
        message: `Dequeued ${frontVal}. ${next.length > 0 ? `New front is ${next[0]}.` : "Queue is now empty."}`,
      },
    ];
  }

  if (op === "peek") {
    if (items.length === 0) {
      return [
        {
          type: "peekEmpty",
          state: { items },
          activeIndex: null,
          message: "Queue is empty (front returns null).",
        },
      ];
    }
    return [
      {
        type: "peek",
        state: { items },
        activeIndex: 0,
        message: `Front element is ${items[0]}.`,
      },
    ];
  }

  return [];
}

export function buildCircularQueueSteps(state, op, value) {
  const slots = [...state.slots];
  const { front, rear, size } = state;

  if (op === "enqueue") {
    if (size >= LINEAR_CAPACITY) {
      return [
        {
          type: "overflow",
          state: { slots, front, rear, size },
          activeIndex: rear,
          message: `Circular Queue is full (${size}/${LINEAR_CAPACITY} slots used).`,
        },
      ];
    }
    const nextRear = (rear + 1) % LINEAR_CAPACITY;
    const nextSlots = [...slots];
    nextSlots[nextRear] = value;
    const nextFront = size === 0 ? nextRear : front;
    return [
      {
        type: "enqueue",
        state: { slots: nextSlots, front: nextFront, rear: nextRear, size: size + 1 },
        activeIndex: nextRear,
        message: `Computed rear = (${rear} + 1) % ${LINEAR_CAPACITY} = ${nextRear}; inserted ${value}.`,
      },
    ];
  }

  if (op === "dequeue") {
    if (size === 0) {
      return [
        {
          type: "underflow",
          state: { slots, front, rear, size },
          activeIndex: null,
          message: "Circular Queue is empty! Nothing to dequeue.",
        },
      ];
    }
    const removed = slots[front];
    const nextSlots = [...slots];
    nextSlots[front] = null;
    const nextSize = size - 1;
    const nextFront = nextSize === 0 ? 0 : (front + 1) % LINEAR_CAPACITY;
    const nextRear = nextSize === 0 ? -1 : rear;
    return [
      {
        type: "peek",
        state: { slots, front, rear, size },
        activeIndex: front,
        message: `Reading front slot ${front} (value ${removed}).`,
      },
      {
        type: "dequeue",
        state: { slots: nextSlots, front: nextFront, rear: nextRear, size: nextSize },
        activeIndex: nextSize > 0 ? nextFront : null,
        message: `Dequeued ${removed}; front advanced to slot ${nextFront}.`,
      },
    ];
  }

  if (op === "peek") {
    if (size === 0) {
      return [
        {
          type: "underflow",
          state: { slots, front, rear, size },
          activeIndex: null,
          message: "Circular Queue is empty.",
        },
      ];
    }
    return [
      {
        type: "peek",
        state: { slots, front, rear, size },
        activeIndex: front,
        message: `Front is at slot ${front} with value ${slots[front]}.`,
      },
    ];
  }

  return [];
}

export function buildLinkedListSteps(state, op, value, index = 0) {
  const items = [...state.items];

  if (op === "insertHead") {
    if (items.length >= LINEAR_CAPACITY) {
      return [
        {
          type: "notFound",
          state: { items },
          activeIndex: null,
          message: `Demo limit (${LINEAR_CAPACITY} nodes) reached — delete a node or clear first.`,
        },
      ];
    }
    const next = [value, ...items];
    return [
      {
        type: "insertHead",
        state: { items: next },
        activeIndex: 0,
        foundIndex: 0,
        message: `Inserted ${value} at head; new node points to previous head.`,
      },
    ];
  }

  if (op === "insertTail") {
    if (items.length >= LINEAR_CAPACITY) {
      return [
        {
          type: "notFound",
          state: { items },
          activeIndex: null,
          message: `Demo limit (${LINEAR_CAPACITY} nodes) reached — delete a node or clear first.`,
        },
      ];
    }
    const steps = items.map((_, i) => ({
      type: "traverse",
      state: { items },
      activeIndex: i,
      message: `Traversing to tail: visiting node at index ${i} (${items[i]}).`,
    }));
    const next = [...items, value];
    steps.push({
      type: "insertTail",
      state: { items: next },
      activeIndex: next.length - 1,
      foundIndex: next.length - 1,
      message: `Attached ${value} at tail (index ${next.length - 1}).`,
    });
    return steps;
  }

  if (op === "insertAt") {
    if (items.length >= LINEAR_CAPACITY) {
      return [
        {
          type: "notFound",
          state: { items },
          activeIndex: null,
          message: `Demo limit (${LINEAR_CAPACITY} nodes) reached.`,
        },
      ];
    }
    const clampedIdx = Math.max(0, Math.min(index, items.length));
    const steps = [];
    for (let i = 0; i < clampedIdx; i++) {
      steps.push({
        type: "traverse",
        state: { items },
        activeIndex: i,
        message: `Stepping to index ${clampedIdx}: currently at index ${i} (${items[i]}).`,
      });
    }
    const next = [...items.slice(0, clampedIdx), value, ...items.slice(clampedIdx)];
    steps.push({
      type: clampedIdx === 0 ? "insertHead" : "insertTail",
      state: { items: next },
      activeIndex: clampedIdx,
      foundIndex: clampedIdx,
      message: `Inserted ${value} at index ${clampedIdx}.`,
    });
    return steps;
  }

  if (op === "search") {
    const steps = [];
    for (let i = 0; i < items.length; i++) {
      steps.push({
        type: "compare",
        state: { items },
        activeIndex: i,
        message: `Checking node ${i}: ${items[i]} === ${value}?`,
      });
      if (items[i] === value) {
        steps.push({
          type: "found",
          state: { items },
          activeIndex: i,
          foundIndex: i,
          message: `Found ${value} at node index ${i}!`,
        });
        return steps;
      }
    }
    steps.push({
      type: "notFound",
      state: { items },
      activeIndex: null,
      message: `Reached null — ${value} is not in the list.`,
    });
    return steps;
  }

  if (op === "delete") {
    const steps = [];
    for (let i = 0; i < items.length; i++) {
      steps.push({
        type: "compare",
        state: { items },
        activeIndex: i,
        message: `Checking node ${i} (${items[i]}) for value ${value}.`,
      });
      if (items[i] === value) {
        const next = [...items.slice(0, i), ...items.slice(i + 1)];
        steps.push({
          type: "delete",
          state: { items: next },
          activeIndex: i < next.length ? i : null,
          message: `Deleted ${value} from index ${i} and rewired neighbor pointers.`,
        });
        return steps;
      }
    }
    steps.push({
      type: "notFound",
      state: { items },
      activeIndex: null,
      message: `Value ${value} not found; list unchanged.`,
    });
    return steps;
  }

  if (op === "reverse") {
    if (items.length <= 1) {
      return [
        {
          type: "reverse",
          state: { items },
          activeIndex: items.length === 1 ? 0 : null,
          message: "List has fewer than 2 nodes; reversal complete.",
        },
      ];
    }
    const steps = items.map((_, i) => ({
      type: "reverse",
      state: { items },
      activeIndex: i,
      message: `Reversing link pointer at node ${i} (${items[i]}).`,
    }));
    const reversed = [...items].reverse();
    steps.push({
      type: "reverse",
      state: { items: reversed },
      activeIndex: 0,
      foundIndex: 0,
      message: `List reversed! New head is ${reversed[0]}.`,
    });
    return steps;
  }

  return [];
}

export function buildHashTableSteps(state, op, key) {
  const buckets = state.buckets.map((b) => [...b]);
  const idx = Math.abs(key) % HASH_BUCKET_COUNT;

  const steps = [
    {
      type: "hash",
      state: { buckets },
      activeBucket: idx,
      activeItem: null,
      message: `Computed hash(${key}) = |${key}| % ${HASH_BUCKET_COUNT} = bucket ${idx}.`,
    },
  ];

  const chain = buckets[idx];

  if (op === "insert") {
    if (chain.includes(key)) {
      const pos = chain.indexOf(key);
      steps.push({
        type: "found",
        state: { buckets },
        activeBucket: idx,
        activeItem: pos,
        message: `Key ${key} already exists in bucket ${idx}.`,
      });
      return steps;
    }
    const nextBuckets = buckets.map((b, bIdx) => (bIdx === idx ? [...b, key] : b));
    steps.push({
      type: "insert",
      state: { buckets: nextBuckets },
      activeBucket: idx,
      activeItem: nextBuckets[idx].length - 1,
      message:
        chain.length > 0
          ? `Collision at bucket ${idx}! Appended ${key} to bucket chain.`
          : `Inserted ${key} into empty bucket ${idx}.`,
    });
    return steps;
  }

  if (op === "search") {
    for (let i = 0; i < chain.length; i++) {
      steps.push({
        type: "compare",
        state: { buckets },
        activeBucket: idx,
        activeItem: i,
        message: `Checking bucket ${idx} entry ${i}: ${chain[i]} === ${key}?`,
      });
      if (chain[i] === key) {
        steps.push({
          type: "found",
          state: { buckets },
          activeBucket: idx,
          activeItem: i,
          message: `Found key ${key} in bucket ${idx} at chain index ${i}!`,
        });
        return steps;
      }
    }
    steps.push({
      type: "notFound",
      state: { buckets },
      activeBucket: idx,
      activeItem: null,
      message: `Key ${key} not found in bucket ${idx}.`,
    });
    return steps;
  }

  if (op === "delete") {
    for (let i = 0; i < chain.length; i++) {
      steps.push({
        type: "compare",
        state: { buckets },
        activeBucket: idx,
        activeItem: i,
        message: `Checking bucket ${idx} entry ${i} (${chain[i]}) for ${key}.`,
      });
      if (chain[i] === key) {
        const nextBuckets = buckets.map((b, bIdx) =>
          bIdx === idx ? b.filter((v) => v !== key) : b
        );
        steps.push({
          type: "delete",
          state: { buckets: nextBuckets },
          activeBucket: idx,
          activeItem: null,
          message: `Removed key ${key} from bucket ${idx}.`,
        });
        return steps;
      }
    }
    steps.push({
      type: "notFound",
      state: { buckets },
      activeBucket: idx,
      activeItem: null,
      message: `Key ${key} not found in bucket ${idx}; nothing deleted.`,
    });
    return steps;
  }

  return steps;
}
