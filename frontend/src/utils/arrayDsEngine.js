export function createArrayInitialState(topicId) {
  switch (topicId) {
    case "dynamicArray":
      return { capacity: 4, size: 3, buf: [12, 24, 36, null] };
    case "matrix2d":
      return {
        matrix: [
          [1, 4, 7, 11],
          [2, 5, 8, 12],
          [3, 6, 9, 16],
          [10, 13, 14, 17],
        ],
        visited: [],
        activeCell: null,
        foundCell: null,
      };
    case "arrayTechniques":
      return {
        mode: "twoPointers",
        arr: [2, 4, 6, 8, 10, 13, 17],
        aux: [],
        pointers: { l: 0, r: 6 },
        windowRange: null,
      };
    case "sparseTable": {
      const arr = [7, 2, 3, 0, 5, 10, 3, 12];
      const st = buildSparseTableMatrix(arr);
      return { arr, st, highlightBlocks: [] };
    }
    case "sqrtDecomposition": {
      const arr = [3, 1, 4, 1, 5, 9, 2, 6, 5];
      const blockSize = 3;
      const blocks = computeBlocks(arr, blockSize);
      return { arr, blockSize, blocks, activeBlock: null, activeCells: [] };
    }
    default:
      return {};
  }
}

export function buildSparseTableMatrix(arr) {
  const n = arr.length;
  const maxK = Math.floor(Math.log2(n)) + 1;
  const st = Array.from({ length: maxK }, () => Array(n).fill(null));
  for (let i = 0; i < n; i++) st[0][i] = arr[i];
  for (let k = 1; k < maxK; k++) {
    for (let i = 0; i + (1 << k) <= n; i++) {
      st[k][i] = Math.min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
    }
  }
  return st;
}

export function computeBlocks(arr, B) {
  const blocks = Array(Math.ceil(arr.length / B)).fill(0);
  arr.forEach((v, idx) => {
    blocks[Math.floor(idx / B)] += v;
  });
  return blocks;
}

export function buildDynamicArraySteps(state, op, val) {
  const buf = [...state.buf];
  let { capacity, size } = state;

  if (op === "append") {
    if (size >= 16) {
      return [
        {
          type: "check",
          state,
          activeIndex: size - 1,
          message: "Demo cap 16 reached — pop or reset to continue.",
        },
      ];
    }
    const steps = [];
    if (size === capacity) {
      const newCap = capacity * 2;
      const grown = Array(newCap).fill(null);
      for (let i = 0; i < size; i++) grown[i] = buf[i];
      steps.push({
        type: "resize",
        state: { capacity: newCap, size, buf: grown },
        activeIndex: size - 1,
        message: `Capacity full (${capacity})! Allocated ${newCap} slots & copied ${size} items.`,
      });
      grown[size] = val;
      steps.push({
        type: "write",
        state: { capacity: newCap, size: size + 1, buf: [...grown] },
        activeIndex: size,
        message: `Wrote ${val} at index ${size} (new size ${size + 1}/${newCap}).`,
      });
      return steps;
    }

    buf[size] = val;
    return [
      {
        type: "write",
        state: { capacity, size: size + 1, buf },
        activeIndex: size,
        message: `O(1) append: wrote ${val} at index ${size} (${size + 1}/${capacity}).`,
      },
    ];
  }

  if (op === "pop") {
    if (size === 0) {
      return [{ type: "pop", state, activeIndex: null, message: "Array is already empty." }];
    }
    const removed = buf[size - 1];
    buf[size - 1] = null;
    return [
      {
        type: "pop",
        state: { capacity, size: size - 1, buf },
        activeIndex: size - 2 >= 0 ? size - 2 : null,
        message: `Popped ${removed} from index ${size - 1} in O(1).`,
      },
    ];
  }

  return [];
}

