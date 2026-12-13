// =========================================================
// GRAPH, DSU, SPATIAL, SUFFIX & PROBABILISTIC ENGINES
// =========================================================

export const SAMPLE_NODES = [
  { id: 0, label: "A", x: 90, y: 65 },
  { id: 1, label: "B", x: 240, y: 50 },
  { id: 2, label: "C", x: 90, y: 185 },
  { id: 3, label: "D", x: 240, y: 185 },
  { id: 4, label: "E", x: 390, y: 120 },
  { id: 5, label: "F", x: 390, y: 225 },
];

export const SAMPLE_EDGES = [
  [0, 1, 4],
  [0, 2, 2],
  [1, 3, 5],
  [2, 3, 1],
  [1, 4, 3],
  [3, 5, 6],
  [4, 5, 2],
];

export function createGraphInitialState(topicId) {
  if (topicId === "dsu") {
    return {
      nodes: SAMPLE_NODES.map((n, i) => ({ ...n, x: 75 + (i % 3) * 140, y: i < 3 ? 85 : 195 })),
      parent: [0, 1, 2, 3, 4, 5],
      rank: [0, 0, 0, 0, 0, 0],
      active: [],
    };
  }
  if (topicId === "treeDecomposition") {
    return {
      nodes: [
        { id: 0, label: "0", x: 240, y: 35 },
        { id: 1, label: "1", x: 140, y: 105 },
        { id: 2, label: "2", x: 340, y: 105 },
        { id: 3, label: "3", x: 85, y: 185 },
        { id: 4, label: "4", x: 185, y: 185 },
        { id: 5, label: "5", x: 340, y: 185 },
        { id: 6, label: "6", x: 85, y: 255 },
      ],
      edges: [
        [0, 1, "heavy"],
        [0, 2, "light"],
        [1, 3, "heavy"],
        [1, 4, "light"],
        [2, 5, "heavy"],
        [3, 6, "heavy"],
      ],
      centroid: 1,
      active: [],
    };
  }
  if (topicId === "dynamicTrees") {
    return {
      nodes: [
        { id: 0, label: "0", x: 230, y: 40 },
        { id: 1, label: "1", x: 130, y: 120 },
        { id: 2, label: "2", x: 330, y: 120 },
        { id: 3, label: "3", x: 80, y: 210 },
        { id: 4, label: "4", x: 180, y: 210 },
        { id: 5, label: "5", x: 330, y: 210 },
      ],
      edges: [
        [0, 1, "light"],
        [0, 2, "heavy"],
        [1, 3, "light"],
        [1, 4, "light"],
        [2, 5, "heavy"],
      ],
      tour: [0, 1, 3, 4, 2, 5],
      active: [],
    };
  }
  return {
    nodes: SAMPLE_NODES,
    edges: SAMPLE_EDGES,
    directed: topicId === "graphTraversals",
    visited: [],
    activeNode: null,
    queueOrStack: [],
  };
}

