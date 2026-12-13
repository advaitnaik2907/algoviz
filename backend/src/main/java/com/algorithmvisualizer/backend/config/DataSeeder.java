package com.algorithmvisualizer.backend.config;

import com.algorithmvisualizer.backend.quiz.entity.Question;
import com.algorithmvisualizer.backend.quiz.entity.Quiz;
import com.algorithmvisualizer.backend.quiz.repository.QuestionRepository;
import com.algorithmvisualizer.backend.quiz.repository.QuizRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;

    public DataSeeder(
            QuizRepository quizRepository,
            QuestionRepository questionRepository) {

        this.quizRepository = quizRepository;
        this.questionRepository = questionRepository;
    }

    @Override
    public void run(String... args) {

        seedQuiz(
                "linear-search",
                "Linear Search Quiz",
                List.of(
                        new String[]{"What is the main idea of Linear Search?", "Divide the array into halves", "Check elements one by one", "Build a heap", "Merge two arrays", "B"},
                        new String[]{"What is the best-case time complexity of Linear Search?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"},
                        new String[]{"What is the worst-case time complexity of Linear Search?", "O(1)", "O(log n)", "O(n)", "O(n²)", "C"},
                        new String[]{"In which situation can Linear Search be used?", "Only on sorted arrays", "Only on trees", "On sorted or unsorted arrays", "Only on heaps", "C"},
                        new String[]{"What happens if the target is the first element?", "All elements are checked", "Only one element is checked", "The array is sorted", "The search fails", "B"},
                        new String[]{"What is the space complexity of the usual iterative Linear Search?", "O(1)", "O(n)", "O(log n)", "O(n²)", "A"},
                        new String[]{"If an array contains 10 elements and the target is the last element, how many elements may be checked?", "1", "5", "9", "10", "D"},
                        new String[]{"Does Linear Search require the array to be sorted?", "Yes, always", "No", "Only for strings", "Only for numbers", "B"},
                        new String[]{"Which loop is commonly suitable for Linear Search?", "Loop through each element", "Loop only through even elements", "Loop through halves only", "Loop through tree levels", "A"},
                        new String[]{"Linear Search is generally preferred when:", "The data is small or unsorted", "The data must always be sorted", "Only logarithmic time is allowed", "A heap is available", "A"}
                )
        );

        seedQuiz(
                "binary-search",
                "Binary Search Quiz",
                List.of(
                        new String[]{"What is the main idea of Binary Search?", "Check every element", "Repeatedly divide the search range", "Build a heap", "Merge arrays", "B"},
                        new String[]{"What condition is normally required for Binary Search?", "The array must be sorted", "The array must contain duplicates", "The array must be reversed", "The array must be empty", "A"},
                        new String[]{"What is the best-case time complexity of Binary Search?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"},
                        new String[]{"What is the worst-case time complexity of Binary Search?", "O(1)", "O(log n)", "O(n)", "O(n²)", "B"},
                        new String[]{"Which element is normally checked first in Binary Search?", "First element", "Last element", "Middle element", "Random element", "C"},
                        new String[]{"What is the iterative space complexity of Binary Search?", "O(1)", "O(n)", "O(log n)", "O(n²)", "A"},
                        new String[]{"For an ascending sorted array, if target < middle element, which half is searched?", "Right half", "Left half", "Both halves", "Neither", "B"},
                        new String[]{"For an ascending sorted array, if target > middle element, which half is searched?", "Left half", "Right half", "Both halves", "Neither", "B"},
                        new String[]{"Which complexity makes Binary Search faster than Linear Search on large sorted arrays?", "O(1)", "O(log n)", "O(n)", "O(n²)", "B"},
                        new String[]{"If the search interval has one element and it is not the target, what happens?", "Search continues forever", "The interval becomes invalid and search stops", "The array is sorted", "The target is automatically found", "B"}
                )
        );

        seedQuiz(
                "bubble-sort",
                "Bubble Sort Quiz",
                List.of(
                        new String[]{"What does Bubble Sort repeatedly compare?", "Adjacent elements", "First and last elements only", "Random elements", "Tree nodes", "A"},
                        new String[]{"What happens when two adjacent elements are in the wrong order?", "They are swapped", "They are deleted", "They are merged", "They are ignored", "A"},
                        new String[]{"What is the worst-case time complexity of Bubble Sort?", "O(1)", "O(log n)", "O(n)", "O(n²)", "D"},
                        new String[]{"What is the best-case time complexity of optimized Bubble Sort?", "O(1)", "O(n)", "O(n log n)", "O(n²)", "B"},
                        new String[]{"Which property can Bubble Sort have when implemented with adjacent swaps?", "Stable", "Always unstable", "Non-comparable", "Recursive only", "A"},
                        new String[]{"After one complete pass of standard ascending Bubble Sort, which element reaches the end?", "Smallest element", "Largest element", "Middle element", "Random element", "B"},
                        new String[]{"What is the usual space complexity of Bubble Sort?", "O(1)", "O(n)", "O(log n)", "O(n²)", "A"},
                        new String[]{"Why can an optimized Bubble Sort stop early?", "No swaps occurred in a pass", "The first element is largest", "The array has duplicates", "The array is unsorted", "A"},
                        new String[]{"Bubble Sort is generally considered efficient for:", "Very large datasets", "Small or nearly sorted datasets", "Only graphs", "Only heaps", "B"},
                        new String[]{"How does Bubble Sort improve the position of large elements?", "Large elements move toward the end through swaps", "Large elements are deleted", "Large elements move to the front only", "Large elements become pivots", "A"}
                )
        );

        seedQuiz(
                "insertion-sort",
                "Insertion Sort Quiz",
                List.of(
                        new String[]{"What is the main idea of Insertion Sort?", "Insert each element into its correct position in a sorted portion", "Divide into heaps", "Select a pivot", "Merge two arrays", "A"},
                        new String[]{"At the beginning of Insertion Sort, how many elements are considered sorted?", "0", "1", "n", "n-1", "B"},
                        new String[]{"What is the worst-case time complexity of Insertion Sort?", "O(1)", "O(log n)", "O(n)", "O(n²)", "D"},
                        new String[]{"What is the best-case time complexity of Insertion Sort?", "O(1)", "O(n)", "O(n log n)", "O(n²)", "B"},
                        new String[]{"Insertion Sort works particularly well when the data is:", "Nearly sorted", "Always random and huge", "Only stored in a heap", "Only stored in a tree", "A"},
                        new String[]{"What is the usual space complexity of Insertion Sort?", "O(1)", "O(n)", "O(log n)", "O(n²)", "A"},
                        new String[]{"Is Insertion Sort stable in its standard implementation?", "Yes", "No", "Only for numbers", "Only for strings", "A"},
                        new String[]{"During insertion, elements larger than the current element are generally:", "Shifted to the right", "Deleted", "Moved to the left only", "Merged", "A"},
                        new String[]{"Which part of the array is maintained as sorted during Insertion Sort?", "The processed left portion", "Only the last element", "Only the right portion", "No portion", "A"},
                        new String[]{"Insertion Sort is commonly useful for:", "Small datasets", "Only graphs", "Only heaps", "Only databases", "A"}
                )
        );

        seedQuiz(
                "selection-sort",
                "Selection Sort Quiz",
                List.of(
                        new String[]{"What does Selection Sort select during each pass?", "The minimum element for ascending order", "A random element only", "The largest tree node", "A pivot always", "A"},
                        new String[]{"Where is the selected minimum placed in ascending Selection Sort?", "At the beginning of the unsorted portion", "At the end of the array", "In the middle", "It is deleted", "A"},
                        new String[]{"What is the worst-case time complexity of Selection Sort?", "O(1)", "O(log n)", "O(n)", "O(n²)", "D"},
                        new String[]{"What is the best-case time complexity of Selection Sort?", "O(1)", "O(n)", "O(n log n)", "O(n²)", "D"},
                        new String[]{"Does Selection Sort generally perform many swaps?", "Yes, about O(n) swaps", "No, it can use relatively few swaps", "It performs no swaps", "It performs n² swaps always", "B"},
                        new String[]{"What is the usual space complexity of Selection Sort?", "O(1)", "O(n)", "O(log n)", "O(n²)", "A"},
                        new String[]{"Is standard Selection Sort stable?", "Yes, always", "No, generally not", "Only for sorted data", "Only for strings", "B"},
                        new String[]{"After the first pass of ascending Selection Sort, what is placed at index 0?", "The maximum", "The minimum", "The median", "A random element", "B"},
                        new String[]{"Does Selection Sort require the input array to be sorted before starting?", "Yes", "No", "Only for strings", "Only for duplicates", "B"},
                        new String[]{"Selection Sort is useful when:", "Minimizing the number of swaps is important", "Only logarithmic time is acceptable", "The data is always a heap", "Recursion is mandatory", "A"}
                )
        );

        seedQuiz(
                "merge-sort",
                "Merge Sort Quiz",
                List.of(
                        new String[]{"Which technique is used by Merge Sort?", "Divide and conquer", "Greedy only", "Backtracking only", "Hashing", "A"},
                        new String[]{"What does Merge Sort do before merging?", "Divides the array into smaller parts", "Builds a heap", "Selects a pivot", "Deletes duplicates", "A"},
                        new String[]{"What is the worst-case time complexity of Merge Sort?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "D"},
                        new String[]{"What is the best-case time complexity of Merge Sort?", "O(1)", "O(n)", "O(n log n)", "O(n²)", "C"},
                        new String[]{"What is the usual extra space complexity of array-based Merge Sort?", "O(1)", "O(log n)", "O(n)", "O(n²)", "C"},
                        new String[]{"What is the final major operation in Merge Sort?", "Merging sorted portions", "Building a heap", "Selecting a pivot", "Searching linearly", "A"},
                        new String[]{"Is Merge Sort stable when implemented appropriately?", "Yes", "No", "Only for integers", "Only for reversed arrays", "A"},
                        new String[]{"What happens when a subarray contains one element?", "It is considered sorted", "It is deleted", "It becomes a heap", "It must be reversed", "A"},
                        new String[]{"How many major halves are produced at each division step?", "One", "Two", "Three", "Four", "B"},
                        new String[]{"Merge Sort is particularly useful when:", "Predictable O(n log n) sorting is desired", "Only O(1) extra space is allowed", "Only one element exists", "No comparisons are allowed", "A"}
                )
        );

        seedQuiz(
                "quick-sort",
                "Quick Sort Quiz",
                List.of(
                        new String[]{"Which technique is used by Quick Sort?", "Divide and conquer", "Dynamic programming", "Hashing", "Breadth-first search", "A"},
                        new String[]{"What is the main purpose of a pivot in Quick Sort?", "Partition the array", "Merge two arrays", "Build a heap", "Find the array length", "A"},
                        new String[]{"What is the average-case time complexity of Quick Sort?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "D"},
                        new String[]{"What is the worst-case time complexity of Quick Sort?", "O(1)", "O(log n)", "O(n)", "O(n²)", "D"},
                        new String[]{"A poor pivot choice can lead to:", "Highly unbalanced partitions", "Guaranteed O(1) time", "No comparisons", "Automatic merging", "A"},
                        new String[]{"What is the best-case time complexity of Quick Sort?", "O(1)", "O(n)", "O(n log n)", "O(n²)", "C"},
                        new String[]{"Does the standard in-place Quick Sort usually require an additional array of size n?", "Yes", "No", "Always two arrays", "Always three arrays", "B"},
                        new String[]{"After partitioning, where is the pivot positioned conceptually?", "Relative to elements smaller and larger than it", "Always at index 0", "Always at the last index", "It is deleted", "A"},
                        new String[]{"Which pivot strategy can help reduce the chance of consistently poor partitions?", "Randomized pivot selection", "Always choosing the first element", "Always choosing the last element", "Never choosing a pivot", "A"},
                        new String[]{"Quick Sort can be very fast in practice mainly because:", "It often has good cache behavior and low overhead", "It never compares elements", "It always uses O(n) memory", "It avoids partitioning", "A"}
                )
        );

        seedQuiz(
                "heap-sort",
                "Heap Sort Quiz",
                List.of(
                        new String[]{"Which data structure is the basis of Heap Sort?", "Heap", "Stack", "Queue", "Linked list", "A"},
                        new String[]{"Which heap is commonly used for ascending Heap Sort?", "Max heap", "Min heap only", "Binary search tree", "Hash table", "A"},
                        new String[]{"What is the time complexity of building a heap using the standard bottom-up method?", "O(1)", "O(log n)", "O(n)", "O(n²)", "C"},
                        new String[]{"What is the worst-case time complexity of Heap Sort?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "D"},
                        new String[]{"What is the best-case time complexity of Heap Sort?", "O(1)", "O(n)", "O(n log n)", "O(n²)", "C"},
                        new String[]{"What is the usual auxiliary space complexity of in-place Heap Sort?", "O(1)", "O(n)", "O(log n)", "O(n²)", "A"},
                        new String[]{"In a max heap, the root contains:", "The smallest element", "The largest element", "The median", "A random element", "B"},
                        new String[]{"What operation restores the heap property after removing the root?", "Heapify", "Merge", "Partition", "Linear search", "A"},
                        new String[]{"Is standard Heap Sort stable?", "Yes", "No", "Only for sorted arrays", "Only for strings", "B"},
                        new String[]{"Why is Heap Sort useful when predictable worst-case performance is needed?", "It guarantees O(n log n) worst-case time", "It always runs in O(1)", "It uses no comparisons", "It requires sorted input", "A"}
                )
        );

        seedQuiz(
                "stack",
                "Stack Quiz",
                List.of(
                        new String[]{"Which ordering principle does a Stack follow?", "FIFO", "LIFO", "Random access", "Priority order", "B"},
                        new String[]{"Which operation adds an element to the top of a Stack?", "dequeue", "push", "enqueue", "shift", "B"},
                        new String[]{"What is the time complexity of Stack push, pop, and peek?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"},
                        new String[]{"What happens when you pop from an empty Stack?", "Overflow", "Underflow", "Rehashing", "Rotation", "B"},
                        new String[]{"Which operation inspects the top element without removing it?", "pop", "push", "peek", "clear", "C"},
                        new String[]{"Which everyday computing feature directly relies on a Stack?", "Function call stack", "Disk sector allocation", "DNS caching", "Packet routing tables", "A"},
                        new String[]{"In an array-backed Stack of capacity 8, what happens if you push a 9th element?", "Underflow", "Overflow", "Automatic sorting", "Hashing", "B"},
                        new String[]{"If you push 10, 20, 30 onto a Stack and pop once, what is on top?", "10", "20", "30", "null", "B"},
                        new String[]{"Which data structure is typically used to check balanced parentheses?", "Queue", "Stack", "Hash Table", "Heap", "B"},
                        new String[]{"What is the space complexity of storing n elements in a Stack?", "O(1)", "O(log n)", "O(n)", "O(n²)", "C"}
                )
        );

        seedQuiz(
                "queue",
                "Queue Quiz",
                List.of(
                        new String[]{"Which ordering principle does a standard Queue follow?", "LIFO", "FIFO", "FILO", "Sorted order", "B"},
                        new String[]{"Where are new elements added in a standard Queue?", "At the front", "At the middle", "At the rear", "At random indices", "C"},
                        new String[]{"Where are elements removed from in a standard Queue?", "At the front", "At the rear", "At the middle", "Anywhere", "A"},
                        new String[]{"Which graph traversal algorithm uses a Queue?", "Depth-First Search", "Breadth-First Search", "Quick Sort", "Binary Search", "B"},
                        new String[]{"If you enqueue 5, 10, 15 and dequeue once, which element is removed?", "5", "10", "15", "None", "A"},
                        new String[]{"Why is array.shift() inefficient for large array-based Queues?", "It takes O(n) time to shift remaining elements", "It uses O(n²) space", "It deletes the array", "It requires sorting", "A"},
                        new String[]{"Which operation reads the oldest element without removing it?", "enqueue", "front / peek", "pop", "append", "B"},
                        new String[]{"What happens when you dequeue from an empty Queue?", "Overflow", "Underflow", "Rotation", "Collision", "B"},
                        new String[]{"With a linked list keeping head and tail pointers, enqueue and dequeue run in:", "O(1)", "O(log n)", "O(n)", "O(n²)", "A"},
                        new String[]{"Which real-world system is best modeled by a Queue?", "Browser back button", "Undo stack", "Print job spooler", "Recursion call stack", "C"}
                )
        );

        seedQuiz(
                "circular-queue",
                "Circular Queue Quiz",
                List.of(
                        new String[]{"Why is a Circular Queue preferred over a naive fixed-array Queue?", "It reuses freed slots at the front in O(1)", "It sorts items automatically", "It removes the need for a capacity", "It uses recursion", "A"},
                        new String[]{"Which operator wraps indices around in a Circular Queue of capacity k?", "Division (/)", "Modulo (%)", "Bitwise XOR (^)", "Exponentiation (**)", "B"},
                        new String[]{"How is the next rear index computed on enqueue?", "(rear + 1) % capacity", "(rear - 1) % capacity", "rear * 2", "0", "A"},
                        new String[]{"What is the time complexity of enqueue and dequeue in a Circular Queue?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"},
                        new String[]{"In a Circular Queue of capacity 8 with front = 6 and rear = 7, where does the next enqueue go?", "Index 8", "Index 0", "Index 5", "Index 7", "B"},
                        new String[]{"What is the space complexity of a Circular Queue of capacity k?", "O(1)", "O(log k)", "O(k)", "O(k²)", "C"},
                        new String[]{"How can a Circular Queue easily distinguish full from empty?", "Track an explicit element count (size)", "Sort the buffer", "Use a hash function", "Reverse the array", "A"},
                        new String[]{"Which use case commonly relies on a Circular Queue (ring buffer)?", "Audio/network streaming buffers", "Balanced search trees", "Suffix matching", "Topological sorting", "A"},
                        new String[]{"When size equals capacity, an enqueue operation results in:", "Underflow", "Full / Overflow", "Wrap deletion", "Rehashing", "B"},
                        new String[]{"On dequeue, how does front advance?", "front = (front + 1) % capacity", "front = 0", "front = rear", "front = front - 1", "A"}
                )
        );

        seedQuiz(
                "singly-linked-list",
                "Singly Linked List Quiz",
                List.of(
                        new String[]{"What does each node in a Singly Linked List contain?", "Data and a next pointer", "Data only", "Prev and next pointers", "A hash key", "A"},
                        new String[]{"What does the last node's next pointer reference?", "head", "null", "The middle node", "Itself", "B"},
                        new String[]{"What is the time complexity of inserting at the head of a Singly Linked List?", "O(1)", "O(log n)", "O(n)", "O(n²)", "A"},
                        new String[]{"What is the worst-case time complexity of searching for a value?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "C"},
                        new String[]{"Does a Singly Linked List support O(1) random access by index like an array?", "Yes", "No, reaching index i takes O(i) traversal", "Only for sorted lists", "Only at the tail", "B"},
                        new String[]{"Without a tail pointer, inserting at the tail takes:", "O(1)", "O(log n)", "O(n)", "O(n²)", "C"},
                        new String[]{"Which pointer update removes the head node?", "head = head.next", "head.next = null", "head = null", "tail = head", "A"},
                        new String[]{"What is a key advantage of Linked Lists over static arrays?", "Dynamic size without contiguous memory reallocation", "Better CPU cache locality", "Zero pointer overhead", "O(1) binary search", "A"},
                        new String[]{"How many pointers does a standard Singly Linked List node store?", "0", "1", "2", "3", "B"},
                        new String[]{"Reversing a Singly Linked List in-place takes:", "O(n) time and O(1) extra space", "O(n²) time", "O(n) extra space always", "O(1) time", "A"}
                )
        );

        seedQuiz(
                "doubly-linked-list",
                "Doubly Linked List Quiz",
                List.of(
                        new String[]{"What pointers does each node in a Doubly Linked List store?", "next only", "prev and next", "left and right child", "parent only", "B"},
                        new String[]{"In a Doubly Linked List with head and tail, inserting at the tail takes:", "O(1)", "O(log n)", "O(n)", "O(n²)", "A"},
                        new String[]{"What is head.prev in a standard non-circular Doubly Linked List?", "tail", "head", "null", "index 0", "C"},
                        new String[]{"Which traversal directions does a Doubly Linked List support?", "Forward only", "Backward only", "Both forward and backward", "Diagonal", "C"},
                        new String[]{"Given a direct reference to a node, deleting it from a Doubly Linked List takes:", "O(1)", "O(log n)", "O(n)", "O(n²)", "A"},
                        new String[]{"Which system design component commonly pairs a Hash Map with a Doubly Linked List?", "LRU Cache", "Bloom Filter", "Segment Tree", "Disjoint Set", "A"},
                        new String[]{"What is the trade-off compared to a Singly Linked List?", "More memory per node for the prev pointer", "Cannot insert at head", "Requires contiguous memory", "Slower head insertion", "A"},
                        new String[]{"When deleting a middle node curr, how is curr.prev updated?", "curr.prev.next = curr.next", "curr.prev = null", "head = curr.next", "tail = curr", "A"},
                        new String[]{"What is the worst-case time complexity to search for an unknown value?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "C"},
                        new String[]{"When inserting into an empty Doubly Linked List, head and tail:", "Both point to the new node", "Remain null", "Point to different nodes", "Throw underflow", "A"}
                )
        );

        seedQuiz(
                "hash-table",
                "Hash Table Quiz",
                List.of(
                        new String[]{"What is the expected average-case time complexity for Hash Table lookup?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"},
                        new String[]{"What happens when two different keys map to the same bucket index?", "A collision", "An underflow", "A rotation", "A tree split", "A"},
                        new String[]{"In Separate Chaining, how are collisions in a bucket handled?", "Stored in a list/chain at that bucket", "Old keys are deleted", "The table stops accepting keys", "Keys are sorted globally", "A"},
                        new String[]{"If bucketCount = 7 and hash(k) = |k| % 7, which bucket does key 23 map to?", "1", "2", "3", "6", "B"},
                        new String[]{"What is the worst-case lookup time if all keys collide into one bucket?", "O(1)", "O(log n)", "O(n)", "O(n²)", "C"},
                        new String[]{"What does the load factor (alpha) measure?", "Ratio of stored items to total buckets", "Maximum key value", "Height of the tree", "Number of CPU cores", "A"},
                        new String[]{"What happens during rehashing when the load factor grows too high?", "A larger bucket array is allocated and keys are re-inserted", "All keys are deleted", "Buckets are merged into one", "Sorting is applied", "A"},
                        new String[]{"Are keys stored in sorted order inside a standard Hash Table?", "Yes, always", "No", "Only integers", "Only strings", "B"},
                        new String[]{"Besides separate chaining, what is another common collision resolution method?", "Open addressing (probing)", "Merge sort", "Binary search", "Heapify", "A"},
                        new String[]{"Which property is essential for a good hash function?", "Deterministic and distributes keys uniformly", "Random output on every call", "Always returns 0", "Sorts keys alphabetically", "A"}
                )
        );

        seedQuiz(
                "arrays",
                "Arrays & Matrix Techniques Quiz",
                List.of(
                        new String[]{"What is the amortized time complexity of appending to a Dynamic Array that doubles capacity?", "O(1)", "O(log n)", "O(n)", "O(n²)", "A"},
                        new String[]{"What is the time complexity of random index access arr[i] in a Static or Dynamic Array?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"},
                        new String[]{"With a precomputed Prefix Sum array, answering a static range sum [L, R] takes:", "O(1)", "O(log n)", "O(n)", "O(n²)", "A"},
                        new String[]{"Staircase Search on an R x C row-and-column-sorted matrix runs in:", "O(R · C)", "O(R + C)", "O(log(R · C))", "O(R²)", "B"},
                        new String[]{"Which technique reuses overlapping work across contiguous fixed-size subarrays?", "Sliding Window", "Binary Tree", "Union-Find", "Heapify", "A"}
                )
        );

        seedQuiz(
                "trees",
                "Trees & Binary Search Trees Quiz",
                List.of(
                        new String[]{"Which traversal of a Binary Search Tree produces values in sorted ascending order?", "Preorder", "Inorder", "Postorder", "Level-Order", "B"},
                        new String[]{"Which data structure powers Level-Order (BFS) tree traversal?", "Stack", "Queue", "Hash Table", "Trie", "B"},
                        new String[]{"In a Complete Binary Tree, all levels are filled except possibly the last, which is filled:", "Right to left", "Left to right", "Randomly", "At leaves only", "B"},
                        new String[]{"What is the worst-case search complexity in an unbalanced BST?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "C"},
                        new String[]{"In a BST, the Lowest Common Ancestor of keys a < b is the first node whose value v satisfies:", "v < a", "v > b", "a <= v <= b", "v == 0", "C"}
                )
        );

        seedQuiz(
                "heaps",
                "Heaps & Priority Queues Quiz",
                List.of(
                        new String[]{"In a 0-indexed array-backed Binary Heap, where is the left child of index i stored?", "i + 1", "2 * i + 1", "2 * i + 2", "i / 2", "B"},
                        new String[]{"What is the time complexity of building a Binary Heap bottom-up with heapify?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "C"},
                        new String[]{"Which heap finds the K largest elements in a stream of n items in O(n log K) time?", "Min-Heap of size K", "Max-Heap of size n", "Stack of size K", "Singly Linked List", "A"},
                        new String[]{"Which operation restores the heap property after inserting at the end of the array?", "siftUp", "siftDown", "merge", "split", "A"},
                        new String[]{"Reading the minimum element of a Min-Heap without removing it takes:", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"}
                )
        );

        seedQuiz(
                "graphs",
                "Graphs & Traversals Quiz",
                List.of(
                        new String[]{"Which graph representation uses O(V + E) space and is standard for sparse graphs?", "Adjacency Matrix", "Adjacency List", "2D Grid", "Prefix Sum", "B"},
                        new String[]{"Which traversal guarantees shortest paths in an unweighted graph?", "DFS", "BFS", "Inorder", "Topological Sort", "B"},
                        new String[]{"What is the time complexity of BFS and DFS using an Adjacency List?", "O(V)", "O(E)", "O(V + E)", "O(V²)", "C"},
                        new String[]{"A Topological Sort exists if and only if the directed graph is a:", "Complete graph", "DAG (Directed Acyclic Graph)", "Bipartite graph", "Undirected cycle", "B"},
                        new String[]{"In Kahn's algorithm for Topological Sort, vertices are enqueued when their:", "Out-degree reaches 1", "In-degree reaches 0", "Weight is negative", "Visited count is 2", "B"}
                )
        );

        seedQuiz(
                "self-balancing-trees",
                "Self-Balancing Search Trees Quiz",
                List.of(
                        new String[]{"What invariant does an AVL Tree enforce at every node?", "|height(left) - height(right)| <= 1", "Every leaf has 2 keys", "Root is always RED", "No right children", "A"},
                        new String[]{"Which Red-Black Tree rule guarantees balanced black-height?", "All root-to-null paths contain the same number of BLACK nodes", "All nodes are RED", "Leaves are unsorted", "No rotations are ever used", "A"},
                        new String[]{"What does a Splay Tree do whenever a key is accessed?", "Rotates it to the root via zig/zig-zig/zig-zag", "Deletes it", "Colors it BLACK", "Splits it into a B-Tree", "A"},
                        new String[]{"How does a Treap maintain expected O(log n) height?", "Assigns each node a random heap priority", "Uses disk pages", "Keeps an explicit balance factor", "Uses failure links", "A"},
                        new String[]{"Why are B-Trees and B+ Trees used in database indexes?", "High branching factor minimizes disk/page reads", "They use O(1) space per million keys", "They only work in memory", "They require no splitting", "A"}
                )
        );

        seedQuiz(
                "tries-strings",
                "Tries & String Structures Quiz",
                List.of(
                        new String[]{"What is the time complexity of searching a word of length L in a Trie?", "O(N)", "O(L)", "O(log N)", "O(N · L)", "B"},
                        new String[]{"How does a Radix Tree (Compressed Trie) save memory compared to a standard Trie?", "Merges single-child chains into multi-character edges", "Deletes prefixes", "Hashes every character", "Stores suffixes unsorted", "A"},
                        new String[]{"What does the Aho-Corasick Automaton add to a Trie to scan all patterns in one pass?", "Failure links", "Parent rank", "Random priorities", "Lazy tags", "A"},
                        new String[]{"How is a Suffix Array typically paired to answer distinct substring queries?", "With an LCP (Longest Common Prefix) array", "With a Bloom Filter", "With a Stack", "With a Quadtree", "A"},
                        new String[]{"Searching for pattern P of length m in a Suffix Array of length n takes:", "O(m log n)", "O(n²)", "O(2^m)", "O(1) build", "A"}
                )
        );

        seedQuiz(
                "range-queries",
                "Range Query Structures Quiz",
                List.of(
                        new String[]{"What does Lazy Propagation achieve in a Segment Tree?", "O(log n) range updates as well as range queries", "O(1) array sorting", "Eliminates tree nodes", "Converts trees into hashes", "A"},
                        new String[]{"Which bitwise trick powers Fenwick Tree (BIT) index jumps?", "i & -i (lowest set bit)", "i ^ (i + 1)", "i << 2", "i | 1", "A"},
                        new String[]{"What is the RMQ query time complexity of a precomputed Sparse Table?", "O(1)", "O(log n)", "O(√n)", "O(n)", "A"},
                        new String[]{"How much new space does each update in a Persistent Segment Tree allocate?", "O(1)", "O(log n) path-copied nodes", "O(n)", "O(n²)", "B"},
                        new String[]{"What is the range query complexity of Square Root Decomposition?", "O(1)", "O(log n)", "O(√n)", "O(n)", "C"}
                )
        );

        seedQuiz(
                "dsu",
                "DSU & Dynamic Trees Quiz",
                List.of(
                        new String[]{"What two optimizations give Disjoint Set Union (DSU) O(α(n)) amortized time?", "Path Compression and Union by Rank/Size", "Splaying and Recoloring", "Lazy Propagation and Hashing", "Chaining and Probing", "A"},
                        new String[]{"Which MST algorithm directly relies on DSU to detect cycles?", "Dijkstra", "Kruskal's Algorithm", "Bellman-Ford", "BFS", "B"},
                        new String[]{"In Heavy-Light Decomposition (HLD), any root-to-node path crosses at most how many light edges?", "O(1)", "O(log n)", "O(√n)", "O(n)", "B"},
                        new String[]{"What does an Euler Tour convert every subtree into?", "A contiguous subarray [tin[u], tout[u]]", "A hash bucket", "A Fibonacci tree", "A Bloom Filter", "A"},
                        new String[]{"Link-Cut Trees maintain dynamic forests using:", "Auxiliary Splay Trees over preferred paths", "Hash Maps", "Adjacency Matrices", "Circular Queues", "A"}
                )
        );

        seedQuiz(
                "spatial",
                "Spatial & Geometric Structures Quiz",
                List.of(
                        new String[]{"How many child quadrants does an internal 2D Quadtree node have?", "2", "4", "8", "16", "B"},
                        new String[]{"How many child octants does a 3D Octree node split into?", "4", "6", "8", "12", "C"},
                        new String[]{"How does a 2D k-d Tree choose the split axis at depth d?", "Alternates between x (d % 2 == 0) and y (d % 2 == 1)", "Always splits on x", "Always splits on y", "Uses a hash function", "A"},
                        new String[]{"What bounding shape does an R-Tree store at internal nodes?", "Minimum Bounding Rectangles (MBRs)", "Circles only", "Tries", "Bit arrays", "A"},
                        new String[]{"During nearest-neighbor search in a k-d Tree, a branch can be pruned when:", "Distance to its split hyperplane >= current best distance", "It has more than 2 nodes", "Its key is odd", "The tree is empty", "A"}
                )
        );

        seedQuiz(
                "probabilistic-systems",
                "Probabilistic & Cache Structures Quiz",
                List.of(
                        new String[]{"Which error type can a Bloom Filter produce?", "False negatives", "False positives", "Both", "Neither", "B"},
                        new String[]{"How does a Skip List achieve O(log n) expected search without rotations?", "Multi-level probabilistic express linked lists", "Binary Heap siftDown", "Path compression", "Lazy propagation", "A"},
                        new String[]{"Which two structures combine to implement an O(1) LRU Cache?", "Hash Map + Doubly Linked List", "Stack + Trie", "Segment Tree + Queue", "Bloom Filter + Array", "A"},
                        new String[]{"What does HyperLogLog estimate in sublinear memory?", "Exact item values", "Distinct cardinality (unique count)", "Shortest paths", "Median element", "B"},
                        new String[]{"In Consistent Hashing, adding a server remaps roughly what fraction of keys?", "100%", "50%", "1 / N", "N²", "C"}
                )
        );

        seedQuiz(
                "advanced-heaps",
                "Advanced Heap Variants Quiz",
                List.of(
                        new String[]{"How many nodes does a Binomial Tree B_k of order k contain?", "k", "2k", "2^k", "k²", "C"},
                        new String[]{"What is the amortized time complexity of decreaseKey in a Fibonacci Heap?", "O(1)", "O(log n)", "O(n)", "O(n log n)", "A"},
                        new String[]{"Why do Fibonacci Heaps mark nodes?", "To trigger cascading cuts and keep node degrees O(log n)", "To color them RED/BLACK", "To store prefix strings", "To build a Quadtree", "A"},
                        new String[]{"How does a Pairing Heap run extractMin()?", "Two-pass pairing (left-to-right pairs, then right-to-left meld)", "Bubble sort", "Binary search", "Hash probing", "A"},
                        new String[]{"Why are Pairing Heaps often preferred over Fibonacci Heaps in practice?", "Much simpler structure and lower constant-factor overhead", "They guarantee O(1) extractMin", "They use no pointers", "They sort keys in O(n)", "A"}
                )
        );

        seedQuiz(
                "greedy-algorithms",
                "Greedy Algorithms Quiz",
                List.of(
                        new String[]{"How should intervals be sorted in Activity Selection to maximize non-overlapping picks?", "By ascending end time", "By ascending start time", "By longest duration", "Randomly", "A"},
                        new String[]{"Which knapsack variant is solved optimally by a Greedy ratio sort?", "0/1 Knapsack", "Fractional Knapsack", "Bounded Subset Sum", "None", "B"},
                        new String[]{"Which data structure does Huffman Coding use to merge lowest-frequency symbols?", "Stack", "Min-Heap / Priority Queue", "Hash Table", "Trie", "B"},
                        new String[]{"What property do Huffman prefix codes guarantee?", "No codeword is a prefix of another codeword", "All codewords have equal length", "Codes are sorted alphabetically", "Compression is lossy", "A"},
                        new String[]{"What is the time complexity of Activity Selection on n unsorted intervals?", "O(n)", "O(n log n)", "O(n²)", "O(2^n)", "B"}
                )
        );

        seedQuiz(
                "dynamic-programming",
                "Dynamic Programming Quiz",
                List.of(
                        new String[]{"What recurrence does Kadane's algorithm evaluate at index i?", "curr = max(arr[i], curr + arr[i])", "curr = min(arr[i], curr)", "curr = arr[i] * 2", "curr = 0", "A"},
                        new String[]{"Why does Greedy fail on Coin Change for coins [1, 3, 4] and amount 6?", "Greedy picks 4+1+1 (3 coins) while optimal DP picks 3+3 (2 coins)", "Greedy loops forever", "DP cannot handle coin 1", "Amount 6 is impossible", "A"},
                        new String[]{"What is the time complexity of standard 2D 0/1 Knapsack DP for n items and capacity W?", "O(n + W)", "O(n · W)", "O(n log W)", "O(2^n)", "B"},
                        new String[]{"In LCS, when A[i-1] equals B[j-1], dp[i][j] equals:", "1 + dp[i-1][j-1]", "max(dp[i-1][j], dp[i][j-1])", "0", "dp[i-1][j] + dp[i][j-1]", "A"},
                        new String[]{"What are the three single-character operations in Levenshtein Edit Distance?", "Insert, Delete, Replace", "Push, Pop, Peek", "Union, Find, Split", "Hash, Probe, Rehash", "A"}
                )
        );

        seedQuiz(
                "graph-algorithms",
                "Graph & Shortest Path Algorithms Quiz",
                List.of(
                        new String[]{"Which graph condition breaks Dijkstra's greedy shortest-path guarantee?", "Negative edge weights", "Disconnected components", "Even number of vertices", "Unit weights", "A"},
                        new String[]{"How many edge-relaxation passes does Bellman-Ford run on a V-vertex graph?", "1", "log V", "V - 1", "V²", "C"},
                        new String[]{"Which algorithm finds All-Pairs Shortest Paths in O(V³) time?", "Kruskal", "Floyd-Warshall", "Prim", "Tarjan", "B"},
                        new String[]{"Which data structure does Kruskal's MST use to avoid cycles?", "Disjoint Set Union (DSU)", "Stack", "Trie", "Bloom Filter", "A"},
                        new String[]{"What heuristic formula does A* Search minimize?", "f(n) = g(n) + h(n)", "f(n) = h(n) - g(n)", "f(n) = g(n) * h(n)", "f(n) = 1 / g(n)", "A"}
                )
        );

        seedQuiz(
                "string-algorithms",
                "String Matching & Processing Quiz",
                List.of(
                        new String[]{"What table prevents KMP from moving the text pointer backward on mismatch?", "LPS (Longest Proper Prefix Suffix) table", "Adjacency Matrix", "Sparse Table", "Segment Tree", "A"},
                        new String[]{"What is the worst-case time complexity of KMP pattern matching?", "O(N · M)", "O(N + M)", "O(N log M)", "O(M²)", "B"},
                        new String[]{"How does Rabin-Karp update the window hash in O(1) per slide?", "Rolling Hash", "Suffix Tree", "Binary Lifting", "Min-Heap", "A"},
                        new String[]{"What does Z[i] store in the Z-Algorithm?", "Longest substring starting at i matching a prefix of the string", "Number of vowels at i", "Edit distance to index 0", "Frequency of char i", "A"},
                        new String[]{"What problem does Manacher's Algorithm solve in O(n) time?", "Longest Palindromic Substring", "Shortest Path", "Minimum Spanning Tree", "Convex Hull", "A"}
                )
        );

        seedQuiz(
                "backtracking",
                "Recursion & Backtracking Quiz",
                List.of(
                        new String[]{"In N-Queens, why do we place at most one queen per row?", "Two queens in the same row always attack each other", "Columns cannot be checked", "Diagonals have no conflicts", "It guarantees O(1) time", "A"},
                        new String[]{"What happens in backtracking when a partial candidate hits a dead end?", "Undo the last choice and try the next branch", "Restart from scratch randomly", "Delete the input", "Ignore constraints", "A"},
                        new String[]{"Which constraints must every digit in Sudoku satisfy?", "Unique in its row, column, and sub-box", "Sorted ascending", "Even numbers only", "Prime numbers only", "A"},
                        new String[]{"In Rat in a Maze DFS, why do we track visited cells?", "To prevent infinite loops across cycles", "To sort cell values", "To compute prefix sums", "To build a heap", "A"},
                        new String[]{"Backtracking typically explores the search space like which traversal?", "Breadth-First Search", "Depth-First Search with pruning", "Binary Search", "Counting Sort", "B"}
                )
        );

        seedQuiz(
                "math-geometry",
                "Math, Number Theory & Geometry Quiz",
                List.of(
                        new String[]{"Why does Sieve of Eratosthenes start crossing multiples of prime p at p²?", "Smaller multiples k·p (k < p) were already crossed by smaller primes", "p² is always odd", "Multiples below p² are prime", "To use O(1) memory", "A"},
                        new String[]{"What identity powers Euclidean GCD?", "gcd(a, b) = gcd(b, a % b)", "gcd(a, b) = a * b", "gcd(a, b) = a - b", "gcd(a, b) = b / a", "A"},
                        new String[]{"What does Brian Kernighan's operation n & (n - 1) do?", "Clears the lowest set 1-bit of n", "Doubles n", "Reverses all bits", "Checks if n is prime", "A"},
                        new String[]{"What geometric test does Andrew's Monotone Chain Convex Hull use?", "2D cross-product orientation (left/right turn)", "Euclidean distance matrix", "Hash collisions", "Prefix sums", "A"},
                        new String[]{"What is the time complexity of computing a 2D Convex Hull of n points?", "O(n)", "O(n log n)", "O(n²)", "O(2^n)", "B"}
                )
        );

        System.out.println("Quiz data seeding completed.");
    }

    private void seedQuiz(
            String algorithm,
            String title,
            List<String[]> questionData) {

        Quiz quiz = quizRepository.findByAlgorithm(algorithm)
                .orElseGet(() -> quizRepository.save(
                        new Quiz(algorithm, title)
                ));

        List<Question> existingQuestions =
                questionRepository.findByQuizId(quiz.getId());

        if (!existingQuestions.isEmpty()) {
            return;
        }

        for (String[] data : questionData) {

            Question question = new Question(
                    quiz,
                    data[0],
                    data[1],
                    data[2],
                    data[3],
                    data[4],
                    data[5]
            );

            questionRepository.save(question);
        }
    }
}
