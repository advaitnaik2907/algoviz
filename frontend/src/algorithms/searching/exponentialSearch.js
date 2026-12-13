function exponentialSearch(array, target) {
  const steps = [];
  const n = array.length;
  if (n === 0) {
    steps.push({ type: "notFound", target });
    return steps;
  }

  steps.push({ type: "compare", indices: [0], target });
  if (array[0] === target) {
    steps.push({ type: "found", index: 0, target });
    return steps;
  }

  let bound = 1;
  while (bound < n && array[bound] <= target) {
    steps.push({ type: "range", left: Math.floor(bound / 2), right: bound, middle: bound });
    steps.push({ type: "compare", indices: [bound], target });
    bound *= 2;
  }

  let left = Math.floor(bound / 2);
  let right = Math.min(bound, n - 1);

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    steps.push({ type: "range", left, right, middle: mid });
    steps.push({ type: "compare", indices: [mid], target });
    if (array[mid] === target) {
      steps.push({ type: "found", index: mid, target });
      return steps;
    }
    if (array[mid] < target) {
      left = mid + 1;
      steps.push({ type: "searchRight", left, right });
    } else {
      right = mid - 1;
      steps.push({ type: "searchLeft", left, right });
    }
  }

  steps.push({ type: "notFound", target });
  return steps;
}

export default exponentialSearch;
