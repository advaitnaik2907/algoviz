function countingSort(array) {
  const steps = [];
  const arr = [...array];
  if (arr.length === 0) return steps;

  const maxVal = Math.max(...arr);
  const count = new Array(maxVal + 1).fill(0);

  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: "compare", indices: [i] });
    count[arr[i]]++;
  }

  let idx = 0;
  for (let val = 0; val <= maxVal; val++) {
    while (count[val] > 0) {
      arr[idx] = val;
      steps.push({ type: "overwrite", index: idx, array: [...arr] });
      steps.push({ type: "sorted", index: idx });
      idx++;
      count[val]--;
    }
  }

  return steps;
}

export default countingSort;
