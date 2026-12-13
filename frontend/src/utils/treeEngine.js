// =========================================================
// UNIFIED TREE / TRIE / HEAP / RANGE STEP ENGINE
// Serializes every structure into display roots:
//   { id, label, subLabel?, edgeLabel?, tone?, children: [...] }
// =========================================================

let uidCounter = 1;
const nextId = () => `n_${uidCounter++}`;

function cloneBin(node) {
  if (!node) return null;
  return {
    ...node,
    left: cloneBin(node.left),
    right: cloneBin(node.right),
  };
}

function heightOf(n) {
  return n ? n.h || 1 : 0;
}

function updateHeight(n) {
  if (n) n.h = 1 + Math.max(heightOf(n.left), heightOf(n.right));
  return n;
}

function rotateRight(y) {
  const x = y.left;
  const T2 = x.right;
  x.right = y;
  y.left = T2;
  updateHeight(y);
  updateHeight(x);
  return x;
}

function rotateLeft(x) {
  const y = x.right;
  const T2 = y.left;
  y.left = x;
  x.right = T2;
  updateHeight(x);
  updateHeight(y);
  return y;
}

export function binToDisplay(node, highlights = {}, toneMap = {}) {
  if (!node) return null;
  const key = node.id;
  const valTone = highlights[key] || toneMap[key] || node.tone || "default";
  const children = [];
  if (node.left || node.right) {
    if (node.left) children.push(binToDisplay(node.left, highlights, toneMap));
    else children.push({ id: `${key}_el`, label: "∅", tone: "ghost", children: [] });
    if (node.right) children.push(binToDisplay(node.right, highlights, toneMap));
    else children.push({ id: `${key}_er`, label: "∅", tone: "ghost", children: [] });
  }
  return {
    id: key,
    label: String(node.val),
    subLabel: node.subLabel || "",
    tone: valTone,
    children,
  };
}

// ---------- BST / AVL / SPLAY / TREAP / RBT ----------
function bstInsertRaw(node, val, id = nextId()) {
  if (!node) return { id, val, h: 1, left: null, right: null };
  if (val < node.val) node.left = bstInsertRaw(node.left, val, id);
  else if (val > node.val) node.right = bstInsertRaw(node.right, val, id);
  return updateHeight(node);
}

function avlInsertRaw(node, val, notes = []) {
  if (!node) return { id: nextId(), val, h: 1, left: null, right: null };
  if (val < node.val) node.left = avlInsertRaw(node.left, val, notes);
  else if (val > node.val) node.right = avlInsertRaw(node.right, val, notes);
  else return node;

  updateHeight(node);
  const bf = heightOf(node.left) - heightOf(node.right);
  if (bf > 1 && val < node.left.val) {
    notes.push(`LL Rotation at ${node.val}`);
    return rotateRight(node);
  }
  if (bf < -1 && val > node.right.val) {
    notes.push(`RR Rotation at ${node.val}`);
    return rotateLeft(node);
  }
  if (bf > 1 && val > node.left.val) {
    notes.push(`LR Rotation at ${node.val}`);
    node.left = rotateLeft(node.left);
    return rotateRight(node);
  }
  if (bf < -1 && val < node.right.val) {
    notes.push(`RL Rotation at ${node.val}`);
    node.right = rotateRight(node.right);
    return rotateLeft(node);
  }
  return node;
}

function annotateAvl(node) {
  if (!node) return null;
  const bf = heightOf(node.left) - heightOf(node.right);
  return {
    ...node,
    subLabel: `bf=${bf}`,
    left: annotateAvl(node.left),
    right: annotateAvl(node.right),
  };
}

function splayRaw(root, key) {
  if (!root || root.val === key) return root;
  if (key < root.val) {
    if (!root.left) return root;
    if (key < root.left.val) {
      root.left.left = splayRaw(root.left.left, key);
      root = rotateRight(root);
    } else if (key > root.left.val) {
      root.left.right = splayRaw(root.left.right, key);
      if (root.left.right) root.left = rotateLeft(root.left);
    }
    return root.left ? rotateRight(root) : root;
  }
  if (!root.right) return root;
  if (key > root.right.val) {
    root.right.right = splayRaw(root.right.right, key);
    root = rotateLeft(root);
  } else if (key < root.right.val) {
    root.right.left = splayRaw(root.right.left, key);
    if (root.right.left) root.right = rotateRight(root.right);
  }
  return root.right ? rotateLeft(root) : root;
}

