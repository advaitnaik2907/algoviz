export function computeArrayVisualState(initialArray, steps, stepCount) {
  let array = [...initialArray];
  let activeIndices = [];
  let sortedIndices = [];
  let pivotIndex = null;
  let foundIndex = null;
  let minimumIndex = null;
  let searchRange = null;
  let searchMiddle = null;
  let searchLeft = null;
  let searchRight = null;
  let comparisons = 0;
  let swaps = 0;

  const limit = Math.max(0, Math.min(stepCount, steps.length));

  for (let idx = 0; idx < limit; idx++) {
    const step = steps[idx];

    if (step.type === "compare") {
      comparisons++;
      activeIndices = step.indices || [];
    } else if (step.type === "swap") {
      swaps++;
      array = step.array;
      activeIndices = step.indices || [];
    } else if (step.type === "overwrite") {
      swaps++;
      array = step.array;
      activeIndices = [step.index];
    } else if (step.type === "pivot") {
      pivotIndex = step.index;
      activeIndices = [];
    } else if (step.type === "minimum") {
      minimumIndex = step.index;
      activeIndices = [];
    } else if (step.type === "sorted") {
      activeIndices = [];
      minimumIndex = null;
      if (!sortedIndices.includes(step.index)) {
        sortedIndices = [...sortedIndices, step.index];
      }
    } else if (step.type === "sortedRange") {
      const range = [];
      for (let i = step.start; i <= step.end; i++) {
        range.push(i);
      }
      sortedIndices = [...new Set([...sortedIndices, ...range])];
      activeIndices = [];
    } else if (step.type === "found") {
      foundIndex = step.index;
      activeIndices = [step.index];
      searchMiddle = null;
    } else if (step.type === "notFound") {
      activeIndices = [];
      searchMiddle = null;
    } else if (step.type === "range") {
      searchRange = { left: step.left, right: step.right };
      searchLeft = step.left;
      searchMiddle = step.middle;
      searchRight = step.right;
      activeIndices = [];
    } else if (step.type === "searchLeft" || step.type === "searchRight") {
      searchRange = { left: step.left, right: step.right };
      searchLeft = step.left;
      searchRight = step.right;
      searchMiddle = null;
      activeIndices = [];
    }
  }

  return {
    array,
    activeIndices,
    sortedIndices,
    pivotIndex,
    foundIndex,
    minimumIndex,
    searchRange,
    searchMiddle,
    searchLeft,
    searchRight,
    comparisons,
    swaps,
  };
}


export function generatePresetArray(size = 30, preset = "random") {
  const n = Math.max(5, Math.min(size, 100));

  if (preset === "reversed") {
    return Array.from({ length: n }, (_, i) =>
      Math.max(10, Math.round(95 - (i / Math.max(1, n - 1)) * 80))
    );
  }

  if (preset === "nearlySorted") {
    const arr = Array.from({ length: n }, (_, i) =>
      Math.round(12 + (i / Math.max(1, n - 1)) * 80)
    );
    const swaps = Math.max(1, Math.floor(n / 8));
    for (let s = 0; s < swaps; s++) {
      const i = Math.floor(Math.random() * (n - 1));
      [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
    }
    return arr;
  }

  if (preset === "fewUnique") {
    const palette = [18, 36, 54, 72, 90];
    return Array.from(
      { length: n },
      () => palette[Math.floor(Math.random() * palette.length)]
    );
  }

  return Array.from({ length: n }, () => Math.floor(Math.random() * 90) + 10);
}
