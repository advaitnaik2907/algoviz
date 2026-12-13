import { useEffect, useState } from "react";
import {
  buildArrayTechniqueSteps,
  buildDynamicArraySteps,
  buildMatrixSteps,
  buildSparseTableSteps,
  buildSqrtDecompSteps,
  createArrayInitialState,
} from "../../utils/arrayDsEngine";

function ArrayDsVisualizer({ topic, onStep }) {
  const [state, setState] = useState(() => createArrayInitialState(topic.id));
  const [valInput, setValInput] = useState("48");
  const [argInput, setArgInput] = useState("14");
  const [arg2Input, setArg2Input] = useState("6");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    `Ready — interact with ${topic.name}.`
  );
  const [activeIndices, setActiveIndices] = useState([]);
  const [foundIndices, setFoundIndices] = useState([]);

  useEffect(() => {
    if (!isAnimating || stepIdx >= steps.length) return;
    const cur = steps[stepIdx];
    const timer = setTimeout(() => {
      setState(cur.state);
      setStatusMessage(cur.message);
      setActiveIndices(cur.activeIndices || (cur.activeIndex != null ? [cur.activeIndex] : []));
      setFoundIndices(cur.foundIndices || []);
      onStep(cur);

      const next = stepIdx + 1;
      setStepIdx(next);
      if (next >= steps.length) setIsAnimating(false);
    }, 450);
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
    setActiveIndices([]);
    setFoundIndices([]);
    setState(createArrayInitialState(topic.id));
    setStatusMessage(`Reset ${topic.name}.`);
    onStep(null);
  };

  return (
    <div className="ds-visualizer-card">
      <div className="ds-controls-bar">
        <div className="ds-input-group">
          {topic.id === "dynamicArray" && (
            <input
              type="number"
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              placeholder="Value"
              disabled={isAnimating}
            />
          )}
          {topic.id === "matrix2d" && (
            <input
              type="number"
              value={argInput}
              onChange={(e) => setArgInput(e.target.value)}
              placeholder="Target"
              disabled={isAnimating}
            />
          )}
          {topic.id === "arrayTechniques" && (
            <>
              <select
                className="ds-select"
                value={state.mode}
                disabled={isAnimating}
                onChange={(e) => {
                  const m = e.target.value;
                  setState((prev) => ({
                    ...prev,
                    mode: m,
                    aux: [],
                    pointers: m === "twoPointers" ? { l: 0, r: prev.arr.length - 1 } : null,
                    windowRange: null,
                  }));
                  setArgInput(m === "slidingWindow" ? "3" : "18");
                }}
              >
                <option value="twoPointers">Two Pointers</option>
                <option value="slidingWindow">Sliding Window</option>
                <option value="prefixSum">Prefix Sum</option>
              </select>
              <input
                type="number"
                value={argInput}
                onChange={(e) => setArgInput(e.target.value)}
                placeholder={state.mode === "slidingWindow" ? "Window k" : "Target"}
                disabled={isAnimating}
              />
            </>
          )}
          {(topic.id === "sparseTable" || topic.id === "sqrtDecomposition") && (
            <>
              <input
                type="number"
                className="ds-index-input"
                value={argInput}
                onChange={(e) => setArgInput(e.target.value)}
                placeholder="L / idx"
                disabled={isAnimating}
              />
              <input
                type="number"
                className="ds-index-input"
                value={arg2Input}
                onChange={(e) => setArg2Input(e.target.value)}
                placeholder="R / val"
                disabled={isAnimating}
              />
            </>
          )}
        </div>

        <div className="ds-op-buttons">
          {topic.id === "dynamicArray" && (
            <>
              <button
                className="ds-btn-primary"
                disabled={isAnimating}
                onClick={() => launch(buildDynamicArraySteps(state, "append", Number(valInput) || 0))}
              >
                Append
              </button>
              <button
                className="ds-btn-secondary"
                disabled={isAnimating}
                onClick={() => launch(buildDynamicArraySteps(state, "pop"))}
              >
                Pop
              </button>
            </>
          )}

          {topic.id === "matrix2d" && (
            <>
              <button
                className="ds-btn-primary"
                disabled={isAnimating}
                onClick={() => launch(buildMatrixSteps(state, "search", Number(argInput) || 14))}
              >
                Staircase Search
              </button>
              <button
                className="ds-btn-secondary"
                disabled={isAnimating}
                onClick={() => launch(buildMatrixSteps(state, "spiral"))}
              >
                Spiral Walk
              </button>
            </>
          )}

          {topic.id === "arrayTechniques" && (
            <button
              className="ds-btn-primary"
              disabled={isAnimating}
              onClick={() =>
                launch(buildArrayTechniqueSteps(state.mode, state.arr, Number(argInput) || 3))
              }
            >
              Run Technique
            </button>
          )}

          {topic.id === "sparseTable" && (
            <button
              className="ds-btn-primary"
              disabled={isAnimating}
              onClick={() =>
                launch(buildSparseTableSteps(state, Number(argInput) || 1, Number(arg2Input) || 6))
              }
            >
              RMQ(L, R)
            </button>
          )}

          {topic.id === "sqrtDecomposition" && (
            <>
              <button
                className="ds-btn-primary"
                disabled={isAnimating}
                onClick={() =>
                  launch(buildSqrtDecompSteps(state, "query", Number(argInput) || 1, Number(arg2Input) || 7))
                }
              >
                Query [L, R]
              </button>
              <button
                className="ds-btn-secondary"
                disabled={isAnimating}
                onClick={() =>
                  launch(buildSqrtDecompSteps(state, "update", Number(argInput) || 0, Number(arg2Input) || 10))
                }
              >
                Update(idx, val)
              </button>
            </>
          )}

          <button className="ds-btn-ghost" onClick={resetAll} disabled={isAnimating}>
            Reset
          </button>
        </div>
      </div>

      <div className="ds-canvas-box">
        {topic.id === "dynamicArray" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              size = {state.size} • capacity = {state.capacity} (doubles when full)
            </div>
            <div className="ds-linear-row">
              {state.buf.map((val, idx) => (
                <div
                  key={idx}
                  className={`ds-box-node ${val === null ? "ds-ring-empty" : ""} ${
                    activeIndices.includes(idx) ? "ds-node-active" : ""
                  }`}
                >
                  <strong>{val === null ? "—" : val}</strong>
                  <span className="ds-item-index">[{idx}]</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topic.id === "matrix2d" && (
          <div className="ds-matrix-grid">
            {state.matrix.map((row, r) => (
              <div className="ds-matrix-row" key={r}>
                {row.map((cell, c) => {
                  const isActive =
                    state.activeCell && state.activeCell[0] === r && state.activeCell[1] === c;
                  const isFound =
                    state.foundCell && state.foundCell[0] === r && state.foundCell[1] === c;
                  const isVisited = state.visited.includes(`${r},${c}`);
                  return (
                    <div
                      key={c}
                      className={`ds-matrix-cell ${isVisited ? "ds-cell-visited" : ""} ${
                        isActive ? "ds-node-active" : ""
                      } ${isFound ? "ds-node-found" : ""}`}
                    >
                      {cell}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {topic.id === "arrayTechniques" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-linear-row">
              {state.arr.map((val, idx) => {
                const inWindow =
                  state.windowRange && idx >= state.windowRange[0] && idx <= state.windowRange[1];
                return (
                  <div className="ds-node-slot" key={idx}>
                    <div className="ds-pointer-row">
                      {state.pointers?.l === idx && (
                        <span className="ds-pointer-tag ds-tag-front">L</span>
                      )}
                      {state.pointers?.r === idx && (
                        <span className="ds-pointer-tag ds-tag-rear">R</span>
                      )}
                    </div>
                    <div
                      className={`ds-box-node ${inWindow ? "ds-cell-visited" : ""} ${
                        activeIndices.includes(idx) ? "ds-node-active" : ""
                      } ${foundIndices.includes(idx) ? "ds-node-found" : ""}`}
                    >
                      <strong>{val}</strong>
                      <span className="ds-item-index">[{idx}]</span>
                    </div>
                  </div>
                );
              })}
            </div>
            {state.mode === "prefixSum" && state.aux.length > 0 && (
              <div className="ds-aux-row">
                <span>Prefix Sums:</span>
                <code>[{state.aux.join(", ")}]</code>
              </div>
            )}
          </div>
        )}

        {topic.id === "sparseTable" && (
          <div className="ds-hash-wrap">
            <div className="ds-capacity-badge">
              st[k][i] = min over range [i .. i + 2^k - 1]
            </div>
            <div className="ds-sparse-table">
              {state.st.map((row, k) => (
                <div className="ds-matrix-row" key={k}>
                  <span className="ds-bucket-index">k={k}</span>
                  {row.map((cell, i) => {
                    const hl = state.highlightBlocks.some((b) => b.k === k && b.i === i);
                    return (
                      <div
                        key={i}
                        className={`ds-matrix-cell ${cell === null ? "ds-ring-empty" : ""} ${
                          hl ? "ds-node-found" : ""
                        }`}
                      >
                        {cell === null ? "·" : cell}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {topic.id === "sqrtDecomposition" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              Block size B = {state.blockSize} • Block Sums: [{state.blocks.join(", ")}]
            </div>
            <div className="ds-linear-row">
              {state.arr.map((val, idx) => {
                const bIdx = Math.floor(idx / state.blockSize);
                const isBlock = state.activeBlock === bIdx;
                const isCell = state.activeCells.includes(idx);
                return (
                  <div
                    key={idx}
                    className={`ds-box-node ${isBlock ? "ds-node-found" : ""} ${
                      isCell && !isBlock ? "ds-node-active" : ""
                    }`}
                  >
                    <strong>{val}</strong>
                    <span className="ds-item-index">
                      [{idx}] B{bIdx}
                    </span>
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

export default ArrayDsVisualizer;
