function cocktailSort(array) {
  const steps = [];
  const arr = [...array];
  let start = 0;
  let end = arr.length - 1;
  let swapped = true;

  while (swapped && start < end) {
    swapped = false;
    for (let i = start; i < end; i++) {
      steps.push({ type: "compare", indices: [i, i + 1] });
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        steps.push({ type: "swap", indices: [i, i + 1], array: [...arr] });
        swapped = true;
      }
    }
    steps.push({ type: "sorted", index: end });
    end--;

    if (!swapped) break;
    swapped = false;

    for (let i = end; i > start; i--) {
      steps.push({ type: "compare", indices: [i - 1, i] });
      if (arr[i - 1] > arr[i]) {
        [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
        steps.push({ type: "swap", indices: [i - 1, i], array: [...arr] });
        swapped = true;
      }
    }
    steps.push({ type: "sorted", index: start });
    start++;
  }

  for (let i = start; i <= end; i++) {
    steps.push({ type: "sorted", index: i });
  }
  return steps;
}

export default cocktailSort;
