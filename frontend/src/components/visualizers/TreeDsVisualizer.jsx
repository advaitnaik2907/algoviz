import { useEffect, useState } from "react";
import {
  buildTreeOperationSteps,
  createTreeInitialState,
  getDisplayTrees,
} from "../../utils/treeEngine";

function layoutTreeForest(roots) {
  const nodes = [];
  const edges = [];
  let leafCounter = 0;

  function measure(node, depth) {
    const visibleChildren = (node.children || []).filter(Boolean);
    if (visibleChildren.length === 0) {
      const x = leafCounter * 74 + 48;
      leafCounter += 1;
      const y = depth * 72 + 40;
      const item = { ...node, x, y };
      nodes.push(item);
      return item;
    }

    const laidChildren = visibleChildren.map((c) => measure(c, depth + 1));
    const minX = laidChildren[0].x;
    const maxX = laidChildren[laidChildren.length - 1].x;
    const x = (minX + maxX) / 2;
    const y = depth * 72 + 40;
    const item = { ...node, x, y };
    nodes.push(item);

    for (const child of laidChildren) {
      edges.push({
        id: `${node.id}->${child.id}`,
        x1: x,
        y1: y,
        x2: child.x,
        y2: child.y,
        label: child.edgeLabel || "",
        ghost: child.tone === "ghost",
      });
    }
    return item;
  }

  roots.forEach((root) => {
    measure(root, 0);
    leafCounter += 0.6;
  });

  const maxX = Math.max(480, ...nodes.map((n) => n.x + 54));
  const maxY = Math.max(260, ...nodes.map((n) => n.y + 48));
  return { nodes, edges, width: maxX, height: maxY };
}

function getToneColors(tone) {
  switch (tone) {
    case "red":
      return { fill: "#991b1b", stroke: "#f87171", text: "#ffffff" };
    case "black":
      return { fill: "#000000", stroke: "#a3a3a3", text: "#ffffff" };
    case "active":
      return { fill: "#92400e", stroke: "#f59e0b", text: "#fef3c7" };
    case "found":
      return { fill: "#14532d", stroke: "#22c55e", text: "#dcfce7" };
    case "lazy":
      return { fill: "#4c1d95", stroke: "#8b95ff", text: "#ede9fe" };
    case "ghost":
      return { fill: "transparent", stroke: "#141414", text: "#404040" };
    default:
      return { fill: "#141414", stroke: "#2c3480", text: "#ffffff" };
  }
}

