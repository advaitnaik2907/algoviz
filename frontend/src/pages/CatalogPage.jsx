import { useState } from "react";
import { Link } from "react-router-dom";
import { ALGORITHM_CATEGORIES, algorithmList } from "../data/algorithms";
import {
  ADVANCED_CATEGORIES,
  dataStructureList,
  FUNDAMENTAL_CATEGORIES,
} from "../data/dataStructures";
import "./LearnPage.css";

function CatalogPage({ track = "all" }) {
  const showDataStructures = track === "data-structures" || track === "all";
  const showAlgorithms = track === "algorithms" || track === "all";

  const [tierFilter, setTierFilter] = useState("all");
  const [algoCategoryFilter, setAlgoCategoryFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const matchesSearch = (item) => {
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  };

  const visibleDsCategories = [
    ...(tierFilter === "all" || tierFilter === "core"
      ? FUNDAMENTAL_CATEGORIES.map((cat) => ({ cat, tierLabel: "Core DS" }))
      : []),
    ...(tierFilter === "all" || tierFilter === "advanced"
      ? ADVANCED_CATEGORIES.map((cat) => ({ cat, tierLabel: "Advanced DS" }))
      : []),
  ];

  const visibleAlgoCategories = ALGORITHM_CATEGORIES.filter(
    (cat) => algoCategoryFilter === "all" || algoCategoryFilter === cat
  );

  const heroMeta =
    track === "data-structures"
      ? {
          eyebrow: `LEARN THE CONCEPT • ${dataStructureList.length} DATA STRUCTURES`,
          titlePrefix: "Data Structures.",
          titleHighlight: "Core & Advanced.",
          subtitle:
            "Every fundamental and advanced data structure with interactive visualizations, live synchronized code, explanations, and quizzes.",
        }
      : track === "algorithms"
        ? {
            eyebrow: `LEARN THE ALGORITHMS • ${algorithmList.length} ALGORITHMS`,
            titlePrefix: "All Algorithm",
            titleHighlight: "Families Visualized.",
            subtitle:
              "Explore Sorting, Searching, Backtracking, Greedy, Dynamic Programming, Graphs, Strings, Math, Geometry, and AI Search.",
          }
        : {
            eyebrow: "LEARNING HUB",
            titlePrefix: "Data Structures",
            titleHighlight: "& Algorithms.",
            subtitle:
              "Master core and advanced data structures alongside all major algorithm paradigms with interactive visualizations and quizzes.",
          };

  let sectionCounter = 0;

  return (
    <div className="learn-page">
      <main className="learn-content">
        <section className="learn-hero">
          <span className="learn-eyebrow">{heroMeta.eyebrow}</span>
          <h1>
            {heroMeta.titlePrefix}
            <br />
            <span>{heroMeta.titleHighlight}</span>
          </h1>
          <p>{heroMeta.subtitle}</p>

          <div className="catalog-toolbar">
            {showDataStructures && (
              <div className="catalog-filter-pills">
                {[
                  { id: "all", label: `All DS (${dataStructureList.length})` },
                  { id: "core", label: "Core / Fundamental" },
                  { id: "advanced", label: "Advanced DS" },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    className={`catalog-pill ${tierFilter === btn.id ? "active" : ""}`}
                    onClick={() => setTierFilter(btn.id)}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            )}

            {showAlgorithms && track === "algorithms" && (
              <div className="catalog-filter-pills">
                <button
                  type="button"
                  className={`catalog-pill ${algoCategoryFilter === "all" ? "active" : ""}`}
                  onClick={() => setAlgoCategoryFilter("all")}
                >
                  All ({algorithmList.length})
                </button>
                {ALGORITHM_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`catalog-pill ${algoCategoryFilter === cat ? "active" : ""}`}
                    onClick={() => setAlgoCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            <input
              type="search"
              className="catalog-search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                track === "algorithms"
                  ? "Filter algorithms (e.g. Dijkstra, Knapsack, KMP, N-Queens, A*...)"
                  : "Filter topics (e.g. AVL, Trie, Dijkstra, Knapsack, Bloom...)"
              }
              aria-label="Filter catalog"
            />
          </div>
        </section>

        {showDataStructures &&
          visibleDsCategories.map(({ cat, tierLabel }) => {
            const items = dataStructureList.filter(
              (item) => item.category === cat && matchesSearch(item)
            );
            if (!items.length) return null;
            sectionCounter += 1;

            return (
              <section className="learn-algorithm-section" key={cat}>
                <div className="algorithm-section-header">
                  <div className="algorithm-section-title">
                    <span className="section-number">
                      {String(sectionCounter).padStart(2, "0")}
                    </span>
                    <h2>{cat}</h2>
                  </div>
                  <p>
                    {tierLabel} • {items.length} interactive topic
                    {items.length > 1 ? "s" : ""}
                  </p>
                </div>

                <div className="learning-algorithm-grid">
                  {items.map((item) => (
                    <Link
                      to={`/data-structures/${item.id}`}
                      className="learning-algorithm-card"
                      key={item.id}
                    >
                      <div className="algorithm-card-top">
                        <span className="algorithm-category">{tierLabel}</span>
                        <span className="algorithm-arrow">→</span>
                      </div>
                      <h3>{item.name}</h3>
                      <p className="algorithm-description">{item.description}</p>
                      <div className="algorithm-complexity">
                        <div>
                          <span>TIME</span>
                          <strong>{item.timeComplexity}</strong>
                        </div>
                        <div>
                          <span>SPACE</span>
                          <strong>{item.spaceComplexity}</strong>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}

        {showAlgorithms &&
          visibleAlgoCategories.map((cat) => {
            const items = algorithmList.filter(
              (algo) => algo.category === cat && matchesSearch(algo)
            );
            if (!items.length) return null;
            sectionCounter += 1;

            return (
              <section className="learn-algorithm-section" key={cat}>
                <div className="algorithm-section-header">
                  <div className="algorithm-section-title">
                    <span className="section-number">
                      {String(sectionCounter).padStart(2, "0")}
                    </span>
                    <h2>{cat}</h2>
                  </div>
                  <p>
                    {items.length} interactive algorithm
                    {items.length > 1 ? "s" : ""}
                  </p>
                </div>

                <div className="learning-algorithm-grid">
                  {items.map((algorithm) => (
                    <Link
                      to={`/algorithms/${algorithm.id}`}
                      className="learning-algorithm-card"
                      key={algorithm.id}
                    >
                      <div className="algorithm-card-top">
                        <span className="algorithm-category">
                          {algorithm.category}
                        </span>
                        <span className="algorithm-arrow">→</span>
                      </div>
                      <h3>{algorithm.name}</h3>
                      <p className="algorithm-description">
                        {algorithm.description}
                      </p>
                      <div className="algorithm-complexity">
                        <div>
                          <span>TIME</span>
                          <strong>{algorithm.timeComplexity}</strong>
                        </div>
                        <div>
                          <span>SPACE</span>
                          <strong>{algorithm.spaceComplexity}</strong>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}

        <section className="learning-bottom-cta">
          <div className="learning-cta-content">
            <span>READY TO PRACTICE?</span>
            <h2>
              {track === "data-structures"
                ? "Explore all 40 Algorithms too."
                : "Explore all 45 Data Structures."}
            </h2>
            <p>
              Every topic combines step-by-step visualization, live code, key
              concepts, and a quiz.
            </p>
          </div>
          <Link
            to={track === "data-structures" ? "/algorithms" : "/data-structures"}
            className="lesson-visualize-button"
          >
            {track === "data-structures"
              ? "Explore Algorithms"
              : "Explore Data Structures"}
            <span>→</span>
          </Link>
        </section>
      </main>
    </div>
  );
}

export default CatalogPage;
