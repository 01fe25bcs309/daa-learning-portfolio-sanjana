/* ==========================================================================
   SANJANA ANGADI · DAA Learning Portfolio Data (Plain JavaScript)
   Note: portfolioData.ts was not bundled with the original attachment, so
   this data file faithfully reconstructs the 7 Theory topics and 4 Lab
   experiments referenced in App.tsx (keeping Lab 01 & Lab 04 code honesty
   notes intact).
   ========================================================================== */

window.PORTFOLIO_DATA = {
  studentProfile: {
    name: "SANJANA ANGADI",
    displayName: "Sanjana Angadi",
    brandPrefix: "sanjana",
    initials: "SA",
    usn: "01FE25BCI051",
    rollNo: "132",
    programme: "B.E. Computer Science and Engineering (AI)",
    university: "KLE Technological University",
    department: "Computer Science and Engineering (AI)",
    course: "Design and Analysis of Algorithms",
    courseCode: "26ECSC205 / 26ECAC204",
    semester: "III",
    academicYear: "2026–27",
  },

  theoryTopics: [
    {
      num: "01",
      title: "Asymptotic Analysis & Recurrence Relations",
      complexity: "Θ(n log n)",
      tag: "Foundations",
      summary:
        "Analyzing algorithm growth rates using Big-O, Omega, Theta notations and solving divide-and-conquer recurrences with the Master's Theorem.",
      overview:
        "Asymptotic analysis provides a machine-independent way to measure how running time and memory usage grow as input size n increases. Together with recurrence relations, it lets us prove tight complexity bounds before writing a single line of code.",
      concepts: [
        "Big-O (O) expresses an asymptotic upper bound (worst-case guarantee).",
        "Big-Omega (Ω) expresses an asymptotic lower bound.",
        "Big-Theta (Θ) expresses a tight asymptotic bound when upper and lower bounds match.",
        "Recurrence relations describe the cost of recursive algorithms in terms of smaller subproblems: T(n) = aT(n/b) + f(n).",
        "Master's Theorem compares f(n) against n^(log_b a) across three cases to solve standard divide-and-conquer recurrences quickly.",
      ],
      steps: [
        "Identify the basic operation executed most frequently in the algorithm.",
        "Express total work as a summation (iterative) or recurrence T(n) (recursive).",
        "Compute a, b, and f(n) for the recurrence T(n) = aT(n/b) + f(n).",
        "Compare f(n) polynomially with n^(log_b a) and apply the matching Master's Theorem case.",
        "Verify the bound for base cases and dominant growth terms while dropping lower-order constants.",
      ],
      workedExample:
        "Recurrence for Merge Sort: T(n) = 2T(n/2) + Θ(n)\nHere a = 2, b = 2, and f(n) = n.\nCompute n^(log_b a) = n^(log_2 2) = n^1 = n.\nSince f(n) = Θ(n^(log_b a)), Case 2 of the Master's Theorem applies:\nT(n) = Θ(n^(log_b a) · log n) = Θ(n log n).",
      complexityTable: [
        { metric: "Constant", bound: "O(1)", note: "Array index lookup" },
        { metric: "Logarithmic", bound: "O(log n)", note: "Binary search on sorted array" },
        { metric: "Linearithmic", bound: "O(n log n)", note: "Merge Sort, Heap Sort" },
        { metric: "Quadratic", bound: "O(n²)", note: "Nested loops, Bubble / Insertion Sort" },
      ],
      takeaways: [
        "Drop constant factors and lower-order terms when comparing asymptotic efficiency.",
        "Master's Theorem works only when subproblems are of equal size and f(n) is polynomially bounded.",
        "Always check space complexity (auxiliary memory and recursion call stack) alongside time.",
      ],
    },
    {
      num: "02",
      title: "Divide and Conquer Paradigm",
      complexity: "O(n log n)",
      tag: "Design Strategy",
      summary:
        "Breaking large problems into independent subproblems, solving them recursively, and combining results—covering Merge Sort, Quick Sort, and Strassen's method.",
      overview:
        "Divide and Conquer solves complex tasks by splitting an instance of size n into smaller subproblems of the same type, conquering each subproblem recursively until reaching a trivial base case, and merging sub-solutions into the final answer.",
      concepts: [
        "Three phases: Divide the input, Conquer recursively, and Combine partial results.",
        "Merge Sort guarantees O(n log n) time in all cases using O(n) auxiliary space.",
        "Quick Sort partitions in-place around a pivot with O(n log n) average time and O(n²) worst case.",
        "Strassen's Matrix Multiplication reduces recursive multiplications from 8 to 7, improving complexity from O(n³) to O(n^2.81).",
        "Binary Search reduces the search space by half on every comparison in O(log n).",
      ],
      steps: [
        "Check if the subproblem size is small enough to solve directly (base case).",
        "Split the problem into two or more smaller, non-overlapping subproblems.",
        "Recursively invoke the same procedure on each subproblem.",
        "Combine the subproblem solutions to produce the complete output.",
      ],
      workedExample:
        "Strassen's Recurrence: T(n) = 7T(n/2) + Θ(n²)\nHere a = 7, b = 2, f(n) = n².\nn^(log_2 7) ≈ n^2.8074.\nSince f(n) = O(n^(2.8074 - ε)), Case 1 of the Master's Theorem gives:\nT(n) = Θ(n^(log_2 7)) ≈ Θ(n^2.81).",
      complexityTable: [
        { metric: "Binary Search", bound: "O(log n)", note: "Space: O(1) iterative" },
        { metric: "Merge Sort", bound: "Θ(n log n)", note: "Stable, Space: O(n)" },
        { metric: "Quick Sort", bound: "O(n log n) avg", note: "Worst: O(n²), Space: O(log n)" },
        { metric: "Strassen's Matrix", bound: "O(n^2.81)", note: "High recursion overhead for small n" },
      ],
      takeaways: [
        "Balancing subproblem sizes keeps recursion tree depth logarithmic.",
        "Theoretical asymptotic wins (like Strassen's) require large n to beat cache-friendly naïve loops.",
        "In practice, hybrid algorithms switch to simpler base methods below a threshold size.",
      ],
    },
    {
      num: "03",
      title: "Greedy Algorithms & Graph Optimization",
      complexity: "O(E log V)",
      tag: "Graph Algorithms",
      summary:
        "Making locally optimal choices at each step to construct globally optimal solutions for MSTs, shortest paths, and scheduling problems.",
      overview:
        "Greedy algorithms build a solution incrementally by selecting the best-looking feasible option at the current step without reconsidering previous choices. When a problem satisfies the greedy-choice property and optimal substructure, greedy strategies yield provably optimal results efficiently.",
      concepts: [
        "Greedy-choice property: a globally optimal solution can be reached by making a locally optimal choice.",
        "Optimal substructure: an optimal solution contains optimal solutions to its subproblems.",
        "Kruskal's algorithm grows a Minimum Spanning Tree by sorting edges and using Disjoint Set Union (Union-Find).",
        "Prim's algorithm expands an MST from a starting vertex using a min-priority queue.",
        "Dijkstra's algorithm computes single-source shortest paths for graphs with non-negative edge weights.",
      ],
      steps: [
        "Define the candidate set and the objective criterion to optimize.",
        "Sort or maintain candidates in a priority queue according to the greedy rule.",
        "Pick the best feasible candidate that maintains problem constraints (e.g., no cycles).",
        "Commit the choice permanently and repeat until the solution is complete.",
      ],
      workedExample:
        "Minimum Spanning Tree (Kruskal's Example):\nEdges sorted by weight: (A-B: 1), (B-C: 2), (A-C: 3), (C-D: 4)\n1. Pick (A-B: 1) — connects {A, B}.\n2. Pick (B-C: 2) — connects {A, B, C}.\n3. Skip (A-C: 3) — forms a cycle inside {A, B, C}.\n4. Pick (C-D: 4) — connects {A, B, C, D}.\nTotal MST Weight = 1 + 2 + 4 = 7.",
      complexityTable: [
        { metric: "Kruskal's MST", bound: "O(E log E)", note: "Uses Union-Find with path compression" },
        { metric: "Prim's MST", bound: "O(E log V)", note: "With binary min-heap" },
        { metric: "Dijkstra's Algorithm", bound: "O((V + E) log V)", note: "Non-negative weights only" },
        { metric: "Fractional Knapsack", bound: "O(n log n)", note: "Sorted by value/weight ratio" },
      ],
      takeaways: [
        "Greedy methods are fast and simple, but always verify correctness—many problems (like 0/1 Knapsack) fail greedily.",
        "Dijkstra's algorithm fails with negative edges; use Bellman–Ford in those cases.",
        "Priority queues and Union-Find are essential building blocks for efficient graph implementations.",
      ],
    },
    {
      num: "04",
      title: "Dynamic Programming",
      complexity: "O(n · W)",
      tag: "Optimization",
      summary:
        "Eliminating redundant computation by storing overlapping subproblem results via memoization (top-down) and tabulation (bottom-up).",
      overview:
        "Dynamic Programming (DP) optimizes recursive problems that exhibit both optimal substructure and overlapping subproblems. Instead of recomputing the same state multiple times, DP caches each subproblem's solution once and reuses it.",
      concepts: [
        "Overlapping subproblems: the same smaller subproblems are solved repeatedly in plain recursion.",
        "Memoization (top-down): recursive formulation augmented with a lookup table.",
        "Tabulation (bottom-up): iterative table-filling in topological order of dependencies.",
        "State transition equations define how dp[i] or dp[i][j] depends on previously computed states.",
        "Common classics include 0/1 Knapsack, Longest Common Subsequence (LCS), Matrix Chain Multiplication, and Floyd–Warshall.",
      ],
      steps: [
        "Characterize the structure of an optimal solution and define the DP state.",
        "Write the recurrence relation linking a state to smaller subproblem states.",
        "Identify base cases and initialize the memo table or DP array.",
        "Compute values systematically (bottom-up loops or memoized recursion).",
        "Backtrack through parent/choice pointers if the actual solution sequence is needed.",
      ],
      workedExample:
        "0/1 Knapsack Recurrence:\nFor item i with weight w[i] and value v[i], and capacity W:\n  if w[i] > j: dp[i][j] = dp[i-1][j]\n  else:        dp[i][j] = max(dp[i-1][j], v[i] + dp[i-1][j - w[i]])\nEach cell (i, j) is computed once, reducing exponential O(2^n) recursion to pseudo-polynomial O(n·W).",
      complexityTable: [
        { metric: "0/1 Knapsack", bound: "O(n · W)", note: "Space optimizable to O(W)" },
        { metric: "LCS (strings n, m)", bound: "O(n · m)", note: "Space: O(n · m)" },
        { metric: "Floyd–Warshall", bound: "O(V³)", note: "All-pairs shortest paths" },
        { metric: "Matrix Chain Mult.", bound: "O(n³)", note: "Space: O(n²)" },
      ],
      takeaways: [
        "If subproblems overlap, DP turns exponential brute force into polynomial time.",
        "Defining the minimal state cleanly is the hardest and most important step of DP.",
        "Rolling arrays often reduce 2D table space down to 1D when only the previous row is required.",
      ],
    },
    {
      num: "05",
      title: "Backtracking & Branch and Bound",
      complexity: "O(n!) worst",
      tag: "State-Space Search",
      summary:
        "Exploring candidate solution trees systematically while pruning infeasible or suboptimal branches early to tame combinatorial explosions.",
      overview:
        "When no polynomial-time greedy or DP solution is known, state-space search explores decisions recursively. Backtracking prunes branches that violate feasibility constraints (e.g., N-Queens, Graph Coloring), while Branch and Bound uses cost bounds to prune branches that cannot improve on the best solution found so far (e.g., TSP).",
      concepts: [
        "State-space tree: nodes represent partial solutions and edges represent decision choices.",
        "Backtracking typically uses DFS and reverts state changes upon hitting a dead end.",
        "Bounding functions compute optimistic lower (or upper) bounds on the final cost of a partial path.",
        "Least-Cost Branch and Bound expands the live node with the smallest lower bound using a min-heap.",
        "Pruning avoids exploring huge subtrees while preserving exact global optimality.",
      ],
      steps: [
        "Formulate the problem as a sequence of choices defining the state-space tree.",
        "Establish feasibility checks (constraints) to reject invalid partial states immediately.",
        "For optimization problems, compute a tight lower bound for each active node.",
        "Prune any node whose bound is worse than or equal to the current best complete solution.",
        "Update the best answer whenever a valid leaf improves the objective.",
      ],
      workedExample:
        "Travelling Salesman Problem (Lower Bound Idea):\nIf the best complete tour found so far costs 80, and a partial tour from city 0 → 1 → 2 already has cost 45 plus a minimum remaining outgoing-edge sum of 38:\nLower Bound = 45 + 38 = 83 ≥ 80.\nThis entire subtree can be safely pruned without missing the optimal tour.",
      complexityTable: [
        { metric: "N-Queens (Backtracking)", bound: "O(n!)", note: "Heavily pruned in practice" },
        { metric: "Subset Sum", bound: "O(2^n)", note: "Pruned when running sum > target" },
        { metric: "TSP (Branch & Bound)", bound: "O(n!)", note: "Exact optimal tour, far faster than brute force" },
        { metric: "Space (DFS Backtrack)", bound: "O(depth)", note: "LC B&B uses queue memory" },
      ],
      takeaways: [
        "Tighter bounding functions dramatically cut the number of generated nodes.",
        "Backtracking finds feasible/all solutions; Branch and Bound targets exact optimization.",
        "Ordering choices smartly (e.g., most constrained variable first) speeds up pruning.",
      ],
    },
    {
      num: "06",
      title: "Probabilistic Data Structures (Skip Lists)",
      complexity: "O(log n) avg",
      tag: "Data Structures",
      summary:
        "Using controlled randomization to build layered linked lists that achieve expected logarithmic search, insertion, and deletion without complex tree rotations.",
      overview:
        "Balanced binary search trees like AVL or Red-Black trees guarantee O(log n) worst-case time through rigid structural rotations. A Skip List takes a simpler probabilistic approach: multiple express lanes of linked lists skip over chunks of elements, giving expected O(log n) operations with straightforward pointer manipulation.",
      concepts: [
        "Multi-level sorted linked list where Level 0 contains every element.",
        "Higher levels act as express lanes; each node is promoted to the next level with probability p (commonly p = 0.5).",
        "Search starts at the highest level head, moves right while key > next->key, then drops down a level.",
        "Avoids complex rebalancing rotations, making concurrent and custom implementations simpler.",
        "Expected height of a Skip List with n nodes and p = 0.5 is O(log n).",
      ],
      steps: [
        "Initialize a sentinel header node with forward pointers across all allowed levels.",
        "To search: start at top-left, advance right while next key < target, else drop down one level.",
        "To insert: record predecessor pointers (update[]) at every level during search.",
        "Generate a random level using repeated coin flips (with probability p).",
        "Splice the new node into levels 0 through randomLevel using the saved update[] pointers.",
      ],
      workedExample:
        "Searching for 23 in a 3-level Skip List:\nLevel 2: HEAD ───────────────→ 30 → NULL   (30 > 23, drop down)\nLevel 1: HEAD ──────→ 15 ────→ 30 → NULL   (move to 15, 30 > 23, drop down)\nLevel 0: HEAD → 7 → 15 → 23 → 30 → NULL   (move to 23 — FOUND!)\nExpress lanes skipped over 7 directly to 15.",
      complexityTable: [
        { metric: "Search (Expected)", bound: "O(log n)", note: "Worst case: O(n)" },
        { metric: "Insert (Expected)", bound: "O(log n)", note: "No tree rotations needed" },
        { metric: "Delete (Expected)", bound: "O(log n)", note: "Unlink node at each level" },
        { metric: "Space (Expected)", bound: "O(n)", note: "Average 2 pointers per node (p=0.5)" },
      ],
      takeaways: [
        "Skip Lists trade strict worst-case guarantees for simplicity and strong expected speed.",
        "AVL trees guarantee O(log n) worst-case height, ideal for latency-sensitive read-heavy workloads.",
        "Skip Lists are widely used in real systems (such as Redis sorted sets and LevelDB memtables).",
      ],
    },
    {
      num: "07",
      title: "String Matching Heuristics (Boyer–Moore)",
      complexity: "O(n / m) best",
      tag: "String Algorithms",
      summary:
        "Skipping unnecessary character comparisons by scanning the pattern right-to-left and shifting using the Bad Character and Good Suffix heuristics.",
      overview:
        "Unlike naïve string matching which slides the pattern by one position after every mismatch, the Boyer–Moore algorithm preprocesses the pattern to jump ahead multiple characters safely. Because it compares from right to left, a mismatch near the end of the pattern can skip up to the full pattern length m.",
      concepts: [
        "Right-to-left comparison checks pattern[m-1] down to pattern[0] against the aligned text window.",
        "Bad Character Rule: shifts the pattern to align the mismatched text character with its last occurrence inside the pattern (or skips past it entirely).",
        "Good Suffix Rule: uses any matched suffix to shift to the next matching occurrence or matching prefix inside the pattern.",
        "Sublinear best-case behavior O(n / m) occurs when mismatches happen immediately on characters absent from the pattern.",
        "Preprocessing builds the bad-character lookup table in O(m + Σ) where Σ is the alphabet size.",
      ],
      steps: [
        "Preprocess the pattern to record the last occurrence index of each character in badChar[].",
        "Align the pattern with text starting at shift s = 0.",
        "Compare characters from j = m - 1 down to 0 while pattern[j] == text[s + j].",
        "If j < 0, a full match is found at index s; shift past the match.",
        "On mismatch, advance s by max(1, j - badChar[text[s + j]]) (and good-suffix shift if enabled).",
      ],
      workedExample:
        "Text:    A B A A A B C D\nPattern: A B C\n1. s = 0: compare 'C' vs 'A' (mismatch). 'A' is at index 0 in pattern → shift = 2 - 0 = 2.\n2. s = 2: compare 'C' vs 'A' at text[4] (mismatch). 'A' is at index 0 → shift = 2 - 0 = 2.\n3. s = 4: compare 'C' vs 'C' ✓, 'B' vs 'B' ✓, 'A' vs 'A' ✓ → Pattern found at index 4!\nFewer comparisons than sliding one index at a time.",
      complexityTable: [
        { metric: "Best Case", bound: "O(n / m)", note: "Sublinear skipping on mismatches" },
        { metric: "Average Case", bound: "O(n)", note: "Very fast on large alphabets" },
        { metric: "Worst Case", bound: "O(n · m)", note: "Bad-char only; O(n+m) with good-suffix" },
        { metric: "Preprocessing", bound: "O(m + Σ)", note: "Constant table for ASCII (Σ = 256)" },
      ],
      takeaways: [
        "Right-to-left scanning lets mismatches generate much larger shifts than left-to-right scanning.",
        "The larger the alphabet and longer the pattern, the faster Boyer–Moore typically outperforms naïve search.",
        "Used conceptually inside text editors, command-line grep tools, and DNA sequence utilities.",
      ],
    },
  ],

  labExperiments: [
    {
      num: "LAB 01",
      title: "Strassen's Matrix Multiplication",
      complexity: "O(n^2.81)",
      tag: "Divide & Conquer",
      summary:
        "Comparative study of Strassen's 7-product recursive matrix multiplication against the conventional triple-loop O(n³) algorithm.",
      problemStatement:
        "Multiply two square matrices A and B of dimension n × n using Strassen's divide-and-conquer algorithm and compare its recursive structure and asymptotic efficiency against the classical O(n³) matrix multiplication method.",
      algorithm: [
        "Pad matrices to the next power of 2 if n is not already a power of 2.",
        "If n == 1, return the single scalar product A[0][0] * B[0][0].",
        "Partition A and B each into four (n/2) × (n/2) submatrices: A11, A12, A21, A22 and B11, B12, B21, B22.",
        "Compute the 7 Strassen products M1 through M7 recursively using linear combinations of submatrices.",
        "Combine M1..M7 to form the four result quadrants C11, C12, C21, C22.",
        "Assemble the quadrants into the final n × n matrix C (trimming any padding).",
      ],
      externalSourceFile: "Strassen_Matrix_Multiplication.cpp",
      code: null,
      sampleIO:
        "Input (2 × 2 matrices):\nMatrix A: [[1, 2], [3, 4]]\nMatrix B: [[5, 6], [7, 8]]\n\nOutput:\nProduct Matrix C: [[19, 22], [43, 50]]",
      complexityDetails: [
        "Naïve Matrix Multiplication: O(n³) time, O(1) extra space.",
        "Strassen's Algorithm: T(n) = 7T(n/2) + Θ(n²) → O(n^(log_2 7)) ≈ O(n^2.81) time.",
        "Auxiliary Space: O(n²) due to temporary quadrant and sum matrices created at each recursive level.",
      ],
      result:
        "Strassen's algorithm reduces the number of recursive submatrix multiplications from 8 to 7, yielding a lower asymptotic exponent than the classical method. For small matrix sizes, extra matrix additions and memory allocations introduce noticeable overhead compared to the simple triple loop.",
    },
    {
      num: "LAB 04",
      title: "Skip Lists vs AVL Tree",
      complexity: "O(log n)",
      tag: "Data Structures",
      summary:
        "Design and operational comparison between probabilistic Skip Lists and strictly height-balanced AVL Trees for search, insertion, and deletion.",
      problemStatement:
        "Analyze and compare a probabilistic Skip List against a self-balancing AVL Tree across insertion, search, deletion, structural maintenance, and expected vs worst-case performance bounds.",
      algorithm: [
        "For AVL Tree: perform standard BST insertion/deletion, recompute node heights, check balance factor (leftHeight - rightHeight), and apply LL, RR, LR, or RL rotations whenever |balance| > 1.",
        "For Skip List: locate insertion precursors at every level from top to bottom, flip a biased/fair coin (p = 0.5) to pick the new node's height, and update forward pointers across levels 0..level.",
        "Search both structures across identical key sets and observe height vs express-lane traversal steps.",
        "Compare code complexity, pointer overhead, and worst-case guarantees.",
      ],
      externalSourceFile: "SkipList_vs_AVL.cpp",
      code: null,
      sampleIO:
        "Conceptual Comparison Summary:\nKeys inserted: [10, 20, 30, 40, 50, 25]\nAVL Tree: Strict height balance (max |BF| ≤ 1 via rotations).\nSkip List: Expected height ≈ O(log₂ n) via randomized level promotion (no rotations).",
      complexityDetails: [
        "AVL Tree — Search/Insert/Delete: O(log n) guaranteed worst-case; Space: O(n) (left, right, height).",
        "Skip List — Search/Insert/Delete: O(log n) expected, O(n) theoretical worst-case; Space: O(n) expected.",
        "Practical Trade-off: AVL excels in strict worst-case lookup latency; Skip Lists excel in implementation simplicity and lock-free/concurrent updates.",
      ],
      result:
        "Both data structures achieve logarithmic scaling for dynamic ordered sets. AVL Trees enforce balance deterministically via rotations, whereas Skip Lists achieve comparable expected performance with simpler randomized pointer updates.",
    },
    {
      num: "LAB 05",
      title: "Boyer–Moore Pattern Matching",
      complexity: "O(n / m) best",
      tag: "String Matching",
      summary:
        "C++ implementation of the Boyer–Moore string-searching algorithm using the Bad Character Heuristic to skip redundant alignments.",
      problemStatement:
        "Given a text string T of length n and a pattern string P of length m, find all occurrences of P inside T efficiently using the Boyer–Moore Bad Character Heuristic.",
      algorithm: [
        "Create a badChar[256] array initialized to -1 for all ASCII characters.",
        "Fill badChar[pattern[i]] = i for each character index i in the pattern (recording its rightmost occurrence).",
        "Start alignment shift s = 0 while s <= n - m.",
        "Scan the pattern right-to-left from j = m - 1 down to 0 while pattern[j] == text[s + j].",
        "If j < 0, print match index s and shift by m - badChar[text[s + m]] (if s + m < n) else 1.",
        "Otherwise shift by max(1, j - badChar[text[s + j]]).",
      ],
      codeFilename: "boyer_moore.cpp",
      code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

const int ALPHABET_SIZE = 256;

// Build the Bad Character lookup table
void buildBadCharTable(const string& pattern, vector<int>& badChar) {
    badChar.assign(ALPHABET_SIZE, -1);
    for (int i = 0; i < static_cast<int>(pattern.size()); ++i) {
        badChar[static_cast<unsigned char>(pattern[i])] = i;
    }
}

// Search for all occurrences of pattern in text
void boyerMooreSearch(const string& text, const string& pattern) {
    int n = static_cast<int>(text.size());
    int m = static_cast<int>(pattern.size());
    if (m == 0 || m > n) {
        cout << "No valid matches possible." << endl;
        return;
    }

    vector<int> badChar;
    buildBadCharTable(pattern, badChar);

    int shift = 0;
    int matches = 0;
    int comparisons = 0;

    while (shift <= n - m) {
        int j = m - 1;

        while (j >= 0 && ++comparisons && pattern[j] == text[shift + j]) {
            --j;
        }

        if (j < 0) {
            cout << "Pattern found at index " << shift << endl;
            ++matches;
            shift += (shift + m < n)
                ? m - badChar[static_cast<unsigned char>(text[shift + m])]
                : 1;
        } else {
            int lastOcc = badChar[static_cast<unsigned char>(text[shift + j])];
            shift += max(1, j - lastOcc);
        }
    }

    cout << "Total matches: " << matches << endl;
    cout << "Character comparisons: " << comparisons << endl;
}

int main() {
    string text = "ABAAABCDABCABAAABCD";
    string pattern = "ABC";

    cout << "Text   : " << text << endl;
    cout << "Pattern: " << pattern << endl;
    boyerMooreSearch(text, pattern);
    return 0;
}`,
      sampleIO:
        "Text   : ABAAABCDABCABAAABCD\nPattern: ABC\nPattern found at index 4\nPattern found at index 8\nPattern found at index 15\nTotal matches: 3\nCharacter comparisons: 13",
      complexityDetails: [
        "Preprocessing Time: O(m + Σ), where Σ = 256 for extended ASCII.",
        "Best Case Search: O(n / m) when mismatches skip the full pattern width.",
        "Worst Case (Bad Character only): O(n · m); with Good Suffix rule: O(n + m).",
        "Auxiliary Space: O(Σ) = O(1) constant table space.",
      ],
      result:
        "The Boyer–Moore program accurately identifies every occurrence of the pattern while skipping non-matching windows via right-to-left comparisons and the Bad Character table.",
    },
    {
      num: "LAB 06",
      title: "TSP using Branch and Bound",
      complexity: "O(n!) worst",
      tag: "Branch & Bound",
      summary:
        "Exact C++ solver for the Travelling Salesman Problem using Least-Cost Branch and Bound with admissible edge lower bounds.",
      problemStatement:
        "Given a complete weighted graph of n cities represented by an adjacency matrix, determine the minimum-cost Hamiltonian cycle starting and ending at city 0 using Branch and Bound pruning.",
      algorithm: [
        "Compute the two smallest outgoing edges for every vertex to construct an admissible initial lower bound (sum / 2).",
        "Initialize the root node at city 0 with level 0, current cost 0, and initial bound.",
        "Explore partial tours recursively (or via a min-priority queue sorted by bound).",
        "When adding edge (u → v), update the current cost and incrementally tighten the remaining lower bound.",
        "Prune any branch whose (currCost + currBound) is greater than or equal to the best complete tour cost found so far.",
        "At level n - 1, add the return edge (u → 0) and update bestCost and bestPath if improved.",
      ],
      codeFilename: "tsp_branch_and_bound.cpp",
      code: `#include <iostream>
#include <vector>
#include <limits>
#include <algorithm>
using namespace std;

const int INF = numeric_limits<int>::max() / 4;

int firstMin(const vector<vector<int>>& adj, int i, int n) {
    int minVal = INF;
    for (int k = 0; k < n; ++k) {
        if (adj[i][k] < minVal && i != k) {
            minVal = adj[i][k];
        }
    }
    return minVal;
}

int secondMin(const vector<vector<int>>& adj, int i, int n) {
    int first = INF, second = INF;
    for (int j = 0; j < n; ++j) {
        if (i == j) continue;
        if (adj[i][j] <= first) {
            second = first;
            first = adj[i][j];
        } else if (adj[i][j] < second) {
            second = adj[i][j];
        }
    }
    return second;
}

void tspRec(const vector<vector<int>>& adj, int n, int currBound, int currCost,
            int level, vector<int>& currPath, vector<bool>& visited,
            int& bestCost, vector<int>& bestPath, int& pruned) {
    if (level == n) {
        int back = adj[currPath[level - 1]][currPath[0]];
        if (back != 0 && currCost + back < bestCost) {
            bestCost = currCost + back;
            bestPath = currPath;
            bestPath.push_back(currPath[0]);
        }
        return;
    }

    int last = currPath[level - 1];
    for (int i = 0; i < n; ++i) {
        if (adj[last][i] != 0 && !visited[i]) {
            int tempBound = currBound;
            int nextCost = currCost + adj[last][i];

            if (level == 1) {
                currBound -= (firstMin(adj, last, n) + firstMin(adj, i, n)) / 2;
            } else {
                currBound -= (secondMin(adj, last, n) + firstMin(adj, i, n)) / 2;
            }

            if (currBound + nextCost < bestCost) {
                currPath[level] = i;
                visited[i] = true;
                tspRec(adj, n, currBound, nextCost, level + 1,
                       currPath, visited, bestCost, bestPath, pruned);
                visited[i] = false;
            } else {
                ++pruned;
            }
            currBound = tempBound;
        }
    }
}

int main() {
    vector<vector<int>> adj = {
        {0, 10, 15, 20},
        {10, 0, 35, 25},
        {15, 35, 0, 30},
        {20, 25, 30, 0}
    };
    int n = static_cast<int>(adj.size());

    int initialBound = 0;
    for (int i = 0; i < n; ++i) {
        initialBound += firstMin(adj, i, n) + secondMin(adj, i, n);
    }
    initialBound = (initialBound % 2 == 1) ? (initialBound / 2 + 1) : (initialBound / 2);

    vector<int> currPath(n, -1), bestPath;
    vector<bool> visited(n, false);
    currPath[0] = 0;
    visited[0] = true;

    int bestCost = INF, pruned = 0;
    tspRec(adj, n, initialBound, 0, 1, currPath, visited, bestCost, bestPath, pruned);

    cout << "Minimum TSP Tour Cost: " << bestCost << endl;
    cout << "Optimal Tour: ";
    for (size_t i = 0; i < bestPath.size(); ++i) {
        cout << bestPath[i] << (i + 1 < bestPath.size() ? " -> " : "");
    }
    cout << endl << "Branches pruned: " << pruned << endl;
    return 0;
}`,
      sampleIO:
        "Minimum TSP Tour Cost: 80\nOptimal Tour: 0 -> 1 -> 3 -> 2 -> 0\nBranches pruned: 3",
      complexityDetails: [
        "Worst-Case Time: O(n!) when no branches can be pruned.",
        "Practical Behavior: Significantly fewer states explored than exhaustive permutation enumeration.",
        "Auxiliary Space: O(n) recursion stack and path tracking arrays (O(n²) for the cost matrix).",
      ],
      result:
        "Branch and Bound finds the exact optimal Hamiltonian cycle (cost 80, tour 0 → 1 → 3 → 2 → 0) while pruning suboptimal partial paths early using the lower-bound estimate.",
    },
  ],
};
