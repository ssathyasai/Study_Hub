import { Section } from '../../types/study';

export const dsaSection: Section = {
  id: 'dsa',
  order: 3,
  title: 'Data Structures and Algorithms',
  shortTitle: 'DSA',
  tagline: 'Patterns, complexity analysis, templates & problem solving',
  description:
    'Essential data structures, searching and sorting techniques, algorithmic paradigms, recurrence relations, and clean code templates for coding rounds.',
  accentColor: '#10b981',
  accentSoft: 'rgba(16, 185, 129, 0.14)',
  iconName: 'GitBranch',
  suggestedTopics: [
    'Searching Techniques',
    'Sorting Techniques',
    'Arrays & Two Pointers',
    'Linked Lists, Stacks & Queues',
    'Trees & Graphs',
  ],
  topics: [
    {
      id: "searching-techniques",
      title: "1. Searching Techniques",
      description: "Searching fundamentals, Linear Search with dry-run traces and Python code, Binary Search with middle-index formulas and traces, complexities, and Linear vs Binary Search comparison.",
      tags: ["Searching", "Linear Search", "Binary Search", "Time Complexity"],
      concepts: [],
      subTopics: [
        {
          id: "dsa-searching-overview",
          title: "1. Searching Overview",
          description: "What searching is, a quick example, and why we perform searching.",
          tags: ["Searching", "Basics"],
          concepts: [
            {
              id: "dsa-searching-intro",
              title: "Searching Techniques Overview",
              summary: "Core definition of searching, basic example, and why searching is performed.",
              difficulty: "Beginner",
              estimatedMinutes: 3,
              tags: ["Searching", "Basics"],
              blocks: [
                {
                  type: "heading",
                  text: "Searching Techniques",
                },
                {
                  type: "paragraph",
                  text: "Searching is the process of finding a particular element in a collection of data.",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Example",
                  code: "Array  = [10, 20, 30, 40, 50]\nTarget = 30\n\nOutput = Index 2",
                },
                {
                  type: "list",
                  title: "Why Do We Perform Searching?",
                  items: [
                    "To find a particular element.",
                    "To check whether an element exists.",
                    "To find the position of an element.",
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "dsa-searching-linear",
          title: "2. Linear Search",
          description: "Linear Search logic, found & not-found dry-run examples, naming rationale, Python implementation, and complexity.",
          tags: ["Linear Search", "Sequential Search", "Python"],
          concepts: [
            {
              id: "dsa-linear-search",
              title: "Linear Search",
              summary: "Sequential element-by-element searching with found and not-found dry runs, Python code, and complexity.",
              difficulty: "Beginner",
              estimatedMinutes: 8,
              tags: ["Linear Search", "O(1)", "Python"],
              blocks: [
                {
                  type: "heading",
                  text: "Linear Search",
                },
                {
                  type: "paragraph",
                  text: "Linear Search is a searching algorithm that checks each element one by one from the beginning until the target element is found or the array ends.",
                },
                {
                  type: "list",
                  title: "Main Logic",
                  items: [
                    "Start from the first element.",
                    "**If Current element = Target** → Return index.",
                    "Otherwise → Move to the next element.",
                    "If the target is not found → Return `-1`.",
                  ],
                },
                {
                  type: "heading",
                  text: "Example 1 – Element Found",
                },
                {
                  type: "code",
                  language: "text",
                  code: "Index:  0   1   2   3   4\nArray: [40, 10, 50, 20, 30]\n\nTarget = 20",
                },
                {
                  type: "table",
                  title: "Linear Search Trace (Output: Index 3)",
                  headers: ["Iteration", "Index", "Comparison", "Action"],
                  rows: [
                    ["1", "0", "`40 == 20`", "Move next"],
                    ["2", "1", "`10 == 20`", "Move next"],
                    ["3", "2", "`50 == 20`", "Move next"],
                    ["4", "3", "`20 == 20`", "Found ✅"],
                  ],
                },
                {
                  type: "callout",
                  variant: "note",
                  title: "Output",
                  text: "Index 3",
                },
                {
                  type: "heading",
                  text: "Example 2 – Element Not Found",
                },
                {
                  type: "code",
                  language: "text",
                  code: "Array  = [5, 8, 2, 9, 4]\nTarget = 7\n\n5 == 7 → False\n8 == 7 → False\n2 == 7 → False\n9 == 7 → False\n4 == 7 → False\n\nReturn -1\nOutput: -1",
                },
                {
                  type: "list",
                  title: "Why the Name Linear Search?",
                  items: [
                    "Checks elements in a sequential manner.",
                    "Moves from one element to the next in a straight order.",
                    "Hence, it is called **Linear Search**.",
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Code Implementation – Python",
                  code: "# Function to perform linear search\ndef linear_search(arr, target):\n\n    # Traverse each element\n    for i in range(len(arr)):\n\n        # Check if current element equals target\n        if arr[i] == target:\n\n            # Return the index if found\n            return i\n\n    # Return -1 if target is not found\n    return -1\n\n\n# Input array\narr = [40, 10, 50, 20, 30]\n\n# Element to search\ntarget = 20\n\n# Call the function\nresult = linear_search(arr, target)\n\n# Print the result\nprint(result)",
                },
                {
                  type: "table",
                  title: "Time Complexities",
                  headers: ["Case", "Condition", "Complexity"],
                  rows: [
                    ["Best case", "Target is the first element", "`O(1)`"],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "dsa-searching-binary",
          title: "3. Binary Search & Comparison",
          description: "Divide-and-conquer Binary Search logic, formulas, complete dry-run traces, Python implementation, complexities, and Linear vs Binary Search comparison.",
          tags: ["Binary Search", "O(log n)", "Divide and Search"],
          concepts: [
            {
              id: "dsa-binary-search",
              title: "Binary Search",
              summary: "Sorted-array binary search dividing the range into halves using low, mid, and high pointers.",
              difficulty: "Beginner",
              estimatedMinutes: 12,
              tags: ["Binary Search", "Sorted Array", "Python"],
              blocks: [
                {
                  type: "heading",
                  text: "Binary Search",
                },
                {
                  type: "paragraph",
                  text: "Binary Search is a searching algorithm that repeatedly divides the search range into two halves until the target element is found.",
                },
                {
                  type: "callout",
                  variant: "important",
                  title: "Important",
                  text: "The array must be sorted before applying Binary Search.",
                },
                {
                  type: "paragraph",
                  text: "For an ascending sorted array:",
                },
                {
                  type: "list",
                  title: "Main Logic",
                  items: [
                    "Find the middle element.",
                    "**If Target == Mid element** → Return index.",
                    "**If Target < Mid element** → Search left half.",
                    "**If Target > Mid element** → Search right half.",
                    "If the target is not found → Return `-1`.",
                  ],
                },
                {
                  type: "heading",
                  text: "Important Formulas",
                },
                {
                  type: "formula",
                  label: "Binary Search Bounds & Middle Index",
                  expression: "low = 0,   high = len(arr) - 1,   mid = (low + high) // 2",
                },
                {
                  type: "table",
                  title: "Pointer Update Rules",
                  headers: ["Condition", "Action"],
                  rows: [
                    ["`target == arr[mid]`", "Return `mid`"],
                    ["`target < arr[mid]`", "`high = mid - 1`"],
                    ["`target > arr[mid]`", "`low = mid + 1`"],
                    ["`low > high`", "Return `-1`"],
                  ],
                },
                {
                  type: "heading",
                  text: "Example 1 – Element Found",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Step-by-step trace for Target = 70",
                  code: "Index:  0   1   2   3   4   5   6   7\nArray: [10, 20, 30, 40, 50, 60, 70, 80]\nTarget = 70\n\nIteration 1:\nlow = 0, high = 7\nmid = (0 + 7) // 2 = 3\narr[mid] = 40\n\n[10, 20, 30, 40, 50, 60, 70, 80]\n ↑           ↑               ↑\nlow         mid             high\n\n70 > 40 → Search right half.\nlow = mid + 1 = 4\n\nIteration 2:\nIndex:  4   5   6   7\nArray: [50, 60, 70, 80]\nlow = 4, high = 7\nmid = (4 + 7) // 2 = 5\narr[mid] = 60\n70 > 60 → Search right half.\nlow = mid + 1 = 6\n\nIteration 3:\nIndex:  6   7\nArray: [70, 80]\nlow = 6, high = 7\nmid = (6 + 7) // 2 = 6\narr[mid] = 70\n70 == 70 → Element found ✅\n\nOutput: Index 6",
                },
                {
                  type: "heading",
                  text: "Example 2 – Element Not Found",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Step-by-step trace for Target = 25",
                  code: "Index:  0   1   2   3   4\nArray: [10, 20, 30, 40, 50]\nTarget = 25\n\nIteration 1:\nlow = 0, high = 4\nmid = (0 + 4) // 2 = 2\narr[mid] = 30\n25 < 30 → Search left half\nhigh = mid - 1 = 1\n\nIteration 2:\nArray = [10, 20]\nlow = 0, high = 1\nmid = (0 + 1) // 2 = 0\narr[mid] = 10\n25 > 10 → Search right half\nlow = mid + 1 = 1\n\nIteration 3:\nArray = [20]\nlow = 1, high = 1\nmid = (1 + 1) // 2 = 1\narr[mid] = 20\n25 > 20 → Search right half\nlow = mid + 1 = 2\n\nlow = 2, high = 1\nlow > high → Stop searching\nOutput: -1 (Element not found)",
                },
                {
                  type: "list",
                  title: "Why the Name Binary Search?",
                  items: [
                    "Binary means two.",
                    "Divides the search range into two halves.",
                    "Eliminates one half in each unsuccessful iteration.",
                    "Hence, it is called **Binary Search**.",
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Code Implementation – Python",
                  code: "# Function to perform binary search\ndef binary_search(arr, target):\n\n    # Initialize starting and ending indices\n    low = 0\n    high = len(arr) - 1\n\n    # Continue until search range becomes empty\n    while low <= high:\n\n        # Find middle index\n        mid = (low + high) // 2\n\n        # Check if target is found\n        if arr[mid] == target:\n            return mid\n\n        # Search left half\n        elif target < arr[mid]:\n            high = mid - 1\n\n        # Search right half\n        else:\n            low = mid + 1\n\n    # Target not found\n    return -1\n\n\n# Input array\narr = [10, 20, 30, 40, 50, 60, 70, 80]\n\n# Element to search\ntarget = 70\n\n# Call binary search\nresult = binary_search(arr, target)\n\n# Print result\nprint(result)",
                },
                {
                  type: "table",
                  title: "Time Complexities",
                  headers: ["Case", "Condition", "Complexity"],
                  rows: [
                    ["Best case", "Target is the first middle element", "`O(1)`"],
                    ["Average case", "Target is at a random position", "`O(log n)`"],
                  ],
                },
              ],
            },
            {
              id: "dsa-linear-vs-binary",
              title: "Linear Search vs Binary Search",
              summary: "Side-by-side comparison of Linear Search and Binary Search.",
              difficulty: "Beginner",
              estimatedMinutes: 3,
              tags: ["Comparison", "Linear vs Binary"],
              blocks: [
                {
                  type: "table",
                  title: "Linear Search vs Binary Search",
                  headers: ["Feature", "Linear Search", "Binary Search"],
                  rows: [
                    ["Technique", "Sequential checking", "Divide and search"],
                    ["Sorted array required", "No", "Yes"],
                    ["Best case", "`O(1)`", "`O(1)`"],
                    ["Average case", "`O(n)`", "`O(log n)`"],
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "sorting-techniques",
      title: "2. Sorting Techniques",
      description: "Sorting fundamentals and complete dry runs & Python implementations for Bubble Sort, Selection Sort, Insertion Sort, Quick Sort, and Merge Sort.",
      tags: [
        "Sorting",
        "Bubble Sort",
        "Selection Sort",
        "Insertion Sort",
        "Quick Sort",
        "Merge Sort",
      ],
      concepts: [],
      subTopics: [
        {
          id: "dsa-sorting-bubble",
          title: "1. Sorting Overview & Bubble Sort",
          description: "Types of sorting order, reasons for sorting, and Bubble Sort logic, dry runs, Python code, and complexities.",
          tags: ["Sorting Basics", "Bubble Sort", "O(n²)"],
          concepts: [
            {
              id: "dsa-sorting-intro",
              title: "Sorting Techniques Overview",
              summary: "What sorting is, sorting orders (ascending and descending), and why we perform sorting.",
              difficulty: "Beginner",
              estimatedMinutes: 3,
              tags: ["Sorting", "Ascending", "Descending"],
              blocks: [
                {
                  type: "heading",
                  text: "Sorting Techniques",
                },
                {
                  type: "paragraph",
                  text: "Sorting is the process of arranging data in a particular order.",
                },
                {
                  type: "list",
                  title: "1. Types of sorting order",
                  items: [
                    "**Ascending order** (Smallest to Largest)",
                    "**Descending order** (Largest to Smallest)",
                  ],
                },
                {
                  type: "list",
                  title: "Why Do We Perform Sorting? — Main reasons for sorting",
                  ordered: true,
                  items: [
                    "**Faster searching** – Enables binary search.",
                    "**Data organization** – Arranges data in a meaningful order.",
                  ],
                },
              ],
            },
            {
              id: "dsa-bubble-sort",
              title: "Bubble Sort",
              summary: "Repeatedly compares adjacent elements and swaps them if out of order, with two complete dry runs and Python code.",
              difficulty: "Beginner",
              estimatedMinutes: 10,
              tags: ["Bubble Sort", "Adjacent Swap", "Python"],
              blocks: [
                {
                  type: "heading",
                  text: "Bubble Sort",
                },
                {
                  type: "paragraph",
                  text: "Bubble Sort is a simple sorting algorithm that repeatedly compares two adjacent elements and swaps them if they are in the wrong order.",
                },
                {
                  type: "list",
                  title: "Main Logic (For ascending order)",
                  items: [
                    "If the left element is greater than the right element `(Left > Right)` → **Swap**",
                    "Otherwise → **Do nothing**",
                    "Repeat until the array is sorted.",
                  ],
                },
                {
                  type: "heading",
                  text: "Example with Dry Run",
                },
                {
                  type: "paragraph",
                  text: "Consider an array of 5 elements: `[5, 3, 8, 4, 2]`",
                },
                {
                  type: "table",
                  title: "Pass 1 (Result: [3, 5, 4, 2, 8])",
                  headers: ["Comparison", "Action", "Array"],
                  rows: [
                    ["`5 > 3`", "Swap", "`[3, 5, 8, 4, 2]`"],
                    ["`5 > 8`", "No swap", "`[3, 5, 8, 4, 2]`"],
                    ["`8 > 4`", "Swap", "`[3, 5, 4, 8, 2]`"],
                    ["`8 > 2`", "Swap", "`[3, 5, 4, 2, 8]`"],
                  ],
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Pass 2 to Pass 4",
                  code: "Pass 2\n[3, 5, 4, 2, 8]  → No swap\n[3, 4, 5, 2, 8]  → Swap 5 and 4\n[3, 4, 2, 5, 8]  → Swap 5 and 2\n         ✅ ✅\n\nPass 3\n[3, 4, 2, 5, 8]  → No swap\n[3, 2, 4, 5, 8]  → Swap 4 and 2\n      ✅ ✅ ✅\n\nPass 4\n[2, 3, 4, 5, 8]  → Swap 3 and 2\n✅ ✅ ✅ ✅ ✅\nArray is completely sorted.",
                },
                {
                  type: "callout",
                  variant: "note",
                  title: "After each complete pass",
                  text: "Largest element reaches its correct position.",
                },
                {
                  type: "list",
                  title: "Why the Name Bubble Sort?",
                  items: [
                    "Larger elements move towards the end.",
                    "This movement is similar to bubbles rising in water.",
                    "Hence, it is called **Bubble Sort**.",
                  ],
                },
                {
                  type: "heading",
                  text: "Bubble Sort – Complete Example",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Input: [4, 2, 5, 1, 3]  |  Condition: Left > Right → Swap",
                  code: "Pass 1\n[4, 2, 5, 1, 3]  Initial array\n[2, 4, 5, 1, 3]  4 > 2 → Swap\n[2, 4, 5, 1, 3]  4 < 5 → No swap\n[2, 4, 1, 5, 3]  5 > 1 → Swap\n[2, 4, 1, 3, 5]  5 > 3 → Swap\n✅ Largest element (5) is fixed.\n\nPass 2\n[2, 4, 1, 3, 5]  2 < 4 → No swap\n[2, 1, 4, 3, 5]  4 > 1 → Swap\n[2, 1, 3, 4, 5]  4 > 3 → Swap\n✅ Second-largest element (4) is fixed.\n\nPass 3\n[1, 2, 3, 4, 5]  2 > 1 → Swap\n[1, 2, 3, 4, 5]  2 < 3 → No swap\n✅ Third-largest element (3) is fixed.\n\nPass 4\n[1, 2, 3, 4, 5]  1 < 2 → No swap\n✅ Array is completely sorted.\n\nFinal output:\n[1, 2, 3, 4, 5]",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Code Implementation – Python",
                  code: "arr = [4, 2, 5, 1, 3]\n\nn = len(arr)\n\nfor i in range(n - 1):\n    for j in range(n - i - 1):\n\n        if arr[j] > arr[j + 1]:\n\n            temp = arr[j]\n            arr[j] = arr[j + 1]\n            arr[j + 1] = temp\n\nprint(arr)",
                },
                {
                  type: "list",
                  title: "Line-by-line explanation",
                  ordered: true,
                  items: [
                    "Find the number of elements (`n = len(arr)`).",
                    "Outer loop – Controls passes.",
                    "Inner loop – Controls comparisons (`if arr[j] > arr[j + 1]:` Left > Right → Swap).",
                    "Swapping using a temporary variable.",
                  ],
                },
                {
                  type: "table",
                  title: "Time Complexities",
                  headers: ["Case", "Condition", "Complexity"],
                  rows: [
                    ["Best case", "Already sorted", "`O(n²)`"],
                    ["Average case", "Random order", "`O(n²)`"],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "dsa-sorting-selection",
          title: "2. Selection Sort",
          description: "Minimum-selection logic, pass-by-pass dry run tables, complete trace, Python implementation, and time complexity.",
          tags: ["Selection Sort", "O(n²)", "Minimum Element"],
          concepts: [
            {
              id: "dsa-selection-sort",
              title: "Selection Sort",
              summary: "Selects the smallest unsorted element in each pass and swaps it into position.",
              difficulty: "Beginner",
              estimatedMinutes: 10,
              tags: ["Selection Sort", "Python", "Dry Run"],
              blocks: [
                {
                  type: "heading",
                  text: "Selection Sort",
                },
                {
                  type: "paragraph",
                  text: "Selection Sort is a simple sorting algorithm that repeatedly finds the smallest element from the unsorted part of the array and places it in its correct position.",
                },
                {
                  type: "list",
                  title: "Main Logic (For ascending order)",
                  items: [
                    "Assume the first unsorted element is the minimum.",
                    "Compare it with the remaining elements.",
                    "**If Current element < Minimum element** → Update minimum.",
                    "Swap the smallest element with the first unsorted element.",
                    "Repeat until the array is sorted.",
                  ],
                },
                {
                  type: "heading",
                  text: "Example with Dry Run",
                },
                {
                  type: "paragraph",
                  text: "Consider an array of 5 elements: `[5, 3, 8, 4, 2]`",
                },
                {
                  type: "table",
                  title: "Pass 1 (Assume minimum = 5 → Swap 5 and 2 → [2, 3, 8, 4, 5], smallest element 2 is fixed)",
                  headers: ["Comparison", "Action", "Minimum"],
                  rows: [
                    ["`3 < 5`", "Update minimum", "`3`"],
                    ["`8 < 3`", "No change", "`3`"],
                    ["`4 < 3`", "No change", "`3`"],
                    ["`2 < 3`", "Update minimum", "`2`"],
                  ],
                },
                {
                  type: "table",
                  title: "Pass 2 (Assume minimum = 3 → Already in correct position, no swap → [2, 3, 8, 4, 5])",
                  headers: ["Comparison", "Action", "Minimum"],
                  rows: [
                    ["`8 < 3`", "No change", "`3`"],
                    ["`4 < 3`", "No change", "`3`"],
                    ["`5 < 3`", "No change", "`3`"],
                  ],
                },
                {
                  type: "table",
                  title: "Pass 3 (Assume minimum = 8 → Swap 8 and 4 → [2, 3, 4, 8, 5])",
                  headers: ["Comparison", "Action", "Minimum"],
                  rows: [
                    ["`4 < 8`", "Update minimum", "`4`"],
                    ["`5 < 4`", "No change", "`4`"],
                  ],
                },
                {
                  type: "table",
                  title: "Pass 4 (Assume minimum = 8 → Swap 8 and 5 → [2, 3, 4, 5, 8] completely sorted)",
                  headers: ["Comparison", "Action", "Minimum"],
                  rows: [
                    ["`5 < 8`", "Update minimum", "`5`"],
                  ],
                },
                {
                  type: "callout",
                  variant: "note",
                  title: "What happens after each complete pass?",
                  text: "Smallest element reaches its correct position.",
                },
                {
                  type: "list",
                  title: "Why the Name Selection Sort?",
                  items: [
                    "It selects the smallest element in each pass.",
                    "Places it in its correct position.",
                    "Hence, it is called **Selection Sort**.",
                  ],
                },
                {
                  type: "heading",
                  text: "Selection Sort – Complete Example",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Input: [4, 2, 5, 1, 3]  |  Condition: Current element < Minimum element → Update minimum",
                  code: "Pass 1\n[4, 2, 5, 1, 3]  Initial array\nMinimum = 4\n2 < 4 → Minimum = 2\n5 < 2 → No change\n1 < 2 → Minimum = 1\n3 < 1 → No change\nSwap 4 and 1 → [1, 2, 5, 4, 3]\n✅ Smallest element (1) is fixed.\n\nPass 2\n[1, 2, 5, 4, 3]\nMinimum = 2\n5 < 2 → No change\n4 < 2 → No change\n3 < 2 → No change\nNo swap required → [1, 2, 5, 4, 3]\n✅ Second-smallest element (2) is fixed.\n\nPass 3\n[1, 2, 5, 4, 3]\nMinimum = 5\n4 < 5 → Minimum = 4\n3 < 4 → Minimum = 3\nSwap 5 and 3 → [1, 2, 3, 4, 5]\n✅ Third-smallest element (3) is fixed.\n\nPass 4\n[1, 2, 3, 4, 5]\nMinimum = 4\n5 < 4 → No change\nNo swap required → [1, 2, 3, 4, 5]\n✅ Array is completely sorted.\n\nFinal Output:\n[1, 2, 3, 4, 5]",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Selection Sort – Implementation (Python)",
                  code: "# Create an array\narr = [4, 2, 5, 1, 3]\n\n# Find the number of elements\nn = len(arr)\n\n# Outer loop - Controls the passes\nfor i in range(n - 1):\n\n    # Assume the first unsorted element is the minimum\n    min_index = i\n\n    # Inner loop - Compare the remaining elements\n    for j in range(i + 1, n):\n\n        # Check if the current element is smaller\n        if arr[j] < arr[min_index]:\n\n            # Update the minimum index\n            min_index = j\n\n    # Check if swapping is required\n    if min_index != i:\n\n        # Swap using a temporary variable\n        temp = arr[i]\n        arr[i] = arr[min_index]\n        arr[min_index] = temp\n\n# Print the sorted array\nprint(arr)",
                },
                {
                  type: "table",
                  title: "Time Complexities",
                  headers: ["Case", "Condition", "Complexity"],
                  rows: [
                    ["Best case", "Already sorted", "`O(n²)`"],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "dsa-sorting-insertion",
          title: "3. Insertion Sort",
          description: "Key shifting and insertion logic, pass-by-pass dry runs, complete trace, and Python implementation.",
          tags: ["Insertion Sort", "Key Shifting", "Python"],
          concepts: [
            {
              id: "dsa-insertion-sort",
              title: "Insertion Sort",
              summary: "Picks one key at a time and shifts larger sorted elements right to insert it into position.",
              difficulty: "Beginner",
              estimatedMinutes: 10,
              tags: ["Insertion Sort", "Shifting", "Python"],
              blocks: [
                {
                  type: "heading",
                  text: "Insertion Sort",
                },
                {
                  type: "paragraph",
                  text: "Insertion Sort is a simple sorting algorithm that picks one element at a time and inserts it into its correct position in the sorted part of the array.",
                },
                {
                  type: "list",
                  title: "Main Logic",
                  items: [
                    "Assume the first element is already sorted.",
                    "Pick the next element and store it as **Key**.",
                    "**If Left element > Key** → Shift the left element to the right.",
                    "Otherwise → Stop shifting.",
                    "Insert the key into its correct position.",
                    "Repeat until the array is sorted.",
                  ],
                },
                {
                  type: "heading",
                  text: "Example with Dry Run",
                },
                {
                  type: "paragraph",
                  text: "Consider an array of 5 elements: `[5, 3, 8, 4, 2]`. Initially, the first element is considered sorted: `[5 | 3, 8, 4, 2]`.",
                },
                {
                  type: "table",
                  title: "Pass 1 (Key = 3 → [3, 5 | 8, 4, 2])",
                  headers: ["Comparison", "Action", "Array"],
                  rows: [
                    ["`5 > 3`", "Shift 5 right", "`[5, 5, 8, 4, 2]`"],
                    ["Insert `3`", "Place key", "`[3, 5, 8, 4, 2]`"],
                  ],
                },
                {
                  type: "table",
                  title: "Pass 2 (Key = 8 → [3, 5, 8 | 4, 2])",
                  headers: ["Comparison", "Action", "Array"],
                  rows: [
                    ["`5 > 8`", "No shift", "`[3, 5, 8, 4, 2]`"],
                  ],
                },
                {
                  type: "table",
                  title: "Pass 3 (Key = 4 → [3, 4, 5, 8 | 2])",
                  headers: ["Comparison", "Action", "Array"],
                  rows: [
                    ["`8 > 4`", "Shift 8 right", "`[3, 5, 8, 8, 2]`"],
                    ["`5 > 4`", "Shift 5 right", "`[3, 5, 5, 8, 2]`"],
                    ["`3 > 4`", "Stop shifting", "`[3, 5, 5, 8, 2]`"],
                    ["Insert `4`", "Place key", "`[3, 4, 5, 8, 2]`"],
                  ],
                },
                {
                  type: "table",
                  title: "Pass 4 (Key = 2 → [2, 3, 4, 5, 8] completely sorted)",
                  headers: ["Comparison", "Action", "Array"],
                  rows: [
                    ["`8 > 2`", "Shift 8 right", "`[3, 4, 5, 8, 8]`"],
                    ["`5 > 2`", "Shift 5 right", "`[3, 4, 5, 5, 8]`"],
                    ["`4 > 2`", "Shift 4 right", "`[3, 4, 4, 5, 8]`"],
                    ["`3 > 2`", "Shift 3 right", "`[3, 3, 4, 5, 8]`"],
                    ["Insert `2`", "Place key", "`[2, 3, 4, 5, 8]`"],
                  ],
                },
                {
                  type: "list",
                  title: "What Happens After Each Complete Pass?",
                  items: [
                    "1st pass → First 2 elements are sorted.",
                    "2nd pass → First 3 elements are sorted.",
                    "3rd pass → First 4 elements are sorted.",
                    "4th pass → First 5 elements are sorted.",
                  ],
                },
                {
                  type: "list",
                  title: "Why the Name Insertion Sort?",
                  items: [
                    "Picks one element at a time.",
                    "Inserts it into its correct position in the sorted part.",
                    "Hence, it is called **Insertion Sort**.",
                  ],
                },
                {
                  type: "heading",
                  text: "Insertion Sort – Complete Example",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Input: [4, 2, 5, 1, 3]  |  Condition: Left element > Key → Shift right",
                  code: "Pass 1\n[4, 2, 5, 1, 3]  Initial array\nKey = 2\n4 > 2 → Shift 4 right → [4, 4, 5, 1, 3]\nInsert 2 → [2, 4, 5, 1, 3]\n✅ First 2 elements are sorted.\n\nPass 2\n[2, 4, 5, 1, 3]\nKey = 5\n4 < 5 → No shift → [2, 4, 5, 1, 3]\n✅ First 3 elements are sorted.\n\nPass 3\n[2, 4, 5, 1, 3]\nKey = 1\n5 > 1 → Shift 5 right → [2, 4, 5, 5, 3]\n4 > 1 → Shift 4 right → [2, 4, 4, 5, 3]\n2 > 1 → Shift 2 right → [2, 2, 4, 5, 3]\nInsert 1 → [1, 2, 4, 5, 3]\n✅ First 4 elements are sorted.\n\nPass 4\n[1, 2, 4, 5, 3]\nKey = 3\n5 > 3 → Shift 5 right → [1, 2, 4, 5, 5]\n4 > 3 → Shift 4 right → [1, 2, 4, 4, 5]\n2 < 3 → Stop shifting\nInsert 3 → [1, 2, 3, 4, 5]\n✅ Array is completely sorted.\n\nFinal Output:\n[1, 2, 3, 4, 5]",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Code Implementation – Python (Output: [1, 2, 3, 4, 5])",
                  code: "# Create an array\narr = [4, 2, 5, 1, 3]\n\n# Find the number of elements\nn = len(arr)\n\n# Start from the second element\n# First element is already considered sorted\nfor i in range(1, n):\n\n    # Store the current element as key\n    key = arr[i]\n\n    # Start comparing from the previous element\n    j = i - 1\n\n    # Check the index and compare with key\n    while j >= 0 and arr[j] > key:\n\n        # Shift the larger element to the right\n        arr[j + 1] = arr[j]\n\n        # Move one position to the left\n        j = j - 1\n\n    # Insert the key into its correct position\n    arr[j + 1] = key\n\n# Print the sorted array\nprint(arr)",
                },
              ],
            },
          ],
        },
        {
          id: "dsa-sorting-quick",
          title: "4. Quick Sort",
          description: "Divide-and-conquer partitioning around a pivot, two full partition dry runs, Python partition & quick_sort code, and complexity.",
          tags: ["Quick Sort", "Pivot", "Partition", "Divide and Conquer"],
          concepts: [
            {
              id: "dsa-quick-sort",
              title: "Quick Sort",
              summary: "Selects a pivot element, partitions smaller elements left and larger right, and recursively sorts subarrays.",
              difficulty: "Intermediate",
              estimatedMinutes: 15,
              tags: ["Quick Sort", "Pivot", "Recursion", "O(n log n)"],
              blocks: [
                {
                  type: "heading",
                  text: "Quick Sort",
                },
                {
                  type: "paragraph",
                  text: "Quick Sort is a sorting algorithm that selects an element called a **Pivot** and places smaller elements on its left side and larger elements on its right side. It follows the **Divide and Conquer** technique.",
                },
                {
                  type: "list",
                  title: "Important Terms",
                  items: [
                    "**Pivot** → An element selected for comparison.",
                    "**Partition** → The process of arranging elements around the pivot.",
                    "**Recursion** → A function calling itself.",
                  ],
                },
                {
                  type: "list",
                  title: "Quick Sort Partition Rules (Pivot: First element)",
                  items: [
                    "`arr[i] <= pivot` → Move right.",
                    "`arr[j] > pivot` → Move left.",
                    "`i < j` after scanning → Swap elements.",
                    "`i >= j` after scanning → Swap pivot with `arr[j]`.",
                    "Place the pivot in its correct position, recursively sort left and right parts, and repeat until sorted.",
                  ],
                },
                {
                  type: "heading",
                  text: "Example 1",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Input: [4, 2, 5, 1, 3]",
                  code: "Partition 1 – Pivot = 4\n[4, 2, 5, 1, 3]\ni → Stops at 5\nj → Stops at 3\nSwap 5 and 3 → [4, 2, 3, 1, 5]\n\ni → Stops at 5\nj → Stops at 1\nPointers crossed → Swap 4 and 1 → [1, 2, 3, 4, 5]\n✅ Pivot 4 is fixed.\nDivide: [1, 2, 3] | 4 | [5]\n\nPartition 2 – Pivot = 1\n[1, 2, 3]\ni → Stops at 2\nj → Reaches pivot\nPointers crossed → Swap 1 with itself → [1, 2, 3]\n✅ Pivot 1 is fixed.\nDivide: [] | 1 | [2, 3]\n\nPartition 3 – Pivot = 2\n[2, 3]\ni → Stops at 3\nj → Reaches pivot\nPointers crossed → Swap 2 with itself → [2, 3]\n✅ Pivot 2 is fixed.\n\nFinal Output:\n[1, 2, 3, 4, 5]",
                },
                {
                  type: "heading",
                  text: "Example 2",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Input: [6, 3, 9, 2, 8, 1, 7, 4, 10, 5]",
                  code: "Partition 1 – Pivot = 6\n[6, 3, 9, 2, 8, 1, 7, 4, 10, 5]\ni → Stops at 9, j → Stops at 5 → Swap 9 and 5 → [6, 3, 5, 2, 8, 1, 7, 4, 10, 9]\ni → Stops at 8, j → Stops at 4 → Swap 8 and 4 → [6, 3, 5, 2, 4, 1, 7, 8, 10, 9]\ni → Stops at 7, j → Stops at 1 → Pointers crossed → Swap 6 and 1 → [1, 3, 5, 2, 4, 6, 7, 8, 10, 9]\n✅ Pivot 6 is fixed.\nDivide: [1, 3, 5, 2, 4] | 6 | [7, 8, 10, 9]\n\nPartition 2 – Pivot = 1\n[1, 3, 5, 2, 4]\ni → Stops at 3, j → Reaches pivot → Swap 1 with itself → [1, 3, 5, 2, 4]\n✅ Pivot 1 is fixed.\nDivide: [] | 1 | [3, 5, 2, 4]\n\nPartition 3 – Pivot = 3\n[3, 5, 2, 4]\ni → Stops at 5, j → Stops at 2 → Swap 5 and 2 → [3, 2, 5, 4]\nPointers crossed → Swap 3 and 2 → [2, 3, 5, 4]\n✅ Pivot 3 is fixed.\nDivide: [2] | 3 | [5, 4]\n\nPartition 4 – Pivot = 5\n[5, 4]\ni → Moves outside, j → Stops at 4 → Pointers crossed → Swap 5 and 4 → [4, 5]\n✅ Left part is completely sorted: [1, 2, 3, 4, 5, 6, 7, 8, 10, 9]\n\nPartition 5 – Pivot = 7\n[7, 8, 10, 9] → i → Stops at 8, j → Reaches pivot → Swap 7 with itself\nDivide: [] | 7 | [8, 10, 9]\n\nPartition 6 – Pivot = 8\n[8, 10, 9] → i → Stops at 10, j → Reaches pivot → Swap 8 with itself\nDivide: [] | 8 | [10, 9]\n\nPartition 7 – Pivot = 10\n[10, 9] → i → Moves outside, j → Stops at 9 → Swap 10 and 9 → [9, 10]\n✅ Array is completely sorted.\n\nFinal Output:\n[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]",
                },
                {
                  type: "list",
                  title: "What Happens After Each Partition?",
                  items: [
                    "Pivot reaches its correct position.",
                    "Smaller or equal elements move to the left.",
                    "Larger elements move to the right.",
                    "Left and right parts are sorted recursively.",
                  ],
                },
                {
                  type: "list",
                  title: "Why the Name Quick Sort?",
                  items: [
                    "It is generally fast in practice.",
                    "It efficiently partitions elements around a pivot.",
                    "Hence, it is called **Quick Sort**.",
                  ],
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Code Implementation – Python",
                  code: "# Function 1 - Partition the array\ndef partition(arr, low, high):\n\n    # Select first element as pivot\n    pivot = arr[low]\n\n    # Start i after the pivot\n    i = low + 1\n\n    # Start j from the last element\n    j = high\n\n    while True:\n\n        # Move i right until a larger element is found\n        while i <= high and arr[i] <= pivot:\n            i += 1\n\n        # Move j left until a smaller or equal element is found\n        while j > low and arr[j] > pivot:\n            j -= 1\n\n        # Stop if pointers meet or cross\n        if i >= j:\n            break\n\n        # Swap misplaced elements\n        arr[i], arr[j] = arr[j], arr[i]\n\n    # Swap pivot with arr[j] to fix its position\n    arr[low], arr[j] = arr[j], arr[low]\n\n    # Return the correct pivot index\n    return j\n\n\n# Function 2 - Quick Sort\ndef quick_sort(arr, low, high):\n\n    # Continue if at least two elements exist\n    if low < high:\n\n        # Find the correct pivot position\n        pi = partition(arr, low, high)\n\n        # Sort elements before the pivot\n        quick_sort(arr, low, pi - 1)\n\n        # Sort elements after the pivot\n        quick_sort(arr, pi + 1, high)\n\n\n# Input array\narr = [12, 7, 18, 3, 15, 9, 20, 5, 14, 1, 17, 8, 11, 6, 10]\n\n# Call Quick Sort\nquick_sort(arr, 0, len(arr) - 1)\n\n# Print sorted array\nprint(arr)",
                },
                {
                  type: "table",
                  title: "Time Complexity",
                  headers: ["Case", "Condition", "Complexity"],
                  rows: [
                    ["Best case", "Equal or nearly equal partitions", "`O(n log n)`"],
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "dsa-sorting-merge",
          title: "5. Merge Sort & Selection Guide",
          description: "Merge Sort splitting & merging rules, even and odd length examples with trees, Python implementation, complexity, and choosing the right sorting algorithm.",
          tags: ["Merge Sort", "Divide and Conquer", "O(n log n)", "Algorithm Selection"],
          concepts: [
            {
              id: "dsa-merge-sort",
              title: "Merge Sort",
              summary: "Divides an array into halves down to single elements and merges sorted halves back together.",
              difficulty: "Intermediate",
              estimatedMinutes: 16,
              tags: ["Merge Sort", "Divide and Conquer", "Python"],
              blocks: [
                {
                  type: "heading",
                  text: "Merge Sort",
                },
                {
                  type: "paragraph",
                  text: "Merge Sort is a sorting algorithm that divides an array into smaller halves until single elements remain, then merges them back in sorted order. It follows the **Divide and Conquer** technique. **Main logic:** Divide → Compare → Merge.",
                },
                {
                  type: "list",
                  title: "Main Conditions — Splitting",
                  items: [
                    "`mid = (low + high) // 2`",
                    "Left half → `low` to `mid`.",
                    "Right half → `mid + 1` to `high`.",
                    "Stop when `low >= high`.",
                  ],
                },
                {
                  type: "list",
                  title: "Main Conditions — Merging",
                  items: [
                    "`Left ≤ Right` → Pick Left and increment `i`.",
                    "`Left > Right` → Pick Right and increment `j`.",
                    "Add remaining elements.",
                  ],
                },
                {
                  type: "heading",
                  text: "Example 1 – Even Number of Elements",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Input: [8, 3, 1, 7, 2, 6, 5, 4] — Step 1: Splitting & Step 2: Merging",
                  code: "Step 1 – Splitting\nIndex:  0  1  2  3  4  5  6  7\nArray: [8, 3, 1, 7, 2, 6, 5, 4]\n\nDivision 1: low = 0, high = 7, mid = (0 + 7) // 2 = 3\n  Left  (0 to 3) = [8, 3, 1, 7]\n  Right (4 to 7) = [2, 6, 5, 4]\n\nDivision 2:\n  Array = [8, 3, 1, 7] (low=0, high=3, mid=1) → Left = [8, 3], Right = [1, 7]\n  Array = [2, 6, 5, 4] (low=4, high=7, mid=5) → Left = [2, 6], Right = [5, 4]\n\nDivision 3:\n  [8, 3] (mid=0) → Left = [8], Right = [3]\n  [1, 7] (mid=2) → Left = [1], Right = [7]\n  [2, 6] (mid=4) → Left = [2], Right = [6]\n  [5, 4] (mid=6) → Left = [5], Right = [4]\n✅ Stop splitting because every part contains a single element.\n\nStep 2 – Merging\nMerge 1: Left = [8], Right = [3] → 8 > 3 → [3, 8]\nMerge 2: Left = [1], Right = [7] → 1 ≤ 7 → [1, 7]\nMerge 3: Left = [2], Right = [6] → 2 ≤ 6 → [2, 6]\nMerge 4: Left = [5], Right = [4] → 5 > 4 → [4, 5]\nIntermediate result: [3, 8]  [1, 7]  [2, 6]  [4, 5]\n\nMerge 5: Left = [3, 8], Right = [1, 7]\n  3 > 1 → Pick Right → [1]\n  3 ≤ 7 → Pick Left  → [1, 3]\n  8 > 7 → Pick Right → [1, 3, 7]\n  Remaining Left     → [1, 3, 7, 8]\n\nMerge 6: Left = [2, 6], Right = [4, 5]\n  2 ≤ 4 → Pick Left  → [2]\n  6 > 4 → Pick Right → [2, 4]\n  6 > 5 → Pick Right → [2, 4, 5]\n  Remaining Left     → [2, 4, 5, 6]\nIntermediate result: [1, 3, 7, 8]  [2, 4, 5, 6]",
                },
                {
                  type: "table",
                  title: "Merge 7 – Final Merge (Left = [1, 3, 7, 8], Right = [2, 4, 5, 6])",
                  headers: ["Comparison", "Action", "Result"],
                  rows: [
                    ["`1 ≤ 2`", "Pick Left", "`[1]`"],
                    ["`3 > 2`", "Pick Right", "`[1, 2]`"],
                    ["`3 ≤ 4`", "Pick Left", "`[1, 2, 3]`"],
                    ["`7 > 4`", "Pick Right", "`[1, 2, 3, 4]`"],
                    ["`7 > 5`", "Pick Right", "`[1, 2, 3, 4, 5]`"],
                    ["`7 > 6`", "Pick Right", "`[1, 2, 3, 4, 5, 6]`"],
                    ["Remaining Left", "Pick 7", "`[1, 2, 3, 4, 5, 6, 7]`"],
                    ["Remaining Left", "Pick 8", "`[1, 2, 3, 4, 5, 6, 7, 8]`"],
                  ],
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Example 1 – Complete Visualization (Final Output: [1, 2, 3, 4, 5, 6, 7, 8])",
                  code: "              [8,3,1,7,2,6,5,4]\n                    mid=3\n                 /         \\\n          [8,3,1,7]       [2,6,5,4]\n            mid=1           mid=5\n           /     \\         /     \\\n        [8,3]   [1,7]   [2,6]   [5,4]\n        mid=0   mid=2   mid=4   mid=6\n         / \\     / \\     / \\     / \\\n       [8] [3] [1] [7] [2] [6] [5] [4]\n         \\ /     \\ /     \\ /     \\ /\n        [3,8]   [1,7]   [2,6]   [4,5]\n           \\     /         \\     /\n          [1,3,7,8]       [2,4,5,6]\n                 \\         /\n              [1,2,3,4,5,6,7,8]",
                },
                {
                  type: "heading",
                  text: "Example 2 – Odd Number of Elements",
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Input: [9, 4, 7, 3, 8, 2, 5] — Step 1: Splitting & Step 2: Merging",
                  code: "Step 1 – Splitting\nIndex:  0  1  2  3  4  5  6\nArray: [9, 4, 7, 3, 8, 2, 5]\n\nDivision 1: low = 0, high = 6, mid = (0 + 6) // 2 = 3\n  Left  (0 to 3) = [9, 4, 7, 3]\n  Right (4 to 6) = [8, 2, 5]\n\nDivision 2:\n  Array = [9, 4, 7, 3] (low=0, high=3, mid=1) → Left = [9, 4], Right = [7, 3]\n  Array = [8, 2, 5]    (low=4, high=6, mid=5) → Left = [8, 2], Right = [5]\n\nDivision 3:\n  [9, 4] (mid=0) → Left = [9], Right = [4]\n  [7, 3] (mid=2) → Left = [7], Right = [3]\n  [8, 2] (mid=4) → Left = [8], Right = [2]\n  [5]    (low=6, high=6, low >= high → Stop)\n✅ All elements are divided into single elements.\n\nStep 2 – Merging\nMerge 1: Left = [9], Right = [4] → 9 > 4 → [4, 9]\nMerge 2: Left = [7], Right = [3] → 7 > 3 → [3, 7]\nMerge 3: Left = [8], Right = [2] → 8 > 2 → [2, 8]\nIntermediate result: [4, 9]  [3, 7]  [2, 8]  [5]\n\nMerge 4: Left = [4, 9], Right = [3, 7]\n  4 > 3 → Pick Right → [3]\n  4 ≤ 7 → Pick Left  → [3, 4]\n  9 > 7 → Pick Right → [3, 4, 7]\n  Remaining Left     → [3, 4, 7, 9]\n\nMerge 5: Left = [2, 8], Right = [5]\n  2 ≤ 5 → Pick Left  → [2]\n  8 > 5 → Pick Right → [2, 5]\n  Remaining Left     → [2, 5, 8]\nIntermediate result: [3, 4, 7, 9]  [2, 5, 8]",
                },
                {
                  type: "table",
                  title: "Merge 6 – Final Merge (Left = [3, 4, 7, 9], Right = [2, 5, 8])",
                  headers: ["Comparison", "Action", "Result"],
                  rows: [
                    ["`3 > 2`", "Pick Right", "`[2]`"],
                    ["`3 ≤ 5`", "Pick Left", "`[2, 3]`"],
                    ["`4 ≤ 5`", "Pick Left", "`[2, 3, 4]`"],
                    ["`7 > 5`", "Pick Right", "`[2, 3, 4, 5]`"],
                    ["`7 ≤ 8`", "Pick Left", "`[2, 3, 4, 5, 7]`"],
                    ["`9 > 8`", "Pick Right", "`[2, 3, 4, 5, 7, 8]`"],
                    ["Remaining Left", "Pick 9", "`[2, 3, 4, 5, 7, 8, 9]`"],
                  ],
                },
                {
                  type: "code",
                  language: "text",
                  caption: "Example 2 – Complete Visualization",
                  code: "              [9,4,7,3,8,2,5]\n                   mid=3\n                /         \\\n         [9,4,7,3]       [8,2,5]\n           mid=1          mid=5\n          /     \\         /    \\\n       [9,4]   [7,3]   [8,2]   [5]\n       mid=0   mid=2   mid=4    |\n        / \\     / \\     / \\     |\n      [9] [4] [7] [3] [8] [2]  [5]\n        \\ /     \\ /     \\ /     |\n       [4,9]   [3,7]   [2,8]   [5]\n          \\     /         \\    /\n         [3,4,7,9]       [2,5,8]\n                \\         /\n              [2,3,4,5,7,8,9]",
                },
                {
                  type: "code",
                  language: "python",
                  caption: "Code Implementation – Python",
                  code: "# Function 1 - Merge two sorted halves\ndef merge(arr, low, mid, high):\n\n    temp = []\n\n    i = low       # Left pointer\n    j = mid + 1   # Right pointer\n\n    # Compare both halves\n    while i <= mid and j <= high:\n\n        # Left <= Right → Pick Left\n        if arr[i] <= arr[j]:\n            temp.append(arr[i])\n            i += 1\n\n        # Left > Right → Pick Right\n        else:\n            temp.append(arr[j])\n            j += 1\n\n    # Add remaining left elements\n    while i <= mid:\n        temp.append(arr[i])\n        i += 1\n\n    # Add remaining right elements\n    while j <= high:\n        temp.append(arr[j])\n        j += 1\n\n    # Copy sorted elements into original array\n    for k in range(low, high + 1):\n        arr[k] = temp[k - low]\n\n\n# Function 2 - Divide the array\ndef merge_sort(arr, low, high):\n\n    # Stop when single element remains\n    if low >= high:\n        return\n\n    # Find middle index\n    mid = (low + high) // 2\n\n    # Divide and sort left half\n    merge_sort(arr, low, mid)\n\n    # Divide and sort right half\n    merge_sort(arr, mid + 1, high)\n\n    # Merge both sorted halves\n    merge(arr, low, mid, high)\n\n\n# Input array\narr = [8, 3, 1, 7, 2, 6, 5, 4]\n\n# Call Merge Sort\nmerge_sort(arr, 0, len(arr) - 1)\n\n# Print sorted array\nprint(arr)",
                },
                {
                  type: "table",
                  title: "Complexities",
                  headers: ["Case", "Complexity"],
                  rows: [
                    ["Best case", "`O(n log n)`"],
                  ],
                },
              ],
            },
            {
              id: "dsa-sorting-selection-guide",
              title: "Choosing the Right Sorting Algorithm",
              summary: "Quick guide for selecting a sorting algorithm based on input size, swaps, order, and memory constraints.",
              difficulty: "Beginner",
              estimatedMinutes: 2,
              tags: ["Sorting", "Revision Guide"],
              blocks: [
                {
                  type: "list",
                  title: "Suppose you have different situations",
                  items: [
                    "Only a few numbers to sort → **Bubble Sort**",
                    "Fewer swaps required → **Selection Sort**",
                    "Most elements are already sorted → **Insertion Sort**",
                    "Equal elements must maintain their original order → **Merge Sort**",
                    "Large random data needs fast sorting → **Quick Sort**",
                    "Large data with very little extra memory → **Heap Sort**",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
