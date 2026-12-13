function interpolationSearch(array, target) {
  const steps = [];
  let low = 0;
  let high = array.length - 1;

  while (low <= high && target >= array[low] && target <= array[high]) {
    if (low === high) {
      steps.push({ type: "compare", indices: [low], target });
      if (array[low] === target) {
        steps.push({ type: "found", index: low, target });
        return steps;
      }
      break;
    }

    const pos =
      array[high] === array[low]
        ? low
        : low +
          Math.floor(
            ((target - array[low]) * (high - low)) / (array[high] - array[low])
          );

    steps.push({ type: "range", left: low, right: high, middle: pos });
    steps.push({ type: "compare", indices: [pos], target });

    if (array[pos] === target) {
      steps.push({ type: "found", index: pos, target });
      return steps;
    }
    if (array[pos] < target) {
      low = pos + 1;
      steps.push({ type: "searchRight", left: low, right: high });
    } else {
      high = pos - 1;
      steps.push({ type: "searchLeft", left: low, right: high });
    }
  }

  steps.push({ type: "notFound", target });
  return steps;
}

export default interpolationSearch;