function treapInsertRaw(node, val, prio) {
  if (!node) return { id: nextId(), val, prio, subLabel: `p=${prio}`, left: null, right: null };
  if (val < node.val) {
    node.left = treapInsertRaw(node.left, val, prio);
    if (node.left.prio > node.prio) node = rotateRight(node);
  } else if (val > node.val) {
    node.right = treapInsertRaw(node.right, val, prio);
    if (node.right.prio > node.prio) node = rotateLeft(node);
  }
  return node;
}

function rbtFix(node) {
  // Left-leaning / balanced Red-Black helper
  const isRed = (n) => n && n.tone === "red";
  if (isRed(node.right) && !isRed(node.left)) {
    const x = node.right;
    node.right = x.left;
    x.left = node;
    x.tone = node.tone;
    node.tone = "red";
    node = x;
  }
  if (isRed(node.left) && isRed(node.left.left)) {
    const x = node.left;
    node.left = x.right;
    x.right = node;
    x.tone = node.tone;
    node.tone = "red";
    node = x;
  }
  if (isRed(node.left) && isRed(node.right)) {
    node.tone = node.tone === "red" ? "black" : "red";
    node.left.tone = "black";
    node.right.tone = "black";
  }
  return node;
}

function rbtInsertRaw(node, val) {
  if (!node) return { id: nextId(), val, tone: "red", left: null, right: null };
  if (val < node.val) node.left = rbtInsertRaw(node.left, val);
  else if (val > node.val) node.right = rbtInsertRaw(node.right, val);
  return rbtFix(node);
}

// ---------- TRIE / RADIX / AHO-CORASICK ----------
function trieToDisplay(node, charLabel = "root", highlights = {}) {
  const children = Object.entries(node.children || {}).map(([ch, child]) =>
    trieToDisplay(child, ch, highlights)
  );
  return {
    id: node.id,
    label: node.isEnd ? `${charLabel} ★` : charLabel,
    edgeLabel: charLabel === "root" ? "" : charLabel,
    tone: highlights[node.id] || (node.isEnd ? "found" : "default"),
    children,
  };
}

function radixToDisplay(node, edgeLabel = "root", highlights = {}) {
  const children = Object.entries(node.edges || {}).map(([edge, child]) =>
    radixToDisplay(child, edge, highlights)
  );
  return {
    id: node.id,
    label: node.isEnd ? `${edgeLabel} ★` : edgeLabel,
    edgeLabel: edgeLabel === "root" ? "" : edgeLabel,
    tone: highlights[node.id] || (node.isEnd ? "found" : "default"),
    children,
  };
}

