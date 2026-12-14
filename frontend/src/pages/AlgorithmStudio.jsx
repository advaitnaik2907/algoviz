import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ArrayBars from "../components/ArrayBars";
import CodePanel from "../components/CodePanel";
import Controls from "../components/Controls";
import AlgorithmInfo from "../components/AlgorithmInfo";
import SpeedControl from "../components/SpeedControl";
import SearchTarget from "../components/SearchTarget";
import AnimationLegend from "../components/AnimationLegend";
import AnimationStatus from "../components/AnimationStatus";
import AlgoStudioVisualizer from "../components/visualizers/AlgoStudioVisualizer";
import { algorithms } from "../data/algorithms";
import { learningData } from "../data/learningData";
import { computeArrayVisualState, generatePresetArray } from "../utils/arrayReplay";
import "./AlgorithmLearnPage.css";
import "./DataStructureStudio.css";

function AlgorithmStudioInner({ initialAlgorithm }) {
  const [arraySize, setArraySize] = useState(30);
  const [target, setTarget] = useState("");
  const [kIndex, setKIndex] = useState("15");
  const [baseArray, setBaseArray] = useState(() => generatePresetArray(30, "random"));
  const [customArrayText, setCustomArrayText] = useState("");
  const [customArrayError, setCustomArrayError] = useState("");

  const selectedAlgorithm = initialAlgorithm;
  const currentAlgorithm = algorithms[selectedAlgorithm];
  const lesson = learningData[selectedAlgorithm] || currentAlgorithm;
  const isArrayAlgo = !currentAlgorithm.renderer || currentAlgorithm.renderer === "array";

  const [specialStep, setSpecialStep] = useState(null);
  const [searchError, setSearchError] = useState("");
  const [speed, setSpeed] = useState(500);
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const visual = useMemo(
    () => computeArrayVisualState(baseArray, steps, currentStep),
    [baseArray, steps, currentStep]
  );

  const buildArraySteps = () => {
    setSearchError("");
    if (currentAlgorithm.category === "Searching") {
      if (target.trim() === "") {
        setSearchError("Please enter a target value.");
        return null;
      }
      const targetValue = Number(target);
      if (selectedAlgorithm !== "linearSearch") {
        const sortedArray = [...baseArray].sort((a, b) => a - b);
        setBaseArray(sortedArray);
        return currentAlgorithm.run(sortedArray, targetValue);
      }
      return currentAlgorithm.run(baseArray, targetValue);
    }

    if (selectedAlgorithm === "quickSelect") {
      const k = Math.max(0, Math.min(Number(kIndex) || 0, baseArray.length - 1));
      return currentAlgorithm.run(baseArray, k);
    }

    return currentAlgorithm.run(baseArray);
  };

  const handleStart = () => {
    if (isRunning || !currentAlgorithm?.run) return;
    const generated = buildArraySteps();
    if (!generated) return;
    setSteps(generated);
    setCurrentStep(0);
    setIsRunning(generated.length > 0);
  };

  const handlePauseResume = () => {
    if (steps.length === 0) return;
    if (currentStep >= steps.length) {
      setCurrentStep(0);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleStepForward = () => {
    if (isRunning) return;
    if (steps.length === 0) {
      const generated = buildArraySteps();
      if (!generated || generated.length === 0) return;
      setSteps(generated);
      setCurrentStep(1);
      return;
    }
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleStepBack = () => {
    if (isRunning || currentStep <= 0) return;
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  useEffect(() => {
    if (!isRunning || currentStep >= steps.length) {
      return;
    }

    const timer = setTimeout(() => {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      if (nextStep >= steps.length) {
        setIsRunning(false);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, currentStep, steps, speed]);

  const handleGenerate = () => {
    setIsRunning(false);
    setSteps([]);
    setCurrentStep(0);
    setSearchError("");
    setCustomArrayError("");
    setBaseArray(generatePresetArray(arraySize, "random"));
  };

  const handlePreset = (preset) => {
    if (isRunning) return;
    setSteps([]);
    setCurrentStep(0);
    setSearchError("");
    setCustomArrayError("");
    setBaseArray(generatePresetArray(arraySize, preset));
  };

  const handleScrub = (stepNum) => {
    if (isRunning || steps.length === 0) return;
    setCurrentStep(Math.max(0, Math.min(stepNum, steps.length)));
  };

  const handleArraySizeChange = (newSize) => {
    if (isRunning) return;
    setArraySize(newSize);
    setSteps([]);
    setCurrentStep(0);
    setSearchError("");
    setCustomArrayError("");
    setBaseArray(generatePresetArray(newSize, "random"));
  };

  const handleApplyCustomArray = () => {
    if (isRunning) return;
    const tokens = customArrayText
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (tokens.length < 2 || tokens.length > 100) {
      setCustomArrayError("Enter between 2 and 100 numbers separated by commas or spaces.");
      return;
    }

    const parsed = tokens.map(Number);
    if (parsed.some((n) => !Number.isFinite(n) || n <= 0 || n > 999)) {
      setCustomArrayError("All values must be positive numbers between 1 and 999.");
      return;
    }

    setCustomArrayError("");
    setSearchError("");
    setSteps([]);
    setCurrentStep(0);
    setArraySize(parsed.length);
    setBaseArray(parsed);
  };

  const hasStarted = steps.length > 0 && currentStep < steps.length;
  const canStepForward = steps.length === 0 || currentStep < steps.length;
  const canStepBack = steps.length > 0 && currentStep > 0;

  useEffect(() => {
    if (!isArrayAlgo) return;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        if (hasStarted) handlePauseResume();
        else handleStart();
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

  return (
    <main className="visualizer">
      <div className="visualizer-header">
            <div>
              <h2>{currentAlgorithm.name}</h2>
              <p>{currentAlgorithm.category}</p>
            </div>

            <SpeedControl speed={speed} onSpeedChange={setSpeed} />
          </div>

          {isArrayAlgo ? (
            <>
              <div className="visualizer-workspace">
                <div className="visualizer-area">
                  <ArrayBars
                    array={visual.array}
                    activeIndices={visual.activeIndices}
                    sortedIndices={visual.sortedIndices}
                    pivotIndex={visual.pivotIndex}
                    foundIndex={visual.foundIndex}
                    minimumIndex={visual.minimumIndex}
                    searchRange={visual.searchRange}
                    searchMiddle={visual.searchMiddle}
                    searchLeft={visual.searchLeft}
                    searchRight={visual.searchRight}
                  />
                </div>

                <CodePanel
                  algorithmId={selectedAlgorithm}
                  step={currentStep > 0 ? steps[currentStep - 1] : null}
                />
              </div>

              <div className="algo-metrics-bar">
                <span>
                  Comparisons: <strong>{visual.comparisons}</strong>
                </span>
                <span>
                  Swaps / Writes: <strong>{visual.swaps}</strong>
                </span>
                <span>
                  Array Length: <strong>{baseArray.length}</strong>
                </span>
              </div>

              <AnimationStatus
                algorithmId={selectedAlgorithm}
                step={
                  steps.length === 0
                    ? null
                    : currentStep >= steps.length
                      ? steps[steps.length - 1]
                      : steps[currentStep]
                }
                currentStep={currentStep}
                totalSteps={steps.length}
                isRunning={isRunning}
              />

              <Controls
                arraySize={arraySize}
                onArraySizeChange={handleArraySizeChange}
                onGenerate={handleGenerate}
                onPreset={handlePreset}
                onStart={handleStart}
                onPauseResume={handlePauseResume}
                onStepBack={handleStepBack}
                onStepForward={handleStepForward}
                onScrub={handleScrub}
                onReset={handleGenerate}
                isRunning={isRunning}
                hasStarted={hasStarted}
                canStepBack={canStepBack}
                canStepForward={canStepForward}
                currentStep={currentStep}
                totalSteps={steps.length}
                customArrayText={customArrayText}
                onCustomArrayChange={(val) => {
                  setCustomArrayText(val);
                  if (customArrayError) setCustomArrayError("");
                }}
                onApplyCustomArray={handleApplyCustomArray}
                customArrayError={customArrayError}
              />

              {currentAlgorithm.category === "Searching" && (
                <>
                  <SearchTarget
                    target={target}
                    onTargetChange={(val) => {
                      setTarget(val);
                      if (searchError) setSearchError("");
                    }}
                    disabled={isRunning}
                  />
                  {searchError && (
                    <p className="search-error" role="alert">
                      {searchError}
                    </p>
                  )}
                </>
              )}

              {selectedAlgorithm === "quickSelect" && (
                <div className="search-target">
                  <label htmlFor="quickselect-k">k-th Index (0..{baseArray.length - 1})</label>
                  <input
                    id="quickselect-k"
                    type="number"
                    min="0"
                    max={Math.max(0, baseArray.length - 1)}
                    value={kIndex}
                    onChange={(e) => setKIndex(e.target.value)}
                    disabled={isRunning}
                  />
                </div>
              )}

              <AnimationLegend />
            </>
          ) : (
            <div className="ds-workspace-grid">
              <AlgoStudioVisualizer
                key={selectedAlgorithm}
                algorithm={currentAlgorithm}
                speed={speed}
                onStep={setSpecialStep}
              />
              <CodePanel
                algorithmId={selectedAlgorithm}
                step={specialStep}
                customCode={{
                  fileName: currentAlgorithm.fileName,
                  lines: currentAlgorithm.codeLines,
                  activeLines: currentAlgorithm.activeLines,
                }}
              />
            </div>
          )}

          <AlgorithmInfo algorithm={currentAlgorithm} />

          {lesson && lesson.howItWorks && (
            <div className="algo-studio-lesson">
              <section className="lesson-section">
                <div className="lesson-section-heading">
                  <span>01</span>
                  <h2>How Does It Work?</h2>
                </div>
                <div className="lesson-steps">
                  {lesson.howItWorks.map((stepText, index) => (
                    <div className="lesson-step" key={index}>
                      <div className="lesson-step-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <p>{stepText}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="lesson-section">
                <div className="lesson-section-heading">
                  <span>02</span>
                  <h2>Example</h2>
                </div>
                <div className="lesson-example">
                  <div className="example-block">
                    <span>INPUT</span>
                    <code>{lesson.example.input}</code>
                  </div>
                  <div className="example-arrow">→</div>
                  <div className="example-block">
                    <span>OUTPUT</span>
                    <code>{lesson.example.output}</code>
                  </div>
                </div>
              </section>

              <section className="lesson-section">
                <div className="lesson-section-heading">
                  <span>03</span>
                  <h2>Key Points</h2>
                </div>
                <div className="lesson-key-points">
                  {lesson.keyPoints.map((point, index) => (
                    <div className="key-point" key={index}>
                      <span>✓</span>
                      <p>{point}</p>
                    </div>
                  ))}
                </div>
              </section>

              {currentAlgorithm.quizSlug && (
                <section className="lesson-cta">
                  <div className="lesson-cta-content">
                    <span>TEST YOUR UNDERSTANDING</span>
                    <h2>Take the {currentAlgorithm.name} Quiz</h2>
                    <p>
                      Reinforce what you just visualized with a quick quiz.
                    </p>
                  </div>
                  <Link
                    to={`/quiz/${currentAlgorithm.quizSlug}`}
                    className="lesson-visualize-button"
                  >
                    <span>Start Quiz</span>
                    <span>→</span>
                  </Link>
                </section>
              )}
            </div>
          )}
        </main>
  );
}

function AlgorithmStudio() {
  const { algorithmId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryAlgorithm = searchParams.get("algorithm");

  const resolvedId =
    (algorithmId && algorithms[algorithmId] && algorithmId) ||
    (queryAlgorithm && algorithms[queryAlgorithm] && queryAlgorithm) ||
    "bubbleSort";

  const handleSelectAlgorithm = (nextId) => {
    if (nextId === resolvedId) return;
    if (
      location.pathname.startsWith("/algorithms/") ||
      location.pathname.startsWith("/learn/")
    ) {
      navigate(`/algorithms/${nextId}`, { replace: true });
    } else {
      setSearchParams({ algorithm: nextId }, { replace: true });
    }
  };

  return (
    <div className="app">
      <div className="main-layout">
        <Sidebar
          selectedAlgorithm={resolvedId}
          onSelectAlgorithm={handleSelectAlgorithm}
        />
        <AlgorithmStudioInner key={resolvedId} initialAlgorithm={resolvedId} />
      </div>
    </div>
  );
}

export default AlgorithmStudio;
