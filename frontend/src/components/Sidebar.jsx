import { useState } from "react";
import { ALGORITHM_CATEGORIES, algorithmList } from "../data/algorithms";

function Sidebar({ selectedAlgorithm, onSelectAlgorithm }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
      <button
        type="button"
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand algorithms sidebar" : "Collapse algorithms sidebar"}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? "☰" : "←"}
      </button>

      {!collapsed && (
        <>
          <h2>Algorithms ({algorithmList.length})</h2>

          {ALGORITHM_CATEGORIES.map((category) => {
            const items = algorithmList.filter((a) => a.category === category);
            if (!items.length) return null;
            return (
              <div className="algorithm-section" key={category}>
                <h3>{category}</h3>
                {items.map((algorithm) => (
                  <button
                    key={algorithm.id}
                    className={`algorithm-button ${
                      selectedAlgorithm === algorithm.id ? "selected" : ""
                    }`}
                    onClick={() => onSelectAlgorithm(algorithm.id)}
                  >
                    {algorithm.name}
                  </button>
                ))}
              </div>
            );
          })}
        </>
      )}
    </aside>
  );
}

export default Sidebar;
