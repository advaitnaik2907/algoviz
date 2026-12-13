const learningData = {
  bubbleSort: {
    title: "Bubble Sort",
    overview:
      "Bubble Sort is a simple sorting algorithm that repeatedly compares adjacent elements and swaps them when they are in the wrong order.",

    howItWorks: [
      "Start from the first element of the array.",
      "Compare the current element with the next element.",
      "If the current element is greater than the next element, swap them.",
      "Continue comparing adjacent elements until the end of the array.",
      "After one complete pass, the largest unsorted element reaches its correct position.",
      "Repeat the process until the entire array is sorted.",
    ],

    example: {
      input: "[5, 3, 8, 4, 2]",
      explanation:
        "Bubble Sort repeatedly compares neighboring values and moves larger values toward the end of the array.",
      output: "[2, 3, 4, 5, 8]",
    },

    keyPoints: [
      "Easy to understand and implement.",
      "Works by comparing adjacent elements.",
      "Large elements gradually move toward the end.",
      "Efficient for very small or nearly sorted arrays.",
      "Usually not suitable for large datasets.",
    ],
  },

  selectionSort: {
    title: "Selection Sort",
    overview:
      "Selection Sort repeatedly finds the smallest element from the unsorted portion and places it at the beginning of that portion.",

    howItWorks: [
      "Start from the first position.",
      "Assume the first unsorted element is the minimum.",
      "Compare it with the remaining unsorted elements.",
      "Find the smallest element.",
      "Swap the smallest element with the first unsorted element.",
      "Move to the next position and repeat the process.",
    ],

    example: {
      input: "[64, 25, 12, 22, 11]",
      explanation:
        "The algorithm finds the smallest element and places it at the beginning of the unsorted portion during every pass.",
      output: "[11, 12, 22, 25, 64]",
    },

    keyPoints: [
      "Simple comparison-based sorting algorithm.",
      "Finds the minimum element in each pass.",
      "Performs fewer swaps than Bubble Sort.",
      "Works in-place.",
      "Not efficient for large datasets.",
    ],
  },

  insertionSort: {
    title: "Insertion Sort",
    overview:
      "Insertion Sort builds the sorted array one element at a time by inserting each new element into its correct position.",

    howItWorks: [
      "Consider the first element as already sorted.",
      "Take the next element as the current element.",
      "Compare it with elements in the sorted portion.",
      "Move larger elements one position to the right.",
      "Insert the current element into its correct position.",
      "Repeat until all elements are processed.",
    ],

    example: {
      input: "[5, 2, 4, 6, 1, 3]",
      explanation:
        "Each new element is inserted into the correct position within the already sorted portion of the array.",
      output: "[1, 2, 3, 4, 5, 6]",
    },

    keyPoints: [
      "Builds the sorted array gradually.",
      "Works very well for small arrays.",
      "Efficient for nearly sorted data.",
      "Simple and easy to implement.",
      "Works in-place.",
    ],
  },

  mergeSort: {
    title: "Merge Sort",
    overview:
      "Merge Sort is a divide-and-conquer algorithm that divides an array into smaller parts, sorts them, and then merges them together.",

    howItWorks: [
      "Divide the array into two halves.",
      "Continue dividing each half until individual elements remain.",
      "Treat individual elements as sorted arrays.",
      "Merge the smaller sorted arrays together.",
      "During merging, compare elements and place them in sorted order.",
      "Continue merging until the complete array is sorted.",
    ],

    example: {
      input: "[38, 27, 43, 3, 9, 82, 10]",
      explanation:
        "The array is repeatedly divided into smaller arrays and then merged back together in sorted order.",
      output: "[3, 9, 10, 27, 38, 43, 82]",
    },

    keyPoints: [
      "Uses the divide-and-conquer technique.",
      "Has predictable O(n log n) time complexity.",
      "Works efficiently on large datasets.",
      "Requires additional memory.",
      "Useful when stable sorting is required.",
    ],
  },

  quickSort: {
    title: "Quick Sort",
    overview:
      "Quick Sort is a divide-and-conquer sorting algorithm that selects a pivot and partitions the array around it.",

    howItWorks: [
      "Choose an element as the pivot.",
      "Partition the array around the pivot.",
      "Elements smaller than the pivot are placed on one side.",
      "Elements larger than the pivot are placed on the other side.",
      "The pivot reaches its correct position.",
      "Apply the same process recursively to the left and right portions.",
    ],

    example: {
      input: "[10, 7, 8, 9, 1, 5]",
      explanation:
        "A pivot is selected and the array is partitioned around it. The same process is then applied to the smaller portions.",
      output: "[1, 5, 7, 8, 9, 10]",
    },

    keyPoints: [
      "Uses the divide-and-conquer technique.",
      "Uses a pivot for partitioning.",
      "Usually very fast in practice.",
      "Does not require a separate array for merging.",
      "Performance depends on pivot selection.",
    ],
  },

  heapSort: {
    title: "Heap Sort",
    overview:
      "Heap Sort uses a binary heap data structure to repeatedly select the largest element and place it at the end of the array.",

    howItWorks: [
      "Build a max heap from the input array.",
      "The largest element becomes the root of the heap.",
      "Swap the root with the last element.",
      "Reduce the heap size.",
      "Restore the heap property.",
      "Repeat until all elements are sorted.",
    ],

    example: {
      input: "[4, 10, 3, 5, 1]",
      explanation:
        "The array is converted into a max heap. The largest element is repeatedly moved to the end.",
      output: "[1, 3, 4, 5, 10]",
    },

    keyPoints: [
      "Uses a binary heap.",
      "Has O(n log n) time complexity.",
      "Works in-place.",
      "Does not require large additional memory.",
      "Useful when consistent performance is important.",
    ],
  },

  linearSearch: {
    title: "Linear Search",
    overview:
      "Linear Search checks each element one by one until the target element is found or the entire array has been checked.",

    howItWorks: [
      "Start from the first element.",
      "Compare the current element with the target.",
      "If they are equal, the target has been found.",
      "If they are different, move to the next element.",
      "Continue until the target is found.",
      "If the end of the array is reached, the target is not present.",
    ],

    example: {
      input: "[10, 25, 30, 45, 50]",
      explanation:
        "To find 45, Linear Search checks 10, then 25, then 30, and finally 45.",
      output: "Target 45 found at index 3",
    },

    keyPoints: [
      "Very simple searching algorithm.",
      "Works on sorted and unsorted arrays.",
      "Checks elements sequentially.",
      "Does not require the array to be sorted.",
      "Can be slow for large datasets.",
    ],
  },

  binarySearch: {
    title: "Binary Search",
    overview:
      "Binary Search efficiently searches a sorted array by repeatedly dividing the search range into two halves.",

    howItWorks: [
      "Start with the complete sorted array.",
      "Find the middle element.",
      "Compare the middle element with the target.",
      "If they are equal, the target is found.",
      "If the target is smaller, search the left half.",
      "If the target is larger, search the right half.",
      "Repeat until the target is found or the search range becomes empty.",
    ],

    example: {
      input: "[10, 20, 30, 40, 50, 60, 70]",
      explanation:
        "To find 60, Binary Search checks the middle and eliminates half of the remaining elements after each comparison.",
      output: "Target 60 found at index 5",
    },

    keyPoints: [
      "Requires a sorted array.",
      "Uses the divide-and-conquer approach.",
      "Eliminates half of the search space at every step.",
      "Much faster than Linear Search for large sorted arrays.",
      "Has O(log n) time complexity.",
    ],
  },

  countingSort: {
    title: "Counting Sort",
    overview:
      "Counting Sort sorts non-negative integers in linear O(n + k) time by counting occurrences of each value instead of comparing elements.",
    howItWorks: [
      "Find the maximum value k and allocate a frequency array of size k + 1.",
      "Count how many times each value appears in the input array.",
      "Write each value back into the array according to its stored frequency.",
    ],
    example: {
      input: "[4, 2, 2, 8, 3, 3, 1]",
      output: "[1, 2, 2, 3, 3, 4, 8]",
    },
    keyPoints: [
      "Breaks the Ω(n log n) comparison sorting lower bound.",
      "Only practical when value range k is not dramatically larger than n.",
      "Used as the stable subroutine inside Radix Sort.",
    ],
  },

  radixSort: {
    title: "Radix Sort (LSD)",
    overview:
      "Radix Sort sorts integers digit-by-digit from least significant to most significant digit using a stable counting pass per digit.",
    howItWorks: [
      "Start with exp = 1 (ones place) and group numbers by digit (arr[i] / exp) % 10.",
      "Perform a stable counting-sort pass so earlier digit ordering is preserved.",
      "Multiply exp by 10 and repeat until no digits remain.",
    ],
    example: {
      input: "[170, 45, 75, 90, 802, 24]",
      output: "[24, 45, 75, 90, 170, 802]",
    },
    keyPoints: [
      "Runs in O(d · (n + 10)) linear time for fixed-width integers.",
      "Stability on each digit pass is mandatory for correctness.",
    ],
  },

  shellSort: {
    title: "Shell Sort",
    overview:
      "Shell Sort improves Insertion Sort by comparing elements separated by a gap sequence that shrinks down to 1.",
    howItWorks: [
      "Start with gap = floor(n / 2).",
      "Run gapped Insertion Sort across elements spaced gap apart.",
      "Halve gap until gap === 1 (at which point the array is nearly sorted).",
    ],
    example: {
      input: "[12, 34, 54, 2, 3]",
      output: "[2, 3, 12, 34, 54]",
    },
    keyPoints: [
      "Moves far-out-of-place elements quickly in early passes.",
      "In-place with O(1) extra memory.",
    ],
  },

  cocktailSort: {
    title: "Cocktail Shaker Sort",
    overview:
      "Cocktail Shaker Sort runs Bubble Sort in alternating forward and backward passes to clear small 'turtle' elements at the tail.",
    howItWorks: [
      "Sweep left-to-right bubbling the largest element to the end.",
      "Sweep right-to-left bubbling the smallest element to the front.",
      "Shrink both bounds until no swaps occur.",
    ],
    example: {
      input: "[5, 1, 4, 2, 8, 0, 2]",
      output: "[0, 1, 2, 2, 4, 5, 8]",
    },
    keyPoints: [
      "Fixes Bubble Sort's slow movement of small items near the end.",
      "Still O(n²) worst case.",
    ],
  },

  jumpSearch: {
    title: "Jump Search",
    overview:
      "Jump Search checks sorted array elements in fixed blocks of size √n, then scans linearly within the candidate block.",
    howItWorks: [
      "Jump ahead by step = floor(sqrt(n)) while arr[step - 1] < target.",
      "Once overshooting or reaching the end, linearly scan the last block.",
    ],
    example: {
      input: "Sorted array size 16 (step=4), search 55",
      output: "Jumps 4 -> 8 -> 12 -> linear scan finds 55",
    },
    keyPoints: [
      "O(√n) time and O(1) space without division/bit shifts.",
      "Only jumps forward, useful on tape/sequential media.",
    ],
  },

  interpolationSearch: {
    title: "Interpolation Search",
    overview:
      "Interpolation Search improves on Binary Search for uniformly distributed sorted numbers by estimating where target lies proportionally.",
    howItWorks: [
      "Compute pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]).",
      "Narrow low or high based on comparison at pos.",
    ],
    example: {
      input: "Uniform sorted array [10, 20, ..., 100], target 80",
      output: "Probes index 7 directly in O(1) / O(log log n)",
    },
    keyPoints: [
      "Achieves O(log log n) on uniform data.",
      "Degrades to O(n) on heavily skewed distributions.",
    ],
  },

  exponentialSearch: {
    title: "Exponential Search",
    overview:
      "Exponential Search finds a tight range around target by doubling bounds (1, 2, 4, 8...) and then applies Binary Search.",
    howItWorks: [
      "Start at bound = 1 and double bound while arr[bound] <= target.",
      "Run Binary Search inside [bound / 2, min(bound, n - 1)].",
    ],
    example: {
      input: "Large sorted array, target near index 6",
      output: "Bounds 1->2->4->8, Binary Search [4..8]",
    },
    keyPoints: [
      "Ideal for unbounded / infinite streams or targets near the start.",
      "Runs in O(log i) where i is target's index.",
    ],
  },

  ternarySearch: {
    title: "Ternary Search",
    overview:
      "Ternary Search splits a sorted interval into three parts using mid1 and mid2 (commonly used to find extrema on unimodal curves).",
    howItWorks: [
      "Compute mid1 = left + (right - left)/3 and mid2 = right - (right - left)/3.",
      "Eliminate two thirds or narrow to [mid1 + 1, mid2 - 1].",
    ],
    example: {
      input: "Sorted array [1..27], target 14",
      output: "Narrows down by 1/3 each iteration",
    },
    keyPoints: [
      "Binary Search makes fewer total comparisons on arrays.",
      "Ternary Search shines when optimizing continuous unimodal functions.",
    ],
  },

  quickSelect: {
    title: "Quickselect (k-th Element)",
    overview:
      "Quickselect locates the median (or k-th smallest element) in O(n) average time by recursing only into the partition containing index k.",
    howItWorks: [
      "Choose a pivot and partition the array as in Quick Sort.",
      "If pivot index === k, return arr[k]; otherwise recurse left or right only.",
    ],
    example: {
      input: "Array of 30 items, find median (index 15)",
      output: "Locates exact median in O(n) average time",
    },
    keyPoints: [
      "Avoids sorting the half that cannot contain index k.",
      "Powers C++ `std::nth_element`.",
    ],
  },

  fisherYates: {
    title: "Fisher-Yates Shuffle",
    overview:
      "Fisher-Yates produces a mathematically uniform random permutation of an array in O(n) time and O(1) space.",
    howItWorks: [
      "Iterate i from n - 1 down to 1.",
      "Pick a random index j in [0, i] and swap arr[i] with arr[j].",
    ],
    example: {
      input: "[10, 20, 30, 40, 50]",
      output: "Every n! permutation is equally likely",
    },
    keyPoints: [
      "Naive `sort(() => Math.random() - 0.5)` is biased; Fisher-Yates is uniform.",
      "Takes exactly n - 1 swaps.",
    ],
  },
};

export { learningData };