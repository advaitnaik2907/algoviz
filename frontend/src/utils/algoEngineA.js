// =========================================================
// ENGINES: GREEDY, DYNAMIC PROGRAMMING, STRINGS, MATH, TREE/OFFLINE
// =========================================================

function computeLps(pat) {
  const lps = Array(pat.length).fill(0);
  let len = 0;
  for (let i = 1; i < pat.length; ) {
    if (pat[i] === pat[len]) {
      lps[i++] = ++len;
    } else if (len > 0) {
      len = lps[len - 1];
    } else {
      lps[i++] = 0;
    }
  }
  return lps;
}

export function createAlgoAInitialState(id, custom = {}) {
  switch (id) {
    case "activitySelection":
      return {
        intervals: [
          { id: "A", start: 1, end: 3 },
          { id: "B", start: 2, end: 5 },
          { id: "C", start: 4, end: 7 },
          { id: "D", start: 6, end: 9 },
          { id: "E", start: 8, end: 10 },
        ],
        picked: [],
        skipped: [],
        active: null,
      };
    case "fractionalKnapsack":
      return {
        capacity: 50,
        remaining: 50,
        totalValue: 0,
        items: [
          { id: "I1", v: 60, w: 10, taken: 0 },
          { id: "I2", v: 100, w: 20, taken: 0 },
          { id: "I3", v: 120, w: 30, taken: 0 },
        ],
        active: null,
      };
    case "huffmanCoding":
      return {
        nodes: [
          { label: "F:5" },
          { label: "E:9" },
          { label: "C:12" },
          { label: "B:13" },
          { label: "D:16" },
          { label: "A:45" },
        ],
        merged: [],
      };
    case "kadane": {
      const arr = custom.arr?.length ? custom.arr : [-2, 1, -3, 4, -1, 2, 1, -5, 4];
      return { arr, cursor: -1, curr: 0, best: arr[0] };
    }
    case "lis": {
      const arr = custom.arr?.length ? custom.arr : [10, 9, 2, 5, 3, 7, 101, 18];
      return { arr, dp: Array(arr.length).fill(1), cursor: -1 };
    }
    case "coinChange": {
      const coins = custom.coins?.length ? custom.coins : [1, 3, 4];
      const amount = Math.max(1, Math.min(Number(custom.amount) || 6, 15));
      return { coins, amount, dp: Array(amount + 1).fill("∞").map((v, i) => (i === 0 ? 0 : v)), cursor: -1 };
    }
    case "knapsack01": {
      const W = Math.max(2, Math.min(Number(custom.amount) || 6, 10));
      return {
        wt: [1, 2, 3, 4],
        val: [1, 6, 10, 12],
        W,
        dp: Array.from({ length: 5 }, () => Array(W + 1).fill(0)),
        activeCell: null,
      };
    }
    case "lcs": {
      const a = (custom.strA || "ABCBD").toUpperCase().slice(0, 8);
      const b = (custom.strB || "BDCAB").toUpperCase().slice(0, 8);
      return {
        a,
        b,
        dp: Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)),
        activeCell: null,
      };
    }
    case "editDistance": {
      const a = (custom.strA || "CAT").toUpperCase().slice(0, 8);
      const b = (custom.strB || "CUTS").toUpperCase().slice(0, 8);
      return {
        a,
        b,
        dp: Array.from({ length: a.length + 1 }, (_, i) =>
          Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
        ),
        activeCell: null,
      };
    }
    case "kmp": {
      const text = (custom.text || "ABABDABACDABABCABAB").toUpperCase().slice(0, 26);
      const pat = (custom.pat || "ABABCABAB").toUpperCase().slice(0, 12);
      return { text, pat, lps: computeLps(pat), i: 0, j: 0, hits: [] };
    }
    case "rabinKarp": {
      const text = (custom.text || "GEEKSFORGEEKS").toUpperCase().slice(0, 26);
      const pat = (custom.pat || "GEEK").toUpperCase().slice(0, 12);
      return { text, pat, winStart: -1, hits: [] };
    }
    case "zAlgorithm": {
      const pat = (custom.pat || "aba").slice(0, 10);
      const text = (custom.text || "abacaba").slice(0, 18);
      const combined = `${pat}$${text}`;
      return { patLen: pat.length, combined, z: Array(combined.length).fill(0), cursor: -1, hits: [] };
    }
    case "manacher": {
      const raw = (custom.text || "babad").slice(0, 12);
      const transformed = `#${raw.split("").join("#")}#`;
      return { transformed, p: Array(transformed.length).fill(0), center: 0, right: 0, bestCenter: 0 };
    }
    case "sieve": {
      const n = Math.max(5, Math.min(Number(custom.n) || 30, 60));
      return { n, prime: Array(n + 1).fill(true).map((_, i) => i >= 2), active: null, crossing: null };
    }
    case "euclideanGcd":
      return { a: Number(custom.a) || 252, b: Number(custom.b) || 105, history: [] };
    case "bitManipulation":
      return { num: Math.max(0, Number(custom.num) || 42), count: 0, cleared: [] };
    case "binaryLifting":
      return {
        nodes: [0, 1, 2, 3, 4, 5, 6],
        depth: [0, 1, 1, 2, 2, 3, 3],
        up: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
          [1, 0, 0],
          [1, 0, 0],
          [3, 1, 0],
          [4, 1, 0],
        ],
        activeNodes: [],
      };
    case "mosAlgorithm":
      return {
        arr: [1, 2, 1, 3, 2, 1, 4],
        queries: [
          { id: 0, l: 0, r: 3 },
          { id: 1, l: 1, r: 5 },
          { id: 2, l: 2, r: 6 },
        ],
        curRange: [0, -1],
        distinct: 0,
      };
    default:
      return {};
  }
}