export function buildGraphSteps(topicId, state, op, arg1 = 0, arg2 = 1) {
  if (topicId === "graphRepresentations") {
    if (op === "toggleDirected") {
      return [
        {
          type: "done",
          state: { ...state, directed: !state.directed },
          message: `Switched to ${!state.directed ? "Directed" : "Undirected"} graph representation.`,
        },
      ];
    }
    const u = Math.max(0, Math.min(arg1, state.nodes.length - 1));
    const v = Math.max(0, Math.min(arg2, state.nodes.length - 1));
    if (u === v) return [];
    const exists = state.edges.some(([a, b]) => a === u && b === v);
    const nextEdges = exists ? state.edges : [...state.edges, [u, v, Math.floor(Math.random() * 8) + 1]];
    return [
      {
        type: "addEdge",
        state: { ...state, edges: nextEdges },
        message: exists
          ? `Edge ${state.nodes[u].label} -> ${state.nodes[v].label} already exists.`
          : `Added edge ${state.nodes[u].label} -> ${state.nodes[v].label}; updated List, Matrix & Edge List.`,
      },
    ];
  }

  if (topicId === "graphTraversals") {
    const n = state.nodes.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of state.edges) {
      adj[u].push(v);
      if (!state.directed) adj[v].push(u);
    }

    if (op === "topo") {
      const indeg = Array(n).fill(0);
      for (const [, v] of state.edges) indeg[v]++;
      const q = [];
      for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
      const visited = [];
      const steps = [];
      while (q.length) {
        const u = q.shift();
        visited.push(u);
        steps.push({
          type: "visit",
          state: { ...state, visited: [...visited], activeNode: u, queueOrStack: [...q] },
          message: `Kahn's Topo Sort: emitted ${state.nodes[u].label} (in-degree 0).`,
        });
        for (const v of adj[u]) {
          indeg[v]--;
          if (indeg[v] === 0) q.push(v);
        }
      }
      return steps;
    }

    if (op === "dfs") {
      const visited = [];
      const seen = new Set();
      const steps = [];
      const dfs = (u) => {
        seen.add(u);
        visited.push(u);
        steps.push({
          type: "visit",
          state: { ...state, visited: [...visited], activeNode: u, queueOrStack: [...visited] },
          message: `DFS visited ${state.nodes[u].label} -> [${visited.map((i) => state.nodes[i].label).join(", ")}]`,
        });
        for (const v of adj[u]) {
          if (!seen.has(v)) dfs(v);
        }
      };
      dfs(Math.max(0, Math.min(arg1, n - 1)));
      return steps;
    }

    // BFS
    const start = Math.max(0, Math.min(arg1, n - 1));
    const seen = new Set([start]);
    const q = [start];
    const visited = [];
    const steps = [];
    while (q.length) {
      const u = q.shift();
      visited.push(u);
      for (const v of adj[u]) {
        if (!seen.has(v)) {
          seen.add(v);
          q.push(v);
        }
      }
      steps.push({
        type: "visit",
        state: { ...state, visited: [...visited], activeNode: u, queueOrStack: [...q] },
        message: `BFS dequeued ${state.nodes[u].label} | Queue: [${q.map((i) => state.nodes[i].label).join(", ")}]`,
      });
    }
    return steps;
  }

  if (topicId === "dsu") {
    const parent = [...state.parent];
    const rank = [...state.rank];
    const findRoot = (x) => {
      if (parent[x] !== x) parent[x] = findRoot(parent[x]);
      return parent[x];
    };
    if (op === "find") {
      const x = Math.max(0, Math.min(arg1, parent.length - 1));
      const root = findRoot(x);
      return [
        {
          type: "find",
          state: { ...state, parent, rank, active: [x, root] },
          message: `find(${state.nodes[x].label}) = ${state.nodes[root].label} (path compressed!).`,
        },
      ];
    }
    const a = Math.max(0, Math.min(arg1, parent.length - 1));
    const b = Math.max(0, Math.min(arg2, parent.length - 1));
    let ra = findRoot(a);
    let rb = findRoot(b);
    if (ra === rb) {
      return [
        {
          type: "done",
          state: { ...state, parent, rank, active: [a, b] },
          message: `${state.nodes[a].label} and ${state.nodes[b].label} are already in set ${state.nodes[ra].label}.`,
        },
      ];
    }
    if (rank[ra] < rank[rb]) [ra, rb] = [rb, ra];
    parent[rb] = ra;
    if (rank[ra] === rank[rb]) rank[ra]++;
    return [
      {
        type: "union",
        state: { ...state, parent, rank, active: [ra, rb] },
        message: `Union(${state.nodes[a].label}, ${state.nodes[b].label}) -> attached ${state.nodes[rb].label} under ${state.nodes[ra].label}.`,
      },
    ];
  }

  if (topicId === "treeDecomposition") {
    if (op === "centroid") {
      return [
        {
          type: "done",
          state: { ...state, active: [state.centroid] },
          message: `Tree Centroid is node ${state.centroid} (all remaining components <= n/2 = 3 nodes).`,
        },
      ];
    }
    return [
      {
        type: "heavy",
        state: { ...state, active: [0, 1, 3, 6] },
        message: "Heavy chain [0 -> 1 -> 3 -> 6] mapped to contiguous Segment Tree indices.",
      },
    ];
  }

  if (topicId === "dynamicTrees") {
    return [
      {
        type: "enter",
        state: { ...state, active: [0, 2, 5] },
        message: `Euler Tour: [${state.tour.join(", ")}] | Preferred path highlighted: 0 -> 2 -> 5.`,
      },
    ];
  }

  return [];
}