export function buildMatrixSteps(state, op, target = 14) {
  const mat = state.matrix;
  const R = mat.length;
  const C = mat[0].length;
  const steps = [];
  const visited = [];

  if (op === "spiral") {
    let top = 0, bottom = R - 1, left = 0, right = C - 1;
    while (top <= bottom && left <= right) {
      for (let c = left; c <= right; c++) {
        visited.push(`${top},${c}`);
        steps.push({
          type: "visit",
          state: { matrix: mat, visited: [...visited], activeCell: [top, c], foundCell: null },
          message: `Spiral visit (${top}, ${c}) = ${mat[top][c]}`,
        });
      }
      top++;
      for (let r = top; r <= bottom; r++) {
        visited.push(`${r},${right}`);
        steps.push({
          type: "visit",
          state: { matrix: mat, visited: [...visited], activeCell: [r, right], foundCell: null },
          message: `Spiral visit (${r}, ${right}) = ${mat[r][right]}`,
        });
      }
      right--;
      if (top <= bottom) {
        for (let c = right; c >= left; c--) {
          visited.push(`${bottom},${c}`);
          steps.push({
            type: "visit",
            state: { matrix: mat, visited: [...visited], activeCell: [bottom, c], foundCell: null },
            message: `Spiral visit (${bottom}, ${c}) = ${mat[bottom][c]}`,
          });
        }
        bottom--;
      }
      if (left <= right) {
        for (let r = bottom; r >= top; r--) {
          visited.push(`${r},${left}`);
          steps.push({
            type: "visit",
            state: { matrix: mat, visited: [...visited], activeCell: [r, left], foundCell: null },
            message: `Spiral visit (${r}, ${left}) = ${mat[r][left]}`,
          });
        }
        left++;
      }
    }
    return steps;
  }

  // Staircase Search
  let r = 0, c = C - 1;
  while (r < R && c >= 0) {
    const val = mat[r][c];
    visited.push(`${r},${c}`);
    if (val === target) {
      steps.push({
        type: "found",
        state: { matrix: mat, visited: [...visited], activeCell: [r, c], foundCell: [r, c] },
        message: `Found ${target} at (${r}, ${c})!`,
      });
      return steps;
    }
    if (val > target) {
      steps.push({
        type: "moveLeft",
        state: { matrix: mat, visited: [...visited], activeCell: [r, c], foundCell: null },
        message: `mat[${r}][${c}]=${val} > ${target} -> move left.`,
      });
      c--;
    } else {
      steps.push({
        type: "moveDown",
        state: { matrix: mat, visited: [...visited], activeCell: [r, c], foundCell: null },
        message: `mat[${r}][${c}]=${val} < ${target} -> move down.`,
      });
      r++;
    }
  }
  steps.push({
    type: "notFound",
    state: { matrix: mat, visited: [...visited], activeCell: null, foundCell: null },
    message: `Target ${target} not found in matrix.`,
  });
  return steps;
}

export function buildArrayTechniqueSteps(mode, arr, param = 18) {
  const steps = [];
  if (mode === "twoPointers") {
    let l = 0, r = arr.length - 1;
    while (l < r) {
      const sum = arr[l] + arr[r];
      steps.push({
        type: "check",
        state: { mode, arr, aux: [], pointers: { l, r }, windowRange: null },
        activeIndices: [l, r],
        message: `Checking arr[${l}] (${arr[l]}) + arr[${r}] (${arr[r]}) = ${sum} vs target ${param}`,
      });
      if (sum === param) {
        steps.push({
          type: "found",
          state: { mode, arr, aux: [], pointers: { l, r }, windowRange: null },
          activeIndices: [l, r],
          foundIndices: [l, r],
          message: `Pair found at indices ${l} and ${r} (${arr[l]} + ${arr[r]} = ${param})!`,
        });
        return steps;
      }
      if (sum < param) l++;
      else r--;
    }
    steps.push({
      type: "check",
      state: { mode, arr, aux: [], pointers: { l, r }, windowRange: null },
      activeIndices: [],
      message: `Pointers met — no pair sums to ${param}.`,
    });
    return steps;
  }

  if (mode === "slidingWindow") {
    const k = Math.max(1, Math.min(param, arr.length));
    let winSum = 0;
    for (let i = 0; i < k; i++) winSum += arr[i];
    let best = winSum;
    steps.push({
      type: "check",
      state: { mode, arr, aux: [winSum], pointers: null, windowRange: [0, k - 1] },
      activeIndices: Array.from({ length: k }, (_, i) => i),
      message: `Initial window [0..${k - 1}] sum = ${winSum}`,
    });
    for (let i = k; i < arr.length; i++) {
      winSum += arr[i] - arr[i - k];
      best = Math.max(best, winSum);
      const start = i - k + 1;
      steps.push({
        type: "moveL",
        state: { mode, arr, aux: [winSum, best], pointers: null, windowRange: [start, i] },
        activeIndices: Array.from({ length: k }, (_, j) => start + j),
        message: `Slide -> [${start}..${i}]: +${arr[i]} -${arr[i - k]} => sum=${winSum}, max=${best}`,
      });
    }
    return steps;
  }

  // prefixSum
  const pref = [0];
  for (let i = 0; i < arr.length; i++) {
    pref.push(pref[pref.length - 1] + arr[i]);
    steps.push({
      type: "check",
      state: { mode, arr, aux: [...pref], pointers: { l: i }, windowRange: [0, i] },
      activeIndices: [i],
      message: `prefix[${i + 1}] = prefix[${i}] + ${arr[i]} = ${pref[i + 1]}`,
    });
  }
  return steps;
}

