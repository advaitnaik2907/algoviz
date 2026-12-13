export const dpAndGreedyAlgos = {
  activitySelection: {
    id: "activitySelection",
    name: "Activity Selection / Interval Scheduling",
    category: "Greedy Algorithms",
    renderer: "greedyViz",
    quizSlug: "greedy-algorithms",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1) extra",
    description:
      "Selects the maximum number of non-overlapping intervals by greedily picking the earliest finish time.",
    overview:
      "Activity Selection sorts intervals by end time and repeatedly selects the next interval whose start time >= the last selected end time — leaving maximum room for remaining intervals.",
    howItWorks: [
      "Sort all activities by ascending end time.",
      "Pick the first activity (earliest finish) and record lastEnd = activity.end.",
      "For each subsequent activity, accept it if start >= lastEnd; otherwise skip it as overlapping.",
    ],
    example: {
      input: "[[1,3], [2,5], [4,7], [6,9], [8,10]]",
      output: "Selected [1,3], [4,7], [8,10] (3 activities)",
    },
    keyPoints: [
      "Sorting by finish time (not start time or shortest duration) is provably optimal.",
      "Classic greedy exchange argument proof.",
      "Used in CPU job scheduling and meeting-room allocation.",
    ],
    fileName: "ActivitySelection.js",
    codeLines: [
      "function activitySelection(intervals) {",
      "  intervals.sort((a, b) => a.end - b.end);",
      "  const picked = [intervals[0]];",
      "  for (let i = 1; i < intervals.length; i++) {",
      "    if (intervals[i].start >= picked[picked.length - 1].end) picked.push(intervals[i]);",
      "  }",
      "  return picked;",
      "}",
    ],
    activeLines: { sort: 2, pick: 5, skip: 4, done: 7 },
  },

  fractionalKnapsack: {
    id: "fractionalKnapsack",
    name: "Fractional Knapsack",
    category: "Greedy Algorithms",
    renderer: "greedyViz",
    quizSlug: "greedy-algorithms",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1) extra",
    description:
      "Maximizes total value inside a weight capacity by greedily taking highest value-per-weight ratio items first.",
    overview:
      "Unlike 0/1 Knapsack, items in Fractional Knapsack can be broken into fractions. Sorting by value/weight ratio and greedily filling remaining capacity is guaranteed optimal.",
    howItWorks: [
      "Compute ratio = value / weight for each item and sort descending.",
      "Take whole items while weight <= remainingCapacity.",
      "Take fraction remainingCapacity / item.weight of the next item to fill capacity.",
    ],
    example: {
      input: "Cap=50, Items: (v=60,w=10), (v=100,w=20), (v=120,w=30)",
      output: "Take full (60, 100) + 2/3 of 120 = 240",
    },
    keyPoints: [
      "Greedy works for Fractional Knapsack; 0/1 Knapsack requires Dynamic Programming.",
      "Time complexity dominated by O(n log n) ratio sort.",
    ],
    fileName: "FractionalKnapsack.js",
    codeLines: [
      "function fractionalKnapsack(items, cap) {",
      "  items.sort((a, b) => b.v / b.w - a.v / a.w);",
      "  let total = 0;",
      "  for (const it of items) {",
      "    const take = Math.min(cap, it.w);",
      "    total += take * (it.v / it.w); cap -= take;",
      "  }",
      "  return total;",
      "}",
    ],
    activeLines: { sort: 2, pick: 6, done: 8 },
  },

  huffmanCoding: {
    id: "huffmanCoding",
    name: "Huffman Coding",
    category: "Greedy Algorithms",
    renderer: "greedyViz",
    quizSlug: "greedy-algorithms",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    description:
      "Builds optimal prefix-free compression codes by repeatedly merging the two lowest-frequency symbols.",
    overview:
      "Huffman Coding assigns shorter binary codes to frequent characters and longer codes to rare ones using a Min-Heap to merge the two smallest subtrees at each step.",
    howItWorks: [
      "Push every (symbol, freq) leaf into a Min-Heap.",
      "Pop the two smallest frequency nodes, merge them under a parent with freq = f1 + f2, and push back.",
      "Repeat until one root remains; left edges = '0', right edges = '1'.",
    ],
    example: {
      input: "Freqs: A:45, B:13, C:12, D:16, E:9, F:5",
      output: "A='0', C='100', B='101', F='1100', E='1101', D='111'",
    },
    keyPoints: [
      "Produces optimal prefix-free binary codes.",
      "Core building block of DEFLATE / ZIP / JPEG / MP3 compression.",
    ],
    fileName: "HuffmanCoding.js",
    codeLines: [
      "function buildHuffman(heap) {",
      "  while (heap.length > 1) {",
      "    const left = popMin(heap), right = popMin(heap);",
      "    pushMin(heap, { freq: left.freq + right.freq, left, right });",
      "  }",
      "  return heap[0];",
      "}",
    ],
    activeLines: { merge: 4, done: 6 },
  },

  kadane: {
    id: "kadane",
    name: "Kadane's Maximum Subarray",
    category: "Dynamic Programming",
    renderer: "dpViz",
    quizSlug: "dynamic-programming",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    description:
      "Finds the contiguous subarray with maximum sum in a single O(n) pass using 1D DP.",
    overview:
      "At each index i, the best subarray ending at i either extends the previous best subarray or starts fresh at arr[i]: curr = max(arr[i], curr + arr[i]).",
    howItWorks: [
      "Initialize currSum = arr[0], bestSum = arr[0].",
      "For each i >= 1, decide whether to extend (currSum + arr[i]) or restart at arr[i].",
      "Update bestSum = Math.max(bestSum, currSum).",
    ],
    example: {
      input: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
      output: "Subarray [4, -1, 2, 1] -> max sum = 6",
    },
    keyPoints: [
      "Classic space-optimized 1D Dynamic Programming.",
      "Handles negative numbers cleanly.",
    ],
    fileName: "Kadane.js",
    codeLines: [
      "function maxSubArray(nums) {",
      "  let curr = nums[0], best = nums[0];",
      "  for (let i = 1; i < nums.length; i++) {",
      "    curr = Math.max(nums[i], curr + nums[i]);",
      "    best = Math.max(best, curr);",
      "  }",
      "  return best;",
      "}",
    ],
    activeLines: { step: 4, best: 5, done: 7 },
  },

  knapsack01: {
    id: "knapsack01",
    name: "0/1 Knapsack",
    category: "Dynamic Programming",
    renderer: "dpViz",
    quizSlug: "dynamic-programming",
    timeComplexity: "O(n · W)",
    spaceComplexity: "O(n · W) (or O(W))",
    description:
      "2D DP table maximizing value within weight limit W when each item can be taken at most once.",
    overview:
      "For each item i and capacity w, dp[i][w] takes the maximum of skipping item i (dp[i-1][w]) or taking it (val[i] + dp[i-1][w - wt[i]]).",
    howItWorks: [
      "Initialize row 0 and column 0 to 0.",
      "If wt[i] <= w: dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]).",
      "Otherwise carry dp[i-1][w] downward.",
    ],
    example: {
      input: "W=6, items: (w=1,v=1), (w=2,v=6), (w=3,v=10), (w=4,v=12)",
      output: "dp[4][6] = 18",
    },
    keyPoints: [
      "Pseudo-polynomial O(n · W) complexity.",
      "Row space can be compressed to 1D O(W) by iterating w backward.",
    ],
    fileName: "Knapsack01.js",
    codeLines: [
      "for (let i = 1; i <= n; i++) {",
      "  for (let w = 0; w <= W; w++) {",
      "    dp[i][w] = dp[i - 1][w];",
      "    if (wt[i - 1] <= w)",
      "      dp[i][w] = Math.max(dp[i][w], val[i - 1] + dp[i - 1][w - wt[i - 1]]);",
      "  }",
      "}",
    ],
    activeLines: { skip: 3, take: 5, done: 5 },
  },

  lcs: {
    id: "lcs",
    name: "Longest Common Subsequence (LCS)",
    category: "Dynamic Programming",
    renderer: "dpViz",
    quizSlug: "dynamic-programming",
    timeComplexity: "O(m · n)",
    spaceComplexity: "O(m · n)",
    description:
      "Computes the longest subsequence shared by two strings via a 2D DP recurrence.",
    overview:
      "If characters A[i-1] === B[j-1], extend diagonal dp[i-1][j-1] + 1; otherwise take max(dp[i-1][j], dp[i][j-1]).",
    howItWorks: [
      "Build an (m+1) x (n+1) grid initialized to 0 on row 0 and col 0.",
      "On character match, dp[i][j] = 1 + dp[i-1][j-1].",
      "On mismatch, dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
    ],
    example: {
      input: "A = 'ABCBDAB', B = 'BDCABA'",
      output: "LCS length = 4 ('BCBA' / 'BDAB')",
    },
    keyPoints: [
      "Foundation of `git diff`, DNA sequence alignment, and Edit Distance.",
      "Subsequences preserve relative order without needing contiguity.",
    ],
    fileName: "LCS.js",
    codeLines: [
      "for (let i = 1; i <= m; i++) {",
      "  for (let j = 1; j <= n; j++) {",
      "    if (a[i - 1] === b[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];",
      "    else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);",
      "  }",
      "}",
    ],
    activeLines: { match: 3, miss: 4, done: 3 },
  },

  lis: {
    id: "lis",
    name: "Longest Increasing Subsequence (LIS)",
    category: "Dynamic Programming",
    renderer: "dpViz",
    quizSlug: "dynamic-programming",
    timeComplexity: "O(n²) DP / O(n log n) Patience",
    spaceComplexity: "O(n)",
    description:
      "Finds the longest strictly increasing subsequence using dp[i] transitions.",
    overview:
      "dp[i] stores the length of the longest increasing subsequence ending at index i by checking all earlier indices j < i with arr[j] < arr[i].",
    howItWorks: [
      "Initialize every dp[i] = 1.",
      "For each j < i, if arr[j] < arr[i], set dp[i] = max(dp[i], dp[j] + 1).",
      "Answer is max(dp).",
    ],
    example: {
      input: "[10, 9, 2, 5, 3, 7, 101, 18]",
      output: "LIS length = 4 ([2, 3, 7, 101])",
    },
    keyPoints: [
      "Can be accelerated to O(n log n) with binary search on patience tails.",
      "Directly generalizes to Box Stacking and Russian Doll Envelopes.",
    ],
    fileName: "LIS.js",
    codeLines: [
      "const dp = Array(n).fill(1);",
      "for (let i = 1; i < n; i++) {",
      "  for (let j = 0; j < i; j++) {",
      "    if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + 1);",
      "  }",
      "}",
    ],
    activeLines: { step: 4, done: 4 },
  },

  editDistance: {
    id: "editDistance",
    name: "Edit Distance (Levenshtein)",
    category: "Dynamic Programming",
    renderer: "dpViz",
    quizSlug: "dynamic-programming",
    timeComplexity: "O(m · n)",
    spaceComplexity: "O(m · n)",
    description:
      "Minimum insertions, deletions, and substitutions to transform string A into string B.",
    overview:
      "Each cell dp[i][j] holds the minimum edit operations to convert prefix A[0..i-1] to B[0..j-1].",
    howItWorks: [
      "Base cases: dp[i][0] = i deletions, dp[0][j] = j insertions.",
      "If A[i-1] === B[j-1]: dp[i][j] = dp[i-1][j-1] (0 cost).",
      "Else: 1 + min(insert dp[i][j-1], delete dp[i-1][j], replace dp[i-1][j-1]).",
    ],
    example: {
      input: "A = 'kitten', B = 'sitting'",
      output: "Edit Distance = 3",
    },
    keyPoints: [
      "Powers spell checkers, fuzzy search, and OCR correction.",
      "Natural 2D DP extension of LCS.",
    ],
    fileName: "EditDistance.js",
    codeLines: [
      "if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1];",
      "else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);",
    ],
    activeLines: { match: 1, miss: 2, done: 2 },
  },

  coinChange: {
    id: "coinChange",
    name: "Coin Change (Min Coins DP)",
    category: "Dynamic Programming",
    renderer: "dpViz",
    quizSlug: "dynamic-programming",
    timeComplexity: "O(amount · |coins|)",
    spaceComplexity: "O(amount)",
    description:
      "1D bottom-up DP computing the minimum number of coins required to make target amount.",
    overview:
      "Unlike Greedy (which fails on arbitrary coin systems like [1, 3, 4] for amount 6), DP checks all coin transitions dp[x] = min(dp[x], 1 + dp[x - coin]).",
    howItWorks: [
      "Initialize dp[0] = 0 and dp[1..amount] = Infinity.",
      "For each sub-amount x from 1 to amount, try every coin <= x.",
      "Update dp[x] = Math.min(dp[x], 1 + dp[x - coin]).",
    ],
    example: {
      input: "coins = [1, 3, 4], amount = 6",
      output: "dp[6] = 2 coins (3 + 3)",
    },
    keyPoints: [
      "Greedy gives 4+1+1 (3 coins), whereas DP finds optimal 3+3 (2 coins).",
      "Classic unbounded knapsack minimization pattern.",
    ],
    fileName: "CoinChange.js",
    codeLines: [
      "const dp = Array(amount + 1).fill(Infinity); dp[0] = 0;",
      "for (let x = 1; x <= amount; x++) {",
      "  for (const c of coins) if (c <= x) dp[x] = Math.min(dp[x], 1 + dp[x - c]);",
      "}",
    ],
    activeLines: { step: 3, done: 3 },
  },
};
