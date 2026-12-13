function shellSort(array) {
  const steps = [];
  const arr = [...array];

  for (let gap = Math.floor(arr.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < arr.length; i++) {
      let j = i;
      while (j >= gap) {
        steps.push({ type: "compare", indices: [j - gap, j] });
        if (arr[j - gap] <= arr[j]) break;
        [arr[j - gap], arr[j]] = [arr[j], arr[j - gap]];
        steps.push({ type: "swap", indices: [j - gap, j], array: [...arr] });
        j -= gap;
      }
    }
  }

  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: "sorted", index: i });
  }
  return steps;
}

export default shellSort;
