function Controls({
  arraySize,
  onArraySizeChange,
  onGenerate,
  onPreset,
  onStart,
  onPauseResume,
  onStepBack,
  onStepForward,
  onScrub,
  onReset,
  isRunning,
  hasStarted,
  canStepBack,
  canStepForward,
  currentStep,
  totalSteps,
  customArrayText,
  onCustomArrayChange,
  onApplyCustomArray,
  customArrayError,
}) {
  return (
    <div className="controls-container">
      <div className="array-size-control">
        <label htmlFor="array-size">
          Array Size: <strong>{arraySize}</strong>
        </label>

        <input
          id="array-size"
          type="range"
          min="5"
          max="100"
          step="1"
          value={arraySize}
          onChange={(event) =>
            onArraySizeChange(Number(event.target.value))
          }
          disabled={isRunning}
        />
      </div>

      <div className="preset-row" aria-label="Array presets">
        <span className="preset-label">Presets:</span>
        {[
          { id: "random", label: "Random" },
          { id: "nearlySorted", label: "Nearly Sorted" },
          { id: "reversed", label: "Reversed" },
          { id: "fewUnique", label: "Few Unique" },
        ].map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="preset-chip"
            onClick={() => onPreset(preset.id)}
            disabled={isRunning}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="custom-array-control">
        <input
          type="text"
          className="custom-array-input"
          value={customArrayText}
          onChange={(event) => onCustomArrayChange(event.target.value)}
          placeholder="Custom array e.g. 42, 10, 88, 5, 27"
          disabled={isRunning}
          aria-label="Custom comma-separated array"
        />
        <button
          type="button"
          className="controls-secondary-btn"
          onClick={onApplyCustomArray}
          disabled={isRunning}
        >
          Apply Array
        </button>
      </div>

      {customArrayError && (
        <p className="search-error" role="alert">
          {customArrayError}
        </p>
      )}

      {totalSteps > 0 && (
        <div className="step-scrubber-row">
          <label htmlFor="step-scrubber">
            Timeline: <strong>{currentStep} / {totalSteps}</strong>
          </label>
          <input
            id="step-scrubber"
            type="range"
            min="0"
            max={totalSteps}
            value={currentStep}
            onChange={(e) => onScrub(Number(e.target.value))}
            disabled={isRunning}
            aria-label="Scrub animation timeline"
          />
          <span className="shortcut-hint">Space: Play/Pause · ← / →: Step</span>
        </div>
      )}

      <div className="controls">
        <button onClick={onGenerate} disabled={isRunning}>
          Generate Array
        </button>

        {!hasStarted ? (
          <button className="controls-play-btn" onClick={onStart}>▶ Start</button>
        ) : (
          <button className="controls-play-btn" onClick={onPauseResume}>
            {isRunning ? "⏸ Pause" : "▶ Resume"}
          </button>
        )}

        <button
          type="button"
          className="controls-secondary-btn"
          onClick={onStepBack}
          disabled={isRunning || !canStepBack}
          title="Step backward (Left Arrow)"
        >
          ⏮ Step
        </button>

        <button
          type="button"
          className="controls-secondary-btn"
          onClick={onStepForward}
          disabled={isRunning || !canStepForward}
          title="Step forward (Right Arrow)"
        >
          Step ⏭
        </button>

        <button onClick={onReset}>↻ Reset</button>
      </div>
    </div>
  );
}

export default Controls;
