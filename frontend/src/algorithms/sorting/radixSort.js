function radixSort(array) {
  const steps = [];
  const arr = [...array];
  if (arr.length === 0) return steps;

  const maxVal = Math.max(...arr);
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const output = new Array(arr.length);
    const count = new Array(10).fill(0);

    for (let i = 0; i < arr.length; i++) {
      steps.push({ type: "compare", indices: [i] });
      count[Math.floor(arr[i] / exp) % 10]++;
    }

    for (let i = 1; i < 10; i++) count[i] += count[i - 1];

    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10;
      output[--count[digit]] = arr[i];
    }

    for (let i = 0; i < arr.length; i++) {
      arr[i] = output[i];
      steps.push({ type: "overwrite", index: i, array: [...arr] });
    }
  }

  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: "sorted", index: i });
  }
  return steps;
}

export default radixSort;
