import { useEffect, useState } from "react";
import { buildAlgoASteps, createAlgoAInitialState } from "../../utils/algoEngineA";
import { buildAlgoBSteps, createAlgoBInitialState } from "../../utils/algoEngineB";
import { SAMPLE_EDGES, SAMPLE_NODES } from "../../utils/specialEngine";

const ENGINE_B_IDS = new Set([
  "dijkstra",
  "bellmanFord",
  "floydWarshall",
  "kruskal",
  "prim",
  "tarjanScc",
  "edmondsKarp",
  "nQueens",
  "mazeSolver",
  "sudokuSolver",
  "aStar",
  "convexHull",
  "lineSweep",
]);

function makeInitial(id, custom = {}) {
  return ENGINE_B_IDS.has(id)
    ? createAlgoBInitialState(id, custom)
    : createAlgoAInitialState(id, custom);
}

function parseIntList(str) {
  return str
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

function AlgoStudioVisualizer({ algorithm, speed = 420, onStep }) {
  const [arrInput, setArrInput] = useState(
    algorithm.id === "kadane"
      ? "-2, 1, -3, 4, -1, 2, 1, -5, 4"
      : algorithm.id === "coinChange"
        ? "1, 3, 4"
        : "10, 9, 2, 5, 3, 7, 101, 18"
  );
  const [amountInput, setAmountInput] = useState("6");
  const [textInput, setTextInput] = useState(
    algorithm.id === "kmp"
      ? "ABABDABACDABABCABAB"
      : algorithm.id === "rabinKarp"
        ? "GEEKSFORGEEKS"
        : algorithm.id === "zAlgorithm"
          ? "abacaba"
          : algorithm.id === "manacher"
            ? "babad"
            : algorithm.id === "lcs"
              ? "ABCBD"
              : "CAT"
  );
  const [patInput, setPatInput] = useState(
    algorithm.id === "kmp"
      ? "ABABCABAB"
      : algorithm.id === "rabinKarp"
        ? "GEEK"
        : algorithm.id === "zAlgorithm"
          ? "aba"
          : algorithm.id === "lcs"
            ? "BDCAB"
            : "CUTS"
  );
  const [sizeN, setSizeN] = useState(algorithm.id === "nQueens" ? "4" : "30");
  const [gcdA, setGcdA] = useState("252");
  const [gcdB, setGcdB] = useState("105");
  const [bitNum, setBitNum] = useState("42");
  const [startNode, setStartNode] = useState("0");
  const [edgeU, setEdgeU] = useState("0");
  const [edgeV, setEdgeV] = useState("5");
  const [edgeW, setEdgeW] = useState("2");
  const [customEdges, setCustomEdges] = useState(SAMPLE_EDGES);

  const buildCustomObj = (overrides = {}) => {
    const parsedArr = parseIntList(arrInput).slice(0, 12);
    return {
      arr: parsedArr,
      coins: parsedArr.filter((n) => n > 0),
      amount: amountInput,
      strA: textInput,
      strB: patInput,
      text: textInput,
      pat: patInput,
      n: sizeN,
      a: gcdA,
      b: gcdB,
      num: bitNum,
      startNode,
      edges: customEdges,
      ...overrides,
    };
  };

  const [baseState, setBaseState] = useState(() => makeInitial(algorithm.id));
  const [state, setState] = useState(() => makeInitial(algorithm.id));
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    `Ready — customize inputs or click Run to animate ${algorithm.name}.`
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
    }, speed);
    return () => clearTimeout(timer);
  }, [isAnimating, stepIdx, steps, speed, onStep]);

  const prepareSteps = (overrides = {}) => {
    const fresh = makeInitial(algorithm.id, buildCustomObj(overrides));
    setBaseState(fresh);
    setState(fresh);
    const arg =
      algorithm.id === "euclideanGcd"
        ? { a: gcdA, b: gcdB }
        : algorithm.id === "bitManipulation"
          ? bitNum
          : null;
    const generated = ENGINE_B_IDS.has(algorithm.id)
      ? buildAlgoBSteps(algorithm.id, fresh)
      : buildAlgoASteps(algorithm.id, fresh, arg);
    return { fresh, generated };
  };

  const handleRun = () => {
    if (isAnimating) return;
    const { generated } = prepareSteps();
    if (!generated.length) return;
    setSteps(generated);
    setStepIdx(0);
    setIsAnimating(true);
  };

  const handlePauseResume = () => {
    if (!steps.length) return;
    if (stepIdx >= steps.length) {
      setState(baseState);
      setStepIdx(0);
      setIsAnimating(true);
      return;
    }
    setIsAnimating((prev) => !prev);
  };

  const handleStepForward = () => {
    if (isAnimating) return;
    if (!steps.length) {
      const { generated } = prepareSteps();
      if (!generated.length) return;
      setSteps(generated);
      setState(generated[0].state);
      setStatusMessage(generated[0].message);
      onStep(generated[0]);
      setStepIdx(1);
      return;
    }
    if (stepIdx < steps.length) {
      const cur = steps[stepIdx];
      setState(cur.state);
      setStatusMessage(cur.message);
      onStep(cur);
      setStepIdx((prev) => prev + 1);
    }
  };

  const handleStepBack = () => {
    if (isAnimating || stepIdx <= 0) return;
    const prevCount = stepIdx - 1;
    setStepIdx(prevCount);
    if (prevCount === 0) {
      setState(baseState);
      setStatusMessage(`Ready — ${algorithm.name} reset to initial step.`);
      onStep(null);
    } else {
      const prevStep = steps[prevCount - 1];
      setState(prevStep.state);
      setStatusMessage(prevStep.message);
      onStep(prevStep);
    }
  };

  const handleReset = () => {
    setIsAnimating(false);
    setSteps([]);
    setStepIdx(0);
    const fresh = makeInitial(algorithm.id, buildCustomObj());
    setBaseState(fresh);
    setState(fresh);
    setStatusMessage(`Reset ${algorithm.name}.`);
    onStep(null);
  };

  const handleAddGraphEdge = () => {
    if (isAnimating) return;
    const u = Math.max(0, Math.min(Number(edgeU) || 0, SAMPLE_NODES.length - 1));
    const v = Math.max(0, Math.min(Number(edgeV) || 0, SAMPLE_NODES.length - 1));
    const w = Math.max(-9, Math.min(Number(edgeW) || 1, 20));
    if (u === v) return;
    const nextEdges = [
      ...customEdges.filter(([a, b]) => !(a === u && b === v) && !(a === v && b === u)),
      [u, v, w],
    ];
    setCustomEdges(nextEdges);
    const fresh = makeInitial(algorithm.id, buildCustomObj({ edges: nextEdges }));
    setBaseState(fresh);
    setState(fresh);
    setSteps([]);
    setStepIdx(0);
    setStatusMessage(`Added edge (${SAMPLE_NODES[u].label} - ${SAMPLE_NODES[v].label}, w=${w}).`);
  };

  const handleScrub = (targetIdx) => {
    if (isAnimating || !steps.length) return;
    const clamped = Math.max(0, Math.min(targetIdx, steps.length));
    setStepIdx(clamped);
    if (clamped === 0) {
      setState(baseState);
      setStatusMessage(`Ready — ${algorithm.name} at step 0.`);
      onStep(null);
    } else {
      const targetStep = steps[clamped - 1];
      setState(targetStep.state);
      setStatusMessage(targetStep.message);
      onStep(targetStep);
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        if (steps.length > 0 && stepIdx < steps.length) handlePauseResume();
        else handleRun();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleStepForward();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handleStepBack();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const isGraphWithCustomEdges = ["dijkstra", "bellmanFord", "kruskal", "prim"].includes(algorithm.id);
  const hasStarted = steps.length > 0 && stepIdx < steps.length;

  return (
    <div className="ds-visualizer-card">
      <div className="ds-controls-bar">
        <div className="ds-input-group ds-input-wrap">
          {(algorithm.id === "kadane" || algorithm.id === "lis" || algorithm.id === "coinChange") && (
            <input
              type="text"
              className="ds-wide-input"
              value={arrInput}
              onChange={(e) => setArrInput(e.target.value)}
              placeholder={algorithm.id === "coinChange" ? "Coins e.g. 1, 3, 4" : "Array e.g. 10, 9, 2, 5"}
              disabled={isAnimating}
            />
          )}
          {(algorithm.id === "coinChange" || algorithm.id === "knapsack01") && (
            <input
              type="number"
              className="ds-index-input"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder={algorithm.id === "knapsack01" ? "Cap W" : "Amount"}
              disabled={isAnimating}
            />
          )}
          {["kmp", "rabinKarp", "zAlgorithm", "manacher", "lcs", "editDistance"].includes(algorithm.id) && (
            <input
              type="text"
              className="ds-wide-input"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={algorithm.id === "lcs" || algorithm.id === "editDistance" ? "String A" : "Text"}
              disabled={isAnimating}
            />
          )}
          {["kmp", "rabinKarp", "zAlgorithm", "lcs", "editDistance"].includes(algorithm.id) && (
            <input
              type="text"
              value={patInput}
              onChange={(e) => setPatInput(e.target.value)}
              placeholder={algorithm.id === "lcs" || algorithm.id === "editDistance" ? "String B" : "Pattern"}
              disabled={isAnimating}
            />
          )}
          {(algorithm.id === "sieve" || algorithm.id === "nQueens") && (
            <input
              type="number"
              className="ds-index-input"
              min={algorithm.id === "nQueens" ? "4" : "5"}
              max={algorithm.id === "nQueens" ? "7" : "60"}
              value={sizeN}
              onChange={(e) => setSizeN(e.target.value)}
              placeholder="N"
              disabled={isAnimating}
            />
          )}
          {algorithm.id === "euclideanGcd" && (
            <>
              <input type="number" className="ds-index-input" value={gcdA} onChange={(e) => setGcdA(e.target.value)} disabled={isAnimating} />
              <input type="number" className="ds-index-input" value={gcdB} onChange={(e) => setGcdB(e.target.value)} disabled={isAnimating} />
            </>
          )}
          {algorithm.id === "bitManipulation" && (
            <input type="number" className="ds-index-input" value={bitNum} onChange={(e) => setBitNum(e.target.value)} disabled={isAnimating} />
          )}
          {isGraphWithCustomEdges && (
            <>
              {algorithm.id !== "kruskal" && (
                <select
                  className="ds-select"
                  value={startNode}
                  disabled={isAnimating}
                  onChange={(e) => setStartNode(e.target.value)}
                  aria-label="Start vertex"
                >
                  {SAMPLE_NODES.map((n) => (
                    <option key={n.id} value={n.id}>Start: {n.label}</option>
                  ))}
                </select>
              )}
              <input type="number" className="ds-index-input" value={edgeU} onChange={(e) => setEdgeU(e.target.value)} placeholder="u (0-5)" disabled={isAnimating} />
              <input type="number" className="ds-index-input" value={edgeV} onChange={(e) => setEdgeV(e.target.value)} placeholder="v (0-5)" disabled={isAnimating} />
              <input type="number" className="ds-index-input" value={edgeW} onChange={(e) => setEdgeW(e.target.value)} placeholder="w" disabled={isAnimating} />
              <button type="button" className="ds-btn-secondary" onClick={handleAddGraphEdge} disabled={isAnimating}>
                + Edge
              </button>
            </>
          )}
        </div>

        <div className="ds-op-buttons">
          {!hasStarted ? (
            <button className="ds-btn-primary" onClick={handleRun} disabled={isAnimating}>
              ▶ Run
            </button>
          ) : (
            <button className="ds-btn-primary" onClick={handlePauseResume}>
              {isAnimating ? "⏸ Pause" : "▶ Resume"}
            </button>
          )}
          <button
            className="ds-btn-secondary"
            onClick={handleStepBack}
            disabled={isAnimating || stepIdx <= 0}
          >
            ⏮ Step
          </button>
          <button
            className="ds-btn-secondary"
            onClick={handleStepForward}
            disabled={isAnimating || (steps.length > 0 && stepIdx >= steps.length)}
          >
            Step ⏭
          </button>
          <button className="ds-btn-ghost" onClick={handleReset} disabled={isAnimating}>
            ↻ Reset
          </button>
        </div>
      </div>

      <div className="ds-canvas-box">
        {/* GREEDY */}
        {algorithm.id === "activitySelection" && (
          <div className="ds-hash-wrap">
            <div className="ds-capacity-badge">Intervals [start, end]</div>
            <div className="ds-suffix-table">
              {state.intervals.map((iv) => {
                const isPicked = state.picked.includes(iv.id);
                const isSkipped = state.skipped.includes(iv.id);
                const isActive = state.active === iv.id;
                return (
                  <div key={iv.id} className="ds-hash-row">
                    <span className="ds-bucket-index">{iv.id}</span>
                    <div style={{ flex: 1, position: "relative", height: "24px", background: "#000000", borderRadius: "6px" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: `${iv.start * 8}%`,
                          width: `${(iv.end - iv.start) * 8}%`,
                          height: "100%",
                          borderRadius: "6px",
                          background: isPicked ? "#22c55e" : isSkipped ? "#404040" : isActive ? "#f59e0b" : "#2c3480",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "11px",
                          fontWeight: 700,
                        }}
                      >
                        [{iv.start},{iv.end}]
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {algorithm.id === "fractionalKnapsack" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              Remaining Cap: {state.remaining} / {state.capacity} • Total Value: {state.totalValue}
            </div>
            <div className="ds-linear-row">
              {state.items.map((it) => (
                <div key={it.id} className={`ds-box-node ${it.taken > 0 ? "ds-node-found" : ""} ${state.active === it.id ? "ds-node-active" : ""}`}>
                  <strong>{it.id}: v={it.v}, w={it.w}</strong>
                  <span className="ds-item-index">ratio={(it.v / it.w).toFixed(1)} • taken {Math.round(it.taken * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {algorithm.id === "huffmanCoding" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-linear-row">
              {state.nodes.map((n, i) => (
                <div key={i} className="ds-box-node"><strong>{n.label}</strong></div>
              ))}
            </div>
            {state.merged.length > 0 && (
              <div className="ds-aux-row">
                <code>{state.merged[state.merged.length - 1]}</code>
              </div>
            )}
          </div>
        )}

        {/* 1D DP */}
        {(algorithm.id === "kadane" || algorithm.id === "lis" || algorithm.id === "coinChange") && (
          <div className="ds-canvas-linear-wrap">
            {algorithm.id === "kadane" && (
              <div className="ds-capacity-badge">currSum = {state.curr} • bestSum = {state.best}</div>
            )}
            {algorithm.id === "coinChange" && (
              <div className="ds-capacity-badge">Coins: [{state.coins.join(", ")}] • Target: {state.amount}</div>
            )}
            <div className="ds-linear-row">
              {(algorithm.id === "coinChange" ? state.dp : state.arr).map((val, idx) => (
                <div key={idx} className={`ds-box-node ${state.cursor === idx ? "ds-node-active" : ""}`}>
                  <strong>{val}</strong>
                  <span className="ds-item-index">
                    {algorithm.id === "lis" ? `dp=${state.dp[idx]}` : `[${idx}]`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2D DP */}
        {(algorithm.id === "knapsack01" || algorithm.id === "lcs" || algorithm.id === "editDistance" || algorithm.id === "floydWarshall") && (
          <div className="ds-matrix-grid">
            {(state.dp || state.matrix).map((row, r) => (
              <div className="ds-matrix-row" key={r}>
                {row.map((cell, c) => {
                  const active = state.activeCell && state.activeCell[0] === r && state.activeCell[1] === c;
                  return (
                    <div key={c} className={`ds-matrix-cell ${active ? "ds-node-active" : ""}`}>
                      {cell}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* WEIGHTED / MST / FLOW GRAPHS */}
        {["dijkstra", "bellmanFord", "kruskal", "prim", "tarjanScc", "edmondsKarp"].includes(algorithm.id) && (
          <svg width="470" height="275" viewBox="0 0 470 275" className="ds-tree-svg">
            {state.edges.map(([u, v, w], idx) => {
              const nu = state.nodes[u], nv = state.nodes[v];
              const isMst = state.mstEdges?.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
              const isAct = state.activeEdge && ((state.activeEdge[0] === u && state.activeEdge[1] === v) || (state.activeEdge[0] === v && state.activeEdge[1] === u));
              return (
                <g key={idx}>
                  <line
                    x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y}
                    stroke={isAct ? "#f59e0b" : isMst ? "#22c55e" : "#404040"}
                    strokeWidth={isMst || isAct ? 3.5 : 2}
                  />
                  <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 - 6} textAnchor="middle" fill="#8b95ff" fontSize="11" fontWeight="700">{w}</text>
                </g>
              );
            })}
            {state.nodes.map((node) => {
              const isSettled = state.settled?.includes(node.id);
              const isAct = state.activeNode === node.id;
              return (
                <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                  <circle r={20} fill={isAct ? "#92400e" : isSettled ? "#14532d" : "#141414"} stroke={isAct ? "#f59e0b" : isSettled ? "#22c55e" : "#2c3480"} strokeWidth={2.5} />
                  <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="12" fontWeight="700">{node.label}</text>
                  {(algorithm.id === "dijkstra" || algorithm.id === "bellmanFord") && (
                    <text y={31} textAnchor="middle" fill="#8b95ff" fontSize="10">d={state.dist[node.id]}</text>
                  )}
                </g>
              );
            })}
          </svg>
        )}

        {/* STRING ALGORITHMS */}
        {algorithm.renderer === "stringAlgoViz" && (
          <div className="ds-canvas-linear-wrap">
            {algorithm.id === "kmp" && (
              <>
                <div className="ds-capacity-badge">Text i={state.i}, Pattern j={state.j} • LPS: [{state.lps.join(", ")}]</div>
                <div className="ds-linear-row">
                  {state.text.split("").map((ch, idx) => (
                    <div key={idx} className={`ds-matrix-cell ${state.i === idx ? "ds-node-active" : state.hits.includes(idx) ? "ds-node-found" : ""}`}>{ch}</div>
                  ))}
                </div>
              </>
            )}
            {algorithm.id === "rabinKarp" && (
              <div className="ds-linear-row">
                {state.text.split("").map((ch, idx) => {
                  const inWin = state.winStart >= 0 && idx >= state.winStart && idx < state.winStart + state.pat.length;
                  return <div key={idx} className={`ds-matrix-cell ${inWin ? "ds-node-active" : ""}`}>{ch}</div>;
                })}
              </div>
            )}
            {algorithm.id === "zAlgorithm" && (
              <div className="ds-linear-row">
                {state.combined.split("").map((ch, idx) => (
                  <div key={idx} className={`ds-box-node ${state.cursor === idx ? "ds-node-active" : state.hits.includes(idx) ? "ds-node-found" : ""}`}>
                    <strong>{ch}</strong>
                    <span className="ds-item-index">Z={state.z[idx]}</span>
                  </div>
                ))}
              </div>
            )}
            {algorithm.id === "manacher" && (
              <div className="ds-linear-row">
                {state.transformed.split("").map((ch, idx) => (
                  <div key={idx} className={`ds-box-node ${state.center === idx ? "ds-node-active" : state.bestCenter === idx ? "ds-node-found" : ""}`}>
                    <strong>{ch}</strong>
                    <span className="ds-item-index">P={state.p[idx]}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* BACKTRACKING & A* */}
        {algorithm.id === "nQueens" && (
          <div className="ds-matrix-grid">
            {Array.from({ length: state.size }, (_, r) => (
              <div className="ds-matrix-row" key={r}>
                {Array.from({ length: state.size }, (_, c) => {
                  const hasQueen = state.board[r] === c;
                  const isTry = state.activeRow === r && state.activeCol === c;
                  return (
                    <div key={c} className={`ds-matrix-cell ${hasQueen ? "ds-node-found" : isTry ? "ds-node-active" : (r + c) % 2 ? "ds-ring-empty" : ""}`}>
                      {hasQueen ? "♛" : ""}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {algorithm.id === "mazeSolver" && (
          <div className="ds-matrix-grid">
            {state.grid.map((row, r) => (
              <div className="ds-matrix-row" key={r}>
                {row.map((cell, c) => {
                  const onPath = state.path.some(([pr, pc]) => pr === r && pc === c);
                  const isAct = state.active && state.active[0] === r && state.active[1] === c;
                  return (
                    <div key={c} className={`ds-matrix-cell ${cell === 1 ? "ds-ring-empty" : isAct ? "ds-node-active" : onPath ? "ds-node-found" : ""}`}>
                      {cell === 1 ? "■" : isAct ? "●" : r === 4 && c === 4 ? "★" : ""}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {algorithm.id === "sudokuSolver" && (
          <div className="ds-matrix-grid">
            {state.grid.map((row, r) => (
              <div className="ds-matrix-row" key={r}>
                {row.map((cell, c) => {
                  const isAct = state.activeCell && state.activeCell[0] === r && state.activeCell[1] === c;
                  return (
                    <div key={c} className={`ds-matrix-cell ${isAct ? "ds-node-active" : ""}`}>
                      {cell || "·"}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {algorithm.id === "aStar" && (
          <div className="ds-matrix-grid">
            {Array.from({ length: state.rows }, (_, r) => (
              <div className="ds-matrix-row" key={r}>
                {Array.from({ length: state.cols }, (_, c) => {
                  const k = `${r},${c}`;
                  const isWall = state.walls.includes(k);
                  const onPath = state.path.some(([pr, pc]) => pr === r && pc === c);
                  const isClosed = state.closed.includes(k);
                  const isAct = state.active && state.active[0] === r && state.active[1] === c;
                  return (
                    <div
                      key={c}
                      className={`ds-matrix-cell ${isWall ? "ds-ring-empty" : onPath ? "ds-node-found" : isAct ? "ds-node-active" : isClosed ? "ds-cell-visited" : ""}`}
                    >
                      {isWall ? "■" : r === state.start[0] && c === state.start[1] ? "S" : r === state.goal[0] && c === state.goal[1] ? "G" : ""}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* MATH & TREE/RANGE ALGORITHMS */}
        {algorithm.id === "sieve" && (
          <div className="ds-linear-row">
            {state.prime.slice(2).map((isP, idx) => {
              const num = idx + 2;
              return (
                <div key={num} className={`ds-matrix-cell ${state.crossing === num ? "ds-node-active" : isP ? "ds-node-found" : "ds-ring-empty"}`}>
                  {num}
                </div>
              );
            })}
          </div>
        )}

        {(algorithm.id === "euclideanGcd" || algorithm.id === "bitManipulation") && (
          <div className="ds-hash-wrap">
            <div className="ds-capacity-badge">
              {algorithm.id === "euclideanGcd" ? `a=${state.a}, b=${state.b}` : `n=${state.num} (0b${state.num.toString(2)}) • set bits=${state.count}`}
            </div>
            <div className="ds-suffix-table">
              {(state.history || state.cleared || []).map((line, i) => (
                <div className="ds-hash-row" key={i}><code>{line}</code></div>
              ))}
            </div>
          </div>
        )}

        {algorithm.id === "binaryLifting" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">up[node][2^k] Jump Table (Active: [{state.activeNodes.join(", ")}])</div>
            <div className="ds-linear-row">
              {state.nodes.map((n) => (
                <div key={n} className={`ds-box-node ${state.activeNodes.includes(n) ? "ds-node-found" : ""}`}>
                  <strong>Node {n}</strong>
                  <span className="ds-item-index">d={state.depth[n]}, up=[{state.up[n].join(",")}]</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {algorithm.id === "mosAlgorithm" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">Window [{state.curRange[0]}..{state.curRange[1]}] • Distinct = {state.distinct}</div>
            <div className="ds-linear-row">
              {state.arr.map((v, i) => {
                const inWin = i >= state.curRange[0] && i <= state.curRange[1];
                return <div key={i} className={`ds-box-node ${inWin ? "ds-node-found" : ""}`}><strong>{v}</strong></div>;
              })}
            </div>
          </div>
        )}

        {/* GEOMETRY */}
        {algorithm.renderer === "geometryViz" && (
          <svg width="300" height="240" viewBox="0 0 100 100" className="ds-spatial-svg">
            <rect x="0" y="0" width="100" height="100" fill="#000000" stroke="#262626" strokeWidth="1" />
            {algorithm.id === "convexHull" && (
              <>
                {state.hull.length >= 2 && (
                  <polygon
                    points={state.hull.map((p) => `${p.x},${p.y}`).join(" ")}
                    fill="rgba(34,197,94,0.15)"
                    stroke="#22c55e"
                    strokeWidth="1.2"
                  />
                )}
                {state.points.map((p, i) => (
                  <circle key={i} cx={p.x} cy={p.y} r={2.6} fill={state.activeIdx === i ? "#f59e0b" : "#2c3480"} />
                ))}
              </>
            )}
            {algorithm.id === "lineSweep" && (
              <>
                {state.segments.map((s, i) => (
                  <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke="#2c3480" strokeWidth="1.5" />
                ))}
                {state.sweepX > 0 && (
                  <line x1={state.sweepX} y1="0" x2={state.sweepX} y2="100" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
                )}
                {state.hits.map((h, i) => (
                  <circle key={i} cx={h.x} cy={h.y} r={3} fill="#22c55e" />
                ))}
              </>
            )}
          </svg>
        )}
      </div>

      {steps.length > 0 && (
        <div className="step-scrubber-row">
          <label htmlFor="algo-step-scrubber">
            Timeline: <strong>{stepIdx} / {steps.length}</strong>
          </label>
          <input
            id="algo-step-scrubber"
            type="range"
            min="0"
            max={steps.length}
            value={stepIdx}
            onChange={(e) => handleScrub(Number(e.target.value))}
            disabled={isAnimating}
            aria-label="Scrub algorithm timeline"
          />
          <span className="shortcut-hint">Space: Play/Pause · ← / →: Step</span>
        </div>
      )}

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

export default AlgoStudioVisualizer;
