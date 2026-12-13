import { LINEAR_CAPACITY } from "../utils/dsEngine";

function DataStructureCanvas({
  topicId,
  dsState,
  activeIndex,
  foundIndex,
  activeBucket,
  activeItem,
}) {
  if (topicId === "stack") {
    const items = dsState.items || [];
    return (
      <div className="ds-canvas-stack-wrap">
        <div className="ds-capacity-badge">
          Size: {items.length} / {LINEAR_CAPACITY}
        </div>
        <div className="ds-stack-well">
          {items.length === 0 ? (
            <div className="ds-empty-hint">Stack is empty</div>
          ) : (
            items.map((val, idx) => {
              const isTop = idx === items.length - 1;
              const isActive = activeIndex === idx;
              return (
                <div
                  key={`${idx}-${val}`}
                  className={`ds-stack-item ${isActive ? "ds-node-active" : ""} ${
                    isTop ? "ds-stack-top" : ""
                  }`}
                >
                  <span className="ds-item-index">[{idx}]</span>
                  <strong>{val}</strong>
                  {isTop && <span className="ds-pointer-tag">TOP</span>}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  if (topicId === "queue") {
    const items = dsState.items || [];
    return (
      <div className="ds-canvas-linear-wrap">
        <div className="ds-capacity-badge">
          Size: {items.length} / {LINEAR_CAPACITY} (FIFO)
        </div>
        {items.length === 0 ? (
          <div className="ds-empty-hint">Queue is empty</div>
        ) : (
          <div className="ds-linear-row">
            {items.map((val, idx) => {
              const isFront = idx === 0;
              const isRear = idx === items.length - 1;
              const isActive = activeIndex === idx;
              return (
                <div className="ds-node-slot" key={`${idx}-${val}`}>
                  <div className="ds-pointer-row">
                    {isFront && <span className="ds-pointer-tag ds-tag-front">FRONT</span>}
                    {isRear && <span className="ds-pointer-tag ds-tag-rear">REAR</span>}
                  </div>
                  <div className={`ds-box-node ${isActive ? "ds-node-active" : ""}`}>
                    <strong>{val}</strong>
                    <span className="ds-item-index">idx {idx}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (topicId === "circularQueue") {
    const { slots = [], front = 0, rear = -1, size = 0 } = dsState;
    return (
      <div className="ds-canvas-linear-wrap">
        <div className="ds-capacity-badge">
          Used: {size} / {LINEAR_CAPACITY} • front={front}, rear={rear}
        </div>
        <div className="ds-ring-grid">
          {slots.map((val, idx) => {
            const isFront = size > 0 && front === idx;
            const isRear = size > 0 && rear === idx;
            const isActive = activeIndex === idx;
            return (
              <div
                key={idx}
                className={`ds-ring-slot ${val === null ? "ds-ring-empty" : ""} ${
                  isActive ? "ds-node-active" : ""
                }`}
              >
                <span className="ds-item-index">Slot {idx}</span>
                <strong>{val === null ? "—" : val}</strong>
                <div className="ds-pointer-row">
                  {isFront && <span className="ds-pointer-tag ds-tag-front">F</span>}
                  {isRear && <span className="ds-pointer-tag ds-tag-rear">R</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (topicId === "singlyLinkedList" || topicId === "doublyLinkedList") {
    const items = dsState.items || [];
    const isDoubly = topicId === "doublyLinkedList";
    return (
      <div className="ds-canvas-linear-wrap">
        <div className="ds-capacity-badge">
          Nodes: {items.length} / {LINEAR_CAPACITY}
        </div>
        {items.length === 0 ? (
          <div className="ds-empty-hint">head → null (empty list)</div>
        ) : (
          <div className="ds-linked-row">
            {items.map((val, idx) => {
              const isHead = idx === 0;
              const isTail = idx === items.length - 1;
              const isActive = activeIndex === idx;
              const isFound = foundIndex === idx;
              return (
                <div className="ds-linked-unit" key={`${idx}-${val}`}>
                  <div className="ds-node-slot">
                    <div className="ds-pointer-row">
                      {isHead && <span className="ds-pointer-tag ds-tag-front">HEAD</span>}
                      {isDoubly && isTail && (
                        <span className="ds-pointer-tag ds-tag-rear">TAIL</span>
                      )}
                    </div>
                    <div
                      className={`ds-ll-node ${isActive ? "ds-node-active" : ""} ${
                        isFound ? "ds-node-found" : ""
                      }`}
                    >
                      {isDoubly && <span className="ds-ll-ptr">prev</span>}
                      <strong className="ds-ll-val">{val}</strong>
                      <span className="ds-ll-ptr">next</span>
                    </div>
                  </div>
                  <span className="ds-ll-arrow" aria-hidden="true">
                    {idx < items.length - 1 ? (isDoubly ? "⇄" : "→") : "→ null"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (topicId === "hashTable") {
    const buckets = dsState.buckets || [];
    return (
      <div className="ds-hash-wrap">
        <div className="ds-capacity-badge">
          Hash Function: hash(k) = |k| % {buckets.length} (Separate Chaining)
        </div>
        <div className="ds-hash-buckets">
          {buckets.map((chain, bIdx) => {
            const isBucketActive = activeBucket === bIdx;
            return (
              <div
                key={bIdx}
                className={`ds-hash-row ${isBucketActive ? "ds-bucket-active" : ""}`}
              >
                <div className="ds-bucket-index">[{bIdx}]</div>
                <div className="ds-bucket-chain">
                  {chain.length === 0 ? (
                    <span className="ds-bucket-empty">null</span>
                  ) : (
                    chain.map((itemVal, iIdx) => {
                      const isItemActive = isBucketActive && activeItem === iIdx;
                      return (
                        <div className="ds-chain-item-wrap" key={`${bIdx}-${itemVal}`}>
                          <span
                            className={`ds-chain-node ${
                              isItemActive ? "ds-node-active" : ""
                            }`}
                          >
                            {itemVal}
                          </span>
                          {iIdx < chain.length - 1 && (
                            <span className="ds-ll-arrow" aria-hidden="true">
                              →
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}

export default DataStructureCanvas;
