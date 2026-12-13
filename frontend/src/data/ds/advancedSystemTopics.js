export const advancedSystemTopics = {
  dsu: {
    id: "dsu",
    tier: "advanced",
    category: "Disjoint & Dynamic Tree Structures",
    renderer: "graphViz",
    quizSlug: "dsu",
    name: "Disjoint Set Union (DSU / Union-Find)",
    timeComplexity: "O(α(n)) amortized (~O(1))",
    spaceComplexity: "O(n)",
    description:
      "Tracks partitioned sets with near-constant Union by Rank/Size and Path Compression.",
    overview:
      "DSU maintains dynamic connected components via parent pointers. Union by Rank attaches the shorter tree under the taller one, while Find flattens visited nodes directly onto the root (Path Compression).",
    howItWorks: [
      "Initialize parent[i] = i and rank[i] = 0 for every element.",
      "find(x): recursively locate root and set parent[x] = root on the way back.",
      "union(a, b): find roots ra, rb; attach lower-rank root under higher-rank root.",
    ],
    example: {
      input: "union(0,1), union(1,2), union(3,4), union(2,4), find(0)",
      output: "All nodes compress directly toward root 0",
    },
    keyPoints: [
      "Inverse Ackermann α(n) <= 4 for all practical sizes up to 10^80.",
      "Core data structure behind Kruskal's MST and cycle detection in undirected graphs.",
      "Path compression + union by rank together achieve O(α(n)).",
    ],
    fileName: "DSU.js",
    codeLines: [
      "function find(parent, x) {",
      "  if (parent[x] !== x) parent[x] = find(parent, parent[x]);",
      "  return parent[x];",
      "}",
      "function union(parent, rank, a, b) {",
      "  let ra = find(parent, a), rb = find(parent, b);",
      "  if (ra === rb) return false;",
      "  if (rank[ra] < rank[rb]) [ra, rb] = [rb, ra];",
      "  parent[rb] = ra; if (rank[ra] === rank[rb]) rank[ra]++;",
      "  return true;",
      "}",
    ],
    activeLines: { find: 2, union: 9, done: 10 },
  },

  treeDecomposition: {
    id: "treeDecomposition",
    tier: "advanced",
    category: "Disjoint & Dynamic Tree Structures",
    renderer: "graphViz",
    quizSlug: "dsu",
    name: "Heavy-Light & Centroid Decomposition",
    timeComplexity: "Path Query: O(log² n) HLD | Centroid Depth: O(log n)",
    spaceComplexity: "O(n)",
    description:
      "Breaks arbitrary trees into O(log n) heavy chains (HLD) or balanced centroid subtrees.",
    overview:
      "Heavy-Light Decomposition marks each node's largest-subtree child as 'heavy', guaranteeing any root-to-node path crosses at most O(log n) light edges so Segment Trees can answer tree path queries. Centroid Decomposition splits at the tree centroid so recursion depth is at most log2(n).",
    howItWorks: [
      "HLD: compute subtree sizes; connect each node to its heaviest child to form contiguous heavy chains.",
      "Map heavy chains into a Segment Tree to answer path(u, v) in O(log² n).",
      "Centroid Decomposition: pick node whose removal leaves all components <= n/2 size, and recurse.",
    ],
    example: {
      input: "8-node tree -> HLD heavy paths + Centroid",
      output: "Heavy chains highlighted; any path crosses <= 2 light edges",
    },
    keyPoints: [
      "HLD turns dynamic tree path updates/queries into array Segment Tree operations.",
      "Centroid tree height is guaranteed <= log2(n).",
      "Essential for competitive programming and large-scale tree analytics.",
    ],
    fileName: "TreeDecomposition.js",
    codeLines: [
      "function decomposeHLD(u, head) {",
      "  chainHead[u] = head; pos[u] = timer++;",
      "  if (heavyChild[u] !== -1) decomposeHLD(heavyChild[u], head);",
      "  for (const v of adj[u]) {",
      "    if (v !== parent[u] && v !== heavyChild[u]) decomposeHLD(v, v);",
      "  }",
      "}",
    ],
    activeLines: { heavy: 3, light: 5, done: 2 },
  },

  dynamicTrees: {
    id: "dynamicTrees",
    tier: "advanced",
    category: "Disjoint & Dynamic Tree Structures",
    renderer: "graphViz",
    quizSlug: "dsu",
    name: "Euler Tour Tree & Link-Cut Tree",
    timeComplexity: "Link / Cut / Path Query: O(log n) amortized",
    spaceComplexity: "O(n)",
    description:
      "Dynamic forest structures supporting runtime edge link/cut and subtree linearization.",
    overview:
      "An Euler Tour flattens a tree into a DFS entry/exit array where every subtree becomes a contiguous slice. Link-Cut Trees maintain dynamic forests using Splay Trees over preferred paths, supporting link(u, v), cut(u, v), and path queries in O(log n) amortized.",
    howItWorks: [
      "Euler Tour records tin[u] and tout[u] during DFS so subtree(u) maps to [tin[u], tout[u]].",
      "Link-Cut Tree partitions the tree into preferred paths, each backed by an auxiliary Splay Tree.",
      "access(u) turns the root-to-u path into a single preferred path via splay operations.",
    ],
    example: {
      input: "Tree rooted at 0 -> Euler Tour & Preferred Path to node 5",
      output: "Tour: [0,1,3,4,2,5] | Preferred Path: 0 -> 2 -> 5",
    },
    keyPoints: [
      "Euler Tour + Fenwick/Segment Tree handles subtree updates in O(log n).",
      "Link-Cut Trees maintain dynamic connectivity under both edge insertions AND deletions.",
      "Used in dynamic graph connectivity and network flow (Dinic scaling).",
    ],
    fileName: "DynamicTrees.js",
    codeLines: [
      "function eulerTour(u, p, adj, tin, tout, order) {",
      "  tin[u] = order.length; order.push(u);",
      "  for (const v of adj[u]) if (v !== p) eulerTour(v, u, adj, tin, tout, order);",
      "  tout[u] = order.length - 1;",
      "}",
    ],
    activeLines: { enter: 2, visit: 3, exit: 4 },
  },

  quadtree: {
    id: "quadtree",
    tier: "advanced",
    category: "Spatial & Geometric Structures",
    renderer: "specialViz",
    quizSlug: "spatial",
    name: "Quadtree (2D) & Octree (3D)",
    timeComplexity: "Insert / Range Query: O(log N + k)",
    spaceComplexity: "O(N)",
    description:
      "Recursively subdivides 2D space into 4 quadrants (NE, NW, SE, SW) — or 8 octants in 3D.",
    overview:
      "A Quadtree partitions a 2D bounding box into 4 equal quadrants whenever a region exceeds its point capacity, pruning empty space during range and collision queries.",
    howItWorks: [
      "Start with a root bounding rectangle covering the full 2D plane.",
      "Insert point (x, y); if leaf capacity is exceeded, split into NW, NE, SW, SE quadrants.",
      "Range queries skip any quadrant whose bounding box does not intersect the query box.",
    ],
    example: {
      input: "Capacity=2: insert 6 points into 100x100 space",
      output: "Dense regions subdivide; sparse quadrants stay shallow",
    },
    keyPoints: [
      "Octree is the exact 3D counterpart (8 octants per split).",
      "Powers 2D game physics collision detection, map tiles, and image compression.",
      "Adapts naturally to clustered vs. sparse spatial distributions.",
    ],
    fileName: "Quadtree.js",
    codeLines: [
      "function insertQuad(node, pt) {",
      "  if (!contains(node.bounds, pt)) return false;",
      "  if (node.points.length < node.cap && !node.divided) { node.points.push(pt); return true; }",
      "  if (!node.divided) subdivide(node);",
      "  return insertQuad(node.nw, pt) || insertQuad(node.ne, pt) || insertQuad(node.sw, pt) || insertQuad(node.se, pt);",
      "}",
    ],
    activeLines: { insert: 3, subdivide: 4, descend: 5 },
  },

  kdTree: {
    id: "kdTree",
    tier: "advanced",
    category: "Spatial & Geometric Structures",
    renderer: "specialViz",
    quizSlug: "spatial",
    name: "k-d Tree (Nearest Neighbor & Range Search)",
    timeComplexity: "Average Search: O(log n), Build: O(n log n)",
    spaceComplexity: "O(n)",
    description:
      "Binary space-partitioning tree cycling through dimensions (x, y, ...) at each depth for nearest-neighbor search.",
    overview:
      "A k-d Tree generalizes BSTs to k dimensions: depth 0 splits on x, depth 1 splits on y, depth 2 splits on x, and so on — enabling fast nearest-neighbor and rectangular range queries.",
    howItWorks: [
      "At depth d, split axis = d % k (x for even depth, y for odd depth in 2D).",
      "Compare point[axis] against node[axis] to choose left or right branch.",
      "Nearest-neighbor search tracks bestDist and prunes the opposite branch if |target[axis] - node[axis]| >= bestDist.",
    ],
    example: {
      input: "Points (30,40), (70,60), (20,80); nearest to (25, 75)",
      output: "Prunes right x>30 half-plane -> nearest = (20, 80)",
    },
    keyPoints: [
      "Standard tool for low-dimensional nearest-neighbor search (k <= 20).",
      "Alternates axis-aligned hyperplanes at each tree level.",
      "Degrades toward O(n) in very high dimensions (curse of dimensionality).",
    ],
    fileName: "KDTree.js",
    codeLines: [
      "function insertKD(node, pt, depth = 0) {",
      "  if (!node) return { pt, depth, left: null, right: null };",
      "  const axis = depth % 2;",
      "  if (pt[axis] < node.pt[axis]) node.left = insertKD(node.left, pt, depth + 1);",
      "  else node.right = insertKD(node.right, pt, depth + 1);",
      "  return node;",
      "}",
    ],
    activeLines: { insert: 2, splitX: 4, splitY: 5 },
  },

  rTree: {
    id: "rTree",
    tier: "advanced",
    category: "Spatial & Geometric Structures",
    renderer: "specialViz",
    quizSlug: "spatial",
    name: "R-Tree (Bounding-Box Spatial Index)",
    timeComplexity: "Query: O(log M n)",
    spaceComplexity: "O(n)",
    description:
      "Balanced hierarchy of Minimum Bounding Rectangles (MBRs) for indexing polygons, roads, and GIS boxes.",
    overview:
      "While Quadtrees split space into fixed grids, an R-Tree groups nearby geometric objects inside tight Minimum Bounding Rectangles (MBRs) and skips entire subtrees whose MBR does not intersect the query rectangle.",
    howItWorks: [
      "Each internal node stores child pointers paired with the tightest MBR enclosing that child's objects.",
      "Insert chooses the child MBR needing the least area enlargement.",
      "Range search recurses only into MBRs overlapping the query window.",
    ],
    example: {
      input: "MBR1 covers buildings A,B; MBR2 covers C,D; query window over A",
      output: "Skips MBR2 completely; inspects only MBR1 -> hits A",
    },
    keyPoints: [
      "Used in PostGIS, SpatiaLite, MongoDB 2dsphere, and GPS map engines.",
      "Handles non-zero-area rectangles and polygons directly (unlike k-d Trees).",
      "Like B-Trees, nodes are balanced at the same leaf depth.",
    ],
    fileName: "RTree.js",
    codeLines: [
      "function searchRTree(node, queryBox, hits = []) {",
      "  for (const entry of node.entries) {",
      "    if (!intersects(entry.mbr, queryBox)) continue;",
      "    if (node.isLeaf) hits.push(entry);",
      "    else searchRTree(entry.child, queryBox, hits);",
      "  }",
      "  return hits;",
      "}",
    ],
    activeLines: { skip: 3, hit: 4, descend: 5 },
  },

  skipList: {
    id: "skipList",
    tier: "advanced",
    category: "Probabilistic & System-Design Structures",
    renderer: "linearViz",
    quizSlug: "probabilistic-systems",
    name: "Skip List",
    timeComplexity: "Expected Search / Insert / Delete: O(log n)",
    spaceComplexity: "O(n) expected",
    description:
      "Multi-level sorted linked list with probabilistic express lanes achieving O(log n) without tree rotations.",
    overview:
      "A Skip List stacks sorted express lanes on top of a base linked list. Search starts at the highest level, skipping large chunks in O(log n) expected time, and coin flips determine each new node's height.",
    howItWorks: [
      "Start at top-left sentinel and step right while next.key < target.",
      "When next.key >= target, drop down one level and continue.",
      "Insert flips a coin (p = 0.5) repeatedly to promote the new node up express levels.",
    ],
    example: {
      input: "4-level Skip List [3, 12, 24, 38, 52, 70], search 38",
      output: "L2: 3->24 | L1: 24->38 (found in 3 hops)",
    },
    keyPoints: [
      "Used by Redis Sorted Sets (ZSET), LevelDB, and RocksDB MemTables.",
      "Simpler concurrent lock-free implementation than Red-Black/AVL Trees.",
      "Expected O(log n) height without rebalancing rotations.",
    ],
    fileName: "SkipList.js",
    codeLines: [
      "function searchSkipList(head, target) {",
      "  let curr = head;",
      "  for (let lvl = head.forward.length - 1; lvl >= 0; lvl--) {",
      "    while (curr.forward[lvl] && curr.forward[lvl].key < target) curr = curr.forward[lvl];",
      "  }",
      "  curr = curr.forward[0];",
      "  return curr && curr.key === target ? curr : null;",
      "}",
    ],
    activeLines: { step: 4, drop: 3, found: 7 },
  },

  bloomFilter: {
    id: "bloomFilter",
    tier: "advanced",
    category: "Probabilistic & System-Design Structures",
    renderer: "specialViz",
    quizSlug: "probabilistic-systems",
    name: "Bloom Filter",
    timeComplexity: "Insert / Query: O(k) where k = hash count",
    spaceComplexity: "O(m) bits",
    description:
      "Space-efficient probabilistic bit-array set: zero false negatives, tunable false positives.",
    overview:
      "A Bloom Filter hashes each item through k independent hash functions and sets those bit indices in an m-bit array. If any bit is 0, the item is definitely absent; if all are 1, it is probably present.",
    howItWorks: [
      "Initialize an m-bit array (here 16 bits) to all 0s.",
      "Insert(x): compute h1(x), h2(x), h3(x) mod m and set bits[hi] = 1.",
      "MightContain(x): check if all k bits are 1. Any 0 guarantees 'Definitely Not Present'.",
    ],
    example: {
      input: "Insert 'apple', 'banana'; query 'cherry'",
      output: "If all 3 bits happened to be set by prior keys -> False Positive",
    },
    keyPoints: [
      "Never produces false negatives; small tunable false-positive rate.",
      "Standard Bloom Filters do not support deletion (Counting Bloom Filters do).",
      "Used in RocksDB/Cassandra SSTables, Chrome Safe Browsing, and CDNs.",
    ],
    fileName: "BloomFilter.js",
    codeLines: [
      "class BloomFilter {",
      "  constructor(m = 16) { this.bits = new Array(m).fill(0); }",
      "  add(str) { for (const idx of hashes(str, this.bits.length)) this.bits[idx] = 1; }",
      "  mightContain(str) { return hashes(str, this.bits.length).every((i) => this.bits[i] === 1); }",
      "}",
    ],
    activeLines: { add: 3, check: 4 },
  },

  sketchAndHll: {
    id: "sketchAndHll",
    tier: "advanced",
    category: "Probabilistic & System-Design Structures",
    renderer: "specialViz",
    quizSlug: "probabilistic-systems",
    name: "Count-Min Sketch & HyperLogLog",
    timeComplexity: "Update / Estimate: O(d) / O(1)",
    spaceComplexity: "Sublinear O(1) fixed registers",
    description:
      "Streaming sketches estimating item frequencies (Count-Min Sketch) and unique cardinalities (HyperLogLog).",
    overview:
      "Count-Min Sketch uses d hash rows x w counters and takes the minimum across rows to upper-bound frequency. HyperLogLog hashes items into registers tracking max leading zeros to estimate billions of unique users in ~1.5 KB.",
    howItWorks: [
      "Count-Min Sketch: increment matrix[row][h_row(item)] for each row; query returns min across rows.",
      "HyperLogLog: first p bits pick bucket j; remaining bits count leading zeros rho; harmonic mean estimates cardinality.",
    ],
    example: {
      input: "Stream events into 3x8 Count-Min Sketch & 8-register HLL",
      output: "Estimated freq('video') <= true count + noise; HLL estimates unique items",
    },
    keyPoints: [
      "Processes massive high-velocity streams in tiny fixed memory.",
      "Count-Min Sketch never underestimates (only slight overestimation on collisions).",
      "Redis PFADD/PFCOUNT uses HyperLogLog to count uniques in 12 KB.",
    ],
    fileName: "StreamingSketches.js",
    codeLines: [
      "function cmsAdd(grid, item) {",
      "  for (let r = 0; r < grid.length; r++) grid[r][hash(item, r) % grid[r].length]++;",
      "}",
      "function cmsEstimate(grid, item) {",
      "  return Math.min(...grid.map((row, r) => row[hash(item, r) % row.length]));",
      "}",
    ],
    activeLines: { add: 2, query: 5 },
  },

  lruLfuCache: {
    id: "lruLfuCache",
    tier: "advanced",
    category: "Probabilistic & System-Design Structures",
    renderer: "linearViz",
    quizSlug: "probabilistic-systems",
    name: "LRU Cache & LFU Cache",
    timeComplexity: "get / put: O(1)",
    spaceComplexity: "O(capacity)",
    description:
      "O(1) bounded caches combining a Hash Map with Doubly Linked List(s) for Least Recently / Frequently Used eviction.",
    overview:
      "LRU Cache pairs a Hash Map (key -> node) with a Doubly Linked List ordered by recency: get/put moves a node to the front in O(1), and capacity overflow evicts the tail. LFU Cache evicts the lowest frequency (breaking ties by LRU).",
    howItWorks: [
      "get(key): look up node in Hash Map; if found, move node to MRU head (or bump freq in LFU).",
      "put(key, val): update existing or insert at head; if size > capacity, evict LRU tail.",
    ],
    example: {
      input: "cap=3: put(1,A), put(2,B), put(3,C), get(1), put(4,D)",
      output: "Key 2 is LRU -> evicted! Cache holds [4:D, 1:A, 3:C]",
    },
    keyPoints: [
      "Classic system-design & interview structure combining Hash Map + Doubly Linked List.",
      "Both get and put are strictly O(1) time.",
      "LFU resists one-off scan bursts better than pure LRU.",
    ],
    fileName: "LRUCache.js",
    codeLines: [
      "class LRUCache {",
      "  get(key) { if (!map.has(key)) return -1; moveToFront(map.get(key)); return map.get(key).val; }",
      "  put(key, val) {",
      "    if (map.has(key)) { updateAndMoveFront(key, val); return; }",
      "    if (map.size >= cap) evictTail();",
      "    insertAtFront(key, val);",
      "  }",
      "}",
    ],
    activeLines: { hit: 2, miss: 2, insert: 6, evict: 5 },
  },

  consistentHashing: {
    id: "consistentHashing",
    tier: "advanced",
    category: "Probabilistic & System-Design Structures",
    renderer: "specialViz",
    quizSlug: "probabilistic-systems",
    name: "Consistent Hashing Ring",
    timeComplexity: "Route Key: O(log V) | Remap on node change: O(K / N)",
    spaceComplexity: "O(N · virtualNodes)",
    description:
      "Maps servers and keys onto a circular hash ring so adding/removing a server remaps only ~1/N keys.",
    overview:
      "Modulo hashing (hash(key) % N) reshuffles almost every key when N changes. Consistent Hashing places servers on a 0..359° ring and routes each key clockwise to the first server encountered — adding/removing a server only affects its immediate neighbors.",
    howItWorks: [
      "Hash each server (and optional virtual nodes) to positions on a 0..359° ring.",
      "Hash each key onto the ring and walk clockwise to find the owning server.",
      "Adding a node only steals keys between its predecessor and itself.",
    ],
    example: {
      input: "Ring nodes S1@40°, S2@160°, S3@280°; add S4@210°",
      output: "Only keys in (160°, 210°] move from S3 to S4",
    },
    keyPoints: [
      "Powers DynamoDB, Cassandra, Memcached, and distributed CDNs.",
      "Virtual nodes smooth out uneven key load across physical servers.",
      "Minimizes cache misses during cluster autoscaling.",
    ],
    fileName: "ConsistentHashing.js",
    codeLines: [
      "function routeKey(ring, keyDeg) {",
      "  for (const node of ring) {",
      "    if (node.deg >= keyDeg) return node;",
      "  }",
      "  return ring[0]; // wrap around clockwise",
      "}",
    ],
    activeLines: { route: 3, wrap: 5 },
  },

  binomialHeap: {
    id: "binomialHeap",
    tier: "advanced",
    category: "Advanced Heap Variants",
    renderer: "treeViz",
    quizSlug: "advanced-heaps",
    name: "Binomial Heap",
    timeComplexity: "Insert: O(1) amortized, Merge / ExtractMin: O(log n)",
    spaceComplexity: "O(n)",
    description:
      "Forest of binomial trees B_k (sizes 2^k) mirroring binary addition to merge two heaps in O(log n).",
    overview:
      "A Binomial Heap of n items contains a forest of min-heap-ordered Binomial Trees corresponding to the 1-bits of n in binary. Merging two heaps works exactly like binary addition with carry over equal-degree trees.",
    howItWorks: [
      "Each tree B_k has order k, 2^k nodes, and root degree k.",
      "Merge two heaps by combining root lists sorted by degree.",
      "Whenever two trees share degree k, link the larger root under the smaller root to form B_{k+1}.",
    ],
    example: {
      input: "Merge B0(5) and B0(12)",
      output: "Links 12 under 5 -> B1 tree rooted at 5",
    },
    keyPoints: [
      "Supports O(log n) heap union/merge (Binary Heaps take O(n)).",
      "At most ceil(log2 n) + 1 trees in the root forest.",
      "Foundation for understanding Fibonacci Heaps.",
    ],
    fileName: "BinomialHeap.js",
    codeLines: [
      "function linkBinomial(a, b) {",
      "  if (a.key > b.key) [a, b] = [b, a];",
      "  b.parent = a; b.sibling = a.child;",
      "  a.child = b; a.degree++;",
      "  return a;",
      "}",
    ],
    activeLines: { insert: 4, merge: 2 },
  },

  fibonacciHeap: {
    id: "fibonacciHeap",
    tier: "advanced",
    category: "Advanced Heap Variants",
    renderer: "treeViz",
    quizSlug: "advanced-heaps",
    name: "Fibonacci Heap",
    timeComplexity: "Insert / Merge / DecreaseKey: O(1) amortized, ExtractMin: O(log n)",
    spaceComplexity: "O(n)",
    description:
      "Lazy root-list forest with cascading cuts giving O(1) amortized decreaseKey for Dijkstra & Prim.",
    overview:
      "A Fibonacci Heap defers tree consolidation until extractMin(), allowing insert, merge, and decreaseKey to run in O(1) amortized time via lazy cuts and cascading-cut marks.",
    howItWorks: [
      "Insert simply adds a degree-0 node to the circular root list and updates minPtr.",
      "decreaseKey cuts a node to the root list if it violates heap order; if parent was already marked, cascade upward.",
      "extractMin removes minPtr, promotes its children, and consolidates equal-degree roots.",
    ],
    example: {
      input: "decreaseKey(18 -> 4) on marked child",
      output: "Cuts node 4 to root list, updates minPtr = 4 in O(1) amortized",
    },
    keyPoints: [
      "Improves theoretical Dijkstra to O(E + V log V) and Prim to O(E + V log V).",
      "High pointer overhead makes Binary/Pairing Heaps faster in most practical workloads.",
      "Node degrees stay <= O(log n) thanks to Fibonacci number growth bounds.",
    ],
    fileName: "FibonacciHeap.js",
    codeLines: [
      "function decreaseKey(heap, x, newKey) {",
      "  x.key = newKey;",
      "  const p = x.parent;",
      "  if (p && x.key < p.key) { cut(heap, x, p); cascadingCut(heap, p); }",
      "  if (x.key < heap.min.key) heap.min = x;",
      "}",
    ],
    activeLines: { insert: 5, cut: 4, consolidate: 5 },
  },

  pairingHeap: {
    id: "pairingHeap",
    tier: "advanced",
    category: "Advanced Heap Variants",
    renderer: "treeViz",
    quizSlug: "advanced-heaps",
    name: "Pairing Heap",
    timeComplexity: "Insert / Merge: O(1), ExtractMin: O(log n) amortized",
    spaceComplexity: "O(n)",
    description:
      "Simple multi-way self-adjusting heap whose two-pass sibling pairing beats Fibonacci Heaps in practice.",
    overview:
      "A Pairing Heap is a single multi-way min-heap tree with no degree or mark metadata. Merging two heaps links the larger root as the first child of the smaller root in O(1). extractMin pairs children left-to-right, then merges right-to-left.",
    howItWorks: [
      "meld(a, b): attach whichever root has the larger key as a child of the smaller root.",
      "insert(x): meld(root, singleNode(x)) in O(1).",
      "extractMin(): remove root, pair its children in two passes (left-to-right pairs, then right-to-left).",
    ],
    example: {
      input: "extractMin() with 4 children [8, 12, 5, 20]",
      output: "Pass 1: meld(8,12)->8, meld(5,20)->5 | Pass 2: meld(8,5)->5",
    },
    keyPoints: [
      "Dramatically simpler and faster in practice than Fibonacci Heaps.",
      "No Fibonacci degree arrays or cascading-cut marks needed.",
      "Used in Boost, GNU libstdc++, and modern priority-queue implementations.",
    ],
    fileName: "PairingHeap.js",
    codeLines: [
      "function meld(a, b) {",
      "  if (!a) return b; if (!b) return a;",
      "  if (a.key <= b.key) { a.children.unshift(b); return a; }",
      "  b.children.unshift(a); return b;",
      "}",
    ],
    activeLines: { insert: 3, pair: 3 },
  },
};
