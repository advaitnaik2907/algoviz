import bubbleSort from "../algorithms/sorting/bubbleSort";
import selectionSort from "../algorithms/sorting/selectionSort";
import insertionSort from "../algorithms/sorting/insertionSort";
import mergeSort from "../algorithms/sorting/mergeSort";
import quickSort from "../algorithms/sorting/quickSort";
import heapSort from "../algorithms/sorting/heapSort";
import countingSort from "../algorithms/sorting/countingSort";
import radixSort from "../algorithms/sorting/radixSort";
import shellSort from "../algorithms/sorting/shellSort";
import cocktailSort from "../algorithms/sorting/cocktailSort";
import quickSelect from "../algorithms/sorting/quickSelect";
import fisherYates from "../algorithms/sorting/fisherYates";
import linearSearch from "../algorithms/searching/linearSearch";
import binarySearch from "../algorithms/searching/binarySearch";
import jumpSearch from "../algorithms/searching/jumpSearch";
import interpolationSearch from "../algorithms/searching/interpolationSearch";
import exponentialSearch from "../algorithms/searching/exponentialSearch";
import ternarySearch from "../algorithms/searching/ternarySearch";

import { dpAndGreedyAlgos } from "./algos/dpAndGreedyAlgos";
import { graphAndStringAlgos } from "./algos/graphAndStringAlgos";
import { backtrackingMathGeoAlgos } from "./algos/backtrackingMathGeoAlgos";

const algorithms = {
  bubbleSort: {
    id: "bubbleSort",
    name: "Bubble Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "bubble-sort",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    description:
      "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
    run: bubbleSort,
  },

  selectionSort: {
    id: "selectionSort",
    name: "Selection Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "selection-sort",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    description:
      "Selection Sort repeatedly finds the smallest element and places it at the correct position.",
    run: selectionSort,
  },

  insertionSort: {
    id: "insertionSort",
    name: "Insertion Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "insertion-sort",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    description:
      "Insertion Sort builds the sorted array one element at a time by inserting each element into its correct position.",
    run: insertionSort,
  },

  mergeSort: {
    id: "mergeSort",
    name: "Merge Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "merge-sort",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    description:
      "Merge Sort divides the array into smaller parts, sorts them, and then merges them together.",
    run: mergeSort,
  },

  quickSort: {
    id: "quickSort",
    name: "Quick Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "quick-sort",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(log n)",
    description:
      "Quick Sort selects a pivot and partitions the array around the pivot.",
    run: quickSort,
  },

  heapSort: {
    id: "heapSort",
    name: "Heap Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "heap-sort",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1)",
    description:
      "Heap Sort uses a binary heap to repeatedly extract the largest element and place it at the end.",
    run: heapSort,
  },

  countingSort: {
    id: "countingSort",
    name: "Counting Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "bubble-sort",
    timeComplexity: "O(n + k)",
    spaceComplexity: "O(k)",
    description:
      "Non-comparison integer sort that counts element frequencies and reconstructs the sorted array in linear time.",
    run: countingSort,
  },

  radixSort: {
    id: "radixSort",
    name: "Radix Sort (LSD)",
    category: "Sorting",
    renderer: "array",
    quizSlug: "merge-sort",
    timeComplexity: "O(d · (n + b))",
    spaceComplexity: "O(n + b)",
    description:
      "Non-comparison sort processing integers digit-by-digit from least significant to most significant digit.",
    run: radixSort,
  },

  shellSort: {
    id: "shellSort",
    name: "Shell Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "insertion-sort",
    timeComplexity: "O(n log² n) / O(n^(3/2))",
    spaceComplexity: "O(1)",
    description:
      "Generalization of Insertion Sort that compares and shifts elements separated by shrinking gap intervals.",
    run: shellSort,
  },

  cocktailSort: {
    id: "cocktailSort",
    name: "Cocktail Shaker Sort",
    category: "Sorting",
    renderer: "array",
    quizSlug: "bubble-sort",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    description:
      "Bidirectional variant of Bubble Sort sweeping left-to-right and right-to-left to move small items quickly.",
    run: cocktailSort,
  },

  linearSearch: {
    id: "linearSearch",
    name: "Linear Search",
    category: "Searching",
    renderer: "array",
    quizSlug: "linear-search",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    description:
      "Linear Search checks each element one by one until the target element is found.",
    run: linearSearch,
  },

  binarySearch: {
    id: "binarySearch",
    name: "Binary Search",
    category: "Searching",
    renderer: "array",
    quizSlug: "binary-search",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    description:
      "Binary Search repeatedly divides a sorted array into halves to find the target element.",
    run: binarySearch,
  },

  jumpSearch: {
    id: "jumpSearch",
    name: "Jump Search",
    category: "Searching",
    renderer: "array",
    quizSlug: "binary-search",
    timeComplexity: "O(√n)",
    spaceComplexity: "O(1)",
    description:
      "Jumps ahead in fixed √n blocks on a sorted array, then performs a linear scan inside the matching block.",
    run: jumpSearch,
  },

  interpolationSearch: {
    id: "interpolationSearch",
    name: "Interpolation Search",
    category: "Searching",
    renderer: "array",
    quizSlug: "binary-search",
    timeComplexity: "O(log log n) uniform, O(n) worst",
    spaceComplexity: "O(1)",
    description:
      "Estimates probe position proportionally to target value on uniformly distributed sorted arrays.",
    run: interpolationSearch,
  },

  exponentialSearch: {
    id: "exponentialSearch",
    name: "Exponential Search",
    category: "Searching",
    renderer: "array",
    quizSlug: "binary-search",
    timeComplexity: "O(log i)",
    spaceComplexity: "O(1)",
    description:
      "Doubles index bounds (1, 2, 4, 8...) to bracket the target, then runs Binary Search inside that range.",
    run: exponentialSearch,
  },

  ternarySearch: {
    id: "ternarySearch",
    name: "Ternary Search",
    category: "Searching",
    renderer: "array",
    quizSlug: "binary-search",
    timeComplexity: "O(log₃ n)",
    spaceComplexity: "O(1)",
    description:
      "Splits the search interval into three thirds using two midpoints (mid1 and mid2).",
    run: ternarySearch,
  },

  quickSelect: {
    id: "quickSelect",
    name: "Quickselect (k-th Element)",
    category: "Divide & Conquer",
    renderer: "array",
    quizSlug: "quick-sort",
    timeComplexity: "O(n) average, O(n²) worst",
    spaceComplexity: "O(1)",
    description:
      "Finds the k-th smallest (median) element without fully sorting by recursing into only one QuickSort partition.",
    run: quickSelect,
  },

  fisherYates: {
    id: "fisherYates",
    name: "Fisher-Yates Shuffle",
    category: "Randomized & AI Search",
    renderer: "array",
    quizSlug: "arrays",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    description:
      "Generates an unbiased uniform random permutation in-place in a single backward pass.",
    run: fisherYates,
  },

  ...dpAndGreedyAlgos,
  ...graphAndStringAlgos,
  ...backtrackingMathGeoAlgos,
};

export const ALGORITHM_CATEGORIES = [
  "Sorting",
  "Searching",
  "Divide & Conquer",
  "Recursion & Backtracking",
  "Greedy Algorithms",
  "Dynamic Programming",
  "Graph Algorithms",
  "String Algorithms",
  "Tree & Range Algorithms",
  "Math, Number Theory & Bits",
  "Computational Geometry",
  "Randomized & AI Search",
];

export const algorithmList = Object.values(algorithms);

export { algorithms };
