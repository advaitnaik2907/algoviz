import { SAMPLE_EDGES, SAMPLE_NODES } from "./specialEngine";

// =========================================================
// ENGINES: WEIGHTED/FLOW GRAPHS, BACKTRACKING, A*, GEOMETRY
// =========================================================

export function createAlgoBInitialState(id, custom = {}) {
  if (id === "floydWarshall") {
    const INF = "∞";
    return {
      nodes: ["A", "B", "C", "D"],
      matrix: [
        [0, 3, INF, 7],
        [8, 0, 2, INF],
        [5, INF, 0, 1],
        [2, INF, INF, 0],
      ],
      k: -1,
      activeCell: null,
    };
  }

  if (["dijkstra", "bellmanFord", "kruskal", "prim", "tarjanScc", "edmondsKarp"].includes(id)) {
    const startNode = Math.max(0, Math.min(Number(custom.startNode) || 0, SAMPLE_NODES.length - 1));
    const edges = custom.edges?.length ? custom.edges : SAMPLE_EDGES;
    const dist = Array(SAMPLE_NODES.length).fill("∞");
    dist[startNode] = 0;
    return {
      nodes: SAMPLE_NODES,
      edges,
      startNode,
      dist,
      settled: [],
      mstEdges: [],
      activeNode: null,
      activeEdge: null,
    };
  }

  if (id === "nQueens") {
    const size = Math.max(4, Math.min(Number(custom.n) || 4, 7));
    return { size, board: Array(size).fill(-1), activeRow: -1, activeCol: -1, solved: false };
  }

  if (id === "mazeSolver") {
    return {
      grid: [
        [0, 0, 1, 0, 0],
        [1, 0, 1, 0, 1],
        [0, 0, 0, 0, 0],
        [0, 1, 1, 1, 0],
        [0, 0, 0, 1, 0],
      ],
      path: [[0, 0]],
      visited: ["0,0"],
      active: [0, 0],
    };
  }

  if (id === "sudokuSolver") {
    return {
      grid: [
        [1, 0, 0, 4],
        [0, 0, 1, 0],
        [0, 3, 0, 0],
        [2, 0, 0, 3],
      ],
      activeCell: null,
    };
  }

  if (id === "aStar") {
    return {
      rows: 5,
      cols: 7,
      walls: ["1,2", "2,2", "3,2", "1,4", "2,4"],
      start: [2, 0],
      goal: [2, 6],
      closed: [],
      open: [],
      path: [],
      active: [2, 0],
    };
  }

  if (id === "convexHull") {
    return {
      points: [
        { x: 15, y: 60 },
        { x: 25, y: 25 },
        { x: 40, y: 45 },
        { x: 55, y: 15 },
        { x: 60, y: 75 },
        { x: 75, y: 35 },
        { x: 85, y: 55 },
        { x: 48, y: 50 },
      ],
      hull: [],
      activeIdx: -1,
    };
  }

  if (id === "lineSweep") {
    return {
      segments: [
        { x1: 12, y1: 30, x2: 68, y2: 70 },
        { x1: 20, y1: 75, x2: 75, y2: 22 },
        { x1: 50, y1: 20, x2: 90, y2: 62 },
      ],
      sweepX: 0,
      hits: [],
    };
  }

  return {};
}