export function buildSparseTableSteps(state, L, R) {
  const { arr, st } = state;
  const left = Math.max(0, Math.min(L, arr.length - 1));
  const right = Math.max(left, Math.min(R, arr.length - 1));
  const len = right - left + 1;
  const k = Math.floor(Math.log2(len));
  const blockLen = 1 << k;
  const rightStart = right - blockLen + 1;
  const ans = Math.min(st[k][left], st[k][rightStart]);

  return [
    {
      type: "query",
      state: {
        arr,
        st,
        highlightBlocks: [
          { k, i: left },
          { k, i: rightStart },
        ],
      },
      activeRange: [left, right],
      message: `Range [${left}..${right}] len=${len} -> k=${k} (block size ${blockLen}).`,
    },
    {
      type: "found",
      state: {
        arr,
        st,
        highlightBlocks: [
          { k, i: left },
          { k, i: rightStart },
        ],
      },
      activeRange: [left, right],
      message: `O(1) RMQ = min(st[${k}][${left}]=${st[k][left]}, st[${k}][${rightStart}]=${st[k][rightStart]}) = ${ans}`,
    },
  ];
}

export function buildSqrtDecompSteps(state, op, a, b) {
  const arr = [...state.arr];
  const B = state.blockSize;

  if (op === "update") {
    const idx = Math.max(0, Math.min(a, arr.length - 1));
    arr[idx] = b;
    const blocks = computeBlocks(arr, B);
    const bIdx = Math.floor(idx / B);
    return [
      {
        type: "element",
        state: { arr, blockSize: B, blocks, activeBlock: bIdx, activeCells: [idx] },
        message: `Updated arr[${idx}] = ${b}; block[${bIdx}] recalculated to ${blocks[bIdx]} in O(1).`,
      },
    ];
  }

  const L = Math.max(0, Math.min(a, arr.length - 1));
  const R = Math.max(L, Math.min(b, arr.length - 1));
  const blocks = state.blocks;
  const steps = [];
  let sum = 0;
  let i = L;
  while (i <= R) {
    if (i % B === 0 && i + B - 1 <= R) {
      const bIdx = Math.floor(i / B);
      sum += blocks[bIdx];
      steps.push({
        type: "block",
        state: {
          arr,
          blockSize: B,
          blocks,
          activeBlock: bIdx,
          activeCells: Array.from({ length: B }, (_, offset) => i + offset),
        },
        message: `Full block ${bIdx} [${i}..${i + B - 1}] added (+${blocks[bIdx]} -> sum=${sum}).`,
      });
      i += B;
    } else {
      sum += arr[i];
      steps.push({
        type: "element",
        state: { arr, blockSize: B, blocks, activeBlock: null, activeCells: [i] },
        message: `Partial index ${i} (${arr[i]}) added -> running sum = ${sum}.`,
      });
      i++;
    }
  }
  steps.push({
    type: "done",
    state: { arr, blockSize: B, blocks, activeBlock: null, activeCells: [] },
    message: `Query [${L}..${R}] finished: total sum = ${sum}.`,
  });
  return steps;
}
