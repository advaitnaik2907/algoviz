export const graphAndStringAlgos = {
  dijkstra: {
    id: "dijkstra",
    name: "Dijkstra's Shortest Path",
    category: "Graph Algorithms",
    renderer: "algoGraphViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
    description:
      "Finds shortest paths from a source vertex on non-negative weighted graphs using a Min-Priority Queue.",
    overview:
      "Dijkstra greedily settles the unvisited vertex u with the smallest known distance and relaxes all outgoing edges (u, v, w).",
    howItWorks: [
      "Initialize dist[src] = 0 and all other distances to Infinity.",
      "Pop vertex u with smallest dist from the Min-Heap.",
      "If dist[u] + w < dist[v], update dist[v] and push (dist[v], v).",
    ],
    example: {
      input: "Source A(0) in weighted graph",
      output: "dist = [A:0, B:4, C:2, D:3, E:7, F:9]",
    },
    keyPoints: [
      "Requires non-negative edge weights.",
      "Core routing engine in GPS navigation and OSPF network routing.",
    ],
    fileName: "Dijkstra.js",
    codeLines: [
      "while (!pq.isEmpty()) {",
      "  const [d, u] = pq.popMin();",
      "  if (d > dist[u]) continue;",
      "  for (const [v, w] of adj[u]) {",
      "    if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push([dist[v], v]); }",
      "  }",
      "}",
    ],
    activeLines: { pop: 2, relax: 5, done: 1 },
  },

  bellmanFord: {
    id: "bellmanFord",
    name: "Bellman-Ford Shortest Path",
    category: "Graph Algorithms",
    renderer: "algoGraphViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O(V · E)",
    spaceComplexity: "O(V)",
    description:
      "Handles negative edge weights and detects negative-weight cycles via V-1 full edge relaxation passes.",
    overview:
      "Bellman-Ford relaxes every edge in the graph V - 1 times. If any edge can still be relaxed on pass V, a negative-weight cycle exists.",
    howItWorks: [
      "Set dist[src] = 0, others = Infinity.",
      "Repeat V - 1 times: relax every edge (u, v, w).",
      "Run 1 extra pass: any further improvement proves a negative cycle.",
    ],
    example: {
      input: "Graph with negative edge (B -> C, w = -3)",
      output: "Propagates negative edge safely in <= V-1 passes",
    },
    keyPoints: [
      "Works on negative edge weights where Dijkstra fails.",
      "Reliably detects reachable negative-weight cycles.",
    ],
    fileName: "BellmanFord.js",
    codeLines: [
      "for (let i = 0; i < V - 1; i++) {",
      "  for (const [u, v, w] of edges) {",
      "    if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;",
      "  }",
      "}",
    ],
    activeLines: { relax: 3, done: 1 },
  },

  floydWarshall: {
    id: "floydWarshall",
    name: "Floyd-Warshall (All-Pairs Shortest Path)",
    category: "Graph Algorithms",
    renderer: "algoGraphViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O(V³)",
    spaceComplexity: "O(V²)",
    description:
      "Computes shortest paths between every pair (i, j) by testing each intermediate vertex k.",
    overview:
      "Floyd-Warshall runs a simple triple loop over intermediate vertex k: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).",
    howItWorks: [
      "Initialize V x V matrix with edge weights (0 on diagonal, Infinity if no edge).",
      "For k = 0..V-1, update every pair (i, j) using path i -> k -> j.",
    ],
    example: {
      input: "4-vertex weighted graph",
      output: "Complete 4x4 shortest-distance matrix",
    },
    keyPoints: [
      "Solves All-Pairs Shortest Path in 4 lines of DP.",
      "Negative diagonal dist[i][i] < 0 reveals a negative cycle.",
    ],
    fileName: "FloydWarshall.js",
    codeLines: [
      "for (let k = 0; k < V; k++)",
      "  for (let i = 0; i < V; i++)",
      "    for (let j = 0; j < V; j++)",
      "      dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);",
    ],
    activeLines: { step: 4, done: 4 },
  },

  kruskal: {
    id: "kruskal",
    name: "Kruskal's Minimum Spanning Tree",
    category: "Graph Algorithms",
    renderer: "algoGraphViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O(E log E)",
    spaceComplexity: "O(V)",
    description:
      "Builds an MST by sorting edges by weight and greedily adding non-cycle edges via DSU.",
    overview:
      "Kruskal's Algorithm processes edges from lightest to heaviest and uses Disjoint Set Union (Union-Find) to skip edges that connect already-joined components.",
    howItWorks: [
      "Sort all edges in ascending order of weight.",
      "For each edge (u, v, w), check if find(u) !== find(v).",
      "If different components, union(u, v) and include edge in MST.",
    ],
    example: {
      input: "6-node weighted graph",
      output: "5 MST edges selected with minimum total weight",
    },
    keyPoints: [
      "Naturally suited for sparse graphs stored as Edge Lists.",
      "Direct showcase of Greedy + DSU working together.",
    ],
    fileName: "Kruskal.js",
    codeLines: [
      "edges.sort((a, b) => a[2] - b[2]);",
      "for (const [u, v, w] of edges) {",
      "  if (dsu.union(u, v)) { mst.push([u, v, w]); total += w; }",
      "}",
    ],
    activeLines: { accept: 3, skip: 2, done: 3 },
  },

  prim: {
    id: "prim",
    name: "Prim's Minimum Spanning Tree",
    category: "Graph Algorithms",
    renderer: "algoGraphViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
    description:
      "Grows a single MST tree outward by repeatedly picking the lightest frontier edge.",
    overview:
      "Starting from a root vertex, Prim's maintains a Min-Heap of edges crossing the cut between visited and unvisited vertices.",
    howItWorks: [
      "Mark start vertex visited and push its edges to Min-Heap.",
      "Pop cheapest edge (u, v, w); if v is unvisited, add to MST.",
      "Push v's edges to unvisited neighbors and repeat.",
    ],
    example: {
      input: "Start at A in 6-node weighted graph",
      output: "Tree expands one cheapest frontier edge at a time",
    },
    keyPoints: [
      "Similar structure to Dijkstra's Algorithm.",
      "Preferred over Kruskal on dense graphs.",
    ],
    fileName: "Prim.js",
    codeLines: [
      "while (!pq.isEmpty()) {",
      "  const [w, u, v] = pq.popMin();",
      "  if (visited[v]) continue;",
      "  visited[v] = true; mst.push([u, v, w]);",
      "  for (const [nxt, nw] of adj[v]) if (!visited[nxt]) pq.push([nw, v, nxt]);",
      "}",
    ],
    activeLines: { accept: 4, push: 5, done: 4 },
  },

  tarjanScc: {
    id: "tarjanScc",
    name: "Tarjan's SCC & Bridges",
    category: "Graph Algorithms",
    renderer: "algoGraphViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    description:
      "Single-pass DFS tracking discovery time (disc) and lowest reachable ancestor (low) for SCCs and Bridges.",
    overview:
      "Tarjan's algorithm assigns disc[u] and low[u] in one DFS. A directed SCC root occurs when low[u] === disc[u]; an undirected bridge occurs when low[v] > disc[u].",
    howItWorks: [
      "Assign disc[u] = low[u] = timer++ and push u onto active DFS stack.",
      "Update low[u] = min(low[u], low[v]) on tree edges and min(low[u], disc[v]) on back-edges.",
      "When low[u] === disc[u], pop stack until u to emit one Strongly Connected Component.",
    ],
    example: {
      input: "Directed graph with cycle A->B->C->A and tail C->D",
      output: "SCC1={A,B,C}, SCC2={D}",
    },
    keyPoints: [
      "Finds all SCCs in a single DFS (Kosaraju needs 2 DFS passes).",
      "Same disc/low mechanism detects Bridges and Articulation Points.",
    ],
    fileName: "TarjanSCC.js",
    codeLines: [
      "disc[u] = low[u] = ++timer; stack.push(u);",
      "for (const v of adj[u]) {",
      "  if (!disc[v]) { dfs(v); low[u] = Math.min(low[u], low[v]); }",
      "  else if (onStack[v]) low[u] = Math.min(low[u], disc[v]);",
      "}",
      "if (low[u] === disc[u]) popComponent(u);",
    ],
    activeLines: { visit: 1, update: 3, scc: 6 },
  },

  edmondsKarp: {
    id: "edmondsKarp",
    name: "Max Flow (Edmonds-Karp)",
    category: "Graph Algorithms",
    renderer: "algoGraphViz",
    quizSlug: "graph-algorithms",
    timeComplexity: "O(V · E²)",
    spaceComplexity: "O(V²)",
    description:
      "Ford-Fulkerson Max Flow using BFS to always augment along the shortest residual path.",
    overview:
      "Edmonds-Karp repeatedly finds a shortest augmenting path from Source (S) to Sink (T) in the residual graph via BFS and pushes the bottleneck capacity along it.",
    howItWorks: [
      "Run BFS on residual capacities cap[u][v] > 0 from S to T.",
      "Compute bottleneck flow = min residual edge along the found path.",
      "Subtract flow on forward edges and add flow on reverse residual edges.",
    ],
    example: {
      input: "Network S -> {A,B} -> T",
      output: "Augments paths until no S->T residual path remains",
    },
    keyPoints: [
      "Max-Flow Min-Cut Theorem: max flow equals min cut capacity.",
      "BFS prevents exponential worst-case path choices of naive DFS Ford-Fulkerson.",
    ],
    fileName: "EdmondsKarp.js",
    codeLines: [
      "while ((bottleneck = bfsResidual(S, T, parent)) > 0) {",
      "  maxFlow += bottleneck;",
      "  for (let v = T; v !== S; v = parent[v]) {",
      "    res[parent[v]][v] -= bottleneck; res[v][parent[v]] += bottleneck;",
      "  }",
      "}",
    ],
    activeLines: { augment: 4, done: 2 },
  },

  kmp: {
    id: "kmp",
    name: "KMP String Matching",
    category: "String Algorithms",
    renderer: "stringAlgoViz",
    quizSlug: "string-algorithms",
    timeComplexity: "O(N + M)",
    spaceComplexity: "O(M)",
    description:
      "Linear-time pattern matching using an LPS (Longest Proper Prefix Suffix) table to never re-scan text characters.",
    overview:
      "When a mismatch occurs at pattern index j, KMP jumps j = lps[j - 1] instead of backing up text pointer i, achieving strict O(N + M) worst-case time.",
    howItWorks: [
      "Precompute lps[0..M-1] for the pattern in O(M).",
      "Compare text[i] with pattern[j]; advance both on match.",
      "On mismatch with j > 0, fall back to j = lps[j - 1] without moving i backward.",
    ],
    example: {
      input: "Text='ABABDABACDABABCABAB', Pattern='ABABCABAB'",
      output: "LPS=[0,0,1,2,0,1,2,3,4] -> Match at index 10",
    },
    keyPoints: [
      "Guaranteed O(N + M) worst-case time.",
      "Text pointer i never moves backward — great for streaming text.",
    ],
    fileName: "KMP.js",
    codeLines: [
      "while (i < text.length) {",
      "  if (text[i] === pat[j]) { i++; j++; }",
      "  if (j === pat.length) { hits.push(i - j); j = lps[j - 1]; }",
      "  else if (i < text.length && text[i] !== pat[j]) j ? (j = lps[j - 1]) : i++;",
      "}",
    ],
    activeLines: { match: 2, found: 3, fallback: 4 },
  },

  rabinKarp: {
    id: "rabinKarp",
    name: "Rabin-Karp (Rolling Hash)",
    category: "String Algorithms",
    renderer: "stringAlgoViz",
    quizSlug: "string-algorithms",
    timeComplexity: "Average O(N + M), Worst O(N · M)",
    spaceComplexity: "O(1)",
    description:
      "Slides a polynomial rolling hash window across the text and verifies exact characters only on hash matches.",
    overview:
      "Rabin-Karp computes the hash of each length-M window in O(1) by subtracting the outgoing left char and adding the incoming right char.",
    howItWorks: [
      "Compute hash(pattern) and hash(text[0..M-1]).",
      "If hashes match, verify substring equality to rule out hash collisions.",
      "Slide window in O(1): roll out text[i], roll in text[i + M].",
    ],
    example: {
      input: "Text='GEEKSFORGEEKS', Pattern='GEEK'",
      output: "Rolling hash hits at indices 0 and 8",
    },
    keyPoints: [
      "Extends cleanly to searching K patterns simultaneously or 2D grid matching.",
      "Used in plagiarism detection and file chunk fingerprinting.",
    ],
    fileName: "RabinKarp.js",
    codeLines: [
      "for (let i = 0; i <= n - m; i++) {",
      "  if (pHash === tHash && text.slice(i, i + m) === pat) hits.push(i);",
      "  tHash = rollHash(tHash, text[i], text[i + m]);",
      "}",
    ],
    activeLines: { match: 2, found: 2, slide: 3 },
  },

  zAlgorithm: {
    id: "zAlgorithm",
    name: "Z-Algorithm",
    category: "String Algorithms",
    renderer: "stringAlgoViz",
    quizSlug: "string-algorithms",
    timeComplexity: "O(N + M)",
    spaceComplexity: "O(N + M)",
    description:
      "Computes Z[i] = length of longest substring starting at i that matches a prefix of the string.",
    overview:
      "Concatenating pattern + '$' + text lets Z[i] === pattern.length directly report every pattern occurrence in O(N + M) using a reusable Z-box [L, R].",
    howItWorks: [
      "Form S = pattern + '$' + text.",
      "Maintain the rightmost matching Z-box [L, R] to reuse prior matches.",
      "Any index i with Z[i] === pattern.length is a match at i - pattern.length - 1.",
    ],
    example: {
      input: "S = 'aba$abacaba'",
      output: "Z[4]=3, Z[8]=3 -> pattern matches at 0 and 4",
    },
    keyPoints: [
      "Linear O(N + M) time with a single unified array.",
      "Often simpler to reason about than KMP failure transitions.",
    ],
    fileName: "ZAlgorithm.js",
    codeLines: [
      "for (let i = 1, l = 0, r = 0; i < s.length; i++) {",
      "  if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);",
      "  while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) z[i]++;",
      "  if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }",
      "}",
    ],
    activeLines: { box: 2, extend: 3, done: 4 },
  },

  manacher: {
    id: "manacher",
    name: "Manacher's Algorithm (O(n) Palindromes)",
    category: "String Algorithms",
    renderer: "stringAlgoViz",
    quizSlug: "string-algorithms",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    description:
      "Finds the longest palindromic substring in linear O(n) time by mirroring radii inside a palindrome center.",
    overview:
      "By inserting '#' sentinels (#a#b#a#) so even and odd palindromes behave identically, Manacher mirrors P[i] from the right boundary R of the active center C.",
    howItWorks: [
      "Transform string 'babad' -> '^#b#a#b#a#d#$'.",
      "Mirror index i_mirror = 2*C - i to initialize P[i] = min(R - i, P[i_mirror]).",
      "Expand around i and update (C, R) whenever i + P[i] > R.",
    ],
    example: {
      input: "'babad'",
      output: "Max radius 3 -> 'bab' / 'aba'",
    },
    keyPoints: [
      "Beats O(n²) center-expansion and O(n²) DP.",
      "Counts all palindromic substrings in O(n) as sum(ceil(P[i]/2)).",
    ],
    fileName: "Manacher.js",
    codeLines: [
      "for (let i = 1; i < t.length - 1; i++) {",
      "  const mir = 2 * C - i;",
      "  if (i < R) P[i] = Math.min(R - i, P[mir]);",
      "  while (t[i + 1 + P[i]] === t[i - 1 - P[i]]) P[i]++;",
      "  if (i + P[i] > R) { C = i; R = i + P[i]; }",
      "}",
    ],
    activeLines: { mirror: 3, expand: 4, done: 5 },
  },
};