// ---------- SPECIAL VISUALIZERS (Suffix, Spatial, Bloom, Sketches, Consistent Hash) ----------
export function simpleHash(str, mod, seed = 1) {
  let h = seed * 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % mod;
}

export function createSpecialInitialState(topicId) {
  switch (topicId) {
    case "suffixArray":
      return buildSuffixData("banana$", "");
    case "quadtree":
      return {
        points: [
          { x: 25, y: 30 },
          { x: 35, y: 20 },
          { x: 75, y: 25 },
          { x: 70, y: 75 },
          { x: 20, y: 80 },
        ],
        highlight: null,
      };
    case "kdTree":
      return {
        points: [
          { x: 50, y: 50, axis: 0 },
          { x: 25, y: 70, axis: 1 },
          { x: 75, y: 35, axis: 1 },
          { x: 15, y: 25, axis: 0 },
        ],
        query: { x: 22, y: 65 },
        nearestIdx: 1,
      };
    case "rTree":
      return {
        boxes: [
          { id: "A", x: 12, y: 15, w: 22, h: 20, group: 1 },
          { id: "B", x: 26, y: 28, w: 18, h: 16, group: 1 },
          { id: "C", x: 62, y: 55, w: 24, h: 20, group: 2 },
          { id: "D", x: 72, y: 68, w: 18, h: 18, group: 2 },
        ],
        queryBox: { x: 18, y: 20, w: 24, h: 24 },
        hits: ["A", "B"],
      };
    case "bloomFilter":
      return {
        bits: Array(16).fill(0),
        items: [],
        highlightedBits: [],
      };
    case "sketchAndHll":
      return {
        cms: Array.from({ length: 3 }, () => Array(8).fill(0)),
        hll: Array(8).fill(0),
        exactSet: [],
        highlighted: [],
      };
    case "consistentHashing":
      return {
        servers: [
          { name: "S1", deg: 40 },
          { name: "S2", deg: 160 },
          { name: "S3", deg: 280 },
        ],
        keys: [
          { name: "user:1", deg: 85, owner: "S2" },
          { name: "order:9", deg: 210, owner: "S3" },
          { name: "auth:4", deg: 320, owner: "S1" },
        ],
      };
    default:
      return {};
  }
}

export function buildSuffixData(text, pattern) {
  const s = text || "banana$";
  const suffixes = Array.from({ length: s.length }, (_, i) => ({
    idx: i,
    suffix: s.slice(i),
  })).sort((a, b) => (a.suffix < b.suffix ? -1 : a.suffix > b.suffix ? 1 : 0));

  const lcp = suffixes.map((item, i) => {
    if (i === 0) return 0;
    const a = suffixes[i - 1].suffix;
    const b = item.suffix;
    let k = 0;
    while (k < a.length && k < b.length && a[k] === b[k]) k++;
    return k;
  });

  const matchedRows = pattern
    ? suffixes
        .map((item, row) => (item.suffix.startsWith(pattern) ? row : -1))
        .filter((r) => r >= 0)
    : [];

  return { text: s, pattern, suffixes, lcp, matchedRows };
}

export function routeRingKey(servers, deg) {
  const sorted = [...servers].sort((a, b) => a.deg - b.deg);
  for (const s of sorted) {
    if (s.deg >= deg) return s.name;
  }
  return sorted[0]?.name || "—";
}
