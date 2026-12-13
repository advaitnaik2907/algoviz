function ternarySearch(array, target) {
  const steps = [];
  let left = 0;
  let right = array.length - 1;

  while (left <= right) {
    const third = Math.floor((right - left) / 3);
    const mid1 = left + third;
    const mid2 = right - third;

    steps.push({ type: "range", left, right, middle: mid1 });
    steps.push({ type: "compare", indices: [mid1, mid2], target });

    if (array[mid1] === target) {
      steps.push({ type: "found", index: mid1, target });
      return steps;
    }
    if (array[mid2] === target) {
      steps.push({ type: "found", index: mid2, target });
      return steps;
    }

    if (target < array[mid1]) {
      right = mid1 - 1;
      steps.push({ type: "searchLeft", left, right });
    } else if (target > array[mid2]) {
      left = mid2 + 1;
      steps.push({ type: "searchRight", left, right });
    } else {
      left = mid1 + 1;
      right = mid2 - 1;
      steps.push({ type: "range", left, right, middle: Math.floor((left + right) / 2) });
    }
  }

  steps.push({ type: "notFound", target });
  return steps;
}

export default ternarySearch;