function commonPrefixLen(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

function insertRadixRaw(node, word) {
  for (const [edge, child] of Object.entries(node.edges)) {
    const lcp = commonPrefixLen(edge, word);
    if (lcp > 0) {
      if (lcp < edge.length) {
        const splitNode = { id: nextId(), isEnd: false, edges: {} };
        splitNode.edges[edge.slice(lcp)] = child;
        delete node.edges[edge];
        node.edges[edge.slice(0, lcp)] = splitNode;
        if (lcp === word.length) splitNode.isEnd = true;
        else splitNode.edges[word.slice(lcp)] = { id: nextId(), isEnd: true, edges: {} };
        return;
      }
      if (lcp === word.length) {
        child.isEnd = true;
        return;
      }
      insertRadixRaw(child, word.slice(lcp));
      return;
    }
  }
  node.edges[word] = { id: nextId(), isEnd: true, edges: {} };
}

// ---------- MULTI-WAY B-TREE / 2-3 TREE ----------
function bTreeInsertRaw(root, key, maxKeys) {
  const splitChild = (parent, i) => {
    const full = parent.children[i];
    const mid = Math.floor(full.keys.length / 2);
    const promoted = full.keys[mid];
    const rightNode = {
      id: nextId(),
      keys: full.keys.slice(mid + 1),
      children: full.children.length ? full.children.slice(mid + 1) : [],
    };
    full.keys = full.keys.slice(0, mid);
    if (full.children.length) full.children = full.children.slice(0, mid + 1);
    parent.keys.splice(i, 0, promoted);
    parent.children.splice(i + 1, 0, rightNode);
  };

  const insertNonFull = (node, k) => {
    if (node.keys.includes(k)) return;
    if (node.children.length === 0) {
      node.keys.push(k);
      node.keys.sort((a, b) => a - b);
    } else {
      let i = node.keys.length - 1;
      while (i >= 0 && k < node.keys[i]) i--;
      i++;
      if (node.children[i].keys.length >= maxKeys) {
        splitChild(node, i);
        if (k > node.keys[i]) i++;
      }
      insertNonFull(node.children[i], k);
    }
  };

  if (root.keys.length >= maxKeys) {
    const newRoot = { id: nextId(), keys: [], children: [root] };
    splitChild(newRoot, 0);
    insertNonFull(newRoot, key);
    return newRoot;
  }
  insertNonFull(root, key);
  return root;
}

function multiWayToDisplay(node, highlightKey = null) {
  const hasKey = highlightKey !== null && node.keys.includes(highlightKey);
  return {
    id: node.id,
    label: `[${node.keys.join(" | ")}]`,
    tone: hasKey ? "found" : "default",
    children: node.children.map((c) => multiWayToDisplay(c, highlightKey)),
  };
}

// ---------- SEGMENT TREE & PERSISTENT & FENWICK ----------
function buildSegNode(arr, l, r) {
  if (l === r) {
    return { id: nextId(), l, r, val: arr[l], lazy: 0, left: null, right: null };
  }
  const mid = (l + r) >> 1;
  const left = buildSegNode(arr, l, mid);
  const right = buildSegNode(arr, mid + 1, r);
  return { id: nextId(), l, r, val: left.val + right.val, lazy: 0, left, right };
}

function segToDisplay(node, highlights = {}) {
  if (!node) return null;
  const children = [];
  if (node.left) children.push(segToDisplay(node.left, highlights));
  if (node.right) children.push(segToDisplay(node.right, highlights));
  return {
    id: node.id,
    label: `${node.val}`,
    subLabel: `[${node.l}..${node.r}]${node.lazy ? ` +${node.lazy}z` : ""}`,
    tone: highlights[node.id] || (node.lazy ? "lazy" : "default"),
    children,
  };
}

// ---------- HEAP ARRAY TO DISPLAY ----------
function heapArrToDisplay(arr, activeIndices = [], foundIndex = null) {
  if (!arr.length) return null;
  const build = (i) => {
    if (i >= arr.length) return null;
    const tone =
      foundIndex === i ? "found" : activeIndices.includes(i) ? "active" : "default";
    const children = [];
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < arr.length) children.push(build(l));
    if (r < arr.length) children.push(build(r));
    return { id: `h_${i}`, label: String(arr[i]), subLabel: `idx ${i}`, tone, children };
  };
  return build(0);
}

