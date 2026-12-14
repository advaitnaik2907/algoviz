const MIN_DELAY = 100;
const MAX_DELAY = 1000;

function SpeedControl({ speed, onSpeedChange }) {
  // Invert delay so sliding right increases speed (smaller delay in ms)
  const sliderValue = MAX_DELAY + MIN_DELAY - speed;

  const handleChange = (event) => {
    const val = Number(event.target.value);
    const delayMs = MAX_DELAY + MIN_DELAY - val;
    onSpeedChange(delayMs);
  };

  return (
    <div className="speed-control">
      <label htmlFor="speed">Animation Speed</label>

      <span className="speed-bound">Slow</span>
      <input
        id="speed"
        type="range"
        min={MIN_DELAY}
        max={MAX_DELAY}
        step="50"
        value={sliderValue}
        onChange={handleChange}
        aria-label="Animation speed from slow to fast"
      />
      <span className="speed-bound">Fast</span>

      <span className="speed-ms">{speed} ms</span>
    </div>
  );
}

export default SpeedControl;