export function buildAlgoASteps(id, state, arg = null) {
  if (id === "activitySelection") {
    const sorted = [...state.intervals].sort((a, b) => a.end - b.end);
    const steps = [{ type: "sort", state: { intervals: sorted, picked: [], skipped: [], active: null }, message: "Sorted intervals by finish time." }];
    const picked = [];
    const skipped = [];
    let lastEnd = -Infinity;
    for (const iv of sorted) {
      if (iv.start >= lastEnd) {
        picked.push(iv.id);
        lastEnd = iv.end;
        steps.push({ type: "pick", state: { intervals: sorted, picked: [...picked], skipped: [...skipped], active: iv.id }, message: `Picked ${iv.id} [${iv.start}, ${iv.end}] (>= lastEnd).` });
      } else {
        skipped.push(iv.id);
        steps.push({ type: "skip", state: { intervals: sorted, picked: [...picked], skipped: [...skipped], active: iv.id }, message: `Skipped ${iv.id} [${iv.start}, ${iv.end}] (overlaps).` });
      }
    }
    return steps;
  }

  if (id === "fractionalKnapsack") {
    const sorted = [...state.items].map((i) => ({ ...i, taken: 0 })).sort((a, b) => b.v / b.w - a.v / a.w);
    let rem = state.capacity;
    let total = 0;
    const steps = [{ type: "sort", state: { capacity: state.capacity, remaining: rem, totalValue: 0, items: sorted, active: null }, message: "Sorted items by value/weight ratio." }];
    for (let idx = 0; idx < sorted.length; idx++) {
      const it = sorted[idx];
      const take = Math.min(rem, it.w);
      if (take <= 0) break;
      it.taken = take / it.w;
      total += take * (it.v / it.w);
      rem -= take;
      steps.push({
        type: "pick",
        state: { capacity: state.capacity, remaining: rem, totalValue: Math.round(total * 10) / 10, items: sorted.map((x) => ({ ...x })), active: it.id },
        message: `Took ${Math.round(it.taken * 100)}% of ${it.id} (+${Math.round(take * (it.v / it.w))}) -> total=${Math.round(total)}.`,
      });
    }
    return steps;
  }

  if (id === "huffmanCoding") {
    let pool = [
      { label: "F", freq: 5 },
      { label: "E", freq: 9 },
      { label: "C", freq: 12 },
      { label: "B", freq: 13 },
      { label: "D", freq: 16 },
      { label: "A", freq: 45 },
    ];
    const steps = [];
    const merged = [];
    while (pool.length > 1) {
      pool.sort((a, b) => a.freq - b.freq);
      const left = pool.shift();
      const right = pool.shift();
      const parent = { label: `(${left.label}+${right.label})`, freq: left.freq + right.freq };
      pool.push(parent);
      merged.push(`${left.label}:${left.freq} + ${right.label}:${right.freq} = ${parent.freq}`);
      steps.push({
        type: "merge",
        state: { nodes: pool.map((n) => ({ label: `${n.label}:${n.freq}` })), merged: [...merged] },
        message: `Merged smallest nodes ${left.label}(${left.freq}) + ${right.label}(${right.freq}) -> ${parent.freq}`,
      });
    }
    return steps;
  }

  if (id === "kadane") {
    const arr = state.arr;
    let curr = arr[0], best = arr[0];
    const steps = [{ type: "step", state: { arr, cursor: 0, curr, best }, message: `Start: curr=${curr}, best=${best}` }];
    for (let i = 1; i < arr.length; i++) {
      curr = Math.max(arr[i], curr + arr[i]);
      best = Math.max(best, curr);
      steps.push({ type: "best", state: { arr, cursor: i, curr, best }, message: `i=${i} (${arr[i]}): curr=${curr}, best=${best}` });
    }
    return steps;
  }

  if (id === "lis") {
    const arr = state.arr;
    const dp = Array(arr.length).fill(1);
    const steps = [];
    for (let i = 1; i < arr.length; i++) {
      for (let j = 0; j < i; j++) {
        if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
      }
      steps.push({ type: "step", state: { arr, dp: [...dp], cursor: i }, message: `dp[${i}] for val ${arr[i]} = ${dp[i]}` });
    }
    return steps;
  }

  if (id === "coinChange") {
    const { coins, amount } = state;
    const dp = Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    const steps = [];
    for (let x = 1; x <= amount; x++) {
      for (const c of coins) {
        if (c <= x && dp[x - c] + 1 < dp[x]) dp[x] = dp[x - c] + 1;
      }
      steps.push({
        type: "step",
        state: { coins, amount, dp: dp.map((v) => (v === Infinity ? "∞" : v)), cursor: x },
        message: `dp[${x}] = ${dp[x] === Infinity ? "∞" : dp[x]} min coins`,
      });
    }
    return steps;
  }

  if (id === "knapsack01") {
    const { wt, val, W } = state;
    const dp = Array.from({ length: wt.length + 1 }, () => Array(W + 1).fill(0));
    const steps = [];
    for (let i = 1; i <= wt.length; i++) {
      for (let w = 1; w <= W; w++) {
        dp[i][w] = dp[i - 1][w];
        let took = false;
        if (wt[i - 1] <= w && val[i - 1] + dp[i - 1][w - wt[i - 1]] > dp[i][w]) {
          dp[i][w] = val[i - 1] + dp[i - 1][w - wt[i - 1]];
          took = true;
        }
        steps.push({
          type: took ? "take" : "skip",
          state: { wt, val, W, dp: dp.map((r) => [...r]), activeCell: [i, w] },
          message: `dp[${i}][${w}] = ${dp[i][w]} (${took ? `took item ${i}` : "skipped"})`,
        });
      }
    }
    return steps;
  }

  if (id === "lcs" || id === "editDistance") {
    const { a, b } = state;
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, (_, i) =>
      Array.from({ length: n + 1 }, (_, j) => (id === "editDistance" ? (i === 0 ? j : j === 0 ? i : 0) : 0))
    );
    const steps = [];
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const matched = a[i - 1] === b[j - 1];
        if (id === "lcs") {
          dp[i][j] = matched ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
        } else {
          dp[i][j] = matched
            ? dp[i - 1][j - 1]
            : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
        steps.push({
          type: matched ? "match" : "miss",
          state: { a, b, dp: dp.map((r) => [...r]), activeCell: [i, j] },
          message: `('${a[i - 1]}' vs '${b[j - 1]}') -> dp[${i}][${j}] = ${dp[i][j]}`,
        });
      }
    }
    return steps;
  }

  if (id === "kmp") {
    const { text, pat, lps } = state;
    let i = 0, j = 0;
    const hits = [];
    const steps = [];
    while (i < text.length) {
      if (text[i] === pat[j]) {
        steps.push({ type: "match", state: { text, pat, lps, i, j, hits: [...hits] }, message: `Match text[${i}] === pat[${j}] ('${text[i]}')` });
        i++; j++;
        if (j === pat.length) {
          hits.push(i - j);
          steps.push({ type: "found", state: { text, pat, lps, i: i - 1, j: j - 1, hits: [...hits] }, message: `Pattern found at index ${i - j}! Fallback j = lps[${j - 1}] = ${lps[j - 1]}` });
          j = lps[j - 1];
        }
      } else if (j > 0) {
        steps.push({ type: "fallback", state: { text, pat, lps, i, j, hits: [...hits] }, message: `Mismatch at pat[${j}]; KMP fallback j -> lps[${j - 1}] = ${lps[j - 1]}` });
        j = lps[j - 1];
      } else {
        steps.push({ type: "fallback", state: { text, pat, lps, i, j, hits: [...hits] }, message: `Mismatch at pat[0]; advance i -> ${i + 1}` });
        i++;
      }
    }
    return steps;
  }

  if (id === "rabinKarp") {
    const { text, pat } = state;
    const hits = [];
    const steps = [];
    for (let w = 0; w <= text.length - pat.length; w++) {
      const slice = text.slice(w, w + pat.length);
      const hit = slice === pat;
      if (hit) hits.push(w);
      steps.push({
        type: hit ? "found" : "slide",
        state: { text, pat, winStart: w, hits: [...hits] },
        message: hit ? `Window [${w}..${w + pat.length - 1}] hash & text match '${pat}'!` : `Sliding hash window [${w}..${w + pat.length - 1}] ('${slice}')`,
      });
    }
    return steps;
  }

  if (id === "zAlgorithm") {
    const s = state.combined;
    const patLen = state.patLen || 3;
    const z = Array(s.length).fill(0);
    const hits = [];
    const steps = [];
    for (let i = 1, l = 0, r = 0; i < s.length; i++) {
      if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) z[i]++;
      if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
      if (z[i] === patLen) hits.push(i);
      steps.push({ type: "extend", state: { patLen, combined: s, z: [...z], cursor: i, hits: [...hits] }, message: `Z[${i}] = ${z[i]} (Z-box [${l}..${r}])` });
    }
    return steps;
  }

  if (id === "manacher") {
    const t = state.transformed;
    const p = Array(t.length).fill(0);
    let C = 0, R = 0, bestC = 0;
    const steps = [];
    for (let i = 1; i < t.length - 1; i++) {
      const mir = 2 * C - i;
      if (i < R) p[i] = Math.min(R - i, p[mir]);
      while (i + 1 + p[i] < t.length && i - 1 - p[i] >= 0 && t[i + 1 + p[i]] === t[i - 1 - p[i]]) p[i]++;
      if (i + p[i] > R) { C = i; R = i + p[i]; }
      if (p[i] > p[bestC]) bestC = i;
      steps.push({ type: "expand", state: { transformed: t, p: [...p], center: C, right: R, bestCenter: bestC }, message: `i=${i} ('${t[i]}'): radius P[${i}]=${p[i]}, center=${C}, R=${R}` });
    }
    return steps;
  }

  if (id === "sieve") {
    const n = state.n;
    const prime = Array(n + 1).fill(true);
    prime[0] = false; prime[1] = false;
    const steps = [];
    for (let p = 2; p * p <= n; p++) {
      if (prime[p]) {
        steps.push({ type: "prime", state: { n, prime: [...prime], active: p, crossing: null }, message: `${p} is prime! Crossing multiples from ${p * p}...` });
        for (let m = p * p; m <= n; m += p) {
          prime[m] = false;
          steps.push({ type: "mark", state: { n, prime: [...prime], active: p, crossing: m }, message: `Marked ${m} composite (multiple of ${p}).` });
        }
      }
    }
    return steps;
  }

  if (id === "euclideanGcd") {
    let a = Number(arg?.a ?? state.a) || 252;
    let b = Number(arg?.b ?? state.b) || 105;
    const hist = [];
    const steps = [];
    while (b !== 0) {
      hist.push(`gcd(${a}, ${b}) -> ${a} % ${b} = ${a % b}`);
      steps.push({ type: "step", state: { a, b, history: [...hist] }, message: hist[hist.length - 1] });
      [a, b] = [b, a % b];
    }
    hist.push(`Result: GCD = ${a}`);
    steps.push({ type: "done", state: { a, b: 0, history: [...hist] }, message: `GCD = ${a}!` });
    return steps;
  }

  if (id === "bitManipulation") {
    let n = Number(arg ?? state.num) || 42;
    let count = 0;
    const cleared = [];
    const steps = [];
    while (n > 0) {
      const next = n & (n - 1);
      count++;
      cleared.push(`${n} (${n.toString(2)}) -> ${next} (${next.toString(2)})`);
      steps.push({ type: "step", state: { num: next, count, cleared: [...cleared] }, message: `Cleared lowest set bit: ${n} & ${n - 1} = ${next} (count=${count})` });
      n = next;
    }
    return steps;
  }

  if (id === "binaryLifting") {
    return [
      { type: "lift", state: { ...state, activeNodes: [5, 3] }, message: "Node 5 (depth 3) jumped 2^0=1 step to node 3 (depth 2) — equalized depth with node 4." },
      { type: "jump", state: { ...state, activeNodes: [3, 4] }, message: "Checking 2^0 jumps from nodes 3 and 4: up[3][0]=1 === up[4][0]=1." },
      { type: "found", state: { ...state, activeNodes: [1] }, message: "Lowest Common Ancestor LCA(5, 4) = node 1 in O(log n)!" },
    ];
  }

  if (id === "mosAlgorithm") {
    const arr = state.arr;
    const steps = [];
    for (const q of state.queries) {
      const slice = arr.slice(q.l, q.r + 1);
      const distinct = new Set(slice).size;
      steps.push({
        type: "slide",
        state: { ...state, curRange: [q.l, q.r], distinct },
        message: `Slid Mo's window to [${q.l}..${q.r}] -> distinct values = ${distinct}`,
      });
    }
    return steps;
  }

  return [];
}