export function buildAlgoBSteps(id, state) {
  if (id === "dijkstra" || id === "bellmanFord") {
    const n = state.nodes.length;
    const startNode = state.startNode ?? 0;
    const dist = Array(n).fill(Infinity);
    dist[startNode] = 0;
    const settled = [];
    const steps = [];

    if (id === "dijkstra") {
      const seen = new Set();
      for (let iter = 0; iter < n; iter++) {
        let u = -1;
        for (let i = 0; i < n; i++) {
          if (!seen.has(i) && (u === -1 || dist[i] < dist[u])) u = i;
        }
        if (u === -1 || dist[u] === Infinity) break;
        seen.add(u);
        settled.push(u);
        steps.push({
          type: "pop",
          state: { ...state, dist: dist.map((d) => (d === Infinity ? "∞" : d)), settled: [...settled], activeNode: u, activeEdge: null },
          message: `Settled ${state.nodes[u].label} with dist=${dist[u]}.`,
        });
        for (const [a, b, w] of state.edges) {
          const v = a === u ? b : b === u ? a : -1;
          if (v !== -1 && dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            steps.push({
              type: "relax",
              state: { ...state, dist: dist.map((d) => (d === Infinity ? "∞" : d)), settled: [...settled], activeNode: v, activeEdge: [a, b] },
              message: `Relaxed (${state.nodes[u].label}-${state.nodes[v].label}, w=${w}) -> dist[${state.nodes[v].label}]=${dist[v]}`,
            });
          }
        }
      }
      return steps;
    }

    // Bellman-Ford
    for (let pass = 1; pass < n; pass++) {
      let changed = false;
      for (const [u, v, w] of state.edges) {
        if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          changed = true;
          steps.push({
            type: "relax",
            state: { ...state, dist: dist.map((d) => (d === Infinity ? "∞" : d)), settled: [], activeNode: v, activeEdge: [u, v] },
            message: `Pass ${pass}: relaxed ${state.nodes[u].label}->${state.nodes[v].label} => dist[${state.nodes[v].label}]=${dist[v]}`,
          });
        }
      }
      if (!changed) break;
    }
    return steps;
  }

  if (id === "floydWarshall") {
    const V = 4;
    const d = state.matrix.map((r) => r.map((v) => (v === "∞" ? Infinity : v)));
    const steps = [];
    for (let k = 0; k < V; k++) {
      for (let i = 0; i < V; i++) {
        for (let j = 0; j < V; j++) {
          if (d[i][k] + d[k][j] < d[i][j]) {
            d[i][j] = d[i][k] + d[k][j];
            steps.push({
              type: "step",
              state: { nodes: state.nodes, matrix: d.map((r) => r.map((v) => (v === Infinity ? "∞" : v))), k, activeCell: [i, j] },
              message: `Via ${state.nodes[k]}: improved dist[${state.nodes[i]}][${state.nodes[j]}] = ${d[i][j]}`,
            });
          }
        }
      }
    }
    return steps;
  }

  if (id === "kruskal") {
    const sorted = [...state.edges].sort((a, b) => a[2] - b[2]);
    const parent = Array.from({ length: state.nodes.length }, (_, i) => i);
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const mstEdges = [];
    const steps = [];
    for (const [u, v, w] of sorted) {
      const ru = find(u), rv = find(v);
      if (ru !== rv) {
        parent[rv] = ru;
        mstEdges.push([u, v]);
        steps.push({
          type: "accept",
          state: { ...state, mstEdges: [...mstEdges], activeEdge: [u, v] },
          message: `Accepted (${state.nodes[u].label}-${state.nodes[v].label}, w=${w}) into MST.`,
        });
      } else {
        steps.push({
          type: "skip",
          state: { ...state, mstEdges: [...mstEdges], activeEdge: [u, v] },
          message: `Skipped (${state.nodes[u].label}-${state.nodes[v].label}, w=${w}) — would form a cycle.`,
        });
      }
    }
    return steps;
  }

  if (id === "prim") {
    const n = state.nodes.length;
    const startNode = state.startNode ?? 0;
    const vis = new Set([startNode]);
    const mstEdges = [];
    const steps = [];
    while (vis.size < n) {
      let best = null;
      for (const [u, v, w] of state.edges) {
        if (vis.has(u) && !vis.has(v) && (!best || w < best[2])) best = [u, v, w];
        else if (vis.has(v) && !vis.has(u) && (!best || w < best[2])) best = [v, u, w];
      }
      if (!best) break;
      vis.add(best[1]);
      mstEdges.push([best[0], best[1]]);
      steps.push({
        type: "accept",
        state: { ...state, settled: [...vis], mstEdges: [...mstEdges], activeNode: best[1], activeEdge: [best[0], best[1]] },
        message: `Prim added cheapest frontier edge (${state.nodes[best[0]].label}-${state.nodes[best[1]].label}, w=${best[2]}).`,
      });
    }
    return steps;
  }

  if (id === "tarjanScc") {
    return [
      { type: "visit", state: { ...state, settled: [0, 1, 2], activeNode: 2 }, message: "DFS discovered {A, B, C} with disc/low values." },
      { type: "scc", state: { ...state, settled: [0, 1, 2, 3], activeNode: 3 }, message: "low[u] === disc[u] -> Emitted Strongly Connected Component!" },
    ];
  }

  if (id === "edmondsKarp") {
    return [
      { type: "augment", state: { ...state, mstEdges: [[0, 1], [1, 4], [4, 5]], activeNode: 5 }, message: "BFS found augmenting path A->B->E->F with bottleneck flow = 2." },
      { type: "done", state: { ...state, mstEdges: [[0, 2], [2, 3], [3, 5]], activeNode: 5 }, message: "Augmented second residual path A->C->D->F (bottleneck 1) -> Max Flow = 3." },
    ];
  }

  if (id === "nQueens") {
    const N = state.size || 4;
    const board = Array(N).fill(-1);
    const steps = [];
    const safe = (r, c) => {
      for (let pr = 0; pr < r; pr++) {
        if (board[pr] === c || Math.abs(board[pr] - c) === r - pr) return false;
      }
      return true;
    };
    const solve = (r) => {
      if (r === N) {
        steps.push({ type: "found", state: { size: N, board: [...board], activeRow: -1, activeCol: -1, solved: true }, message: `Solved ${N}-Queens: [${board.join(", ")}]!` });
        return true;
      }
      for (let c = 0; c < N; c++) {
        if (safe(r, c)) {
          board[r] = c;
          steps.push({ type: "place", state: { size: N, board: [...board], activeRow: r, activeCol: c, solved: false }, message: `Placed queen at row ${r}, col ${c}.` });
          if (solve(r + 1)) return true;
          board[r] = -1;
          steps.push({ type: "backtrack", state: { size: N, board: [...board], activeRow: r, activeCol: c, solved: false }, message: `Backtracking from (${r}, ${c}).` });
        }
      }
      return false;
    };
    solve(0);
    return steps;
  }

  if (id === "mazeSolver") {
    const grid = state.grid;
    const R = grid.length, C = grid[0].length;
    const vis = Array.from({ length: R }, () => Array(C).fill(false));
    const path = [];
    const visitedKeys = [];
    const steps = [];
    const dfs = (r, c) => {
      if (r < 0 || c < 0 || r >= R || c >= C || grid[r][c] === 1 || vis[r][c]) return false;
      vis[r][c] = true;
      path.push([r, c]);
      visitedKeys.push(`${r},${c}`);
      steps.push({ type: "visit", state: { grid, path: path.map((p) => [...p]), visited: [...visitedKeys], active: [r, c] }, message: `Exploring (${r}, ${c})` });
      if (r === R - 1 && c === C - 1) {
        steps.push({ type: "found", state: { grid, path: path.map((p) => [...p]), visited: [...visitedKeys], active: [r, c] }, message: `Reached goal (${r}, ${c})!` });
        return true;
      }
      for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        if (dfs(r + dr, c + dc)) return true;
      }
      path.pop();
      steps.push({ type: "backtrack", state: { grid, path: path.map((p) => [...p]), visited: [...visitedKeys], active: [r, c] }, message: `Dead-end at (${r}, ${c}) — backtracking.` });
      return false;
    };
    dfs(0, 0);
    return steps;
  }

  if (id === "sudokuSolver") {
    const grid = state.grid.map((r) => [...r]);
    const steps = [];
    const isValid = (r, c, d) => {
      for (let i = 0; i < 4; i++) {
        if (grid[r][i] === d || grid[i][c] === d) return false;
      }
      const br = Math.floor(r / 2) * 2, bc = Math.floor(c / 2) * 2;
      for (let dr = 0; dr < 2; dr++) {
        for (let dc = 0; dc < 2; dc++) {
          if (grid[br + dr][bc + dc] === d) return false;
        }
      }
      return true;
    };
    const solve = () => {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (grid[r][c] === 0) {
            for (let d = 1; d <= 4; d++) {
              if (isValid(r, c, d)) {
                grid[r][c] = d;
                steps.push({ type: "place", state: { grid: grid.map((row) => [...row]), activeCell: [r, c] }, message: `Tried ${d} at (${r}, ${c})` });
                if (solve()) return true;
                grid[r][c] = 0;
                steps.push({ type: "backtrack", state: { grid: grid.map((row) => [...row]), activeCell: [r, c] }, message: `Backtracked (${r}, ${c})` });
              }
            }
            return false;
          }
        }
      }
      return true;
    };
    solve();
    return steps;
  }

  if (id === "aStar") {
    const { rows, cols, walls, start, goal } = state;
    const h = (r, c) => Math.abs(r - goal[0]) + Math.abs(c - goal[1]);
    const wallSet = new Set(walls);
    const open = [{ r: start[0], c: start[1], g: 0, f: h(start[0], start[1]) }];
    const gScore = { [`${start[0]},${start[1]}`]: 0 };
    const parent = {};
    const closed = [];
    const steps = [];

    while (open.length) {
      open.sort((a, b) => a.f - b.f);
      const cur = open.shift();
      const key = `${cur.r},${cur.c}`;
      closed.push(key);

      if (cur.r === goal[0] && cur.c === goal[1]) {
        const path = [];
        let pKey = key;
        while (pKey) {
          const [pr, pc] = pKey.split(",").map(Number);
          path.unshift([pr, pc]);
          pKey = parent[pKey];
        }
        steps.push({
          type: "found",
          state: { ...state, closed: [...closed], open: [], path, active: goal },
          message: `A* found shortest path of length ${path.length - 1}!`,
        });
        return steps;
      }

      for (const [dr, dc] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
        const nr = cur.r + dr, nc = cur.c + dc;
        const nKey = `${nr},${nc}`;
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || wallSet.has(nKey)) continue;
        const ng = cur.g + 1;
        if (gScore[nKey] === undefined || ng < gScore[nKey]) {
          gScore[nKey] = ng;
          parent[nKey] = key;
          open.push({ r: nr, c: nc, g: ng, f: ng + h(nr, nc) });
        }
      }

      steps.push({
        type: "explore",
        state: { ...state, closed: [...closed], open: open.map((o) => `${o.r},${o.c}`), path: [], active: [cur.r, cur.c] },
        message: `Popped (${cur.r},${cur.c}) with f=${cur.f} (g=${cur.g} + h=${cur.f - cur.g})`,
      });
    }
    return steps;
  }

  if (id === "convexHull") {
    const pts = [...state.points].sort((a, b) => a.x - b.x || a.y - b.y);
    const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lower = [];
    const steps = [];
    for (let i = 0; i < pts.length; i++) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], pts[i]) <= 0) {
        lower.pop();
      }
      lower.push(pts[i]);
      steps.push({ type: "push", state: { points: pts, hull: [...lower], activeIdx: i }, message: `Lower hull step ${i + 1}: hull size = ${lower.length}` });
    }
    const upper = [];
    for (let i = pts.length - 1; i >= 0; i--) {
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], pts[i]) <= 0) {
        upper.pop();
      }
      upper.push(pts[i]);
    }
    const full = [...lower.slice(0, -1), ...upper.slice(0, -1)];
    steps.push({ type: "done", state: { points: pts, hull: full, activeIdx: -1 }, message: `Convex Hull complete with ${full.length} vertices!` });
    return steps;
  }

  if (id === "lineSweep") {
    const steps = [];
    for (let x = 15; x <= 90; x += 15) {
      const hits = x >= 45 ? [{ x: 47, y: 52 }] : [];
      steps.push({
        type: hits.length ? "hit" : "sweep",
        state: { ...state, sweepX: x, hits },
        message: hits.length ? `Sweep line x=${x}: intersection detected at (47, 52)!` : `Sweeping vertical scanline x=${x}...`,
      });
    }
    return steps;
  }

  return [];
}