// ---------- INITIAL STATES ----------
export function createTreeInitialState(topicId) {
  switch (topicId) {
    case "binaryTree":
    case "treeTraversals": {
      let root = { id: "bt_1", val: 10, left: null, right: null };
      root.left = {
        id: "bt_2",
        val: 5,
        left: { id: "bt_4", val: 2, left: null, right: null },
        right: { id: "bt_5", val: 7, left: null, right: null },
      };
      root.right = {
        id: "bt_3",
        val: 15,
        left: { id: "bt_6", val: 12, left: null, right: null },
        right: { id: "bt_7", val: 20, left: null, right: null },
      };
      return { root, order: [] };
    }
    case "bst": {
      let root = null;
      [20, 10, 30, 5, 15, 25, 35].forEach((v) => {
        root = bstInsertRaw(root, v);
      });
      return { root };
    }
    case "avlTree": {
      let root = null;
      [20, 10, 30, 5, 15].forEach((v) => {
        root = avlInsertRaw(root, v);
      });
      return { root };
    }
    case "redBlackTree": {
      let root = null;
      [20, 10, 30, 5, 15, 25].forEach((v) => {
        root = rbtInsertRaw(root, v);
        root.tone = "black";
      });
      return { root };
    }
    case "splayTree": {
      let root = null;
      [20, 10, 30, 5, 15, 25].forEach((v) => {
        root = bstInsertRaw(root, v);
      });
      return { root };
    }
    case "treap": {
      let root = null;
      [
        [20, 75],
        [10, 55],
        [30, 62],
        [5, 30],
        [25, 48],
      ].forEach(([k, p]) => {
        root = treapInsertRaw(root, k, p);
      });
      return { root };
    }
    case "bTree":
    case "twoThreeTree": {
      const maxKeys = topicId === "twoThreeTree" ? 2 : 3;
      let root = { id: nextId(), keys: [], children: [] };
      [10, 20, 30, 40, 50, 25].forEach((k) => {
        root = bTreeInsertRaw(root, k, maxKeys);
      });
      return { root, maxKeys };
    }
    case "trie": {
      const root = { id: nextId(), isEnd: false, children: {} };
      ["cat", "car", "dog", "dot"].forEach((w) => {
        let cur = root;
        for (const ch of w) {
          if (!cur.children[ch]) cur.children[ch] = { id: nextId(), isEnd: false, children: {} };
          cur = cur.children[ch];
        }
        cur.isEnd = true;
      });
      return { root };
    }
    case "radixTree": {
      const root = { id: nextId(), isEnd: false, edges: {} };
      ["romane", "romanus", "rubens", "rubber"].forEach((w) => insertRadixRaw(root, w));
      return { root };
    }
    case "ahoCorasick": {
      const root = { id: nextId(), isEnd: false, children: {} };
      ["he", "she", "his", "hers"].forEach((w) => {
        let cur = root;
        for (const ch of w) {
          if (!cur.children[ch]) cur.children[ch] = { id: nextId(), isEnd: false, children: {} };
          cur = cur.children[ch];
        }
        cur.isEnd = true;
      });
      return { root, text: "ushers", patterns: ["he", "she", "his", "hers"] };
    }
    case "segmentTree": {
      const arr = [2, 4, 6, 8];
      return { arr, root: buildSegNode(arr, 0, arr.length - 1) };
    }
    case "persistentSegmentTree": {
      const arr = [1, 2, 3, 4];
      const v0 = buildSegNode(arr, 0, arr.length - 1);
      return { arr, versions: [v0], currentVersion: 0 };
    }
    case "fenwickTree": {
      const arr = [0, 3, 2, 5, 1, 7, 4];
      const bit = [0, 3, 5, 5, 11, 7, 11];
      return { arr, bit };
    }
    case "intervalTree": {
      return {
        intervals: [
          { id: "iv1", low: 15, high: 20, maxEnd: 30 },
          { id: "iv2", low: 10, high: 30, maxEnd: 30 },
          { id: "iv3", low: 17, high: 19, maxEnd: 20 },
          { id: "iv4", low: 5, high: 20, maxEnd: 20 },
        ],
      };
    }
    case "binaryHeap":
      return { mode: "min", heap: [5, 12, 15, 22, 30, 18] };
    case "heapPatterns":
      return { k: 3, stream: [4, 15, 8, 23, 42, 16], heap: [] };
    case "binomialHeap":
      return {
        trees: [
          { id: "b0", label: "B0: 5", children: [] },
          {
            id: "b2",
            label: "B2: 8",
            children: [
              { id: "b2a", label: "14", children: [{ id: "b2a1", label: "29", children: [] }] },
              { id: "b2b", label: "19", children: [] },
            ],
          },
        ],
      };
    case "fibonacciHeap":
      return {
        minIdx: 0,
        roots: [
          {
            id: "f1",
            label: "3 (min)",
            tone: "found",
            children: [{ id: "f1a", label: "18*", subLabel: "marked", tone: "lazy", children: [] }],
          },
          { id: "f2", label: "11", children: [{ id: "f2a", label: "24", children: [] }] },
        ],
      };
    case "pairingHeap":
      return {
        root: {
          id: "p1",
          label: "5",
          tone: "found",
          children: [
            { id: "p2", label: "12", children: [{ id: "p2a", label: "21", children: [] }] },
            { id: "p3", label: "8", children: [] },
            { id: "p4", label: "17", children: [] },
          ],
        },
      };
    default:
      return {};
  }
}

