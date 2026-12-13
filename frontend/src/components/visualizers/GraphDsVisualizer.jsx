import { useEffect, useState } from "react";
import { buildGraphSteps, createGraphInitialState } from "../../utils/specialEngine";

function GraphDsVisualizer({ topic, onStep }) {
  const [state, setState] = useState(() => createGraphInitialState(topic.id));
  const [arg1, setArg1] = useState("0");
  const [arg2, setArg2] = useState("4");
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
      setStatusMessage(cur.message);
      onStep(cur);

      const next = stepIdx + 1;
      setStepIdx(next);
      if (next >= steps.length) setIsAnimating(false);
    }, 520);
    return () => clearTimeout(timer);
  }, [isAnimating, stepIdx, steps, onStep]);

  const launch = (generated) => {
    if (!generated.length) return;
    setSteps(generated);
    setStepIdx(0);
    setIsAnimating(true);
  };

  const resetAll = () => {
    setIsAnimating(false);
    setSteps([]);
    setStepIdx(0);
    setState(createGraphInitialState(topic.id));
    setStatusMessage(`Reset ${topic.name}.`);
    onStep(null);
  };

  const renderEdges = () => {
    if (topic.id === "dsu") {
      return state.parent.map((p, idx) => {
        if (p === idx) return null;
        const u = state.nodes[idx];
        const v = state.nodes[p];
        return (
          <line
            key={`${idx}-${p}`}
            x1={u.x}
            y1={u.y}
            x2={v.x}
            y2={v.y}
            stroke="#2c3480"
            strokeWidth={2.5}
          />
        );
      });
    }

    return state.edges.map(([uIdx, vIdx, meta], idx) => {
      const u = state.nodes[uIdx];
      const v = state.nodes[vIdx];
      const isHeavy = meta === "heavy";
      return (
        <g key={idx}>
          <line
            x1={u.x}
            y1={u.y}
            x2={v.x}
            y2={v.y}
            stroke={isHeavy ? "#f59e0b" : "#404040"}
            strokeWidth={isHeavy ? 3.5 : 2}
            strokeDasharray={meta === "light" ? "5 4" : undefined}
          />
          {typeof meta === "number" && (
            <text
              x={(u.x + v.x) / 2}
              y={(u.y + v.y) / 2 - 6}
              textAnchor="middle"
              fill="#8b95ff"
              fontSize="11"
              fontWeight="700"
            >
              {meta}
            </text>
          )}
        </g>
      );
    });
  };

  return (
    <div className="ds-visualizer-card">
      <div className="ds-controls-bar">
        <div className="ds-input-group">
          {(topic.id === "graphRepresentations" ||
            topic.id === "graphTraversals" ||
            topic.id === "dsu") && (
            <input
              type="number"
              className="ds-index-input"
              value={arg1}
              onChange={(e) => setArg1(e.target.value)}
              placeholder="u / start"
              disabled={isAnimating}
            />
          )}
          {(topic.id === "graphRepresentations" || topic.id === "dsu") && (
            <input
              type="number"
              className="ds-index-input"
              value={arg2}
              onChange={(e) => setArg2(e.target.value)}
              placeholder="v"
              disabled={isAnimating}
            />
          )}
        </div>

        <div className="ds-op-buttons">
          {topic.id === "graphRepresentations" && (
            <>
              <button
                className="ds-btn-primary"
                disabled={isAnimating}
                onClick={() =>
                  launch(buildGraphSteps(topic.id, state, "addEdge", Number(arg1) || 0, Number(arg2) || 4))
                }
              >
                Add Edge (u, v)
              </button>
              <button
                className="ds-btn-secondary"
                disabled={isAnimating}
                onClick={() => launch(buildGraphSteps(topic.id, state, "toggleDirected"))}
              >
                {state.directed ? "Make Undirected" : "Make Directed"}
              </button>
            </>
          )}

          {topic.id === "graphTraversals" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildGraphSteps(topic.id, state, "bfs", Number(arg1) || 0))}>Run BFS</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildGraphSteps(topic.id, state, "dfs", Number(arg1) || 0))}>Run DFS</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildGraphSteps(topic.id, state, "topo"))}>Kahn&apos;s Topo Sort</button>
            </>
          )}

          {topic.id === "dsu" && (
            <>
              <button
                className="ds-btn-primary"
                disabled={isAnimating}
                onClick={() =>
                  launch(buildGraphSteps(topic.id, state, "union", Number(arg1) || 0, Number(arg2) || 1))
                }
              >
                Union(a, b)
              </button>
              <button
                className="ds-btn-secondary"
                disabled={isAnimating}
                onClick={() => launch(buildGraphSteps(topic.id, state, "find", Number(arg1) || 0))}
              >
                Find(x)
              </button>
            </>
          )}

          {topic.id === "treeDecomposition" && (
            <>
              <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildGraphSteps(topic.id, state, "hld"))}>Highlight HLD Chains</button>
              <button className="ds-btn-secondary" disabled={isAnimating} onClick={() => launch(buildGraphSteps(topic.id, state, "centroid"))}>Find Centroid</button>
            </>
          )}

          {topic.id === "dynamicTrees" && (
            <button className="ds-btn-primary" disabled={isAnimating} onClick={() => launch(buildGraphSteps(topic.id, state, "euler"))}>
              Show Euler Tour &amp; Preferred Path
            </button>
          )}

          <button className="ds-btn-ghost" onClick={resetAll} disabled={isAnimating}>
            Reset
          </button>
        </div>
      </div>

      <div className="ds-canvas-box ds-graph-layout">
        <svg width="470" height="275" viewBox="0 0 470 275" className="ds-tree-svg">
          {renderEdges()}
          {state.nodes.map((node) => {
            const isVisited = state.visited?.includes(node.id);
            const isActive =
              state.activeNode === node.id || state.active?.includes(node.id);
            const fill = isActive ? "#92400e" : isVisited ? "#14532d" : "#141414";
            const stroke = isActive ? "#f59e0b" : isVisited ? "#22c55e" : "#2c3480";
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <circle r={20} fill={fill} stroke={stroke} strokeWidth={2.5} />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#ffffff"
                  fontSize="13"
                  fontWeight="700"
                >
                  {node.label}
                </text>
                {topic.id === "dsu" && (
                  <text y={31} textAnchor="middle" fill="#a3a3a3" fontSize="10">
                    p={state.nodes[state.parent[node.id]].label}, r={state.rank[node.id]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {topic.id === "graphRepresentations" && (
          <div className="ds-rep-panel">
            <strong>Adjacency List ({state.directed ? "Directed" : "Undirected"})</strong>
            <div className="ds-rep-list">
              {state.nodes.map((n) => {
                const nbrs = state.edges
                  .filter(([u, v]) => u === n.id || (!state.directed && v === n.id))
                  .map(([u, v, w]) => {
                    const target = u === n.id ? v : u;
                    return `${state.nodes[target].label}(${w})`;
                  });
                return (
                  <div key={n.id}>
                    <code>
                      {n.label} → [{nbrs.join(", ")}]
                    </code>
                  </div>
                );
              })}
            </div>
          </div>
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

export default GraphDsVisualizer;
