import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import CodePanel from "../components/CodePanel";
import ArrayDsVisualizer from "../components/visualizers/ArrayDsVisualizer";
import LinearDsVisualizer from "../components/visualizers/LinearDsVisualizer";
import TreeDsVisualizer from "../components/visualizers/TreeDsVisualizer";
import GraphDsVisualizer from "../components/visualizers/GraphDsVisualizer";
import SpecialDsVisualizer from "../components/visualizers/SpecialDsVisualizer";
import { dataStructures } from "../data/dataStructures";
import "./AlgorithmLearnPage.css";
import "./DataStructureStudio.css";

function StudioBody({ topic }) {
  const [currentStep, setCurrentStep] = useState(null);

  const renderVisualizer = () => {
    switch (topic.renderer) {
      case "arrayViz":
        return <ArrayDsVisualizer topic={topic} onStep={setCurrentStep} />;
      case "linearViz":
        return <LinearDsVisualizer topic={topic} onStep={setCurrentStep} />;
      case "treeViz":
        return <TreeDsVisualizer topic={topic} onStep={setCurrentStep} />;
      case "graphViz":
        return <GraphDsVisualizer topic={topic} onStep={setCurrentStep} />;
      case "specialViz":
        return <SpecialDsVisualizer topic={topic} onStep={setCurrentStep} />;
      default:
        return <LinearDsVisualizer topic={topic} onStep={setCurrentStep} />;
    }
  };

  return (
    <div className="ds-studio-page">
      <main className="ds-studio-content">
        <div className="lesson-breadcrumb">
          <Link to="/data-structures">Data Structures</Link>
          <span>→</span>
          <span>{topic.category}</span>
          <span>→</span>
          <span>{topic.name}</span>
        </div>

        <section className="lesson-hero">
          <span className="lesson-category">
            {topic.tier === "advanced" ? "Advanced DS" : "Core DS"} • {topic.category}
          </span>
          <h1>{topic.name}</h1>
          <p className="lesson-overview">{topic.overview}</p>
        </section>

        <section className="lesson-complexity">
          <div className="complexity-card">
            <span>TIME COMPLEXITY</span>
            <strong>{topic.timeComplexity}</strong>
          </div>
          <div className="complexity-card">
            <span>SPACE COMPLEXITY</span>
            <strong>{topic.spaceComplexity}</strong>
          </div>
        </section>

        {/* INTERACTIVE VISUALIZER + CODE */}
        <section className="ds-workspace-section">
          <div className="ds-workspace-grid">
            {renderVisualizer()}

            <CodePanel
              algorithmId={topic.id}
              step={currentStep}
              customCode={{
                fileName: topic.fileName,
                lines: topic.codeLines,
                activeLines: topic.activeLines,
              }}
            />
          </div>
        </section>

        {/* CONCEPT BREAKDOWN */}
        <section className="lesson-section">
          <div className="lesson-section-heading">
            <span>01</span>
            <h2>How Does It Work?</h2>
          </div>
          <div className="lesson-steps">
            {topic.howItWorks.map((item, idx) => (
              <div className="lesson-step" key={idx}>
                <div className="lesson-step-number">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <p>{item}</p>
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
              <span>OPERATIONS</span>
              <code>{topic.example.input}</code>
            </div>
            <div className="example-arrow">→</div>
            <div className="example-block">
              <span>RESULT</span>
              <code>{topic.example.output}</code>
            </div>
          </div>
        </section>

        <section className="lesson-section">
          <div className="lesson-section-heading">
            <span>03</span>
            <h2>Key Points</h2>
          </div>
          <div className="lesson-key-points">
            {topic.keyPoints.map((point, idx) => (
              <div className="key-point" key={idx}>
                <span>✓</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lesson-cta">
          <div className="lesson-cta-content">
            <span>TEST YOUR UNDERSTANDING</span>
            <h2>Take the {topic.name} Quiz</h2>
            <p>
              Check how well you understand {topic.name} operations, complexity,
              and real-world tradeoffs.
            </p>
          </div>
          <Link to={`/quiz/${topic.quizSlug}`} className="lesson-visualize-button">
            <span>Start Quiz</span>
            <span>→</span>
          </Link>
        </section>
      </main>
    </div>
  );
}

function DataStructureStudio() {
  const { topicId } = useParams();
  const topic = dataStructures[topicId];

  if (!topic) {
    return (
      <div className="ds-studio-page">
        <main className="lesson-not-found">
          <h1>Data Structure Not Found</h1>
          <p>The data structure you are looking for does not exist.</p>
          <Link to="/data-structures">← Back to Data Structures</Link>
        </main>
      </div>
    );
  }

  return <StudioBody key={topicId} topic={topic} />;
}

export default DataStructureStudio;
