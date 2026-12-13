function fisherYates(array) {
  const steps = [];
  const arr = [...array];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    steps.push({ type: "compare", indices: [i, j] });
    [arr[i], arr[j]] = [arr[j], arr[i]];
    steps.push({ type: "swap", indices: [i, j], array: [...arr] });
    steps.push({ type: "sorted", index: i });
  }

  if (arr.length > 0) {
    steps.push({ type: "sorted", index: 0 });
  }
  return steps;
}

export default fisherYates;
