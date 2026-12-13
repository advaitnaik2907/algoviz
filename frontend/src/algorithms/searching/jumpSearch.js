function jumpSearch(array, target) {
  const steps = [];
  const n = array.length;
  if (n === 0) {
    steps.push({ type: "notFound", target });
    return steps;
  }

  const stepSize = Math.floor(Math.sqrt(n));
  let prev = 0;
  let curr = stepSize;

  while (prev < n && array[Math.min(curr, n) - 1] < target) {
    const checkIdx = Math.min(curr, n) - 1;
    steps.push({ type: "range", left: prev, right: checkIdx, middle: checkIdx });
    steps.push({ type: "compare", indices: [checkIdx], target });
    prev = curr;
    curr += stepSize;
    if (prev >= n) {
      steps.push({ type: "notFound", target });
      return steps;
    }
  }

  const end = Math.min(curr, n);
  for (let i = prev; i < end; i++) {
    steps.push({ type: "compare", indices: [i], target });
    if (array[i] === target) {
      steps.push({ type: "found", index: i, target });
      return steps;
    }
  }

  steps.push({ type: "notFound", target });
  return steps;
}

export default jumpSearch;