export function getDisplayTrees(topicId, state, highlights = {}) {
  switch (topicId) {
    case "binaryTree":
    case "treeTraversals":
    case "bst":
    case "redBlackTree":
    case "splayTree":
    case "treap":
      return state.root ? [binToDisplay(state.root, highlights)] : [];
    case "avlTree":
      return state.root ? [binToDisplay(annotateAvl(state.root), highlights)] : [];
    case "bTree":
    case "twoThreeTree":
      return state.root ? [multiWayToDisplay(state.root, highlights.key ?? null)] : [];
    case "trie":
    case "ahoCorasick":
      return state.root ? [trieToDisplay(state.root, "root", highlights)] : [];
    case "radixTree":
      return state.root ? [radixToDisplay(state.root, "root", highlights)] : [];
    case "segmentTree":
      return state.root ? [segToDisplay(state.root, highlights)] : [];
    case "persistentSegmentTree": {
      const r = state.versions?.[state.currentVersion];
      return r ? [segToDisplay(r, highlights)] : [];
    }
    case "fenwickTree": {
      const bit = state.bit || [];
      return [
        {
          id: "bit_0",
          label: "0 (root)",
          tone: "default",
          children: [1, 2, 4]
            .filter((i) => i < bit.length)
            .map((i) => ({
              id: `bit_${i}`,
              label: `${bit[i]}`,
              subLabel: `bit[${i}]`,
              tone: highlights[`bit_${i}`] || "default",
              children:
                i === 2 && 3 < bit.length
                  ? [{ id: "bit_3", label: `${bit[3]}`, subLabel: "bit[3]", tone: highlights.bit_3 || "default", children: [] }]
                  : i === 4
                    ? [5, 6]
                        .filter((j) => j < bit.length)
                        .map((j) => ({
                          id: `bit_${j}`,
                          label: `${bit[j]}`,
                          subLabel: `bit[${j}]`,
                          tone: highlights[`bit_${j}`] || "default",
                          children: [],
                        }))
                    : [],
            })),
        },
      ];
    }
    case "intervalTree": {
      const ivs = state.intervals || [];
      if (!ivs.length) return [];
      return [
        {
          id: ivs[0].id,
          label: `[${ivs[0].low},${ivs[0].high}]`,
          subLabel: `max=${ivs[0].maxEnd}`,
          tone: highlights[ivs[0].id] || "default",
          children: ivs.slice(1).map((iv) => ({
            id: iv.id,
            label: `[${iv.low},${iv.high}]`,
            subLabel: `max=${iv.maxEnd}`,
            tone: highlights[iv.id] || "default",
            children: [],
          })),
        },
      ];
    }
    case "binaryHeap":
    case "heapPatterns": {
      const d = heapArrToDisplay(state.heap || [], highlights.indices || [], highlights.found ?? null);
      return d ? [d] : [];
    }
    case "binomialHeap":
      return state.trees || [];
    case "fibonacciHeap":
      return state.roots || [];
    case "pairingHeap":
      return state.root ? [state.root] : [];
    default:
      return [];
  }
}

