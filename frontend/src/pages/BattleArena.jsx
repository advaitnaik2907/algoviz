import { useEffect, useMemo, useState } from "react";
import ArrayBars from "../components/ArrayBars";
import AnimationLegend from "../components/AnimationLegend";
import { algorithms } from "../data/algorithms";
import "./BattleArena.css";

const SORTING_ALGORITHM_IDS = Object.keys(algorithms).filter(
  (id) => algorithms[id].category === "Sorting" && typeof algorithms[id].run === "function"
);

const PRESETS = [
  { id: "random", label: "Random" },
  { id: "nearlySorted", label: "Nearly Sorted" },
  { id: "reversed", label: "Reversed" },
  { id: "fewUnique", label: "Few Unique" },
];

function generateBattleArray(size, preset) {
  if (preset === "reversed") {
    return Array.from({ length: size }, (_, idx) => {
      const ratio = (size - idx) / size;
      return Math.max(10, Math.round(ratio * 90) + 9);
    });
  }

  if (preset === "nearlySorted") {
    const arr = Array.from({ length: size }, (_, idx) => {
      const ratio = (idx + 1) / size;
      return Math.max(10, Math.round(ratio * 85) + 10);
    });
    const swapCount = Math.max(2, Math.floor(size * 0.15));
    for (let s = 0; s < swapCount; s++) {
      const i = Math.floor(Math.random() * (size - 1));
      const j = Math.min(size - 1, i + 1 + Math.floor(Math.random() * 2));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  if (preset === "fewUnique") {
    const palette = [18, 36, 54, 72, 92];
    return Array.from(
      { length: size },
      () => palette[Math.floor(Math.random() * palette.length)]
    );
  }

  return Array.from(
    { length: size },
    () => Math.floor(Math.random() * 90) + 10
  );
}

function createFighterState(baseArray) {
  return {
    array: [...baseArray],
    steps: [],
    stepIndex: 0,
    activeIndices: [],
    sortedIndices: [],
    pivotIndex: null,
    minimumIndex: null,
    comparisons: 0,
    swaps: 0,
    writes: 0,
    finished: false,
  };
}

function applyStep(fighter) {
  if (fighter.finished) {
    return fighter;
  }

  if (fighter.stepIndex >= fighter.steps.length) {
    return {
      ...fighter,
      activeIndices: [],
      pivotIndex: null,
      minimumIndex: null,
      finished: true,
    };
  }

  const step = fighter.steps[fighter.stepIndex];
  const next = {
    ...fighter,
    stepIndex: fighter.stepIndex + 1,
  };

  switch (step.type) {
    case "compare":
      next.comparisons += 1;
      next.activeIndices = step.indices;
      break;
    case "swap":
      next.swaps += 1;
      next.array = step.array;
      next.activeIndices = step.indices;
      break;
    case "overwrite":
      next.writes += 1;
      next.array = step.array;
      next.activeIndices = [step.index];
      break;
    case "pivot":
      next.pivotIndex = step.index;
      next.activeIndices = [];
      break;
    case "minimum":
      next.minimumIndex = step.index;
      next.activeIndices = [];
      break;
    case "sorted":
      next.activeIndices = [];
      next.minimumIndex = null;
      if (!next.sortedIndices.includes(step.index)) {
        next.sortedIndices = [...next.sortedIndices, step.index];
      }
      break;
    case "sortedRange": {
      const range = [];
      for (let i = step.start; i <= step.end; i++) {
        range.push(i);
      }
      next.sortedIndices = [...new Set([...next.sortedIndices, ...range])];
      next.activeIndices = [];
      break;
    }
    default:
      break;
  }

  if (next.stepIndex >= next.steps.length) {
    next.activeIndices = [];
    next.pivotIndex = null;
    next.minimumIndex = null;
    next.finished = true;
  }

  return next;
}

function getOpsCount(fighter) {
  return fighter.comparisons + fighter.swaps + fighter.writes;
}

function determineWinner(fighterA, fighterB) {
  const stepsA = fighterA.steps.length;
  const stepsB = fighterB.steps.length;

  if (stepsA < stepsB) return "A";
  if (stepsB < stepsA) return "B";

  const opsA = getOpsCount(fighterA);
  const opsB = getOpsCount(fighterB);

  if (opsA < opsB) return "A";
  if (opsB < opsA) return "B";
  return "TIE";
}

function BattleArena() {
  const [arraySize, setArraySize] = useState(24);
  const [preset, setPreset] = useState("random");
  const [speed, setSpeed] = useState(60);

  const [baseArray, setBaseArray] = useState(() =>
    generateBattleArray(24, "random")
  );

  const [algoA, setAlgoA] = useState("bubbleSort");
  const [algoB, setAlgoB] = useState("quickSort");

  const [prediction, setPrediction] = useState(null); // "A" | "B" | null
  const [streak, setStreak] = useState({ correct: 0, total: 0, current: 0 });

  const [arena, setArena] = useState(() => ({
    status: "idle", // idle | running | paused | finished
    a: createFighterState(baseArray),
    b: createFighterState(baseArray),
  }));

  const { status, a: fighterA, b: fighterB } = arena;
  const infoA = algorithms[algoA];
  const infoB = algorithms[algoB];

  const winner = useMemo(() => {
    if (status !== "finished") {
      return null;
    }
    return determineWinner(fighterA, fighterB);
  }, [status, fighterA, fighterB]);

  useEffect(() => {
    if (status !== "running") {
      return;
    }

    const timer = setTimeout(() => {
      const nextA = applyStep(fighterA);
      const nextB = applyStep(fighterB);
      const isComplete = nextA.finished && nextB.finished;

      setArena({
        status: isComplete ? "finished" : "running",
        a: nextA,
        b: nextB,
      });

      if (isComplete && prediction) {
        const roundWinner = determineWinner(nextA, nextB);
        if (roundWinner !== "TIE") {
          const isCorrect = prediction === roundWinner;
          setStreak((prev) => ({
            correct: prev.correct + (isCorrect ? 1 : 0),
            total: prev.total + 1,
            current: isCorrect ? prev.current + 1 : 0,
          }));
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [status, fighterA, fighterB, speed, prediction]);

  const resetFighters = (targetArray) => {
    setArena({
      status: "idle",
      a: createFighterState(targetArray),
      b: createFighterState(targetArray),
    });
  };

  const handleStartBattle = () => {
    if (status === "running") {
      return;
    }

    if (status === "paused") {
      setArena((prev) => ({ ...prev, status: "running" }));
      return;
    }

    const stepsA = infoA.run(baseArray);
    const stepsB = infoB.run(baseArray);

    const nextA = {
      ...createFighterState(baseArray),
      steps: stepsA,
      finished: stepsA.length === 0,
    };
    const nextB = {
      ...createFighterState(baseArray),
      steps: stepsB,
      finished: stepsB.length === 0,
    };

    const isComplete = nextA.finished && nextB.finished;
    setArena({
      status: isComplete ? "finished" : "running",
      a: nextA,
      b: nextB,
    });
  };

  const handlePause = () => {
    if (status === "running") {
      setArena((prev) => ({ ...prev, status: "paused" }));
    }
  };

  const handleNewArray = (nextSize = arraySize, nextPreset = preset) => {
    const nextArray = generateBattleArray(nextSize, nextPreset);
    setBaseArray(nextArray);
    resetFighters(nextArray);
  };

  const handlePresetChange = (nextPreset) => {
    if (status === "running") return;
    setPreset(nextPreset);
    handleNewArray(arraySize, nextPreset);
  };

  const handleSizeChange = (e) => {
    if (status === "running") return;
    const nextSize = Number(e.target.value);
    setArraySize(nextSize);
    handleNewArray(nextSize, preset);
  };

  const handleSelectAlgoA = (nextId) => {
    if (status === "running") return;
    setAlgoA(nextId);
    resetFighters(baseArray);
  };

  const handleSelectAlgoB = (nextId) => {
    if (status === "running") return;
    setAlgoB(nextId);
    resetFighters(baseArray);
  };

  const getProgressPercent = (fighter) => {
    if (fighter.steps.length === 0) {
      return fighter.finished ? 100 : 0;
    }
    return Math.round((fighter.stepIndex / fighter.steps.length) * 100);
  };

  const renderWinnerBanner = () => {
    if (status !== "finished" || !winner) return null;

    const stepsA = fighterA.steps.length;
    const stepsB = fighterB.steps.length;
    const fasterSteps = Math.min(stepsA, stepsB);
    const slowerSteps = Math.max(stepsA, stepsB);
    const speedup =
      fasterSteps > 0 ? (slowerSteps / fasterSteps).toFixed(1) : "1.0";

    let headline = "It's a Dead Heat Tie!";
    if (winner === "A") {
      headline = `${infoA.name} wins in ${stepsA} steps!`;
    } else if (winner === "B") {
      headline = `${infoB.name} wins in ${stepsB} steps!`;
    }

    let predictionText = null;
    if (prediction && winner !== "TIE") {
      predictionText =
        prediction === winner
          ? "Your prediction was spot on!"
          : `Prediction missed — ${winner === "A" ? infoA.name : infoB.name} took the round.`;
    }

    return (
      <section className="ba-result-banner" aria-live="polite">
        <div className="ba-result-left">
          <span className="ba-result-badge">BATTLE COMPLETE</span>
          <h2>{headline}</h2>
          <p>
            {winner === "TIE"
              ? `Both algorithms finished in ${stepsA} steps.`
              : `${speedup}x fewer steps than ${winner === "A" ? infoB.name : infoA.name} (${slowerSteps} steps).`}
            {predictionText ? ` ${predictionText}` : ""}
          </p>
        </div>

        <div className="ba-result-actions">
          <button
            type="button"
            className="ba-btn ba-btn-secondary"
            onClick={() => resetFighters(baseArray)}
          >
            Rematch Same Array
          </button>
          <button
            type="button"
            className="ba-btn ba-btn-primary"
            onClick={() => handleNewArray()}
          >
            New Battlefield
          </button>
        </div>
      </section>
    );
  };

  const renderFighterCard = (side, fighter, algoId, info, onSelectAlgo) => {
    const isWinner = winner === side;
    const isRunnerUp = winner && winner !== "TIE" && winner !== side;
    const isPredicted = prediction === side;
    const progress = getProgressPercent(fighter);

    return (
      <article
        className={`ba-fighter-card ${isWinner ? "is-winner" : ""} ${
          isRunnerUp ? "is-runner-up" : ""
        }`}
      >
        <div className="ba-fighter-top">
          <div className="ba-fighter-identity">
            <span className={`ba-corner-tag ba-corner-${side.toLowerCase()}`}>
              FIGHTER {side}
            </span>

            <select
              className="ba-algo-select"
              value={algoId}
              disabled={status === "running"}
              onChange={(e) => onSelectAlgo(e.target.value)}
              aria-label={`Select Fighter ${side} algorithm`}
            >
              {SORTING_ALGORITHM_IDS.map((id) => (
                <option key={id} value={id}>
                  {algorithms[id].name}
                </option>
              ))}
            </select>
          </div>

          <div className="ba-fighter-badges">
            {isWinner && <span className="ba-winner-pill">WINNER</span>}
            {fighter.finished && !isWinner && (
              <span className="ba-done-pill">
                {winner === "TIE" ? "TIED" : "FINISHED"}
              </span>
            )}
            <button
              type="button"
              className={`ba-predict-btn ${isPredicted ? "is-selected" : ""}`}
              disabled={status === "running" || status === "finished"}
              onClick={() => setPrediction(isPredicted ? null : side)}
              title="Predict this algorithm will finish first"
            >
              {isPredicted ? "Picked Winner" : "Pick Winner"}
            </button>
          </div>
        </div>

        <div className="ba-complexity-row">
          <span>
            Time: <strong>{info.timeComplexity}</strong>
          </span>
          <span>
            Space: <strong>{info.spaceComplexity}</strong>
          </span>
          <span>
            Progress: <strong>{progress}%</strong>
          </span>
        </div>

        <div className="ba-progress-track">
          <div
            className={`ba-progress-fill ba-fill-${side.toLowerCase()}`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="ba-stage">
          <ArrayBars
            array={fighter.array}
            activeIndices={fighter.activeIndices}
            sortedIndices={fighter.sortedIndices}
            pivotIndex={fighter.pivotIndex}
            minimumIndex={fighter.minimumIndex}
          />
        </div>

        <div className="ba-stats-grid">
          <div className="ba-stat">
            <span>Steps</span>
            <strong>
              {fighter.stepIndex}
              {fighter.steps.length > 0 ? ` / ${fighter.steps.length}` : ""}
            </strong>
          </div>
          <div className="ba-stat">
            <span>Comparisons</span>
            <strong>{fighter.comparisons}</strong>
          </div>
          <div className="ba-stat">
            <span>Swaps</span>
            <strong>{fighter.swaps}</strong>
          </div>
          <div className="ba-stat">
            <span>Writes</span>
            <strong>{fighter.writes}</strong>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="ba-page">
      <div className="ba-container">
        <header className="ba-header">
          <div>
            <span className="ba-eyebrow">HEAD-TO-HEAD BENCHMARK</span>
            <h1>Sorting Battle Arena</h1>
            <p>
              Pit any two sorting algorithms against each other on the exact same
              array and watch complexity differences play out in real time.
            </p>
          </div>

          <div className="ba-streak-card">
            <span className="ba-streak-label">Prediction Streak</span>
            <strong className="ba-streak-value">{streak.current}</strong>
            <span className="ba-streak-sub">
              {streak.correct} / {streak.total} correct
            </span>
          </div>
        </header>

        <section className="ba-toolbar">
          <div className="ba-toolbar-group">
            <span className="ba-toolbar-label">Battlefield</span>
            <div className="ba-preset-pills">
              {PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={status === "running"}
                  className={`ba-pill ${preset === item.id ? "active" : ""}`}
                  onClick={() => handlePresetChange(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ba-toolbar-sliders">
            <label className="ba-slider">
              <span>
                Array Size: <strong>{arraySize}</strong>
              </span>
              <input
                type="range"
                min="10"
                max="40"
                value={arraySize}
                disabled={status === "running"}
                onChange={handleSizeChange}
              />
            </label>

            <label className="ba-slider">
              <span>
                Step Delay: <strong>{speed}ms</strong>
              </span>
              <input
                type="range"
                min="10"
                max="300"
                step="10"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="ba-toolbar-actions">
            {status === "running" ? (
              <button
                type="button"
                className="ba-btn ba-btn-warning"
                onClick={handlePause}
              >
                Pause
              </button>
            ) : (
              <button
                type="button"
                className="ba-btn ba-btn-primary"
                onClick={handleStartBattle}
              >
                {status === "paused" ? "Resume Battle" : "Start Battle"}
              </button>
            )}

            <button
              type="button"
              className="ba-btn ba-btn-secondary"
              disabled={status === "running"}
              onClick={() => resetFighters(baseArray)}
            >
              Reset
            </button>

            <button
              type="button"
              className="ba-btn ba-btn-secondary"
              disabled={status === "running"}
              onClick={() => handleNewArray()}
            >
              New Array
            </button>
          </div>
        </section>

        {renderWinnerBanner()}

        <section className="ba-arena-grid">
          {renderFighterCard("A", fighterA, algoA, infoA, handleSelectAlgoA)}
          {renderFighterCard("B", fighterB, algoB, infoB, handleSelectAlgoB)}
        </section>

        <AnimationLegend />
      </div>
    </div>
  );
}

export default BattleArena;
