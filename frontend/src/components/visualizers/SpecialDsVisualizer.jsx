import { useState } from "react";
import {
  buildSuffixData,
  createSpecialInitialState,
  routeRingKey,
  simpleHash,
} from "../../utils/specialEngine";

function SpecialDsVisualizer({ topic, onStep }) {
  const [state, setState] = useState(() => createSpecialInitialState(topic.id));
  const [textInput, setTextInput] = useState(
    topic.id === "suffixArray" ? "nan" : topic.id === "consistentHashing" ? "S4" : "apple"
  );
  const [xInput, setXInput] = useState("42");
  const [yInput, setYInput] = useState("38");
  const [statusMessage, setStatusMessage] = useState(
    `Ready — interact with ${topic.name}.`
  );

  const resetAll = () => {
    setState(createSpecialInitialState(topic.id));
    setStatusMessage(`Reset ${topic.name}.`);
    onStep(null);
  };

  // Suffix Array
  const handleSuffixSearch = () => {
    const next = buildSuffixData(state.text, textInput.trim());
    setState(next);
    setStatusMessage(
      next.matchedRows.length
        ? `Pattern '${textInput}' matched ${next.matchedRows.length} suffix(es) at SA indices [${next.matchedRows.map((r) => next.suffixes[r].idx).join(", ")}].`
        : `Pattern '${textInput}' not found in '${next.text}'.`
    );
    onStep({ type: "found" });
  };

  // Quadtree / k-d Tree point insert
  const handleInsertPoint = () => {
    const x = Math.max(5, Math.min(95, Number(xInput) || 50));
    const y = Math.max(5, Math.min(95, Number(yInput) || 50));
    if (topic.id === "quadtree") {
      setState((prev) => ({
        points: [...prev.points, { x, y }],
        highlight: { x, y },
      }));
      setStatusMessage(`Inserted (${x}, ${y}) into Quadtree (subdivided dense quadrant).`);
      onStep({ type: "insert" });
    } else if (topic.id === "kdTree") {
      setState((prev) => ({
        ...prev,
        points: [...prev.points, { x, y, axis: prev.points.length % 2 }],
        nearestIdx: prev.points.length,
      }));
      setStatusMessage(`Inserted (${x}, ${y}) splitting on ${state.points.length % 2 === 0 ? "X" : "Y"} axis.`);
      onStep({ type: "insert" });
    }
  };

  // Bloom Filter
  const handleBloom = (mode) => {
    const key = textInput.trim() || "algo";
    const idxs = [
      simpleHash(key, 16, 1),
      simpleHash(key, 16, 2),
      simpleHash(key, 16, 3),
    ];
    if (mode === "add") {
      const nextBits = [...state.bits];
      idxs.forEach((i) => {
        nextBits[i] = 1;
      });
      setState((prev) => ({
        bits: nextBits,
        items: prev.items.includes(key) ? prev.items : [...prev.items, key],
        highlightedBits: idxs,
      }));
      setStatusMessage(`Added '${key}' -> set bits [${idxs.join(", ")}] to 1.`);
      onStep({ type: "add" });
    } else {
      const allSet = idxs.every((i) => state.bits[i] === 1);
      setState((prev) => ({ ...prev, highlightedBits: idxs }));
      setStatusMessage(
        allSet
          ? `Bits [${idxs.join(", ")}] are all 1 -> '${key}' is PROBABLY in set.`
          : `At least one bit in [${idxs.join(", ")}] is 0 -> '${key}' is DEFINITELY NOT in set.`
      );
      onStep({ type: "check" });
    }
  };

  // Count-Min Sketch & HyperLogLog
  const handleSketchAdd = () => {
    const key = textInput.trim() || "click";
    const nextCms = state.cms.map((row, r) => {
      const copy = [...row];
      copy[simpleHash(key, 8, r + 1)] += 1;
      return copy;
    });
    const hVal = simpleHash(key, 256, 7);
    const bucket = hVal % 8;
    const rho = Math.max(1, 8 - Math.floor(Math.log2((hVal >> 3) + 1)));
    const nextHll = [...state.hll];
    nextHll[bucket] = Math.max(nextHll[bucket], rho);
    const nextExact = state.exactSet.includes(key) ? state.exactSet : [...state.exactSet, key];
    setState({
      cms: nextCms,
      hll: nextHll,
      exactSet: nextExact,
      highlighted: nextCms.map((_, r) => [r, simpleHash(key, 8, r + 1)]),
    });
    const estFreq = Math.min(...nextCms.map((row, r) => row[simpleHash(key, 8, r + 1)]));
    setStatusMessage(
      `Recorded '${key}': CMS est freq=${estFreq}, HLL register[${bucket}]=${nextHll[bucket]} (exact unique=${nextExact.length}).`
    );
    onStep({ type: "add" });
  };

  // Consistent Hashing
  const handleRingAddServer = () => {
    const name = textInput.trim() || `S${state.servers.length + 1}`;
    const deg = simpleHash(name, 360, 5);
    const nextServers = [...state.servers.filter((s) => s.name !== name), { name, deg }];
    const nextKeys = state.keys.map((k) => ({ ...k, owner: routeRingKey(nextServers, k.deg) }));
    setState({ servers: nextServers, keys: nextKeys });
    setStatusMessage(`Added server ${name} at ${deg}° — keys automatically remapped clockwise.`);
    onStep({ type: "route" });
  };

  const handleRingAddKey = () => {
    const keyName = textInput.trim() || `key:${state.keys.length + 1}`;
    const deg = simpleHash(keyName, 360, 9);
    const owner = routeRingKey(state.servers, deg);
    setState((prev) => ({
      ...prev,
      keys: [...prev.keys.filter((k) => k.name !== keyName), { name: keyName, deg, owner }],
    }));
    setStatusMessage(`Key '${keyName}' hashed to ${deg}° -> routed clockwise to ${owner}.`);
    onStep({ type: "route" });
  };

  return (
    <div className="ds-visualizer-card">
      <div className="ds-controls-bar">
        <div className="ds-input-group">
          {["suffixArray", "bloomFilter", "sketchAndHll", "consistentHashing"].includes(topic.id) && (
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Enter text / key"
            />
          )}
          {(topic.id === "quadtree" || topic.id === "kdTree") && (
            <>
              <input type="number" className="ds-index-input" value={xInput} onChange={(e) => setXInput(e.target.value)} placeholder="x" />
              <input type="number" className="ds-index-input" value={yInput} onChange={(e) => setYInput(e.target.value)} placeholder="y" />
            </>
          )}
        </div>

        <div className="ds-op-buttons">
          {topic.id === "suffixArray" && (
            <button className="ds-btn-primary" onClick={handleSuffixSearch}>Search Pattern</button>
          )}
          {(topic.id === "quadtree" || topic.id === "kdTree") && (
            <button className="ds-btn-primary" onClick={handleInsertPoint}>Insert Point (x, y)</button>
          )}
          {topic.id === "rTree" && (
            <button
              className="ds-btn-primary"
              onClick={() => {
                setStatusMessage("Query rectangle overlaps MBR1 -> inspected A and B, pruned MBR2 (C, D)!");
                onStep({ type: "hit" });
              }}
            >
              Run MBR Range Query
            </button>
          )}
          {topic.id === "bloomFilter" && (
            <>
              <button className="ds-btn-primary" onClick={() => handleBloom("add")}>Add Item</button>
              <button className="ds-btn-secondary" onClick={() => handleBloom("check")}>Might Contain?</button>
            </>
          )}
          {topic.id === "sketchAndHll" && (
            <button className="ds-btn-primary" onClick={handleSketchAdd}>Stream Event</button>
          )}
          {topic.id === "consistentHashing" && (
            <>
              <button className="ds-btn-primary" onClick={handleRingAddServer}>Add Server</button>
              <button className="ds-btn-secondary" onClick={handleRingAddKey}>Route Key</button>
            </>
          )}
          <button className="ds-btn-ghost" onClick={resetAll}>Reset</button>
        </div>
      </div>

      <div className="ds-canvas-box">
        {topic.id === "suffixArray" && (
          <div className="ds-hash-wrap">
            <div className="ds-capacity-badge">Text: &quot;{state.text}&quot;</div>
            <div className="ds-suffix-table">
              {state.suffixes.map((row, idx) => (
                <div
                  key={row.idx}
                  className={`ds-hash-row ${
                    state.matchedRows.includes(idx) ? "ds-node-found" : ""
                  }`}
                >
                  <span className="ds-bucket-index">SA={row.idx}</span>
                  <span className="ds-bucket-index">LCP={state.lcp[idx]}</span>
                  <code>{row.suffix}</code>
                </div>
              ))}
            </div>
          </div>
        )}

        {(topic.id === "quadtree" || topic.id === "kdTree" || topic.id === "rTree") && (
          <svg width="320" height="240" viewBox="0 0 100 100" className="ds-spatial-svg">
            <rect x="0" y="0" width="100" height="100" fill="#000000" stroke="#262626" strokeWidth="1" />
            {topic.id === "quadtree" && (
              <>
                <line x1="50" y1="0" x2="50" y2="100" stroke="#262626" strokeWidth="0.8" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#262626" strokeWidth="0.8" />
                {state.points.length > 4 && (
                  <>
                    <line x1="25" y1="0" x2="25" y2="50" stroke="#404040" strokeWidth="0.5" strokeDasharray="2 2" />
                    <line x1="0" y1="25" x2="50" y2="25" stroke="#404040" strokeWidth="0.5" strokeDasharray="2 2" />
                  </>
                )}
                {state.points.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={2.5}
                    fill={
                      state.highlight && state.highlight.x === pt.x && state.highlight.y === pt.y
                        ? "#f59e0b"
                        : "#2c3480"
                    }
                  />
                ))}
              </>
            )}

            {topic.id === "kdTree" && (
              <>
                {state.points.map((pt, i) => (
                  <g key={i}>
                    {pt.axis === 0 ? (
                      <line x1={pt.x} y1="0" x2={pt.x} y2="100" stroke="#2c3480" strokeWidth="0.6" strokeDasharray="2 2" />
                    ) : (
                      <line x1="0" y1={pt.y} x2="100" y2={pt.y} stroke="#ec4899" strokeWidth="0.6" strokeDasharray="2 2" />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={2.8}
                      fill={state.nearestIdx === i ? "#22c55e" : "#ffffff"}
                    />
                  </g>
                ))}
                <circle cx={state.query.x} cy={state.query.y} r={2.5} fill="#f59e0b" />
              </>
            )}

            {topic.id === "rTree" && (
              <>
                <rect x="10" y="12" width="36" height="34" fill="rgba(44, 52, 128,0.12)" stroke="#2c3480" strokeWidth="1" />
                <rect x="60" y="52" width="32" height="36" fill="rgba(148,163,184,0.1)" stroke="#737373" strokeWidth="1" />
                {state.boxes.map((b) => (
                  <g key={b.id}>
                    <rect
                      x={b.x}
                      y={b.y}
                      width={b.w}
                      height={b.h}
                      fill={state.hits.includes(b.id) ? "rgba(34,197,94,0.25)" : "rgba(44, 52, 128,0.2)"}
                      stroke={state.hits.includes(b.id) ? "#22c55e" : "#2c3480"}
                      strokeWidth="0.9"
                    />
                    <text x={b.x + 3} y={b.y + 8} fill="#ffffff" fontSize="5">{b.id}</text>
                  </g>
                ))}
                <rect
                  x={state.queryBox.x}
                  y={state.queryBox.y}
                  width={state.queryBox.w}
                  height={state.queryBox.h}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1"
                  strokeDasharray="2 1"
                />
              </>
            )}
          </svg>
        )}

        {topic.id === "bloomFilter" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              Added items: [{state.items.join(", ") || "none"}]
            </div>
            <div className="ds-linear-row">
              {state.bits.map((bit, idx) => (
                <div
                  key={idx}
                  className={`ds-box-node ${bit === 1 ? "ds-node-found" : "ds-ring-empty"} ${
                    state.highlightedBits.includes(idx) ? "ds-node-active" : ""
                  }`}
                >
                  <strong>{bit}</strong>
                  <span className="ds-item-index">b{idx}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topic.id === "sketchAndHll" && (
          <div className="ds-hash-wrap">
            <div className="ds-capacity-badge">
              Count-Min Sketch (3 × 8) • HLL Registers: [{state.hll.join(", ")}]
            </div>
            <div className="ds-sparse-table">
              {state.cms.map((row, r) => (
                <div className="ds-matrix-row" key={r}>
                  <span className="ds-bucket-index">h{r + 1}</span>
                  {row.map((val, c) => {
                    const hl = state.highlighted.some(([hr, hc]) => hr === r && hc === c);
                    return (
                      <div key={c} className={`ds-matrix-cell ${hl ? "ds-node-active" : ""}`}>
                        {val}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {topic.id === "consistentHashing" && (
          <div className="ds-graph-layout">
            <svg width="260" height="240" viewBox="0 0 260 240">
              <circle cx="130" cy="120" r="88" fill="none" stroke="#262626" strokeWidth="3" />
              {state.servers.map((s) => {
                const rad = ((s.deg - 90) * Math.PI) / 180;
                const x = 130 + 88 * Math.cos(rad);
                const y = 120 + 88 * Math.sin(rad);
                return (
                  <g key={s.name} transform={`translate(${x}, ${y})`}>
                    <circle r="15" fill="#141414" stroke="#2c3480" strokeWidth="2.5" />
                    <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="10" fontWeight="700">
                      {s.name}
                    </text>
                  </g>
                );
              })}
              {state.keys.map((k) => {
                const rad = ((k.deg - 90) * Math.PI) / 180;
                const x = 130 + 66 * Math.cos(rad);
                const y = 120 + 66 * Math.sin(rad);
                return (
                  <circle key={k.name} cx={x} cy={y} r="5" fill="#f59e0b" />
                );
              })}
            </svg>
            <div className="ds-rep-panel">
              <strong>Key Ownership</strong>
              <div className="ds-rep-list">
                {state.keys.map((k) => (
                  <div key={k.name}>
                    <code>
                      {k.name} ({k.deg}°) → {k.owner}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="ds-status-bar">
        <span>{statusMessage}</span>
      </div>
    </div>
  );
}

export default SpecialDsVisualizer;