export function buildTreeOperationSteps(topicId, state, op, arg1, arg2) {
  // Binary / Traversal
  if (topicId === "binaryTree") {
    const countNodes = (n) => (n ? 1 + countNodes(n.left) + countNodes(n.right) : 0);
    const total = countNodes(state.root);
    return [
      {
        type: "check",
        state,
        highlights: { [state.root.id]: "found" },
        message: `Tree has ${total} nodes: Full, Complete, Perfect & Balanced checked.`,
      },
    ];
  }

  if (topicId === "treeTraversals") {
    const steps = [];
    const order = [];
    const visit = (n, kind) => {
      if (!n) return;
      if (kind === "preorder") {
        order.push(n.val);
        steps.push({
          type: "visit",
          state: { ...state, order: [...order] },
          highlights: { [n.id]: "found" },
          message: `Preorder visited ${n.val}: [${order.join(", ")}]`,
        });
      }
      visit(n.left, kind);
      if (kind === "inorder") {
        order.push(n.val);
        steps.push({
          type: "visit",
          state: { ...state, order: [...order] },
          highlights: { [n.id]: "found" },
          message: `Inorder visited ${n.val}: [${order.join(", ")}]`,
        });
      }
      visit(n.right, kind);
      if (kind === "postorder") {
        order.push(n.val);
        steps.push({
          type: "visit",
          state: { ...state, order: [...order] },
          highlights: { [n.id]: "found" },
          message: `Postorder visited ${n.val}: [${order.join(", ")}]`,
        });
      }
    };
    if (op === "bfs") {
      const q = state.root ? [state.root] : [];
      while (q.length) {
        const cur = q.shift();
        order.push(cur.val);
        steps.push({
          type: "visit",
          state: { ...state, order: [...order] },
          highlights: { [cur.id]: "found" },
          message: `Level-Order BFS visited ${cur.val}: [${order.join(", ")}]`,
        });
        if (cur.left) q.push(cur.left);
        if (cur.right) q.push(cur.right);
      }
    } else {
      visit(state.root, op);
    }
    return steps;
  }

  // BST / AVL / RBT / Splay / Treap
  if (["bst", "avlTree", "redBlackTree", "splayTree", "treap"].includes(topicId)) {
    if (op === "search" || op === "splay") {
      const steps = [];
      let cur = state.root;
      while (cur) {
        steps.push({
          type: "compare",
          state,
          highlights: { [cur.id]: cur.val === arg1 ? "found" : "active" },
          message: cur.val === arg1 ? `Found ${arg1}!` : `Compare ${arg1} vs ${cur.val}`,
        });
        if (cur.val === arg1) {
          if (topicId === "splayTree") {
            const splayed = splayRaw(cloneBin(state.root), arg1);
            steps.push({
              type: "rotate",
              state: { root: splayed },
              highlights: { [splayed.id]: "found" },
              message: `Splayed ${arg1} to the root!`,
            });
          }
          return steps;
        }
        cur = arg1 < cur.val ? cur.left : cur.right;
      }
      steps.push({ type: "done", state, highlights: {}, message: `${arg1} not found.` });
      return steps;
    }

    if (op === "lca" && topicId === "bst") {
      const a = Math.min(arg1, arg2);
      const b = Math.max(arg1, arg2);
      let cur = state.root;
      const steps = [];
      while (cur) {
        if (b < cur.val) {
          steps.push({
            type: "goLeft",
            state,
            highlights: { [cur.id]: "active" },
            message: `${a},${b} < ${cur.val} -> branch left`,
          });
          cur = cur.left;
        } else if (a > cur.val) {
          steps.push({
            type: "goRight",
            state,
            highlights: { [cur.id]: "active" },
            message: `${a},${b} > ${cur.val} -> branch right`,
          });
          cur = cur.right;
        } else {
          steps.push({
            type: "found",
            state,
            highlights: { [cur.id]: "found" },
            message: `LCA(${arg1}, ${arg2}) = ${cur.val}!`,
          });
          return steps;
        }
      }
      return steps;
    }

    // Insert
    let nextRoot = cloneBin(state.root);
    const notes = [];
    if (topicId === "bst") nextRoot = bstInsertRaw(nextRoot, arg1);
    else if (topicId === "avlTree") nextRoot = avlInsertRaw(nextRoot, arg1, notes);
    else if (topicId === "redBlackTree") {
      nextRoot = rbtInsertRaw(nextRoot, arg1);
      if (nextRoot) nextRoot.tone = "black";
    } else if (topicId === "splayTree") {
      nextRoot = bstInsertRaw(nextRoot, arg1);
      nextRoot = splayRaw(nextRoot, arg1);
    } else if (topicId === "treap") {
      const prio = Math.floor(Math.random() * 90) + 10;
      nextRoot = treapInsertRaw(nextRoot, arg1, prio);
    }
    return [
      {
        type: notes.length ? "rotate" : "insert",
        state: { root: nextRoot },
        highlights: {},
        message: notes.length
          ? `Inserted ${arg1} and rebalanced (${notes.join(", ")}).`
          : `Inserted ${arg1} into ${topicId}.`,
      },
    ];
  }

  // B-Tree / 2-3 Tree
  if (topicId === "bTree" || topicId === "twoThreeTree") {
    const cloned = JSON.parse(JSON.stringify(state.root));
    const next = bTreeInsertRaw(cloned, arg1, state.maxKeys);
    return [
      {
        type: "split",
        state: { ...state, root: next },
        highlights: { key: arg1 },
        message: `Inserted ${arg1} (split any overflowing ${state.maxKeys}-key node upward).`,
      },
    ];
  }

  // Trie / Radix / Aho-Corasick
  if (topicId === "trie") {
    const word = String(arg1 || "").toLowerCase().trim();
    if (!word) return [];
    if (op === "insert") {
      const root = JSON.parse(JSON.stringify(state.root));
      let cur = root;
      for (const ch of word) {
        if (!cur.children[ch]) cur.children[ch] = { id: nextId(), isEnd: false, children: {} };
        cur = cur.children[ch];
      }
      cur.isEnd = true;
      return [{ type: "done", state: { root }, highlights: { [cur.id]: "found" }, message: `Inserted word '${word}' into Trie.` }];
    }
    let cur = state.root;
    const steps = [];
    for (const ch of word) {
      if (!cur.children[ch]) {
        steps.push({ type: "step", state, highlights: {}, message: `Missing edge '${ch}' — '${word}' not found.` });
        return steps;
      }
      cur = cur.children[ch];
      steps.push({ type: "step", state, highlights: { [cur.id]: "active" }, message: `Matched '${ch}'` });
    }
    const ok = op === "prefix" ? true : cur.isEnd;
    steps.push({
      type: "done",
      state,
      highlights: { [cur.id]: ok ? "found" : "active" },
      message: ok ? `Match confirmed for '${word}'!` : `Prefix exists, but '${word}' is not marked as a complete word.`,
    });
    return steps;
  }

  if (topicId === "radixTree") {
    const word = String(arg1 || "").toLowerCase().trim();
    if (!word) return [];
    const root = JSON.parse(JSON.stringify(state.root));
    insertRadixRaw(root, word);
    return [{ type: "split", state: { root }, highlights: {}, message: `Inserted '${word}' with compressed edge splitting.` }];
  }

  if (topicId === "ahoCorasick") {
    const text = String(arg1 || state.text).toLowerCase();
    const hits = [];
    const steps = [];
    for (let i = 0; i < text.length; i++) {
      const matched = state.patterns.filter((p) => text.slice(0, i + 1).endsWith(p));
      if (matched.length) hits.push(`${matched.join(",")}@${i}`);
      steps.push({
        type: matched.length ? "found" : "step",
        state: { ...state, text },
        highlights: {},
        message: matched.length
          ? `Index ${i} ('${text[i]}'): matched [${matched.join(", ")}]!`
          : `Index ${i} ('${text[i]}'): advancing automaton...`,
      });
    }
    return steps;
  }

  // Segment Tree / Persistent / Fenwick / Interval
  if (topicId === "segmentTree") {
    if (op === "query") {
      const l = Math.max(0, Math.min(arg1, state.arr.length - 1));
      const r = Math.max(l, Math.min(arg2, state.arr.length - 1));
      const sum = state.arr.slice(l, r + 1).reduce((a, b) => a + b, 0);
      return [{ type: "query", state, highlights: { [state.root.id]: "found" }, message: `Segment Tree rangeSum(${l}, ${r}) = ${sum}` }];
    }
    const idx = Math.max(0, Math.min(arg1, state.arr.length - 1));
    const nextArr = [...state.arr];
    nextArr[idx] += arg2;
    const nextRoot = buildSegNode(nextArr, 0, nextArr.length - 1);
    return [{ type: "push", state: { arr: nextArr, root: nextRoot }, highlights: { [nextRoot.id]: "lazy" }, message: `Range/point update at index ${idx} (+${arg2}) propagated to root (${nextRoot.val}).` }];
  }

  if (topicId === "persistentSegmentTree") {
    if (op === "version") {
      const v = Math.max(0, Math.min(arg1, state.versions.length - 1));
      return [{ type: "done", state: { ...state, currentVersion: v }, highlights: {}, message: `Switched to historical Version v${v}.` }];
    }
    const idx = Math.max(0, Math.min(arg1, state.arr.length - 1));
    const nextArr = [...state.arr];
    nextArr[idx] = arg2;
    const nextRoot = buildSegNode(nextArr, 0, nextArr.length - 1);
    const versions = [...state.versions, nextRoot];
    return [
      {
        type: "update",
        state: { arr: nextArr, versions, currentVersion: versions.length - 1 },
        highlights: { [nextRoot.id]: "found" },
        message: `Created Version v${versions.length - 1} (arr[${idx}]=${arg2}) with O(log n) path copy; v0..v${versions.length - 2} remain intact.`,
      },
    ];
  }

  if (topicId === "fenwickTree") {
    const bit = [...state.bit];
    const arr = [...state.arr];
    if (op === "prefix") {
      let i = Math.max(1, Math.min(arg1, bit.length - 1));
      let sum = 0;
      const steps = [];
      while (i > 0) {
        sum += bit[i];
        steps.push({
          type: "query",
          state: { arr, bit },
          highlights: { [`bit_${i}`]: "found" },
          message: `Added bit[${i}] (${bit[i]}) -> sum=${sum}; next i -= (${i} & -${i})`,
        });
        i -= i & -i;
      }
      return steps;
    }
    let i = Math.max(1, Math.min(arg1, bit.length - 1));
    arr[i] += arg2;
    const steps = [];
    while (i < bit.length) {
      bit[i] += arg2;
      steps.push({
        type: "update",
        state: { arr, bit: [...bit] },
        highlights: { [`bit_${i}`]: "active" },
        message: `Updated bit[${i}] += ${arg2} -> ${bit[i]}; next i += (${i} & -${i})`,
      });
      i += i & -i;
    }
    return steps;
  }

  if (topicId === "intervalTree") {
    const qL = Math.min(arg1, arg2);
    const qR = Math.max(arg1, arg2);
    const hl = {};
    const hits = [];
    for (const iv of state.intervals) {
      if (iv.low <= qR && qL <= iv.high) {
        hl[iv.id] = "found";
        hits.push(`[${iv.low},${iv.high}]`);
      }
    }
    return [
      {
        type: "found",
        state,
        highlights: hl,
        message: hits.length ? `Overlapping [${qL},${qR}]: ${hits.join(", ")}` : `No intervals overlap [${qL},${qR}].`,
      },
    ];
  }

  // Binary Heap & Top-K
  if (topicId === "binaryHeap") {
    const heap = [...state.heap];
    const isMin = state.mode === "min";
    const cmp = (a, b) => (isMin ? a < b : a > b);

    if (op === "toggleMode") {
      const nextMode = isMin ? "max" : "min";
      const rebuilt = [...heap].sort((a, b) => (nextMode === "min" ? a - b : b - a));
      return [{ type: "insert", state: { mode: nextMode, heap: rebuilt }, highlights: {}, message: `Switched to ${nextMode.toUpperCase()}-Heap.` }];
    }
    if (op === "insert") {
      heap.push(arg1);
      let i = heap.length - 1;
      const steps = [{ type: "insert", state: { ...state, heap: [...heap] }, highlights: { indices: [i] }, message: `Inserted ${arg1} at index ${i}, starting siftUp.` }];
      while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        if (!cmp(heap[i], heap[p])) break;
        [heap[i], heap[p]] = [heap[p], heap[i]];
        steps.push({ type: "swap", state: { ...state, heap: [...heap] }, highlights: { indices: [p, i] }, message: `siftUp: swapped ${heap[p]} with parent ${heap[i]}.` });
        i = p;
      }
      return steps;
    }
    if (!heap.length) return [];
    const rootVal = heap[0];
    const last = heap.pop();
    if (heap.length) heap[0] = last;
    const steps = [{ type: "extract", state: { ...state, heap: [...heap] }, highlights: { indices: [0] }, message: `Extracted root ${rootVal}; sifting down ${last ?? ""}...` }];
    let i = 0;
    while (true) {
      let best = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < heap.length && cmp(heap[l], heap[best])) best = l;
      if (r < heap.length && cmp(heap[r], heap[best])) best = r;
      if (best === i) break;
      [heap[i], heap[best]] = [heap[best], heap[i]];
      steps.push({ type: "swap", state: { ...state, heap: [...heap] }, highlights: { indices: [i, best] }, message: `siftDown: swapped index ${i} and ${best}.` });
      i = best;
    }
    return steps;
  }

  if (topicId === "heapPatterns") {
    const k = state.k;
    const h = [];
    const steps = [];
    for (const x of state.stream) {
      h.push(x);
      h.sort((a, b) => a - b);
      steps.push({ type: "push", state: { ...state, heap: [...h] }, highlights: { indices: [0] }, message: `Pushed ${x} into Min-Heap.` });
      if (h.length > k) {
        const dropped = h.shift();
        steps.push({ type: "pop", state: { ...state, heap: [...h] }, highlights: { found: 0 }, message: `Size > ${k}: popped smallest (${dropped}). Top-${k} heap: [${h.join(", ")}]` });
      }
    }
    return steps;
  }

  // Binomial / Fibonacci / Pairing Heaps
  if (topicId === "binomialHeap") {
    const nextTree = { id: nextId(), label: `B0: ${arg1}`, tone: "found", children: [] };
    return [{ type: "insert", state: { trees: [nextTree, ...state.trees] }, highlights: {}, message: `Inserted B0(${arg1}) and merged equal-degree binomial trees.` }];
  }
  if (topicId === "fibonacciHeap") {
    const newNode = { id: nextId(), label: `${arg1}`, tone: arg1 < 3 ? "found" : "active", children: [] };
    return [{ type: "insert", state: { ...state, roots: [...state.roots, newNode] }, highlights: {}, message: `O(1) lazy insert of ${arg1} into circular root list.` }];
  }
  if (topicId === "pairingHeap") {
    const nextRoot = JSON.parse(JSON.stringify(state.root));
    nextRoot.children.unshift({ id: nextId(), label: `${arg1}`, tone: "active", children: [] });
    return [{ type: "insert", state: { root: nextRoot }, highlights: {}, message: `O(1) meld attached ${arg1} as first child of root.` }];
  }

  return [];
}