function TreeDsVisualizer({ topic, onStep }) {
  const [state, setState] = useState(() => createTreeInitialState(topic.id));
  const [highlights, setHighlights] = useState({});
  const [valInput, setValInput] = useState("18");
  const [arg2Input, setArg2Input] = useState("25");
  const [wordInput, setWordInput] = useState("cart");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    `Ready — explore ${topic.name}.`
  );

  useEffect(() => {
    if (!isAnimating || stepIdx >= steps.length) return;
    const cur = steps[stepIdx];
    const timer = setTimeout(() => {
      setState(cur.state);
      setHighlights(cur.highlights || {});
      setStatusMessage(cur.message);
      onStep(cur);

      const next = stepIdx + 1;
      setStepIdx(next);
      if (next >= steps.length) setIsAnimating(false);
    }, 480);
    return () => clearTimeout(timer);
  }, [isAnimating, stepIdx, steps, onStep]);

  const launch = (generated) => {
    if (!generated || !generated.length) return;
    setSteps(generated);
    setStepIdx(0);
    setIsAnimating(true);
  };

  const resetAll = () => {
    setIsAnimating(false);
    setSteps([]);
    setStepIdx(0);
    setHighlights({});
    setState(createTreeInitialState(topic.id));
    setStatusMessage(`Reset ${topic.name}.`);
    onStep(null);
  };

  const roots = getDisplayTrees(topic.id, state, highlights);
  const { nodes, edges, width, height } = layoutTreeForest(roots);

  const isStringTree = ["trie", "radixTree", "ahoCorasick"].includes(topic.id);
  const isTwoArg = ["bst", "segmentTree", "persistentSegmentTree", "fenwickTree", "intervalTree"].includes(
    topic.id
  );
  const noInputNeeded = ["binaryTree", "treeTraversals", "heapPatterns"].includes(topic.id);

  return (
    <div className="ds-visualizer-card">
      <div className="ds-controls-bar">
        <div className="ds-input-group">
          {!noInputNeeded && isStringTree && (
            <input
              type="text"
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value)}
              placeholder={topic.id === "ahoCorasick" ? "Scan text" : "Word"}
              disabled={isAnimating}
            />
          )}
          {!noInputNeeded && !isStringTree && (
            <input
              type="number"
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              placeholder="Value / L"
              disabled={isAnimating}
            />
          )}
          {isTwoArg && (
            <input
              type="number"
              className="ds-index-input"
              value={arg2Input}
              onChange={(e) => setArg2Input(e.target.value)}
              placeholder="Arg 2"
              disabled={isAnimating}
            />
          )}
        </div>

        <div className="ds-op-buttons">
          {topic.id === "binaryTree" && (
            <button
              className="ds-btn-primary"
              disabled={isAnimating}
              onClick={() => launch(buildTreeOperationSteps(topic.id, state, "check"))}
            >
              Inspect Properties
            </button>
          )}

          {topic.id === "treeTraversals" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "inorder"))}>Inorder</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "preorder"))}>Preorder</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "postorder"))}>Postorder</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "bfs"))}>Level-Order</button>
            </>
          )}

          {["bst", "avlTree", "redBlackTree", "splayTree", "treap"].includes(topic.id) && (
            <>
              <button
                className="ds-btn-primary"
                disabled={isAnimating}
                onClick={() => launch(buildTreeOperationSteps(topic.id, state, "insert", Number(valInput) || 18))}
              >
                Insert
              </button>
              <button
                className="ds-btn-secondary"
                disabled={isAnimating}
                onClick={() => launch(buildTreeOperationSteps(topic.id, state, "search", Number(valInput) || 15))}
              >
                {topic.id === "splayTree" ? "Search & Splay" : "Search"}
              </button>
              {topic.id === "bst" && (
                <button
                  className="ds-btn-secondary"
                  disabled={isAnimating}
                  onClick={() =>
                    launch(buildTreeOperationSteps(topic.id, state, "lca", Number(valInput) || 5, Number(arg2Input) || 15))
                  }
                >
                  LCA(a, b)
                </button>
              )}
            </>
          )}

          {(topic.id === "bTree" || topic.id === "twoThreeTree") && (
            <button
              className="ds-btn-primary"
              disabled={isAnimating}
              onClick={() => launch(buildTreeOperationSteps(topic.id, state, "insert", Number(valInput) || 35))}
            >
              Insert Key
            </button>
          )}

          {topic.id === "trie" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "insert", wordInput))}>Insert</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "search", wordInput))}>Search</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "prefix", wordInput))}>StartsWith</button>
            </>
          )}

          {topic.id === "radixTree" && (
            <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "insert", wordInput))}>
              Insert Word
            </button>
          )}

          {topic.id === "ahoCorasick" && (
            <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "scan", wordInput === "cart" ? "ushers" : wordInput))}>
              Scan Text
            </button>
          )}

          {topic.id === "segmentTree" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "query", Number(valInput) || 0, Number(arg2Input) || 2))}>Query [L, R]</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "update", Number(valInput) || 1, Number(arg2Input) || 5))}>Add(idx, +delta)</button>
            </>
          )}

          {topic.id === "persistentSegmentTree" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "update", Number(valInput) || 1, Number(arg2Input) || 9))}>New Version (idx, val)</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "version", 0))}>View v0</button>
            </>
          )}

          {topic.id === "fenwickTree" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "prefix", Number(valInput) || 5))}>PrefixSum(i)</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "update", Number(valInput) || 2, Number(arg2Input) || 3))}>Add(i, delta)</button>
            </>
          )}

          {topic.id === "intervalTree" && (
            <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "query", Number(valInput) || 14, Number(arg2Input) || 16))}>
              Query Overlap [L, R]
            </button>
          )}

          {topic.id === "binaryHeap" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "insert", Number(valInput) || 7))}>Insert</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "extract"))}>Extract Root</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "toggleMode"))}>
                {state.mode === "min" ? "Switch to Max-Heap" : "Switch to Min-Heap"}
              </button>
            </>
          )}

          {topic.id === "heapPatterns" && (
            <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "run"))}>
              Run Top-3 Stream
            </button>
          )}

          {["binomialHeap", "fibonacciHeap", "pairingHeap"].includes(topic.id) && (
            <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildTreeOperationSteps(topic.id, state, "insert", Number(valInput) || 2))}>
              Insert Key
            </button>
          )}

          <button className="ds-btn-ghost" onClick={resetAll} disabled={isAnimating}>
            Reset
          </button>
        </div>
      </div>

      <div className="ds-canvas-box ds-svg-scroll">
        {nodes.length === 0 ? (
          <div className="ds-empty-hint">Empty tree — insert a value to visualize.</div>
        ) : (
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="ds-tree-svg"
          >
            {edges.map((e) => (
              <g key={e.id}>
                <line
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke={e.ghost ? "#141414" : "#404040"}
                  strokeWidth={e.ghost ? 1 : 2}
                  strokeDasharray={e.ghost ? "4 4" : undefined}
                />
                {e.label && (
                  <text
                    x={(e.x1 + e.x2) / 2}
                    y={(e.y1 + e.y2) / 2 - 4}
                    textAnchor="middle"
                    fill="#8b95ff"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {e.label}
                  </text>
                )}
              </g>
            ))}

            {nodes.map((n) => {
              const colors = getToneColors(n.tone);
              const wide = n.label.length > 4;
              return (
                <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
                  {wide ? (
                    <rect
                      x={-Math.max(28, n.label.length * 4.6)}
                      y={-18}
                      width={Math.max(56, n.label.length * 9.2)}
                      height={36}
                      rx={10}
                      fill={colors.fill}
                      stroke={colors.stroke}
                      strokeWidth={2}
                    />
                  ) : (
                    <circle
                      r={20}
                      fill={colors.fill}
                      stroke={colors.stroke}
                      strokeWidth={2}
                    />
                  )}
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={colors.text}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {n.label}
                  </text>
                  {n.subLabel && (
                    <text
                      y={29}
                      textAnchor="middle"
                      fill="#a3a3a3"
                      fontSize="10"
                    >
                      {n.subLabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="ds-status-bar">
        <span>{statusMessage}</span>
        {steps.length > 0 && (
          <span className="ds-step-pill">
            Step {Math.min(stepIdx, steps.length)} / {steps.length}
          </span>
        )}
      </div>
    </div>
  );
}

export default TreeDsVisualizer;
