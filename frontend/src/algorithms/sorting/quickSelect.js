function quickSelect(array, kInput = Math.floor(array.length / 2)) {
  const steps = [];
  const arr = [...array];
  if (arr.length === 0) return steps;

  const k = Math.max(0, Math.min(kInput, arr.length - 1));

  function partition(low, high) {
    const pivot = arr[high];
    steps.push({ type: "pivot", index: high });
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({ type: "compare", indices: [j, high] });
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({ type: "swap", indices: [i, j], array: [...arr] });
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    steps.push({ type: "swap", indices: [i + 1, high], array: [...arr] });
    return i + 1;
  }

  let low = 0;
  let high = arr.length - 1;
  while (low <= high) {
    const pi = partition(low, high);
    if (pi === k) {
      steps.push({ type: "found", index: pi, target: arr[pi] });
      break;
    } else if (pi < k) {
      low = pi + 1;
    } else {
      high = pi - 1;
    }
  }

  return steps;
}

export default quickSelect;
