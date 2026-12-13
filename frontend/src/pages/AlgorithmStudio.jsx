import { useEffect, useState } from "react";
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
import "./AlgorithmLearnPage.css";
import "./DataStructureStudio.css";

function generateRandomArray(size = 30) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

function AlgorithmStudioInner({ initialAlgorithm }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setSearchParams] = useSearchParams();

  const [arraySize, setArraySize] = useState(30);
  const [target, setTarget] = useState("");
  const [array, setArray] = useState(() => generateRandomArray(30));

  const [selectedAlgorithm, setSelectedAlgorithm] = useState(initialAlgorithm);
  const currentAlgorithm = algorithms[selectedAlgorithm];
  const lesson = learningData[selectedAlgorithm] || currentAlgorithm;
  const isArrayAlgo = !currentAlgorithm.renderer || currentAlgorithm.renderer === "array";

  const [specialStep, setSpecialStep] = useState(null);
  const [searchError, setSearchError] = useState("");
  const [speed, setSpeed] = useState(500);
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const [activeIndices, setActiveIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [pivotIndex, setPivotIndex] = useState(null);
  const [foundIndex, setFoundIndex] = useState(null);
  const [minimumIndex, setMinimumIndex] = useState(null);

  const [searchRange, setSearchRange] = useState(null);
  const [searchMiddle, setSearchMiddle] = useState(null);
  const [searchLeft, setSearchLeft] = useState(null);
  const [searchRight, setSearchRight] = useState(null);

  const resetVisualState = () => {
    setSteps([]);
    setCurrentStep(0);
    setSortedIndices([]);
    setActiveIndices([]);
    setPivotIndex(null);
    setFoundIndex(null);
    setMinimumIndex(null);
    setSearchRange(null);
    setSearchMiddle(null);
    setSearchLeft(null);
    setSearchRight(null);
  };

  const handleStart = () => {
    if (isRunning || !currentAlgorithm?.run) {
      return;
    }

    setSearchError("");
    let algorithmSteps;

    if (currentAlgorithm.category === "Searching") {
      if (target.trim() === "") {
        setSearchError("Please enter a target value.");
        return;
      }

      const targetValue = Number(target);
      if (selectedAlgorithm !== "linearSearch") {
        const sortedArray = [...array].sort((a, b) => a - b);
        setArray(sortedArray);
        algorithmSteps = currentAlgorithm.run(sortedArray, targetValue);
      } else {
        algorithmSteps = currentAlgorithm.run(array, targetValue);
      }
    } else {
      algorithmSteps = currentAlgorithm.run(array);
    }

    resetVisualState();
    setSteps(algorithmSteps);
    setIsRunning(algorithmSteps.length > 0);
  };

  useEffect(() => {
    if (!isRunning || currentStep >= steps.length) {
      return;
    }

    const step = steps[currentStep];
    const timer = setTimeout(() => {
      if (step.type === "compare") {
        setActiveIndices(step.indices);
      } else if (step.type === "swap") {
        setArray(step.array);
        setActiveIndices(step.indices);
      } else if (step.type === "overwrite") {
        setArray(step.array);
        setActiveIndices([step.index]);
      } else if (step.type === "pivot") {
        setPivotIndex(step.index);
        setActiveIndices([]);
      } else if (step.type === "minimum") {
        setMinimumIndex(step.index);
        setActiveIndices([]);
      } else if (step.type === "sorted") {
        setActiveIndices([]);
        setMinimumIndex(null);
        setSortedIndices((prev) =>
          prev.includes(step.index) ? prev : [...prev, step.index]
        );
      } else if (step.type === "sortedRange") {
        const range = [];
        for (let i = step.start; i <= step.end; i++) {
          range.push(i);
        }
        setSortedIndices((prev) => [...new Set([...prev, ...range])]);
        setActiveIndices([]);
      } else if (step.type === "found") {
        setFoundIndex(step.index);
        setActiveIndices([step.index]);
        setSearchMiddle(null);
      } else if (step.type === "notFound") {
        setActiveIndices([]);
        setSearchMiddle(null);
      } else if (step.type === "range") {
        setSearchRange({ left: step.left, right: step.right });
        setSearchLeft(step.left);
        setSearchMiddle(step.middle);
        setSearchRight(step.right);
        setActiveIndices([]);
      } else if (step.type === "searchLeft" || step.type === "searchRight") {
        setSearchRange({ left: step.left, right: step.right });
        setSearchLeft(step.left);
        setSearchRight(step.right);
        setSearchMiddle(null);
        setActiveIndices([]);
      }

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
    resetVisualState();
    setArray(generateRandomArray(arraySize));
  };

  const handleArraySizeChange = (newSize) => {
    if (isRunning) return;
    setArraySize(newSize);
    resetVisualState();
    setSearchError("");
    setArray(generateRandomArray(newSize));
  };

  const handleSelectAlgorithm = (algorithmId) => {
    if (isRunning) return;
    setSelectedAlgorithm(algorithmId);
    setSpecialStep(null);
    resetVisualState();
    setSearchError("");

    if (
      location.pathname.startsWith("/algorithms/") ||
      location.pathname.startsWith("/learn/")
    ) {
      navigate(`/algorithms/${algorithmId}`, { replace: true });
    } else {
      setSearchParams({ algorithm: algorithmId }, { replace: true });
    }
  };

  return (
    <div className="app">
      <div className="main-layout">
        <Sidebar
          selectedAlgorithm={selectedAlgorithm}
          onSelectAlgorithm={handleSelectAlgorithm}
        />

        <main className="visualizer">
          <div className="visualizer-header">
            <div>
              <h2>{currentAlgorithm.name}</h2>
              <p>{currentAlgorithm.category}</p>
            </div>

            {isArrayAlgo && <SpeedControl speed={speed} onSpeedChange={setSpeed} />}
          </div>

          {isArrayAlgo ? (
            <>
              <div className="visualizer-workspace">
                <div className="visualizer-area">
                  <ArrayBars
                    array={array}
                    activeIndices={activeIndices}
                    sortedIndices={sortedIndices}
                    pivotIndex={pivotIndex}
                    foundIndex={foundIndex}
                    minimumIndex={minimumIndex}
                    searchRange={searchRange}
                    searchMiddle={searchMiddle}
                    searchLeft={searchLeft}
                    searchRight={searchRight}
                  />
                </div>

                <CodePanel
                  algorithmId={selectedAlgorithm}
                  step={currentStep > 0 ? steps[currentStep - 1] : null}
                />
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
                onStart={handleStart}
                onReset={handleGenerate}
                isRunning={isRunning}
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

              <AnimationLegend />
            </>
          ) : (
            <div className="ds-workspace-grid">
              <AlgoStudioVisualizer
                key={selectedAlgorithm}
                algorithm={currentAlgorithm}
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
      </div>
    </div>
  );
}

function AlgorithmStudio() {
  const { algorithmId } = useParams();
  const [searchParams] = useSearchParams();
  const queryAlgorithm = searchParams.get("algorithm");

  const resolvedId =
    (algorithmId && algorithms[algorithmId] && algorithmId) ||
    (queryAlgorithm && algorithms[queryAlgorithm] && queryAlgorithm) ||
    "bubbleSort";

  return <AlgorithmStudioInner key={resolvedId} initialAlgorithm={resolvedId} />;
}

export default AlgorithmStudio;
