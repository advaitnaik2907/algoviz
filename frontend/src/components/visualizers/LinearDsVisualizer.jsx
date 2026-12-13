import { useEffect, useState } from "react";
import DataStructureCanvas from "../DataStructureCanvas";
import {
  buildCircularQueueSteps,
  buildHashTableSteps,
  buildLinkedListSteps,
  buildQueueSteps,
  buildStackSteps,
  createEmptyDsState,
  createInitialDsState,
} from "../../utils/dsEngine";
import {
  buildDequeSteps,
  buildExpressionSteps,
  buildFloydSteps,
  buildLruSteps,
  buildMinMaxStackSteps,
  buildMonotonicStackSteps,
  buildOpenAddressingSteps,
  buildRehashSteps,
  buildSkipListSteps,
  createLinearAdvancedState,
} from "../../utils/linearAdvancedEngine";

const BASIC_IDS = new Set([
  "stack",
  "queue",
  "circularQueue",
  "singlyLinkedList",
  "doublyLinkedList",
  "hashTable",
]);

function makeInitial(topicId) {
  return BASIC_IDS.has(topicId)
    ? createInitialDsState(topicId)
    : createLinearAdvancedState(topicId);
}

function LinearDsVisualizer({ topic, onStep }) {
  const [state, setState] = useState(() => makeInitial(topic.id));
  const [valueInput, setValueInput] = useState("");
  const [indexInput, setIndexInput] = useState("1");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    `Ready — choose an operation to animate ${topic.name}.`
  );
  const [inputError, setInputError] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);
  const [foundIndex, setFoundIndex] = useState(null);
  const [activeBucket, setActiveBucket] = useState(null);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    if (!isAnimating || stepIdx >= steps.length) return;
    const cur = steps[stepIdx];
    const timer = setTimeout(() => {
      setState(cur.state);
      setStatusMessage(cur.message);
      setActiveIndex(cur.activeIndex ?? null);
      setFoundIndex(cur.foundIndex ?? null);
      setActiveBucket(cur.activeBucket ?? null);
      setActiveItem(cur.activeItem ?? null);
      onStep(cur);

      const next = stepIdx + 1;
      setStepIdx(next);
      if (next >= steps.length) setIsAnimating(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [isAnimating, stepIdx, steps, onStep]);

  const parseValue = () => {
    if (valueInput.trim() === "") {
      setInputError("Please enter a number.");
      return null;
    }
    const num = Number(valueInput);
    if (Number.isNaN(num)) {
      setInputError("Value must be a valid number.");
      return null;
    }
    setInputError("");
    return num;
  };

  const launch = (generated) => {
    if (!generated || !generated.length) return;
    setSteps(generated);
    setStepIdx(0);
    setIsAnimating(true);
  };

  const handleOp = (op, needsVal = false) => {
    if (isAnimating) return;
    let val = null;
    if (needsVal) {
      val = parseValue();
      if (val === null) return;
    } else {
      setInputError("");
    }

    let generated = [];
    if (topic.id === "stack") generated = buildStackSteps(state, op, val);
    else if (topic.id === "queue") generated = buildQueueSteps(state, op, val);
    else if (topic.id === "circularQueue") generated = buildCircularQueueSteps(state, op, val);
    else if (
      topic.id === "singlyLinkedList" ||
      topic.id === "doublyLinkedList" ||
      topic.id === "circularLinkedList"
    ) {
      const idx = Number(indexInput);
      generated = buildLinkedListSteps(state, op, val, Number.isNaN(idx) ? 0 : idx);
    } else if (topic.id === "hashTable") generated = buildHashTableSteps(state, op, val);
    else if (topic.id === "monotonicStack") generated = buildMonotonicStackSteps(state.input);
    else if (topic.id === "minMaxStack") generated = buildMinMaxStackSteps(state, op, val);
    else if (topic.id === "expressionStack") generated = buildExpressionSteps(state.tokens);
    else if (topic.id === "deque") generated = buildDequeSteps(state, op, val);
    else if (topic.id === "linkedListTechniques") generated = buildFloydSteps(state);
    else if (topic.id === "openAddressing") generated = buildOpenAddressingSteps(state, op, val);
    else if (topic.id === "rehashing") generated = buildRehashSteps(state, val);
    else if (topic.id === "skipList") generated = buildSkipListSteps(state, op, val);
    else if (topic.id === "lruLfuCache") generated = buildLruSteps(state, op, val, `V${val}`);

    launch(generated);
    if (needsVal) setValueInput("");
  };

  const resetPointers = () => {
    setIsAnimating(false);
    setSteps([]);
    setStepIdx(0);
    setActiveIndex(null);
    setFoundIndex(null);
    setActiveBucket(null);
    setActiveItem(null);
    setInputError("");
    onStep(null);
  };

  const handleSample = () => {
    resetPointers();
    setState(makeInitial(topic.id));
    setStatusMessage(`Loaded sample ${topic.name} data.`);
  };

  const handleClear = () => {
    resetPointers();
    if (BASIC_IDS.has(topic.id)) {
      setState(createEmptyDsState(topic.id));
    } else {
      setState(makeInitial(topic.id));
    }
    setStatusMessage(`Reset ${topic.name}.`);
  };

  const needsValueInput = ![
    "monotonicStack",
    "expressionStack",
    "linkedListTechniques",
  ].includes(topic.id);

  return (
    <div className="ds-visualizer-card">
      <div className="ds-controls-bar">
        <div className="ds-input-group">
          {needsValueInput && (
            <input
              type="number"
              value={valueInput}
              onChange={(e) => {
                setValueInput(e.target.value);
                if (inputError) setInputError("");
              }}
              placeholder="Enter value"
              disabled={isAnimating}
            />
          )}
          {topic.id === "singlyLinkedList" && (
            <input
              type="number"
              className="ds-index-input"
              value={indexInput}
              onChange={(e) => setIndexInput(e.target.value)}
              placeholder="Idx"
              disabled={isAnimating}
            />
          )}
          {topic.id === "openAddressing" && (
            <select
              className="ds-select"
              value={state.mode}
              disabled={isAnimating}
              onChange={(e) => setState((prev) => ({ ...prev, mode: e.target.value }))}
            >
              <option value="linear">Linear Probing</option>
              <option value="quadratic">Quadratic Probing</option>
              <option value="double">Double Hashing</option>
            </select>
          )}
        </div>

        <div className="ds-op-buttons">
          {topic.id === "stack" && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("push", true)} disabled={isAnimating}>Push</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("pop")} disabled={isAnimating}>Pop</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("peek")} disabled={isAnimating}>Peek</button>
            </>
          )}

          {(topic.id === "queue" || topic.id === "circularQueue") && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("enqueue", true)} disabled={isAnimating}>Enqueue</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("dequeue")} disabled={isAnimating}>Dequeue</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("peek")} disabled={isAnimating}>Front</button>
            </>
          )}

          {topic.id === "deque" && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("pushFront", true)} disabled={isAnimating}>Push Front</button>
              <button className="ds-btn-primary" onClick={() => handleOp("pushBack", true)} disabled={isAnimating}>Push Back</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("popFront")} disabled={isAnimating}>Pop Front</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("popBack")} disabled={isAnimating}>Pop Back</button>
            </>
          )}

          {topic.id === "minMaxStack" && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("push", true)} disabled={isAnimating}>Push</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("pop")} disabled={isAnimating}>Pop</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("peek")} disabled={isAnimating}>getMin / getMax</button>
            </>
          )}

          {topic.id === "monotonicStack" && (
            <button className="ds-btn-primary" onClick={() => handleOp("run")} disabled={isAnimating}>
              Run Next Greater Element
            </button>
          )}

          {topic.id === "expressionStack" && (
            <button className="ds-btn-primary" onClick={() => handleOp("run")} disabled={isAnimating}>
              Evaluate Postfix (3 4 + 2 *)
            </button>
          )}

          {(topic.id === "singlyLinkedList" ||
            topic.id === "doublyLinkedList" ||
            topic.id === "circularLinkedList") && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("insertHead", true)} disabled={isAnimating}>Insert Head</button>
              <button className="ds-btn-primary" onClick={() => handleOp("insertTail", true)} disabled={isAnimating}>Insert Tail</button>
              {topic.id === "singlyLinkedList" && (
                <button className="ds-btn-secondary" onClick={() => handleOp("insertAt", true)} disabled={isAnimating}>Insert At</button>
              )}
              <button className="ds-btn-secondary" onClick={() => handleOp("search", true)} disabled={isAnimating}>Search</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("delete", true)} disabled={isAnimating}>Delete</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("reverse")} disabled={isAnimating}>Reverse</button>
            </>
          )}

          {topic.id === "linkedListTechniques" && (
            <button className="ds-btn-primary" onClick={() => handleOp("run")} disabled={isAnimating}>
              Run Floyd&apos;s Cycle Detection
            </button>
          )}

          {(topic.id === "hashTable" || topic.id === "openAddressing") && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("insert", true)} disabled={isAnimating}>Insert</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("search", true)} disabled={isAnimating}>Search</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("delete", true)} disabled={isAnimating}>Delete</button>
            </>
          )}

          {topic.id === "rehashing" && (
            <button className="ds-btn-primary" onClick={() => handleOp("insert", true)} disabled={isAnimating}>
              Insert Key (Auto-Rehash &gt; 0.75)
            </button>
          )}

          {topic.id === "skipList" && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("search", true)} disabled={isAnimating}>Search</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("insert", true)} disabled={isAnimating}>Insert</button>
            </>
          )}

          {topic.id === "lruLfuCache" && (
            <>
              <button className="ds-btn-primary" onClick={() => handleOp("put", true)} disabled={isAnimating}>Put(key)</button>
              <button className="ds-btn-secondary" onClick={() => handleOp("get", true)} disabled={isAnimating}>Get(key)</button>
            </>
          )}

          <button className="ds-btn-ghost" onClick={handleSample} disabled={isAnimating}>Sample</button>
          <button className="ds-btn-ghost" onClick={handleClear} disabled={isAnimating}>Reset</button>
        </div>
      </div>

      {inputError && <p className="ds-input-error" role="alert">{inputError}</p>}

      <div className="ds-canvas-box">
        {BASIC_IDS.has(topic.id) && (
          <DataStructureCanvas
            topicId={topic.id}
            dsState={state}
            activeIndex={activeIndex}
            foundIndex={foundIndex}
            activeBucket={activeBucket}
            activeItem={activeItem}
          />
        )}

        {topic.id === "circularLinkedList" && (
          <DataStructureCanvas
            topicId="singlyLinkedList"
            dsState={state}
            activeIndex={activeIndex}
            foundIndex={foundIndex}
          />
        )}

        {topic.id === "deque" && (
          <DataStructureCanvas
            topicId="queue"
            dsState={state}
            activeIndex={activeIndex}
          />
        )}

        {topic.id === "monotonicStack" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              Input: [{state.input.join(", ")}] • Result NGE: [{state.result.join(", ")}]
            </div>
            <div className="ds-linear-row">
              {state.input.map((v, i) => (
                <div
                  key={i}
                  className={`ds-box-node ${state.cursor === i ? "ds-node-active" : ""}`}
                >
                  <strong>{v}</strong>
                  <span className="ds-item-index">NGE: {state.result[i]}</span>
                </div>
              ))}
            </div>
            <div className="ds-aux-row">
              <span>Stack indices:</span>
              <code>[{state.stack.map((i) => `${i}(${state.input[i]})`).join(", ")}]</code>
            </div>
          </div>
        )}

        {topic.id === "minMaxStack" && (
          <div className="ds-minmax-grid">
            {[
              { title: "Values", arr: state.vals },
              { title: "Min Stack", arr: state.mins },
              { title: "Max Stack", arr: state.maxs },
            ].map((col) => (
              <div className="ds-minmax-col" key={col.title}>
                <span className="ds-capacity-badge">{col.title}</span>
                <div className="ds-stack-well ds-stack-compact">
                  {col.arr.map((v, idx) => (
                    <div
                      key={idx}
                      className={`ds-stack-item ${activeIndex === idx ? "ds-node-active" : ""}`}
                    >
                      <span>[{idx}]</span>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {topic.id === "expressionStack" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-linear-row">
              {state.tokens.map((tok, i) => (
                <div
                  key={i}
                  className={`ds-box-node ${state.cursor === i ? "ds-node-active" : ""}`}
                >
                  <strong>{tok}</strong>
                  <span className="ds-item-index">tok {i}</span>
                </div>
              ))}
            </div>
            <div className="ds-aux-row">
              <span>Stack: [{state.stack.join(", ")}]</span>
              {state.output !== null && <strong>Result = {state.output}</strong>}
            </div>
          </div>
        )}

        {topic.id === "linkedListTechniques" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              Cycle links tail node {state.items.length - 1} → node {state.cycleTarget}
            </div>
            <div className="ds-linked-row">
              {state.items.map((val, idx) => (
                <div className="ds-linked-unit" key={idx}>
                  <div className="ds-node-slot">
                    <div className="ds-pointer-row">
                      {state.slow === idx && <span className="ds-pointer-tag ds-tag-front">SLOW</span>}
                      {state.fast === idx && <span className="ds-pointer-tag ds-tag-rear">FAST</span>}
                    </div>
                    <div
                      className={`ds-box-node ${
                        state.slow === idx && state.fast === idx && idx > 0
                          ? "ds-node-found"
                          : state.slow === idx || state.fast === idx
                            ? "ds-node-active"
                            : ""
                      }`}
                    >
                      <strong>{val}</strong>
                      <span className="ds-item-index">node {idx}</span>
                    </div>
                  </div>
                  <span className="ds-ll-arrow">
                    {idx < state.items.length - 1 ? "→" : `↺ node ${state.cycleTarget}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topic.id === "openAddressing" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              Mode: {state.mode.toUpperCase()} • h1(k) = k % {state.slots.length}
            </div>
            <div className="ds-linear-row">
              {state.slots.map((val, idx) => (
                <div
                  key={idx}
                  className={`ds-box-node ${val === null ? "ds-ring-empty" : ""} ${
                    activeIndex === idx ? "ds-node-active" : ""
                  } ${foundIndex === idx ? "ds-node-found" : ""}`}
                >
                  <strong>{val === null ? "—" : val}</strong>
                  <span className="ds-item-index">slot {idx}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topic.id === "rehashing" && (
          <div className="ds-hash-wrap">
            <div className="ds-capacity-badge">
              Items: {state.count} / Cap: {state.cap} • Load Factor α ={" "}
              {(state.count / state.cap).toFixed(2)} (threshold 0.75)
            </div>
            <DataStructureCanvas
              topicId="hashTable"
              dsState={{ buckets: state.buckets }}
              activeBucket={activeBucket}
            />
          </div>
        )}

        {topic.id === "skipList" && (
          <div className="ds-hash-wrap">
            {state.levels.map((row, lvl) => (
              <div className="ds-hash-row" key={lvl}>
                <span className="ds-bucket-index">L{state.levels.length - 1 - lvl}</span>
                <div className="ds-bucket-chain">
                  {row.map((v) => {
                    const hit = state.path.some((p) => p.lvl === lvl && p.val === v);
                    return (
                      <span
                        key={v}
                        className={`ds-chain-node ${hit ? "ds-node-found" : ""}`}
                      >
                        {v}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {topic.id === "lruLfuCache" && (
          <div className="ds-canvas-linear-wrap">
            <div className="ds-capacity-badge">
              Capacity: {state.entries.length} / {state.capacity} (MRU on left → LRU on right)
            </div>
            <div className="ds-linear-row">
              {state.entries.map((entry, idx) => (
                <div className="ds-node-slot" key={entry.key}>
                  <div className="ds-pointer-row">
                    {idx === 0 && <span className="ds-pointer-tag ds-tag-front">MRU</span>}
                    {idx === state.entries.length - 1 && (
                      <span className="ds-pointer-tag ds-tag-rear">LRU</span>
                    )}
                  </div>
                  <div
                    className={`ds-box-node ${activeIndex === idx ? "ds-node-active" : ""} ${
                      foundIndex === idx ? "ds-node-found" : ""
                    }`}
                  >
                    <strong>
                      {entry.key}:{entry.val}
                    </strong>
                  </div>
                </div>
              ))}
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

export default LinearDsVisualizer;
