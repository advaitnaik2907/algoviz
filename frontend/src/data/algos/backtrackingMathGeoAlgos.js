export const backtrackingMathGeoAlgos = {
  nQueens: {
    id: "nQueens",
    name: "N-Queens Backtracking",
    category: "Recursion & Backtracking",
    renderer: "backtrackingViz",
    quizSlug: "backtracking",
    timeComplexity: "O(N!)",
    spaceComplexity: "O(N)",
    description:
      "Places N queens on an N×N chessboard row-by-row, pruning diagonal/column conflicts and backtracking.",
    overview:
      "N-Queens tries placing one queen per row while tracking occupied columns and both diagonals (r - c and r + c). Whenever a row has no valid column, it backtracks cleanly.",
    howItWorks: [
      "Recurse row by row from row 0 to N - 1.",
      "Try each column c; skip immediately if col[c], diag1[r-c], or diag2[r+c] is occupied.",
      "Place queen, recurse to row + 1, and undo placement on backtrack.",
    ],
    example: {
      input: "N = 4 chessboard",
      output: "Solution cols = [1, 3, 0, 2]",
    },
    keyPoints: [
      "Classic pruning + backtracking pattern.",
      "Bitmask optimization checks all conflicts in O(1).",
    ],
    fileName: "NQueens.js",
    codeLines: [
      "function solve(r) {",
      "  if (r === N) return true;",
      "  for (let c = 0; c < N; c++) {",
      "    if (safe(r, c)) {",
      "      board[r] = c; if (solve(r + 1)) return true;",
      "      board[r] = -1; // backtrack",
      "    }",
      "  }",
      "  return false;",
      "}",
    ],
    activeLines: { try: 4, place: 5, backtrack: 6, found: 2 },
  },

  mazeSolver: {
    id: "mazeSolver",
    name: "Rat in a Maze (Grid Backtracking)",
    category: "Recursion & Backtracking",
    renderer: "backtrackingViz",
    quizSlug: "backtracking",
    timeComplexity: "O(4^(R·C))",
    spaceComplexity: "O(R · C)",
    description:
      "Explores open cells recursively from (0,0) to goal, marking dead-ends and backtracking.",
    overview:
      "Grid Backtracking explores 4-directional neighbors, marks visited cells to avoid cycles, and unmarks dead-end cells while retreating.",
    howItWorks: [
      "Check bounds, walls, and visited status.",
      "Mark cell as active path; stop immediately if goal is reached.",
      "Try Down, Right, Up, Left; unmark path if all directions fail.",
    ],
    example: {
      input: "5x5 maze with walls",
      output: "Valid path traced from (0,0) to (4,4)",
    },
    keyPoints: [
      "Demonstrates recursion stack & dead-end retreat visually.",
      "Foundation for Word Search and Island DFS.",
    ],
    fileName: "MazeSolver.js",
    codeLines: [
      "function dfsMaze(r, c) {",
      "  if (outOfBounds(r, c) || wall[r][c] || vis[r][c]) return false;",
      "  path.push([r, c]); vis[r][c] = true;",
      "  if (r === R - 1 && c === C - 1) return true;",
      "  for (const [dr, dc] of dirs) if (dfsMaze(r + dr, c + dc)) return true;",
      "  path.pop(); return false;",
      "}",
    ],
    activeLines: { visit: 3, backtrack: 6, found: 4 },
  },

  sudokuSolver: {
    id: "sudokuSolver",
    name: "Sudoku Solver (4×4 Backtracking)",
    category: "Recursion & Backtracking",
    renderer: "backtrackingViz",
    quizSlug: "backtracking",
    timeComplexity: "O(9^m) (4^m on 4x4)",
    spaceComplexity: "O(m)",
    description:
      "Fills empty cells by trying valid digits constrained by row, column, and sub-box rules.",
    overview:
      "Sudoku Solver locates the next empty cell, tests candidate digits not present in its row, column, or box, and recurses — resetting the cell on dead-end.",
    howItWorks: [
      "Find next empty cell (value 0).",
      "Try digits 1..4 satisfying row, col, and 2x2 box uniqueness.",
      "Recurse; if stuck, reset cell to 0 and try next digit.",
    ],
    example: {
      input: "Partial 4x4 Sudoku grid",
      output: "Unique valid solution filled",
    },
    keyPoints: [
      "Constraint satisfaction via recursive backtracking.",
      "Minimum Remaining Values heuristic speeds up real solvers.",
    ],
    fileName: "SudokuSolver.js",
    codeLines: [
      "function solveSudoku(grid) {",
      "  const cell = findEmpty(grid); if (!cell) return true;",
      "  for (let d = 1; d <= 4; d++) {",
      "    if (isValid(grid, cell, d)) {",
      "      grid[cell.r][cell.c] = d; if (solveSudoku(grid)) return true;",
      "      grid[cell.r][cell.c] = 0;",
      "    }",
      "  }",
      "  return false;",
      "}",
    ],
    activeLines: { place: 5, backtrack: 6, found: 2 },
  },

  aStar: {
    id: "aStar",
    name: "A* Pathfinding (Heuristic Search)",
    category: "Randomized & AI Search",
    renderer: "backtrackingViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O(E log V) guided by heuristic h(n)",
    spaceComplexity: "O(V)",
    description:
      "Optimal grid pathfinding minimizing f(n) = g(n) + h(n) (actual cost + Manhattan distance).",
    overview:
      "A* improves on Dijkstra by adding an admissible heuristic h(n) estimating distance to the goal, steering exploration directly toward the target while guaranteeing shortest paths.",
    howItWorks: [
      "Score each cell with f = g + h where g = steps from start and h = |r - goalR| + |c - goalC|.",
      "Always pop the lowest-f cell from the open priority queue.",
      "Relax neighbor cells and reconstruct the shortest path once goal is popped.",
    ],
    example: {
      input: "5x7 grid with obstacle wall",
      output: "Finds shortest path exploring far fewer cells than BFS",
    },
    keyPoints: [
      "Optimal whenever h(n) is admissible (never overestimates).",
      "When h(n) = 0, A* reduces identically to Dijkstra's algorithm.",
    ],
    fileName: "AStar.js",
    codeLines: [
      "while (open.length) {",
      "  const cur = popLowestF(open);",
      "  if (cur === goal) return reconstructPath(cur);",
      "  for (const nxt of neighbors(cur)) {",
      "    const g = cur.g + 1, f = g + manhattan(nxt, goal);",
      "    if (g < nxt.g) updateOpen(nxt, g, f);",
      "  }",
      "}",
    ],
    activeLines: { pop: 2, explore: 6, found: 3 },
  },

  binaryLifting: {
    id: "binaryLifting",
    name: "Binary Lifting (O(log n) LCA)",
    category: "Tree & Range Algorithms",
    renderer: "algoSpecialViz",
    quizSlug: "trees",
    timeComplexity: "Preprocess: O(n log n), LCA Query: O(log n)",
    spaceComplexity: "O(n log n)",
    description:
      "Precomputes 2^k-th ancestors up[u][k] to jump up trees and answer LCA queries in O(log n).",
    overview:
      "Instead of stepping one parent at a time in O(n), Binary Lifting jumps in powers of 2 (1, 2, 4, 8...) to equalize depths and locate the Lowest Common Ancestor.",
    howItWorks: [
      "Precompute up[u][k] = up[up[u][k-1]][k-1] for k = 1..logN.",
      "Lift the deeper node u by powers of 2 until depth[u] === depth[v].",
      "Jump u and v together from highest k down while up[u][k] !== up[v][k]; return up[u][0].",
    ],
    example: {
      input: "7-node tree, query LCA(5, 6)",
      output: "Jumps equalize depth -> LCA = node 1",
    },
    keyPoints: [
      "Also computes k-th ancestor and path max/sum in O(log n).",
      "Core tool for tree path queries without Heavy-Light Decomposition.",
    ],
    fileName: "BinaryLifting.js",
    codeLines: [
      "for (let k = LOG; k >= 0; k--) {",
      "  if (depth[u] - (1 << k) >= depth[v]) u = up[u][k];",
      "}",
      "if (u === v) return u;",
      "for (let k = LOG; k >= 0; k--) {",
      "  if (up[u][k] !== up[v][k]) { u = up[u][k]; v = up[v][k]; }",
      "}",
      "return up[u][0];",
    ],
    activeLines: { lift: 2, jump: 6, found: 8 },
  },

  mosAlgorithm: {
    id: "mosAlgorithm",
    name: "Mo's Algorithm (Offline Range Queries)",
    category: "Tree & Range Algorithms",
    renderer: "algoSpecialViz",
    quizSlug: "range-queries",
    timeComplexity: "O((N + Q) · √N)",
    spaceComplexity: "O(N + Q)",
    description:
      "Reorders offline [L, R] queries by √N blocks so a sliding [curL, curR] window answers distinct-count queries fast.",
    overview:
      "Mo's Algorithm sorts queries by (Math.floor(L / B), R) and slides current boundaries [curL, curR] using O(1) add/remove transitions, keeping total pointer movement O((N + Q)√N).",
    howItWorks: [
      "Sort queries by block(L) = floor(L / sqrt(N)), then R.",
      "Maintain [curL, curR] and frequency counts / distinct total.",
      "Expand or shrink curL and curR to match each sorted query [L, R].",
    ],
    example: {
      input: "arr=[1,2,1,3,2,1,4], queries [[0,3],[1,5],[2,6]]",
      output: "Sorted by block -> answered in minimal pointer moves",
    },
    keyPoints: [
      "Requires all queries to be known offline (no interleaving updates unless 3D Mo's).",
      "Excels at distinct-element counts and frequency-squared queries.",
    ],
    fileName: "MosAlgorithm.js",
    codeLines: [
      "queries.sort((a, b) => Math.floor(a.l / B) - Math.floor(b.l / B) || a.r - b.r);",
      "for (const q of queries) {",
      "  while (curL > q.l) add(--curL); while (curR < q.r) add(++curR);",
      "  while (curL < q.l) remove(curL++); while (curR > q.r) remove(curR--);",
      "  ans[q.id] = distinct;",
      "}",
    ],
    activeLines: { sort: 1, slide: 3, done: 5 },
  },

  sieve: {
    id: "sieve",
    name: "Sieve of Eratosthenes",
    category: "Math, Number Theory & Bits",
    renderer: "mathAlgoViz",
    quizSlug: "math-geometry",
    timeComplexity: "O(n log log n)",
    spaceComplexity: "O(n)",
    description:
      "Finds all prime numbers up to N by iteratively marking multiples of each discovered prime starting from p².",
    overview:
      "Starting from p = 2, whenever p is unmarked it is prime, and all multiples p², p² + p, ... <= N are marked composite.",
    howItWorks: [
      "Mark all numbers 2..N as candidate primes.",
      "For p = 2..sqrt(N), if p is still prime, cross out multiples starting at p * p.",
      "Remaining unmarked numbers are all primes <= N.",
    ],
    example: {
      input: "N = 30",
      output: "Primes: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]",
    },
    keyPoints: [
      "Almost linear O(n log log n) time.",
      "Segmented Sieve extends it to ranges [L, R] up to 10^12.",
    ],
    fileName: "Sieve.js",
    codeLines: [
      "const isPrime = Array(n + 1).fill(true);",
      "for (let p = 2; p * p <= n; p++) {",
      "  if (isPrime[p]) {",
      "    for (let m = p * p; m <= n; m += p) isPrime[m] = false;",
      "  }",
      "}",
    ],
    activeLines: { prime: 3, mark: 4 },
  },

  euclideanGcd: {
    id: "euclideanGcd",
    name: "Euclidean GCD & Modular Exponentiation",
    category: "Math, Number Theory & Bits",
    renderer: "mathAlgoViz",
    quizSlug: "math-geometry",
    timeComplexity: "O(log(min(a, b))) / O(log exp)",
    spaceComplexity: "O(1)",
    description:
      "Fastest GCD via repeated remainder reduction (gcd(a, b) = gcd(b, a % b)) and O(log e) binary exponentiation.",
    overview:
      "Euclidean GCD halves the larger operand in at most two steps. Binary Exponentiation squares the base and multiplies only on set bits of the exponent.",
    howItWorks: [
      "GCD: while b !== 0, replace (a, b) with (b, a % b).",
      "ModPow: if exp is odd, res = (res * base) % mod; square base and halve exp.",
    ],
    example: {
      input: "gcd(252, 105) | powMod(3, 13, 100)",
      output: "gcd = 21 | 3^13 % 100 = 23",
    },
    keyPoints: [
      "Extended Euclidean finds Bezout coefficients x, y where ax + by = gcd(a, b).",
      "Essential in RSA cryptography and combinatorics.",
    ],
    fileName: "EuclideanMath.js",
    codeLines: [
      "function gcd(a, b) {",
      "  while (b !== 0) { [a, b] = [b, a % b]; }",
      "  return a;",
      "}",
      "function modPow(base, exp, mod) {",
      "  let res = 1;",
      "  while (exp > 0) { if (exp & 1) res = (res * base) % mod; base = (base * base) % mod; exp >>= 1; }",
      "  return res;",
      "}",
    ],
    activeLines: { step: 2, pow: 7, done: 3 },
  },

  bitManipulation: {
    id: "bitManipulation",
    name: "Bit Manipulation (Kernighan & XOR)",
    category: "Math, Number Theory & Bits",
    renderer: "mathAlgoViz",
    quizSlug: "math-geometry",
    timeComplexity: "O(set bits) / O(1)",
    spaceComplexity: "O(1)",
    description:
      "Counts set bits with n & (n - 1), isolates lowest set bit with n & -n, and finds unique numbers via XOR.",
    overview:
      "Brian Kernighan's trick clears the lowest set bit in one step (n &= n - 1), looping only as many times as there are 1-bits.",
    howItWorks: [
      "n & (n - 1) flips the rightmost 1-bit to 0.",
      "n & -n isolates the rightmost 1-bit (used in Fenwick Trees).",
      "XOR cancels duplicate pairs: a ^ a = 0 and a ^ 0 = a.",
    ],
    example: {
      input: "n = 42 (101010 in binary)",
      output: "3 iterations of n & (n - 1) -> popcount = 3",
    },
    keyPoints: [
      "Executes in single-cycle hardware ALU instructions.",
      "Powers Bitmask DP, Bloom Filters, and Fenwick Trees.",
    ],
    fileName: "BitTricks.js",
    codeLines: [
      "function popcount(n) {",
      "  let count = 0;",
      "  while (n > 0) { n &= (n - 1); count++; }",
      "  return count;",
      "}",
    ],
    activeLines: { step: 3, done: 4 },
  },

  convexHull: {
    id: "convexHull",
    name: "Convex Hull (Graham Scan / Monotone Chain)",
    category: "Computational Geometry",
    renderer: "geometryViz",
    quizSlug: "math-geometry",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    description:
      "Computes the smallest convex polygon enclosing all 2D points using cross-product turn tests.",
    overview:
      "Andrew's Monotone Chain sorts points by (x, y) and builds lower and upper hulls while popping points that make a clockwise (non-left) turn.",
    howItWorks: [
      "Sort points lexicographically by (x, y).",
      "Build lower hull: while cross(prev2, prev1, p) <= 0, pop prev1.",
      "Build upper hull in reverse and concatenate.",
    ],
    example: {
      input: "8 scattered 2D points",
      output: "Outer convex polygon vertices connected in CCW order",
    },
    keyPoints: [
      "Cross product (b-a) x (c-a) determines left vs. right turn without trigonometry.",
      "Used in collision shapes, robotics, and GIS.",
    ],
    fileName: "ConvexHull.js",
    codeLines: [
      "pts.sort((a, b) => a.x - b.x || a.y - b.y);",
      "for (const p of pts) {",
      "  while (hull.length >= 2 && cross(hull[hull.length - 2], hull[hull.length - 1], p) <= 0)",
      "    hull.pop();",
      "  hull.push(p);",
      "}",
    ],
    activeLines: { pop: 4, push: 5, done: 5 },
  },

  lineSweep: {
    id: "lineSweep",
    name: "Line Sweep & Segment Intersection",
    category: "Computational Geometry",
    renderer: "geometryViz",
    quizSlug: "math-geometry",
    timeComplexity: "O((n + k) log n)",
    spaceComplexity: "O(n)",
    description:
      "Sweeps a vertical scanline x = X across 2D segments to detect overlapping intersections efficiently.",
    overview:
      "Instead of checking all O(n²) segment pairs, Line Sweep processes segment start/end events left-to-right and checks only active intervals intersecting the scanline.",
    howItWorks: [
      "Create start and end x-events for all segments and sort by x.",
      "Sweep vertical line across events, adding/removing active segments.",
      "Test intersections only among active segments in the scanline.",
    ],
    example: {
      input: "4 line segments on 2D plane",
      output: "Sweep line detects exact intersection points",
    },
    keyPoints: [
      "Reduces geometric problems from O(n²) to O(n log n).",
      "Also solves Skyline Problem, Closest Pair, and Rectangle Union Area.",
    ],
    fileName: "LineSweep.js",
    codeLines: [
      "events.sort((a, b) => a.x - b.x);",
      "for (const ev of events) {",
      "  if (ev.type === 'start') { checkActiveIntersections(active, ev.seg); active.add(ev.seg); }",
      "  else active.delete(ev.seg);",
      "}",
    ],
    activeLines: { sweep: 3, hit: 3 },
  },
};
