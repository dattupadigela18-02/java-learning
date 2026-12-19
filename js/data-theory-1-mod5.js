window._MOD5 = {
    5: {
        title: "Arrays & Strings",
        description: "Learn how to work with collections of data using arrays and master Java's powerful String manipulation capabilities.",
        sections: [
            {
                title: "Arrays Introduction",
                content: `<p>An <strong>array</strong> is one of the most fundamental data structures in Java. It is a <strong>fixed-size, ordered collection</strong> of elements that are all of the <strong>same data type</strong>. Arrays store their elements in <strong>contiguous memory locations</strong>, meaning each element sits right next to the previous one in memory. This contiguous layout enables extremely fast access to any element using its index — a hallmark of arrays known as <strong>random access</strong> or O(1) access time.</p>

<p>Think of an array like a row of <strong>numbered lockers</strong> in a school hallway. Each locker has a fixed position number (index), can hold exactly one item (value), and all lockers are the same size (same type). Once installed, you can't add more lockers to the row — the size is fixed at creation time. You can open any locker instantly if you know its number, without checking the other lockers first.</p>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div>Arrays in Java are <strong>objects</strong> that live on the heap. The variable you declare is actually a <strong>reference</strong> that points to the array object in memory. This is true even for arrays of primitive types like <span class="inline-code">int[]</span>.</div></div>

<h3>Declaring an Array</h3>
<p>To declare an array variable, you specify the element type followed by square brackets. This does <strong>not</strong> create the array — it only declares a reference variable that <em>can</em> point to an array.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Declaring array variables (no array created yet)
int[] numbers;          // Preferred style in Java
String[] names;         // Array of String references
double scores[];        // Also valid, but less common (C-style)
boolean[] flags;        // Array of booleans</code></div></div>

<h3>Creating an Array</h3>
<p>To actually create the array in memory, you use the <span class="inline-code">new</span> keyword followed by the type and the desired size in square brackets. When created this way, all elements are initialized to their <strong>default values</strong>: <span class="inline-code">0</span> for numeric types, <span class="inline-code">false</span> for boolean, <span class="inline-code">\\u0000</span> for char, and <span class="inline-code">null</span> for reference types.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Creating arrays with the 'new' keyword
int[] numbers = new int[5];        // 5 elements, all initialized to 0
String[] names = new String[3];    // 3 elements, all initialized to null
double[] prices = new double[10];  // 10 elements, all initialized to 0.0
boolean[] flags = new boolean[4];  // 4 elements, all initialized to false

// You can also separate declaration and creation
int[] data;
data = new int[100];  // Array of 100 integers</code></div></div>

<h3>Initializing with Values</h3>
<p>Java provides a shorthand syntax to declare, create, and initialize an array all in one step using an <strong>array initializer</strong> (curly braces). The compiler automatically determines the array size from the number of values provided.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Array initializer syntax - declare, create, and fill in one step
int[] numbers = {10, 20, 30, 40, 50};       // Size is 5
String[] colors = {"Red", "Green", "Blue"};  // Size is 3
double[] temps = {98.6, 99.1, 97.8, 100.2}; // Size is 4
char[] vowels = {'a', 'e', 'i', 'o', 'u'};  // Size is 5

// NOTE: Array initializer can only be used at declaration time
// This will NOT compile:
// int[] nums;
// nums = {1, 2, 3};  // ERROR!

// But this works (anonymous array):
int[] nums;
nums = new int[]{1, 2, 3};  // OK - anonymous array creation</code></div></div>

<h3>Accessing Array Elements</h3>
<p>Array elements are accessed using their <strong>index</strong>, which starts at <strong>0</strong> (zero-based indexing). The first element is at index 0, the second at index 1, and the last element is at index <span class="inline-code">length - 1</span>. You use the array name followed by the index in square brackets to both <strong>read</strong> and <strong>write</strong> values.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>int[] scores = {85, 92, 78, 95, 88};

// Reading elements
System.out.println(scores[0]);  // 85 (first element)
System.out.println(scores[2]);  // 78 (third element)
System.out.println(scores[4]);  // 88 (last element)

// Writing/modifying elements
scores[1] = 97;  // Change second element from 92 to 97
scores[3] = 100; // Change fourth element from 95 to 100

// Using the .length property
System.out.println("Array size: " + scores.length);          // 5
System.out.println("Last element: " + scores[scores.length - 1]); // 88</code></div></div>

<h3>The .length Property</h3>
<p>Every array in Java has a built-in <span class="inline-code">length</span> property (not a method — no parentheses!) that returns the number of elements the array can hold. This is set at creation time and <strong>cannot be changed</strong>. Note that <span class="inline-code">length</span> gives the <em>capacity</em> of the array, not necessarily how many "meaningful" values you've stored.</p>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div>Don't confuse <span class="inline-code">array.length</span> (a property, no parentheses) with <span class="inline-code">string.length()</span> (a method, with parentheses). This is a common source of errors for beginners!</div></div>

<h3>ArrayIndexOutOfBoundsException</h3>
<p>If you try to access an index that is less than 0 or greater than or equal to the array's length, Java throws an <span class="inline-code">ArrayIndexOutOfBoundsException</span> at runtime. This is one of the most common runtime errors in Java programming.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>int[] arr = {10, 20, 30};

// Valid indices: 0, 1, 2
System.out.println(arr[0]);  // OK: 10
System.out.println(arr[2]);  // OK: 30

// Invalid indices - will throw ArrayIndexOutOfBoundsException
// System.out.println(arr[3]);   // ERROR: Index 3 out of bounds for length 3
// System.out.println(arr[-1]);  // ERROR: Negative index
// System.out.println(arr[100]); // ERROR: Way out of bounds

// Common mistake: using length as index
// System.out.println(arr[arr.length]); // ERROR! Should be arr[arr.length - 1]</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div>A simple trick to avoid off-by-one errors: the valid index range is always <span class="inline-code">0</span> to <span class="inline-code">array.length - 1</span> (inclusive). If your loop condition uses <span class="inline-code">&lt; array.length</span>, you're safe!</div></div>

<h3>Array in Memory</h3>
<p>Understanding how arrays are stored in memory is crucial. The array variable on the stack holds a <strong>reference</strong> (memory address) that points to the actual array object on the <strong>heap</strong>. The array object contains all elements stored contiguously. This diagram illustrates the relationship:</p>

<div class="diagram-container"><svg viewBox="0 0 750 380" xmlns="http://www.w3.org/2000/svg" style="max-width:750px">
  <!-- Title -->
  <text x="375" y="28" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">Array Memory Layout</text>

  <!-- Stack Section -->
  <rect x="30" y="55" width="200" height="180" rx="12" fill="#6366f1" opacity="0.1" stroke="#6366f1" stroke-width="2"/>
  <text x="130" y="78" text-anchor="middle" font-size="15" font-weight="bold" fill="#6366f1">STACK</text>

  <!-- Stack variable -->
  <rect x="50" y="100" width="160" height="50" rx="8" fill="#6366f1"/>
  <text x="130" y="120" text-anchor="middle" font-size="12" fill="white" font-weight="bold">int[] numbers</text>
  <text x="130" y="138" text-anchor="middle" font-size="11" fill="#e0e7ff">ref: 0x7A3F</text>

  <!-- Stack variable 2 -->
  <rect x="50" y="165" width="160" height="50" rx="8" fill="#8b5cf6"/>
  <text x="130" y="185" text-anchor="middle" font-size="12" fill="white" font-weight="bold">int i = 2</text>
  <text x="130" y="203" text-anchor="middle" font-size="11" fill="#e0e7ff">value: 2</text>

  <!-- Arrow from stack to heap -->
  <defs>
    <marker id="arrowMod5" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1"/>
    </marker>
  </defs>
  <line x1="210" y1="125" x2="330" y2="160" stroke="#6366f1" stroke-width="2.5" marker-end="url(#arrowMod5)" stroke-dasharray="8,4"/>
  <text x="270" y="130" text-anchor="middle" font-size="11" fill="#6366f1" font-weight="bold">points to</text>

  <!-- Heap Section -->
  <rect x="320" y="55" width="410" height="310" rx="12" fill="#10b981" opacity="0.08" stroke="#10b981" stroke-width="2"/>
  <text x="525" y="78" text-anchor="middle" font-size="15" font-weight="bold" fill="#10b981">HEAP</text>

  <!-- Array object header -->
  <rect x="340" y="95" width="370" height="40" rx="8" fill="#10b981"/>
  <text x="525" y="112" text-anchor="middle" font-size="12" fill="white" font-weight="bold">Array Object @ 0x7A3F  |  type: int[]  |  length: 5</text>

  <!-- Index labels -->
  <text x="395" y="160" text-anchor="middle" font-size="11" fill="#64748b" font-weight="bold">Index 0</text>
  <text x="469" y="160" text-anchor="middle" font-size="11" fill="#64748b" font-weight="bold">Index 1</text>
  <text x="543" y="160" text-anchor="middle" font-size="11" fill="#64748b" font-weight="bold">Index 2</text>
  <text x="617" y="160" text-anchor="middle" font-size="11" fill="#64748b" font-weight="bold">Index 3</text>
  <text x="691" y="160" text-anchor="middle" font-size="11" fill="#64748b" font-weight="bold">Index 4</text>

  <!-- Array cells -->
  <rect x="358" y="170" width="74" height="50" rx="6" fill="#06b6d4" stroke="#0891b2" stroke-width="1.5"/>
  <text x="395" y="200" text-anchor="middle" font-size="18" fill="white" font-weight="bold">10</text>

  <rect x="432" y="170" width="74" height="50" rx="6" fill="#06b6d4" stroke="#0891b2" stroke-width="1.5"/>
  <text x="469" y="200" text-anchor="middle" font-size="18" fill="white" font-weight="bold">20</text>

  <rect x="506" y="170" width="74" height="50" rx="6" fill="#f59e0b" stroke="#d97706" stroke-width="1.5"/>
  <text x="543" y="200" text-anchor="middle" font-size="18" fill="white" font-weight="bold">30</text>

  <rect x="580" y="170" width="74" height="50" rx="6" fill="#06b6d4" stroke="#0891b2" stroke-width="1.5"/>
  <text x="617" y="200" text-anchor="middle" font-size="18" fill="white" font-weight="bold">40</text>

  <rect x="654" y="170" width="74" height="50" rx="6" fill="#06b6d4" stroke="#0891b2" stroke-width="1.5"/>
  <text x="691" y="200" text-anchor="middle" font-size="18" fill="white" font-weight="bold">50</text>

  <!-- Highlight index 2 -->
  <rect x="506" y="170" width="74" height="50" rx="6" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <text x="543" y="245" text-anchor="middle" font-size="11" fill="#f59e0b" font-weight="bold">numbers[i] → 30</text>

  <!-- Memory addresses -->
  <text x="395" y="235" text-anchor="middle" font-size="9" fill="#94a3b8">0x7A40</text>
  <text x="469" y="235" text-anchor="middle" font-size="9" fill="#94a3b8">0x7A44</text>
  <text x="543" y="235" text-anchor="middle" font-size="9" fill="#94a3b8">0x7A48</text>
  <text x="617" y="235" text-anchor="middle" font-size="9" fill="#94a3b8">0x7A4C</text>
  <text x="691" y="235" text-anchor="middle" font-size="9" fill="#94a3b8">0x7A50</text>

  <!-- Contiguous memory note -->
  <line x1="395" y1="260" x2="691" y2="260" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="543" y="278" text-anchor="middle" font-size="11" fill="#8b5cf6">← Contiguous memory (each int = 4 bytes) →</text>

  <!-- Formula -->
  <rect x="360" y="295" width="350" height="55" rx="8" fill="#8b5cf6" opacity="0.15" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="535" y="315" text-anchor="middle" font-size="12" fill="#6d28d9" font-weight="bold">Address Formula:</text>
  <text x="535" y="338" text-anchor="middle" font-size="12" fill="#6d28d9">element[i] = baseAddress + (i × elementSize)</text>
</svg><div class="diagram-caption">Array memory layout: the reference variable on the stack points to the array object on the heap, where elements are stored contiguously</div></div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class ArrayBasics {
    public static void main(String[] args) {
        // Create and initialize an array
        int[] numbers = {10, 20, 30, 40, 50};

        // Print all elements with their indices
        System.out.println("=== Array Contents ===");
        for (int i = 0; i < numbers.length; i++) {
            System.out.println("numbers[" + i + "] = " + numbers[i]);
        }

        // Modify an element
        numbers[2] = 99;
        System.out.println("\\nAfter modifying index 2:");
        System.out.println("numbers[2] = " + numbers[2]);  // 99

        // Array size is fixed
        System.out.println("\\nArray length: " + numbers.length);  // 5

        // Default values demonstration
        int[] defaults = new int[4];
        System.out.println("\\n=== Default Values ===");
        for (int i = 0; i < defaults.length; i++) {
            System.out.println("defaults[" + i + "] = " + defaults[i]);  // All 0
        }
    }
}
// Output:
// === Array Contents ===
// numbers[0] = 10
// numbers[1] = 20
// numbers[2] = 30
// numbers[3] = 40
// numbers[4] = 50
//
// After modifying index 2:
// numbers[2] = 99
//
// Array length: 5
//
// === Default Values ===
// defaults[0] = 0
// defaults[1] = 0
// defaults[2] = 0
// defaults[3] = 0</code></div></div>`
            },
            {
                title: "Array Operations",
                content: `<p>Once you've created an array, you'll need to perform various operations on it — from simple traversal to complex sorting and searching algorithms. Mastering these operations is essential for any Java programmer, as they form the building blocks for solving real-world programming problems. Let's explore the most important array operations in detail.</p>

<h3>Array Traversal</h3>
<p>Traversal means visiting each element of the array, typically to read, display, or process the values. Java provides two primary ways to traverse an array: the traditional <span class="inline-code">for</span> loop and the enhanced <span class="inline-code">for-each</span> loop.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>int[] numbers = {15, 28, 33, 47, 52, 69, 71};

// Method 1: Traditional for loop (gives you the index)
System.out.println("=== Using for loop ===");
for (int i = 0; i < numbers.length; i++) {
    System.out.println("Index " + i + ": " + numbers[i]);
}

// Method 2: Enhanced for-each loop (cleaner, but no index)
System.out.println("\\n=== Using for-each loop ===");
for (int num : numbers) {
    System.out.println("Value: " + num);
}

// Method 3: Reverse traversal
System.out.println("\\n=== Reverse Traversal ===");
for (int i = numbers.length - 1; i >= 0; i--) {
    System.out.println("Index " + i + ": " + numbers[i]);
}
// Output:
// === Using for loop ===
// Index 0: 15
// Index 1: 28
// Index 2: 33
// Index 3: 47
// Index 4: 52
// Index 5: 69
// Index 6: 71
//
// === Using for-each loop ===
// Value: 15
// Value: 28
// Value: 33
// Value: 47
// Value: 52
// Value: 69
// Value: 71
//
// === Reverse Traversal ===
// Index 6: 71
// Index 5: 69
// Index 4: 52
// Index 3: 47
// Index 2: 33
// Index 1: 28
// Index 0: 15</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div>Use the <strong>traditional for loop</strong> when you need the index (for modifications, comparing neighbors, etc.). Use the <strong>for-each loop</strong> when you only need to read values — it's cleaner and less error-prone.</div></div>

<h3>Finding Minimum and Maximum</h3>
<p>A very common operation is finding the smallest or largest value in an array. The strategy is simple: assume the first element is the min/max, then compare it against every other element, updating when you find a smaller/larger value.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class MinMaxFinder {
    public static void main(String[] args) {
        int[] temperatures = {72, 85, 63, 91, 58, 77, 69};

        // Finding minimum
        int min = temperatures[0];
        int minIndex = 0;
        for (int i = 1; i < temperatures.length; i++) {
            if (temperatures[i] < min) {
                min = temperatures[i];
                minIndex = i;
            }
        }

        // Finding maximum
        int max = temperatures[0];
        int maxIndex = 0;
        for (int i = 1; i < temperatures.length; i++) {
            if (temperatures[i] > max) {
                max = temperatures[i];
                maxIndex = i;
            }
        }

        System.out.println("Temperatures: " + java.util.Arrays.toString(temperatures));
        System.out.println("Minimum: " + min + " at index " + minIndex);
        System.out.println("Maximum: " + max + " at index " + maxIndex);
    }
}
// Output:
// Temperatures: [72, 85, 63, 91, 58, 77, 69]
// Minimum: 58 at index 4
// Maximum: 91 at index 3</code></div></div>

<h3>Sum and Average</h3>
<p>Calculating the sum and average of array elements is another fundamental operation. Be careful with data types — use <span class="inline-code">double</span> for the average to avoid integer division truncation.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class SumAverage {
    public static void main(String[] args) {
        int[] scores = {85, 92, 78, 95, 88, 76, 90};

        // Calculate sum
        int sum = 0;
        for (int score : scores) {
            sum += score;
        }

        // Calculate average (cast to double for precision)
        double average = (double) sum / scores.length;

        System.out.println("Scores: " + java.util.Arrays.toString(scores));
        System.out.println("Sum: " + sum);
        System.out.printf("Average: %.2f%n", average);
        System.out.println("Number of scores: " + scores.length);
    }
}
// Output:
// Scores: [85, 92, 78, 95, 88, 76, 90]
// Sum: 604
// Average: 86.29
// Number of scores: 7</code></div></div>

<h3>Linear Search</h3>
<p>Linear search (or sequential search) checks every element in the array one by one until it finds the target value or reaches the end. It works on <strong>any array</strong> — sorted or unsorted. The time complexity is <strong>O(n)</strong> in the worst case.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class LinearSearch {
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;  // Found! Return the index
            }
        }
        return -1;  // Not found
    }

    public static void main(String[] args) {
        int[] data = {45, 12, 78, 33, 90, 56, 23};

        int target1 = 33;
        int result1 = linearSearch(data, target1);
        System.out.println("Search for " + target1 + ": " +
            (result1 != -1 ? "Found at index " + result1 : "Not found"));

        int target2 = 99;
        int result2 = linearSearch(data, target2);
        System.out.println("Search for " + target2 + ": " +
            (result2 != -1 ? "Found at index " + result2 : "Not found"));
    }
}
// Output:
// Search for 33: Found at index 3
// Search for 99: Not found</code></div></div>

<h3>Binary Search</h3>
<p>Binary search is a much faster algorithm but requires the array to be <strong>sorted</strong> first. It repeatedly divides the search space in half, achieving <strong>O(log n)</strong> time complexity. For large arrays, this is dramatically faster than linear search.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class BinarySearch {
    public static int binarySearch(int[] arr, int target) {
        int low = 0;
        int high = arr.length - 1;

        while (low <= high) {
            int mid = low + (high - low) / 2;  // Avoid overflow

            if (arr[mid] == target) {
                return mid;       // Found!
            } else if (arr[mid] < target) {
                low = mid + 1;    // Target is in the right half
            } else {
                high = mid - 1;   // Target is in the left half
            }
        }
        return -1;  // Not found
    }

    public static void main(String[] args) {
        // Array MUST be sorted for binary search
        int[] sorted = {11, 22, 33, 44, 55, 66, 77, 88, 99};

        System.out.println("Array: " + java.util.Arrays.toString(sorted));
        System.out.println("Search for 55: index " + binarySearch(sorted, 55));
        System.out.println("Search for 11: index " + binarySearch(sorted, 11));
        System.out.println("Search for 99: index " + binarySearch(sorted, 99));
        System.out.println("Search for 50: index " + binarySearch(sorted, 50));
    }
}
// Output:
// Array: [11, 22, 33, 44, 55, 66, 77, 88, 99]
// Search for 55: index 4
// Search for 11: index 0
// Search for 99: index 8
// Search for 50: index -1</code></div></div>

<h3>Bubble Sort</h3>
<p>Bubble Sort is one of the simplest sorting algorithms. It works by repeatedly stepping through the array, comparing adjacent elements, and swapping them if they are in the wrong order. After each complete pass, the largest unsorted element "bubbles up" to its correct position at the end. The algorithm has <strong>O(n²)</strong> time complexity, making it inefficient for large datasets, but it's excellent for learning.</p>

<div class="diagram-container"><svg viewBox="0 0 700 340" xmlns="http://www.w3.org/2000/svg" style="max-width:700px">
  <text x="350" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">Bubble Sort — Pass 1 Visualization</text>
  <text x="350" y="45" text-anchor="middle" font-size="12" fill="#64748b">Array: [5, 3, 8, 1, 2] — comparing adjacent pairs, swapping if needed</text>

  <!-- Pass 1, Step 1: Compare 5,3 -->
  <text x="20" y="80" font-size="11" fill="#6366f1" font-weight="bold">Step 1:</text>
  <rect x="80" y="65" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="100" y="85" text-anchor="middle" font-size="13" fill="white" font-weight="bold">5</text>
  <rect x="125" y="65" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="145" y="85" text-anchor="middle" font-size="13" fill="white" font-weight="bold">3</text>
  <rect x="170" y="65" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="190" y="85" text-anchor="middle" font-size="13" fill="white">8</text>
  <rect x="215" y="65" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="235" y="85" text-anchor="middle" font-size="13" fill="white">1</text>
  <rect x="260" y="65" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="280" y="85" text-anchor="middle" font-size="13" fill="white">2</text>
  <text x="320" y="83" font-size="11" fill="#ef4444" font-weight="bold">5 > 3 → Swap!</text>
  <text x="470" y="83" font-size="11" fill="#10b981">→ [3, 5, 8, 1, 2]</text>

  <!-- Pass 1, Step 2: Compare 5,8 -->
  <text x="20" y="125" font-size="11" fill="#6366f1" font-weight="bold">Step 2:</text>
  <rect x="80" y="110" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="100" y="130" text-anchor="middle" font-size="13" fill="white">3</text>
  <rect x="125" y="110" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="145" y="130" text-anchor="middle" font-size="13" fill="white" font-weight="bold">5</text>
  <rect x="170" y="110" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="190" y="130" text-anchor="middle" font-size="13" fill="white" font-weight="bold">8</text>
  <rect x="215" y="110" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="235" y="130" text-anchor="middle" font-size="13" fill="white">1</text>
  <rect x="260" y="110" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="280" y="130" text-anchor="middle" font-size="13" fill="white">2</text>
  <text x="320" y="128" font-size="11" fill="#10b981" font-weight="bold">5 < 8 → No swap</text>
  <text x="470" y="128" font-size="11" fill="#10b981">→ [3, 5, 8, 1, 2]</text>

  <!-- Pass 1, Step 3: Compare 8,1 -->
  <text x="20" y="170" font-size="11" fill="#6366f1" font-weight="bold">Step 3:</text>
  <rect x="80" y="155" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="100" y="175" text-anchor="middle" font-size="13" fill="white">3</text>
  <rect x="125" y="155" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="145" y="175" text-anchor="middle" font-size="13" fill="white">5</text>
  <rect x="170" y="155" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="190" y="175" text-anchor="middle" font-size="13" fill="white" font-weight="bold">8</text>
  <rect x="215" y="155" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="235" y="175" text-anchor="middle" font-size="13" fill="white" font-weight="bold">1</text>
  <rect x="260" y="155" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="280" y="175" text-anchor="middle" font-size="13" fill="white">2</text>
  <text x="320" y="173" font-size="11" fill="#ef4444" font-weight="bold">8 > 1 → Swap!</text>
  <text x="470" y="173" font-size="11" fill="#10b981">→ [3, 5, 1, 8, 2]</text>

  <!-- Pass 1, Step 4: Compare 8,2 -->
  <text x="20" y="215" font-size="11" fill="#6366f1" font-weight="bold">Step 4:</text>
  <rect x="80" y="200" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="100" y="220" text-anchor="middle" font-size="13" fill="white">3</text>
  <rect x="125" y="200" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="145" y="220" text-anchor="middle" font-size="13" fill="white">5</text>
  <rect x="170" y="200" width="40" height="30" rx="5" fill="#06b6d4"/>
  <text x="190" y="220" text-anchor="middle" font-size="13" fill="white">1</text>
  <rect x="215" y="200" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="235" y="220" text-anchor="middle" font-size="13" fill="white" font-weight="bold">8</text>
  <rect x="260" y="200" width="40" height="30" rx="5" fill="#f59e0b" stroke="#d97706"/>
  <text x="280" y="220" text-anchor="middle" font-size="13" fill="white" font-weight="bold">2</text>
  <text x="320" y="218" font-size="11" fill="#ef4444" font-weight="bold">8 > 2 → Swap!</text>
  <text x="470" y="218" font-size="11" fill="#10b981">→ [3, 5, 1, 2, 8]</text>

  <!-- Result -->
  <rect x="80" y="260" width="600" height="55" rx="10" fill="#10b981" opacity="0.12" stroke="#10b981" stroke-width="1.5"/>
  <text x="380" y="282" text-anchor="middle" font-size="13" fill="#065f46" font-weight="bold">After Pass 1: [3, 5, 1, 2, 8]  —  8 is now in its correct position (bubbled up!)</text>
  <text x="380" y="302" text-anchor="middle" font-size="11" fill="#065f46">Remaining passes will sort [3, 5, 1, 2] until the entire array is sorted.</text>
</svg><div class="diagram-caption">Bubble Sort visualization: each pass moves the largest unsorted element to its correct position</div></div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        boolean swapped;

        for (int i = 0; i < n - 1; i++) {
            swapped = false;

            // Last i elements are already sorted
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Swap arr[j] and arr[j+1]
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }

            // Optimization: if no swaps occurred, array is sorted
            if (!swapped) {
                System.out.println("Array sorted early at pass " + (i + 1));
                break;
            }

            System.out.println("Pass " + (i + 1) + ": " +
                java.util.Arrays.toString(arr));
        }
    }

    public static void main(String[] args) {
        int[] data = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("Before: " + java.util.Arrays.toString(data));

        bubbleSort(data);

        System.out.println("After:  " + java.util.Arrays.toString(data));
    }
}
// Output:
// Before: [64, 34, 25, 12, 22, 11, 90]
// Pass 1: [34, 25, 12, 22, 11, 64, 90]
// Pass 2: [25, 12, 22, 11, 34, 64, 90]
// Pass 3: [12, 22, 11, 25, 34, 64, 90]
// Pass 4: [12, 11, 22, 25, 34, 64, 90]
// Pass 5: [11, 12, 22, 25, 34, 64, 90]
// Array sorted early at pass 6
// After:  [11, 12, 22, 25, 34, 64, 90]</code></div></div>

<h3>Arrays Utility Class</h3>
<p>Java's <span class="inline-code">java.util.Arrays</span> class provides many useful static methods for working with arrays. These are highly optimized and should be preferred over manual implementations in production code.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.Arrays;

public class ArraysUtility {
    public static void main(String[] args) {
        int[] original = {45, 12, 78, 33, 90, 56};

        // 1. Arrays.toString() - Convert array to readable string
        System.out.println("Original: " + Arrays.toString(original));
        // Output: Original: [45, 12, 78, 33, 90, 56]

        // 2. Arrays.sort() - Sort the array (modifies in-place)
        int[] sorted = Arrays.copyOf(original, original.length);
        Arrays.sort(sorted);
        System.out.println("Sorted: " + Arrays.toString(sorted));
        // Output: Sorted: [12, 33, 45, 56, 78, 90]

        // Sort a portion of the array (fromIndex inclusive, toIndex exclusive)
        int[] partial = {50, 10, 40, 20, 30};
        Arrays.sort(partial, 1, 4);  // Sort indices 1 to 3
        System.out.println("Partial sort: " + Arrays.toString(partial));
        // Output: Partial sort: [50, 10, 20, 40, 30]

        // 3. Arrays.copyOf() - Create a copy with specified length
        int[] copy = Arrays.copyOf(original, original.length);
        System.out.println("Copy: " + Arrays.toString(copy));
        // Output: Copy: [45, 12, 78, 33, 90, 56]

        int[] extended = Arrays.copyOf(original, 8);  // Pad with zeros
        System.out.println("Extended: " + Arrays.toString(extended));
        // Output: Extended: [45, 12, 78, 33, 90, 56, 0, 0]

        int[] truncated = Arrays.copyOf(original, 3);
        System.out.println("Truncated: " + Arrays.toString(truncated));
        // Output: Truncated: [45, 12, 78]

        // 4. Arrays.fill() - Fill array with a value
        int[] filled = new int[5];
        Arrays.fill(filled, 42);
        System.out.println("Filled: " + Arrays.toString(filled));
        // Output: Filled: [42, 42, 42, 42, 42]

        // Fill a range
        Arrays.fill(filled, 1, 4, 99);
        System.out.println("Range fill: " + Arrays.toString(filled));
        // Output: Range fill: [42, 99, 99, 99, 42]

        // 5. Arrays.equals() - Compare two arrays element-by-element
        int[] a = {1, 2, 3};
        int[] b = {1, 2, 3};
        int[] c = {1, 2, 4};
        System.out.println("a equals b? " + Arrays.equals(a, b));  // true
        System.out.println("a equals c? " + Arrays.equals(a, c));  // false
        System.out.println("a == b? " + (a == b));  // false (different objects!)

        // 6. Arrays.binarySearch() - Search in sorted array
        int[] search = {10, 20, 30, 40, 50, 60};
        System.out.println("Search 30: index " + Arrays.binarySearch(search, 30));  // 2
        System.out.println("Search 35: index " + Arrays.binarySearch(search, 35));  // negative
    }
}</code></div></div>

<table class="comparison-table">
<thead>
<tr><th>Method</th><th>Purpose</th><th>Returns</th><th>Notes</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">Arrays.sort(arr)</span></td><td>Sort entire array</td><td>void</td><td>Modifies array in-place, uses dual-pivot Quicksort</td></tr>
<tr><td><span class="inline-code">Arrays.sort(arr, from, to)</span></td><td>Sort a range</td><td>void</td><td>fromIndex inclusive, toIndex exclusive</td></tr>
<tr><td><span class="inline-code">Arrays.toString(arr)</span></td><td>Readable string</td><td>String</td><td>Returns "[el1, el2, ...]"</td></tr>
<tr><td><span class="inline-code">Arrays.copyOf(arr, len)</span></td><td>Copy array</td><td>new array</td><td>Pads with defaults if len > arr.length</td></tr>
<tr><td><span class="inline-code">Arrays.copyOfRange(arr, from, to)</span></td><td>Copy a range</td><td>new array</td><td>fromIndex inclusive, toIndex exclusive</td></tr>
<tr><td><span class="inline-code">Arrays.fill(arr, val)</span></td><td>Fill with value</td><td>void</td><td>Sets all elements to val</td></tr>
<tr><td><span class="inline-code">Arrays.equals(a, b)</span></td><td>Compare arrays</td><td>boolean</td><td>Element-by-element comparison</td></tr>
<tr><td><span class="inline-code">Arrays.binarySearch(arr, key)</span></td><td>Binary search</td><td>int</td><td>Array must be sorted first!</td></tr>
</tbody>
</table>`
            },
            {
                title: "2D Arrays",
                content: `<p>A <strong>two-dimensional (2D) array</strong> in Java is essentially an <strong>array of arrays</strong>. Think of it as a table or <strong>matrix</strong> with rows and columns. Each element is identified by two indices: the <strong>row index</strong> and the <strong>column index</strong>. 2D arrays are incredibly useful for representing grids, game boards, matrices, spreadsheet data, and many other tabular data structures.</p>

<p>In memory, a 2D array in Java is not one flat block — it's actually a <strong>top-level array</strong> where each element is a <strong>reference to another array</strong> (a row). This means each row can technically have a different length, creating what we call a <strong>jagged array</strong>.</p>

<h3>Declaration and Creation</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Declare and create a 3x4 matrix (3 rows, 4 columns)
int[][] matrix = new int[3][4];  // All elements initialized to 0

// matrix.length     → 3  (number of rows)
// matrix[0].length  → 4  (number of columns in row 0)

// Declare, create, and initialize with values
int[][] grid = {
    {1, 2, 3, 4},     // Row 0
    {5, 6, 7, 8},     // Row 1
    {9, 10, 11, 12}   // Row 2
};

// Accessing elements: grid[row][column]
System.out.println(grid[0][0]);   // 1  (first element)
System.out.println(grid[1][2]);   // 7  (row 1, column 2)
System.out.println(grid[2][3]);   // 12 (last element)

// Modifying elements
grid[1][1] = 99;  // Change row 1, column 1 from 6 to 99</code></div></div>

<div class="diagram-container"><svg viewBox="0 0 680 350" xmlns="http://www.w3.org/2000/svg" style="max-width:680px">
  <text x="340" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">2D Array as a Grid (3×4 Matrix)</text>

  <!-- Column headers -->
  <text x="255" y="60" text-anchor="middle" font-size="12" fill="#6366f1" font-weight="bold">Col 0</text>
  <text x="335" y="60" text-anchor="middle" font-size="12" fill="#6366f1" font-weight="bold">Col 1</text>
  <text x="415" y="60" text-anchor="middle" font-size="12" fill="#6366f1" font-weight="bold">Col 2</text>
  <text x="495" y="60" text-anchor="middle" font-size="12" fill="#6366f1" font-weight="bold">Col 3</text>

  <!-- Row 0 -->
  <text x="180" y="97" text-anchor="middle" font-size="12" fill="#8b5cf6" font-weight="bold">Row 0</text>
  <rect x="215" y="73" width="80" height="40" rx="6" fill="#6366f1"/>
  <text x="255" y="98" text-anchor="middle" font-size="16" fill="white" font-weight="bold">1</text>
  <rect x="295" y="73" width="80" height="40" rx="6" fill="#6366f1"/>
  <text x="335" y="98" text-anchor="middle" font-size="16" fill="white" font-weight="bold">2</text>
  <rect x="375" y="73" width="80" height="40" rx="6" fill="#6366f1"/>
  <text x="415" y="98" text-anchor="middle" font-size="16" fill="white" font-weight="bold">3</text>
  <rect x="455" y="73" width="80" height="40" rx="6" fill="#6366f1"/>
  <text x="495" y="98" text-anchor="middle" font-size="16" fill="white" font-weight="bold">4</text>

  <!-- Row 1 -->
  <text x="180" y="147" text-anchor="middle" font-size="12" fill="#8b5cf6" font-weight="bold">Row 1</text>
  <rect x="215" y="123" width="80" height="40" rx="6" fill="#8b5cf6"/>
  <text x="255" y="148" text-anchor="middle" font-size="16" fill="white" font-weight="bold">5</text>
  <rect x="295" y="123" width="80" height="40" rx="6" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <text x="335" y="148" text-anchor="middle" font-size="16" fill="white" font-weight="bold">6</text>
  <rect x="375" y="123" width="80" height="40" rx="6" fill="#8b5cf6"/>
  <text x="415" y="148" text-anchor="middle" font-size="16" fill="white" font-weight="bold">7</text>
  <rect x="455" y="123" width="80" height="40" rx="6" fill="#8b5cf6"/>
  <text x="495" y="148" text-anchor="middle" font-size="16" fill="white" font-weight="bold">8</text>

  <!-- Row 2 -->
  <text x="180" y="197" text-anchor="middle" font-size="12" fill="#8b5cf6" font-weight="bold">Row 2</text>
  <rect x="215" y="173" width="80" height="40" rx="6" fill="#10b981"/>
  <text x="255" y="198" text-anchor="middle" font-size="16" fill="white" font-weight="bold">9</text>
  <rect x="295" y="173" width="80" height="40" rx="6" fill="#10b981"/>
  <text x="335" y="198" text-anchor="middle" font-size="16" fill="white" font-weight="bold">10</text>
  <rect x="375" y="173" width="80" height="40" rx="6" fill="#10b981"/>
  <text x="415" y="198" text-anchor="middle" font-size="16" fill="white" font-weight="bold">11</text>
  <rect x="455" y="173" width="80" height="40" rx="6" fill="#10b981"/>
  <text x="495" y="198" text-anchor="middle" font-size="16" fill="white" font-weight="bold">12</text>

  <!-- Highlight grid[1][1] -->
  <line x1="335" y1="167" x2="335" y2="238" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="335" y="255" text-anchor="middle" font-size="12" fill="#f59e0b" font-weight="bold">grid[1][1] = 6</text>

  <!-- Index notation -->
  <rect x="140" y="275" width="400" height="55" rx="8" fill="#06b6d4" opacity="0.1" stroke="#06b6d4" stroke-width="1.5"/>
  <text x="340" y="297" text-anchor="middle" font-size="12" fill="#0e7490" font-weight="bold">Access Pattern: array[rowIndex][columnIndex]</text>
  <text x="340" y="318" text-anchor="middle" font-size="11" fill="#0e7490">Rows: 0 to matrix.length-1  |  Cols: 0 to matrix[row].length-1</text>
</svg><div class="diagram-caption">2D array visualized as a grid with row and column indices</div></div>

<h3>Jagged Arrays</h3>
<p>Since a 2D array in Java is actually an array of array references, each row can have a <strong>different number of columns</strong>. This is called a <strong>jagged array</strong> (or ragged array).</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Creating a jagged array
int[][] jagged = new int[3][];  // 3 rows, columns not specified yet

jagged[0] = new int[]{1, 2};           // Row 0 has 2 columns
jagged[1] = new int[]{3, 4, 5, 6};     // Row 1 has 4 columns
jagged[2] = new int[]{7, 8, 9};        // Row 2 has 3 columns

// Each row has a different length
System.out.println("Row 0 length: " + jagged[0].length);  // 2
System.out.println("Row 1 length: " + jagged[1].length);  // 4
System.out.println("Row 2 length: " + jagged[2].length);  // 3

// Traversing a jagged array
for (int i = 0; i < jagged.length; i++) {
    for (int j = 0; j < jagged[i].length; j++) {
        System.out.print(jagged[i][j] + " ");
    }
    System.out.println();
}
// Output:
// 1 2
// 3 4 5 6
// 7 8 9</code></div></div>

<h3>Traversing a 2D Array</h3>
<p>Traversing a 2D array requires <strong>nested loops</strong> — the outer loop iterates through rows, and the inner loop iterates through columns within each row.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class TwoDArrayTraversal {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        // Method 1: Nested for loops (gives row and column indices)
        System.out.println("=== Using nested for loops ===");
        for (int i = 0; i < matrix.length; i++) {
            for (int j = 0; j < matrix[i].length; j++) {
                System.out.printf("%4d", matrix[i][j]);
            }
            System.out.println();
        }

        // Method 2: Nested for-each loops
        System.out.println("\\n=== Using nested for-each loops ===");
        for (int[] row : matrix) {
            for (int value : row) {
                System.out.printf("%4d", value);
            }
            System.out.println();
        }

        // Calculate sum of all elements
        int sum = 0;
        for (int[] row : matrix) {
            for (int value : row) {
                sum += value;
            }
        }
        System.out.println("\\nSum of all elements: " + sum);

        // Print using Arrays.deepToString
        System.out.println("Matrix: " + java.util.Arrays.deepToString(matrix));
    }
}
// Output:
// === Using nested for loops ===
//    1   2   3
//    4   5   6
//    7   8   9
//
// === Using nested for-each loops ===
//    1   2   3
//    4   5   6
//    7   8   9
//
// Sum of all elements: 45
// Matrix: [[1, 2, 3], [4, 5, 6], [7, 8, 9]]</code></div></div>

<h3>Practical Example: Matrix Operations</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class MatrixOps {
    public static void main(String[] args) {
        int[][] matA = {{1, 2, 3}, {4, 5, 6}};
        int[][] matB = {{7, 8, 9}, {10, 11, 12}};

        // Matrix Addition
        int rows = matA.length;
        int cols = matA[0].length;
        int[][] result = new int[rows][cols];

        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                result[i][j] = matA[i][j] + matB[i][j];
            }
        }

        System.out.println("Matrix A + B:");
        for (int[] row : result) {
            System.out.println(java.util.Arrays.toString(row));
        }

        // Find the maximum element and its position
        int max = matA[0][0];
        int maxRow = 0, maxCol = 0;
        for (int i = 0; i < matA.length; i++) {
            for (int j = 0; j < matA[i].length; j++) {
                if (matA[i][j] > max) {
                    max = matA[i][j];
                    maxRow = i;
                    maxCol = j;
                }
            }
        }
        System.out.println("\\nMax in A: " + max + " at [" + maxRow + "][" + maxCol + "]");
    }
}
// Output:
// Matrix A + B:
// [8, 10, 12]
// [14, 16, 18]
//
// Max in A: 6 at [1][2]</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div>For 2D arrays, use <span class="inline-code">Arrays.deepToString()</span> instead of <span class="inline-code">Arrays.toString()</span> to get a readable representation. Also use <span class="inline-code">Arrays.deepEquals()</span> instead of <span class="inline-code">Arrays.equals()</span> for deep comparison.</div></div>`
            },
            {
                title: "String Class",
                content: `<p>The <span class="inline-code">String</span> class in Java is one of the most important and frequently used classes. A String represents an <strong>immutable sequence of characters</strong>. Once a String object is created, its content <strong>cannot be changed</strong> — any operation that appears to modify a String actually creates a <strong>new String object</strong>. This immutability is a deliberate design decision with several important benefits.</p>

<h3>Why Are Strings Immutable?</h3>
<p>Java's designers made Strings immutable for several compelling reasons:</p>

<table class="comparison-table">
<thead>
<tr><th>Reason</th><th>Explanation</th></tr>
</thead>
<tbody>
<tr><td><strong>Security</strong></td><td>Strings are used for network connections, file paths, database URLs, and class loading. If they were mutable, malicious code could change a validated string after security checks.</td></tr>
<tr><td><strong>Thread Safety</strong></td><td>Immutable objects are inherently thread-safe — multiple threads can share the same String without synchronization, eliminating a whole class of concurrency bugs.</td></tr>
<tr><td><strong>String Pool / Caching</strong></td><td>Because Strings can't change, Java can safely cache and reuse them in a special memory area called the String Pool, saving significant memory.</td></tr>
<tr><td><strong>Hash Code Caching</strong></td><td>String's hash code can be computed once and cached, improving performance when Strings are used as HashMap keys or in HashSets.</td></tr>
<tr><td><strong>Class Loading</strong></td><td>Java uses Strings for class names during class loading. Immutability prevents tampering with class names, ensuring the correct class is loaded.</td></tr>
</tbody>
</table>

<h3>Creating Strings</h3>
<p>There are two primary ways to create String objects in Java, and they behave differently in memory:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Method 1: String literal (stored in String Pool)
String s1 = "Hello";
String s2 = "Hello";  // Reuses the SAME object from the pool!

// Method 2: Using 'new' keyword (always creates new object on heap)
String s3 = new String("Hello");  // NEW object, even if "Hello" is in pool

// Comparing references vs values
System.out.println(s1 == s2);       // true  (same object in pool)
System.out.println(s1 == s3);       // false (different objects!)
System.out.println(s1.equals(s3));  // true  (same content)

// The intern() method - moves a String to the pool
String s4 = s3.intern();
System.out.println(s1 == s4);       // true  (s4 now references pool object)</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Critical Rule:</strong> Always use <span class="inline-code">.equals()</span> to compare String <em>values</em>. The <span class="inline-code">==</span> operator compares <em>references</em> (memory addresses), not content. Using <span class="inline-code">==</span> to compare Strings is one of the most common bugs in Java!</div></div>

<h3>String Pool in Memory</h3>
<p>The <strong>String Pool</strong> (also called the String Intern Pool) is a special area within the heap memory where Java stores unique String literals. When you create a String using a literal (e.g., <span class="inline-code">"Hello"</span>), Java first checks the pool. If an identical String already exists, it returns a reference to the existing one instead of creating a new object. This saves memory when the same String value is used repeatedly throughout a program.</p>

<div class="diagram-container"><svg viewBox="0 0 780 460" xmlns="http://www.w3.org/2000/svg" style="max-width:780px">
  <text x="390" y="25" text-anchor="middle" font-size="17" font-weight="bold" fill="#1e293b">String Pool & Heap Memory</text>

  <defs>
    <marker id="arrowStr" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1"/>
    </marker>
    <marker id="arrowStrGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#10b981"/>
    </marker>
    <marker id="arrowStrOrange" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b"/>
    </marker>
  </defs>

  <!-- Stack Section -->
  <rect x="25" y="50" width="210" height="280" rx="12" fill="#6366f1" opacity="0.1" stroke="#6366f1" stroke-width="2"/>
  <text x="130" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#6366f1">STACK</text>

  <!-- Stack variables -->
  <rect x="45" y="90" width="170" height="42" rx="8" fill="#6366f1"/>
  <text x="130" y="108" text-anchor="middle" font-size="12" fill="white" font-weight="bold">String s1 = "Hello"</text>
  <text x="130" y="125" text-anchor="middle" font-size="10" fill="#c7d2fe">ref → pool</text>

  <rect x="45" y="145" width="170" height="42" rx="8" fill="#6366f1"/>
  <text x="130" y="163" text-anchor="middle" font-size="12" fill="white" font-weight="bold">String s2 = "Hello"</text>
  <text x="130" y="180" text-anchor="middle" font-size="10" fill="#c7d2fe">ref → pool (same!)</text>

  <rect x="45" y="200" width="170" height="42" rx="8" fill="#f59e0b"/>
  <text x="130" y="218" text-anchor="middle" font-size="12" fill="white" font-weight="bold">String s3 = new String</text>
  <text x="130" y="235" text-anchor="middle" font-size="10" fill="#fef3c7">ref → heap object</text>

  <rect x="45" y="255" width="170" height="42" rx="8" fill="#10b981"/>
  <text x="130" y="273" text-anchor="middle" font-size="12" fill="white" font-weight="bold">String s4 = "World"</text>
  <text x="130" y="290" text-anchor="middle" font-size="10" fill="#d1fae5">ref → pool</text>

  <!-- Heap Section -->
  <rect x="290" y="50" width="470" height="395" rx="12" fill="#10b981" opacity="0.06" stroke="#10b981" stroke-width="2"/>
  <text x="525" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#10b981">HEAP MEMORY</text>

  <!-- String Pool area inside heap -->
  <rect x="310" y="90" width="250" height="240" rx="10" fill="#8b5cf6" opacity="0.1" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="6,3"/>
  <text x="435" y="115" text-anchor="middle" font-size="13" font-weight="bold" fill="#7c3aed">String Pool</text>

  <!-- Pool objects -->
  <rect x="335" y="130" width="200" height="50" rx="8" fill="#6366f1"/>
  <text x="435" y="150" text-anchor="middle" font-size="14" fill="white" font-weight="bold">"Hello"</text>
  <text x="435" y="170" text-anchor="middle" font-size="10" fill="#c7d2fe">@ 0xA100</text>

  <rect x="335" y="200" width="200" height="50" rx="8" fill="#10b981"/>
  <text x="435" y="220" text-anchor="middle" font-size="14" fill="white" font-weight="bold">"World"</text>
  <text x="435" y="240" text-anchor="middle" font-size="10" fill="#d1fae5">@ 0xA200</text>

  <rect x="335" y="270" width="200" height="40" rx="8" fill="#64748b" opacity="0.5"/>
  <text x="435" y="295" text-anchor="middle" font-size="11" fill="white">... other literals ...</text>

  <!-- Regular heap object -->
  <rect x="590" y="130" width="150" height="75" rx="8" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <text x="665" y="148" text-anchor="middle" font-size="10" fill="white" font-weight="bold">Heap Object</text>
  <text x="665" y="170" text-anchor="middle" font-size="14" fill="white" font-weight="bold">"Hello"</text>
  <text x="665" y="193" text-anchor="middle" font-size="10" fill="#fef3c7">@ 0xB500 (separate!)</text>

  <!-- Arrows from stack to heap -->
  <!-- s1 → pool "Hello" -->
  <line x1="215" y1="111" x2="330" y2="150" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowStr)"/>
  <!-- s2 → pool "Hello" (same target) -->
  <line x1="215" y1="166" x2="330" y2="155" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowStr)"/>
  <!-- s3 → heap object -->
  <line x1="215" y1="221" x2="585" y2="168" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowStrOrange)"/>
  <!-- s4 → pool "World" -->
  <line x1="215" y1="276" x2="330" y2="225" stroke="#10b981" stroke-width="2" marker-end="url(#arrowStrGreen)"/>

  <!-- Annotations -->
  <rect x="310" y="350" width="430" height="80" rx="8" fill="#6366f1" opacity="0.08" stroke="#6366f1" stroke-width="1.5"/>
  <text x="525" y="372" text-anchor="middle" font-size="12" fill="#4338ca" font-weight="bold">Key Observations:</text>
  <text x="525" y="392" text-anchor="middle" font-size="11" fill="#4338ca">✓ s1 and s2 point to the SAME pool object (s1 == s2 is true)</text>
  <text x="525" y="410" text-anchor="middle" font-size="11" fill="#4338ca">✗ s3 points to a DIFFERENT heap object (s1 == s3 is false)</text>
  <text x="525" y="425" text-anchor="middle" font-size="11" fill="#4338ca">✓ s1.equals(s3) is true (same content, different objects)</text>
</svg><div class="diagram-caption">String Pool mechanism: literals share objects in the pool, while 'new String()' creates separate heap objects</div></div>

<h3>String Immutability in Action</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringImmutability {
    public static void main(String[] args) {
        String original = "Hello";
        System.out.println("Original: " + original);  // Hello

        // This does NOT modify 'original' — it creates a NEW String
        String modified = original.concat(" World");
        System.out.println("Original (unchanged): " + original);  // Hello
        System.out.println("Modified (new object): " + modified); // Hello World

        // Even reassignment creates a new object
        String name = "Java";
        System.out.println("\\nBefore: " + name);  // Java
        name = name + " Programming";
        System.out.println("After: " + name);   // Java Programming
        // The original "Java" string still exists in the pool,
        // 'name' now points to a new "Java Programming" object

        // Common operations that return NEW strings
        String text = "Hello World";
        String upper = text.toUpperCase();     // "HELLO WORLD" (new object)
        String lower = text.toLowerCase();     // "hello world" (new object)
        String sub = text.substring(0, 5);     // "Hello" (new object)
        String replaced = text.replace("World", "Java"); // "Hello Java" (new)

        // Original is NEVER changed
        System.out.println("\\nOriginal text: " + text);  // Hello World
    }
}</code></div></div>

<h3>== vs .equals() for Strings</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringComparison {
    public static void main(String[] args) {
        // String literals - shared in pool
        String a = "Hello";
        String b = "Hello";
        System.out.println("a == b: " + (a == b));           // true (same pool object)
        System.out.println("a.equals(b): " + a.equals(b));   // true (same content)

        // String with 'new' - different object
        String c = new String("Hello");
        System.out.println("\\na == c: " + (a == c));           // false (different objects!)
        System.out.println("a.equals(c): " + a.equals(c));   // true (same content)

        // Concatenation results
        String d = "Hel" + "lo";  // Compile-time constant → pool
        System.out.println("\\na == d: " + (a == d));           // true

        String prefix = "Hel";
        String e = prefix + "lo";  // Runtime concatenation → new object
        System.out.println("a == e: " + (a == e));           // false
        System.out.println("a.equals(e): " + a.equals(e));   // true

        // Case-insensitive comparison
        String f = "HELLO";
        System.out.println("\\na.equals(f): " + a.equals(f));               // false
        System.out.println("a.equalsIgnoreCase(f): " + a.equalsIgnoreCase(f)); // true

        // Null safety tip: put the literal first
        String nullStr = null;
        // nullStr.equals("Hello");  // NullPointerException!
        System.out.println("\\n\\"Hello\\".equals(nullStr): " + "Hello".equals(nullStr)); // false (safe!)
    }
}</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Best Practice:</strong> When comparing a String variable with a literal, put the <strong>literal first</strong>: <span class="inline-code">"expected".equals(variable)</span>. This prevents <span class="inline-code">NullPointerException</span> if the variable is null.</div></div>`
            },
            {
                title: "String Methods",
                content: `<p>The <span class="inline-code">String</span> class in Java provides a rich set of methods for examining, manipulating, and transforming text. Since Strings are immutable, every method that appears to modify a String actually returns a <strong>new String object</strong> with the result, leaving the original unchanged. Let's explore all the important String methods with examples.</p>

<h3>Quick Reference Table</h3>
<table class="comparison-table">
<thead>
<tr><th>Method</th><th>Return Type</th><th>Description</th><th>Example</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">length()</span></td><td>int</td><td>Number of characters</td><td><span class="inline-code">"Hello".length()</span> → 5</td></tr>
<tr><td><span class="inline-code">charAt(i)</span></td><td>char</td><td>Character at index i</td><td><span class="inline-code">"Hello".charAt(1)</span> → 'e'</td></tr>
<tr><td><span class="inline-code">substring(begin)</span></td><td>String</td><td>From begin to end</td><td><span class="inline-code">"Hello".substring(2)</span> → "llo"</td></tr>
<tr><td><span class="inline-code">substring(begin, end)</span></td><td>String</td><td>From begin to end-1</td><td><span class="inline-code">"Hello".substring(1,4)</span> → "ell"</td></tr>
<tr><td><span class="inline-code">indexOf(str)</span></td><td>int</td><td>First occurrence index</td><td><span class="inline-code">"Hello".indexOf("ll")</span> → 2</td></tr>
<tr><td><span class="inline-code">lastIndexOf(str)</span></td><td>int</td><td>Last occurrence index</td><td><span class="inline-code">"Hello Hello".lastIndexOf("Hello")</span> → 6</td></tr>
<tr><td><span class="inline-code">equals(obj)</span></td><td>boolean</td><td>Content equality</td><td><span class="inline-code">"Hi".equals("Hi")</span> → true</td></tr>
<tr><td><span class="inline-code">equalsIgnoreCase(str)</span></td><td>boolean</td><td>Case-insensitive equality</td><td><span class="inline-code">"Hi".equalsIgnoreCase("hi")</span> → true</td></tr>
<tr><td><span class="inline-code">compareTo(str)</span></td><td>int</td><td>Lexicographic comparison</td><td><span class="inline-code">"A".compareTo("B")</span> → -1</td></tr>
<tr><td><span class="inline-code">toLowerCase()</span></td><td>String</td><td>All lowercase</td><td><span class="inline-code">"HeLLo".toLowerCase()</span> → "hello"</td></tr>
<tr><td><span class="inline-code">toUpperCase()</span></td><td>String</td><td>All uppercase</td><td><span class="inline-code">"HeLLo".toUpperCase()</span> → "HELLO"</td></tr>
<tr><td><span class="inline-code">trim()</span></td><td>String</td><td>Remove leading/trailing whitespace</td><td><span class="inline-code">" Hi ".trim()</span> → "Hi"</td></tr>
<tr><td><span class="inline-code">replace(old, new)</span></td><td>String</td><td>Replace all occurrences</td><td><span class="inline-code">"aabb".replace("a","x")</span> → "xxbb"</td></tr>
<tr><td><span class="inline-code">contains(str)</span></td><td>boolean</td><td>Checks if contains</td><td><span class="inline-code">"Hello".contains("ell")</span> → true</td></tr>
<tr><td><span class="inline-code">startsWith(prefix)</span></td><td>boolean</td><td>Checks start</td><td><span class="inline-code">"Hello".startsWith("He")</span> → true</td></tr>
<tr><td><span class="inline-code">endsWith(suffix)</span></td><td>boolean</td><td>Checks end</td><td><span class="inline-code">"Hello".endsWith("lo")</span> → true</td></tr>
<tr><td><span class="inline-code">split(regex)</span></td><td>String[]</td><td>Split into array</td><td><span class="inline-code">"a,b,c".split(",")</span> → ["a","b","c"]</td></tr>
<tr><td><span class="inline-code">toCharArray()</span></td><td>char[]</td><td>Convert to char array</td><td><span class="inline-code">"Hi".toCharArray()</span> → ['H','i']</td></tr>
<tr><td><span class="inline-code">valueOf(x)</span></td><td>String</td><td>Convert to String</td><td><span class="inline-code">String.valueOf(42)</span> → "42"</td></tr>
<tr><td><span class="inline-code">isEmpty()</span></td><td>boolean</td><td>True if length is 0</td><td><span class="inline-code">"".isEmpty()</span> → true</td></tr>
<tr><td><span class="inline-code">isBlank()</span></td><td>boolean</td><td>True if empty or whitespace only</td><td><span class="inline-code">"  ".isBlank()</span> → true</td></tr>
</tbody>
</table>

<h3>Examining Strings</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringExamining {
    public static void main(String[] args) {
        String text = "Java Programming Language";

        // length() - number of characters (including spaces)
        System.out.println("Length: " + text.length());  // 25

        // charAt() - character at specific index
        System.out.println("Char at 0: " + text.charAt(0));   // 'J'
        System.out.println("Char at 5: " + text.charAt(5));   // 'P'
        System.out.println("Last char: " + text.charAt(text.length() - 1)); // 'e'

        // indexOf() - find first occurrence
        System.out.println("\\nIndex of 'a': " + text.indexOf('a'));           // 1
        System.out.println("Index of 'a' from 2: " + text.indexOf('a', 2));  // 3
        System.out.println("Index of \"gram\": " + text.indexOf("gram"));    // 9
        System.out.println("Index of \"xyz\": " + text.indexOf("xyz"));      // -1 (not found)

        // lastIndexOf() - find last occurrence
        System.out.println("Last index of 'a': " + text.lastIndexOf('a'));   // 22
        System.out.println("Last index of \"a\": " + text.lastIndexOf("a")); // 22

        // contains() - check if substring exists
        System.out.println("\\nContains 'Program': " + text.contains("Program")); // true
        System.out.println("Contains 'python': " + text.contains("python"));     // false

        // startsWith() and endsWith()
        System.out.println("Starts with 'Java': " + text.startsWith("Java"));    // true
        System.out.println("Ends with 'age': " + text.endsWith("age"));          // true

        // isEmpty() and isBlank()
        System.out.println("\\n\"\".isEmpty(): " + "".isEmpty());       // true
        System.out.println("\" \".isEmpty(): " + " ".isEmpty());      // false
        System.out.println("\" \".isBlank(): " + " ".isBlank());      // true  (Java 11+)
        System.out.println("\"Hi\".isBlank(): " + "Hi".isBlank());    // false
    }
}</code></div></div>

<h3>Extracting and Transforming</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringTransform {
    public static void main(String[] args) {
        String text = "  Hello, World!  ";

        // trim() - remove leading/trailing whitespace
        System.out.println("Trimmed: '" + text.trim() + "'");
        // Output: Trimmed: 'Hello, World!'

        // substring() - extract portion of string
        String hello = text.trim().substring(0, 5);     // "Hello"
        String world = text.trim().substring(7, 12);    // "World"
        String fromIndex = text.trim().substring(7);    // "World!"
        System.out.println("Substring(0,5): " + hello);
        System.out.println("Substring(7,12): " + world);
        System.out.println("Substring(7): " + fromIndex);

        // toLowerCase() and toUpperCase()
        String mixed = "Hello World";
        System.out.println("\\nLowercase: " + mixed.toLowerCase());  // hello world
        System.out.println("Uppercase: " + mixed.toUpperCase());    // HELLO WORLD

        // replace() - replace characters or substrings
        String replaced = mixed.replace('l', 'r');
        System.out.println("\\nReplace 'l' with 'r': " + replaced);  // Herro Worrd
        String replaced2 = mixed.replace("World", "Java");
        System.out.println("Replace 'World' with 'Java': " + replaced2);  // Hello Java

        // split() - split into array
        String csv = "apple,banana,cherry,date";
        String[] fruits = csv.split(",");
        System.out.println("\\nSplit result:");
        for (int i = 0; i < fruits.length; i++) {
            System.out.println("  [" + i + "] " + fruits[i]);
        }
        // Output:
        //   [0] apple
        //   [1] banana
        //   [2] cherry
        //   [3] date

        // toCharArray() - convert to character array
        char[] chars = "Java".toCharArray();
        System.out.println("\\nChar array:");
        for (char c : chars) {
            System.out.print(c + " ");
        }
        // Output: J a v a

        // String.valueOf() - convert other types to String
        System.out.println("\\n\\nInt to String: " + String.valueOf(42));
        System.out.println("Double to String: " + String.valueOf(3.14));
        System.out.println("Boolean to String: " + String.valueOf(true));
        System.out.println("Char to String: " + String.valueOf('A'));
    }
}</code></div></div>

<h3>Comparing Strings</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringComparing {
    public static void main(String[] args) {
        String s1 = "Apple";
        String s2 = "apple";
        String s3 = "Banana";

        // equals() - case-sensitive content comparison
        System.out.println("Apple equals apple: " + s1.equals(s2));         // false
        System.out.println("Apple equals Apple: " + s1.equals("Apple"));    // true

        // equalsIgnoreCase() - case-insensitive
        System.out.println("\\nApple equalsIgnoreCase apple: " +
            s1.equalsIgnoreCase(s2));  // true

        // compareTo() - lexicographic ordering
        // Returns: negative (before), 0 (equal), positive (after)
        System.out.println("\\nApple compareTo Banana: " + s1.compareTo(s3));  // negative
        System.out.println("Banana compareTo Apple: " + s3.compareTo(s1));     // positive
        System.out.println("Apple compareTo Apple: " + s1.compareTo("Apple")); // 0

        // Practical use: sorting
        String[] words = {"Cherry", "Apple", "Banana", "Date"};
        java.util.Arrays.sort(words);  // Uses compareTo internally
        System.out.println("\\nSorted: " + java.util.Arrays.toString(words));
        // Output: Sorted: [Apple, Banana, Cherry, Date]
    }
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><span class="inline-code">compareTo()</span> returns the difference in Unicode values of the first differing characters. For example, <span class="inline-code">"A".compareTo("B")</span> returns <span class="inline-code">-1</span> because 'A' (65) - 'B' (66) = -1. It's used by sorting algorithms and data structures like TreeSet.</div></div>

<h3>Practical String Processing</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringPractical {
    public static void main(String[] args) {
        // Count vowels in a string
        String sentence = "Java Programming is Fun";
        int vowelCount = 0;
        String vowels = "aeiouAEIOU";
        for (int i = 0; i < sentence.length(); i++) {
            if (vowels.indexOf(sentence.charAt(i)) != -1) {
                vowelCount++;
            }
        }
        System.out.println("Vowels in '" + sentence + "': " + vowelCount);

        // Reverse a string
        String original = "Hello";
        String reversed = "";
        for (int i = original.length() - 1; i >= 0; i--) {
            reversed += original.charAt(i);
        }
        System.out.println("Reversed: " + reversed);  // olleH

        // Check if palindrome
        String word = "madam";
        String rev = new StringBuilder(word).reverse().toString();
        boolean isPalindrome = word.equals(rev);
        System.out.println("'" + word + "' is palindrome: " + isPalindrome);  // true

        // Count word occurrences
        String text = "the cat sat on the mat by the hat";
        String[] words = text.split(" ");
        int theCount = 0;
        for (String w : words) {
            if (w.equals("the")) theCount++;
        }
        System.out.println("'the' appears " + theCount + " times");  // 3

        // Capitalize first letter of each word
        String input = "hello world from java";
        String[] parts = input.split(" ");
        StringBuilder result = new StringBuilder();
        for (String part : parts) {
            result.append(Character.toUpperCase(part.charAt(0)));
            result.append(part.substring(1));
            result.append(" ");
        }
        System.out.println("Capitalized: " + result.toString().trim());
        // Output: Hello World From Java
    }
}</code></div></div>`
            },
            {
                title: "StringBuilder & StringBuffer",
                content: `<p>We learned that Strings in Java are <strong>immutable</strong> — every modification creates a new String object. While this is great for safety and caching, it becomes a serious <strong>performance problem</strong> when you need to build or modify strings repeatedly, especially in loops. Each concatenation creates a new String object, discards the old one (leaving it for garbage collection), and copies all the characters over. For <em>n</em> concatenations, this results in <strong>O(n²)</strong> time complexity!</p>

<h3>The Problem with String Concatenation in Loops</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// BAD: String concatenation in a loop - O(n²) performance!
String result = "";
for (int i = 0; i < 10000; i++) {
    result += i + " ";  // Creates a NEW String object every iteration!
}
// This creates approximately 10,000 temporary String objects
// Each iteration copies ALL previous characters + the new part

// GOOD: StringBuilder - O(n) performance
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 10000; i++) {
    sb.append(i).append(" ");  // Modifies the SAME object
}
String result2 = sb.toString();
// This creates only ONE StringBuilder object
// Much faster, especially for large numbers of concatenations</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div>Using <span class="inline-code">+=</span> or <span class="inline-code">+</span> for String concatenation in loops is a classic performance anti-pattern. For building strings in loops, <strong>always use StringBuilder</strong>. The difference can be dramatic — seconds vs. milliseconds for large iterations.</div></div>

<h3>StringBuilder vs String: Memory Visualization</h3>
<div class="diagram-container"><svg viewBox="0 0 780 400" xmlns="http://www.w3.org/2000/svg" style="max-width:780px">
  <text x="390" y="25" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">String vs StringBuilder: Memory Behavior</text>

  <!-- String side -->
  <rect x="20" y="45" width="360" height="340" rx="12" fill="#ef4444" opacity="0.06" stroke="#ef4444" stroke-width="2"/>
  <text x="200" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="#dc2626">String Concatenation (Inefficient)</text>
  <text x="200" y="88" text-anchor="middle" font-size="11" fill="#dc2626">s = s + "X" creates new object each time</text>

  <!-- Step 1 -->
  <rect x="40" y="105" width="120" height="32" rx="6" fill="#6366f1"/>
  <text x="100" y="126" text-anchor="middle" font-size="12" fill="white" font-weight="bold">"A"</text>
  <text x="180" y="126" font-size="11" fill="#64748b">s = "A"</text>

  <!-- Step 2 -->
  <rect x="40" y="148" width="120" height="32" rx="6" fill="#94a3b8" opacity="0.4" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <text x="100" y="169" text-anchor="middle" font-size="12" fill="#94a3b8">"A"</text>
  <text x="165" y="169" font-size="10" fill="#ef4444">← garbage</text>
  <rect x="40" y="185" width="150" height="32" rx="6" fill="#6366f1"/>
  <text x="115" y="206" text-anchor="middle" font-size="12" fill="white" font-weight="bold">"AB"</text>
  <text x="210" y="206" font-size="11" fill="#64748b">s = s + "B"</text>

  <!-- Step 3 -->
  <rect x="40" y="228" width="150" height="32" rx="6" fill="#94a3b8" opacity="0.4" stroke="#94a3b8" stroke-dasharray="3,3"/>
  <text x="115" y="249" text-anchor="middle" font-size="12" fill="#94a3b8">"AB"</text>
  <text x="195" y="249" font-size="10" fill="#ef4444">← garbage</text>
  <rect x="40" y="265" width="180" height="32" rx="6" fill="#6366f1"/>
  <text x="130" y="286" text-anchor="middle" font-size="12" fill="white" font-weight="bold">"ABC"</text>
  <text x="240" y="286" font-size="11" fill="#64748b">s = s + "C"</text>

  <!-- Result -->
  <rect x="40" y="310" width="320" height="55" rx="8" fill="#ef4444" opacity="0.1" stroke="#ef4444"/>
  <text x="200" y="332" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="bold">3 concatenations → 3 new objects created</text>
  <text x="200" y="350" text-anchor="middle" font-size="11" fill="#dc2626">2 objects become garbage (wasted memory)</text>

  <!-- StringBuilder side -->
  <rect x="400" y="45" width="360" height="340" rx="12" fill="#10b981" opacity="0.06" stroke="#10b981" stroke-width="2"/>
  <text x="580" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="#059669">StringBuilder (Efficient)</text>
  <text x="580" y="88" text-anchor="middle" font-size="11" fill="#059669">sb.append("X") modifies same object</text>

  <!-- Single object growing -->
  <rect x="420" y="105" width="320" height="42" rx="6" fill="#10b981"/>
  <text x="442" y="130" font-size="12" fill="white" font-weight="bold">A</text>
  <rect x="458" y="113" width="20" height="26" rx="3" fill="#10b981" opacity="0.3" stroke="white" stroke-dasharray="2,2"/>
  <rect x="480" y="113" width="20" height="26" rx="3" fill="#10b981" opacity="0.3" stroke="white" stroke-dasharray="2,2"/>
  <text x="600" y="130" font-size="11" fill="white">capacity: 16+</text>

  <text x="420" y="170" font-size="11" fill="#64748b">sb.append("B"):</text>
  <rect x="420" y="178" width="320" height="42" rx="6" fill="#10b981"/>
  <text x="442" y="203" font-size="12" fill="white" font-weight="bold">A</text>
  <text x="460" y="203" font-size="12" fill="white" font-weight="bold">B</text>
  <rect x="478" y="186" width="20" height="26" rx="3" fill="#10b981" opacity="0.3" stroke="white" stroke-dasharray="2,2"/>
  <text x="600" y="203" font-size="11" fill="white">same object!</text>

  <text x="420" y="243" font-size="11" fill="#64748b">sb.append("C"):</text>
  <rect x="420" y="251" width="320" height="42" rx="6" fill="#10b981"/>
  <text x="442" y="276" font-size="12" fill="white" font-weight="bold">A</text>
  <text x="460" y="276" font-size="12" fill="white" font-weight="bold">B</text>
  <text x="478" y="276" font-size="12" fill="white" font-weight="bold">C</text>
  <text x="600" y="276" font-size="11" fill="white">same object!</text>

  <!-- Result -->
  <rect x="420" y="310" width="320" height="55" rx="8" fill="#10b981" opacity="0.1" stroke="#10b981"/>
  <text x="580" y="332" text-anchor="middle" font-size="11" fill="#059669" font-weight="bold">3 appends → 1 object total (reused)</text>
  <text x="580" y="350" text-anchor="middle" font-size="11" fill="#059669">0 garbage objects — much more efficient!</text>
</svg><div class="diagram-caption">String creates new objects for each concatenation, while StringBuilder modifies the same internal buffer</div></div>

<h3>StringBuilder in Detail</h3>
<p><span class="inline-code">StringBuilder</span> (introduced in Java 5) is a <strong>mutable</strong> sequence of characters. It maintains an internal character buffer that can grow dynamically. It is <strong>NOT thread-safe</strong>, but this makes it <strong>faster</strong> than StringBuffer. Use StringBuilder in single-threaded scenarios (which is most of the time).</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringBuilderDemo {
    public static void main(String[] args) {
        // Creating StringBuilder
        StringBuilder sb1 = new StringBuilder();          // Empty, capacity 16
        StringBuilder sb2 = new StringBuilder(50);        // Empty, capacity 50
        StringBuilder sb3 = new StringBuilder("Hello");   // Contains "Hello"

        System.out.println("sb1: '" + sb1 + "' length=" + sb1.length()
            + " capacity=" + sb1.capacity());
        // sb1: '' length=0 capacity=16

        System.out.println("sb3: '" + sb3 + "' length=" + sb3.length()
            + " capacity=" + sb3.capacity());
        // sb3: 'Hello' length=5 capacity=21  (16 + 5)

        // append() - add to the end (returns 'this' for chaining)
        StringBuilder sb = new StringBuilder("Java");
        sb.append(" is");
        sb.append(" awesome!");
        System.out.println("\\nAfter appends: " + sb);  // Java is awesome!

        // Method chaining
        StringBuilder chain = new StringBuilder();
        chain.append("Hello")
             .append(" ")
             .append("World")
             .append("!");
        System.out.println("Chained: " + chain);  // Hello World!

        // insert() - insert at specific position
        StringBuilder sb4 = new StringBuilder("Hello World");
        sb4.insert(5, " Beautiful");
        System.out.println("\\nAfter insert: " + sb4);
        // Hello Beautiful World

        // delete() - remove characters (startIndex inclusive, endIndex exclusive)
        StringBuilder sb5 = new StringBuilder("Hello Beautiful World");
        sb5.delete(5, 15);
        System.out.println("After delete: " + sb5);  // Hello World

        // deleteCharAt() - remove single character
        StringBuilder sb6 = new StringBuilder("Hello!");
        sb6.deleteCharAt(5);
        System.out.println("After deleteCharAt: " + sb6);  // Hello

        // replace() - replace range with new string
        StringBuilder sb7 = new StringBuilder("Hello World");
        sb7.replace(6, 11, "Java");
        System.out.println("After replace: " + sb7);  // Hello Java

        // reverse() - reverse the entire sequence
        StringBuilder sb8 = new StringBuilder("Hello");
        sb8.reverse();
        System.out.println("\\nReversed: " + sb8);  // olleH

        // toString() - convert back to String
        StringBuilder sb9 = new StringBuilder("Build me");
        String result = sb9.toString();
        System.out.println("As String: " + result);  // Build me
    }
}</code></div></div>

<h3>StringBuffer</h3>
<p><span class="inline-code">StringBuffer</span> is nearly identical to StringBuilder in terms of API and functionality. The key difference is that all of StringBuffer's methods are <strong>synchronized</strong>, making it <strong>thread-safe</strong> but <strong>slower</strong> due to the overhead of acquiring and releasing locks. StringBuffer has been available since <strong>Java 1.0</strong>, while StringBuilder was introduced in <strong>Java 5</strong> as a faster, non-synchronized alternative.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// StringBuffer has the SAME methods as StringBuilder
StringBuffer threadSafe = new StringBuffer("Hello");
threadSafe.append(" World");
threadSafe.insert(5, " Beautiful");
threadSafe.reverse();
System.out.println(threadSafe.toString());  // dlroW lufituaeB olleH

// Use StringBuffer only when multiple threads modify the same buffer
// In single-threaded code, ALWAYS prefer StringBuilder</code></div></div>

<h3>Comparison Table</h3>
<table class="comparison-table">
<thead>
<tr><th>Feature</th><th>String</th><th>StringBuilder</th><th>StringBuffer</th></tr>
</thead>
<tbody>
<tr><td><strong>Mutability</strong></td><td>Immutable</td><td>Mutable</td><td>Mutable</td></tr>
<tr><td><strong>Thread Safety</strong></td><td>Yes (immutable = safe)</td><td>No (not synchronized)</td><td>Yes (synchronized methods)</td></tr>
<tr><td><strong>Performance</strong></td><td>Slow for repeated modifications</td><td>Fast (no sync overhead)</td><td>Moderate (sync overhead)</td></tr>
<tr><td><strong>Storage</strong></td><td>String Pool + Heap</td><td>Heap only</td><td>Heap only</td></tr>
<tr><td><strong>Since</strong></td><td>Java 1.0</td><td>Java 1.5 (Java 5)</td><td>Java 1.0</td></tr>
<tr><td><strong>Use When</strong></td><td>Value rarely changes</td><td>Frequent changes, single thread</td><td>Frequent changes, multi-threaded</td></tr>
<tr><td><strong>Memory</strong></td><td>New object per modification</td><td>Reuses internal buffer</td><td>Reuses internal buffer</td></tr>
</tbody>
</table>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Rule of Thumb:</strong> Use <span class="inline-code">String</span> for values that don't change. Use <span class="inline-code">StringBuilder</span> for values that change frequently (99% of cases). Use <span class="inline-code">StringBuffer</span> only when multiple threads need to modify the same character sequence concurrently.</div></div>

<h3>Performance Demonstration</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class PerformanceComparison {
    public static void main(String[] args) {
        int iterations = 50000;

        // Test 1: String concatenation
        long start1 = System.currentTimeMillis();
        String s = "";
        for (int i = 0; i < iterations; i++) {
            s += "a";
        }
        long time1 = System.currentTimeMillis() - start1;

        // Test 2: StringBuilder
        long start2 = System.currentTimeMillis();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < iterations; i++) {
            sb.append("a");
        }
        String result2 = sb.toString();
        long time2 = System.currentTimeMillis() - start2;

        // Test 3: StringBuffer
        long start3 = System.currentTimeMillis();
        StringBuffer sbuf = new StringBuffer();
        for (int i = 0; i < iterations; i++) {
            sbuf.append("a");
        }
        String result3 = sbuf.toString();
        long time3 = System.currentTimeMillis() - start3;

        System.out.println("=== Performance (50,000 iterations) ===");
        System.out.println("String:        " + time1 + " ms");
        System.out.println("StringBuilder: " + time2 + " ms");
        System.out.println("StringBuffer:  " + time3 + " ms");

        // Typical output:
        // String:        ~1500 ms (varies)
        // StringBuilder: ~1 ms
        // StringBuffer:  ~2 ms
    }
}</code></div></div>

<h3>Common StringBuilder Patterns</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class StringBuilderPatterns {
    public static void main(String[] args) {
        // Pattern 1: Building CSV from array
        int[] numbers = {1, 2, 3, 4, 5};
        StringBuilder csv = new StringBuilder();
        for (int i = 0; i < numbers.length; i++) {
            csv.append(numbers[i]);
            if (i < numbers.length - 1) {
                csv.append(", ");
            }
        }
        System.out.println("CSV: " + csv);  // CSV: 1, 2, 3, 4, 5

        // Pattern 2: Building HTML/formatted output
        String[] items = {"Apple", "Banana", "Cherry"};
        StringBuilder html = new StringBuilder();
        html.append("<ul>\\n");
        for (String item : items) {
            html.append("  <li>").append(item).append("</li>\\n");
        }
        html.append("</ul>");
        System.out.println(html);

        // Pattern 3: Palindrome check using StringBuilder
        String word = "racecar";
        String reversed = new StringBuilder(word).reverse().toString();
        System.out.println("'" + word + "' is palindrome: " + word.equals(reversed));

        // Pattern 4: Building a string with specific capacity
        StringBuilder efficient = new StringBuilder(1000);  // Pre-allocate
        for (int i = 0; i < 100; i++) {
            efficient.append("Line ").append(i).append("\\n");
        }
        System.out.println("Lines built: " + efficient.toString().split("\\n").length);
    }
}</code></div></div>`
            },
            {
                title: "Key Takeaways",
                content: `<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>Arrays</strong> are fixed-size, ordered collections of same-type elements stored in contiguous memory, enabling O(1) random access via indices.</li>
<li>Arrays use <strong>zero-based indexing</strong> — the first element is at index 0, and the last is at index <span class="inline-code">length - 1</span>. Accessing invalid indices throws <span class="inline-code">ArrayIndexOutOfBoundsException</span>.</li>
<li>Array variables are <strong>references</strong> on the stack that point to array objects on the <strong>heap</strong>. Use <span class="inline-code">.length</span> (property, no parentheses) to get the size.</li>
<li>The <span class="inline-code">java.util.Arrays</span> utility class provides essential methods: <span class="inline-code">sort()</span>, <span class="inline-code">toString()</span>, <span class="inline-code">copyOf()</span>, <span class="inline-code">fill()</span>, <span class="inline-code">equals()</span>, and <span class="inline-code">binarySearch()</span>.</li>
<li><strong>2D arrays</strong> are arrays of arrays (matrix). Each row can have a different length (jagged array). Traversal requires nested loops. Use <span class="inline-code">Arrays.deepToString()</span> to print them.</li>
<li><strong>Strings are immutable</strong> — every modification creates a new String object. This provides security, thread safety, and enables the String Pool for memory efficiency.</li>
<li>The <strong>String Pool</strong> caches string literals in a special heap area. Literals with the same content share the same object. Use <span class="inline-code">.equals()</span> (not <span class="inline-code">==</span>) to compare String content.</li>
<li>The String class provides comprehensive methods: <span class="inline-code">length()</span>, <span class="inline-code">charAt()</span>, <span class="inline-code">substring()</span>, <span class="inline-code">indexOf()</span>, <span class="inline-code">equals()</span>, <span class="inline-code">split()</span>, <span class="inline-code">trim()</span>, <span class="inline-code">replace()</span>, <span class="inline-code">contains()</span>, and many more.</li>
<li><strong>StringBuilder</strong> is mutable and fast (not thread-safe) — use it for string building in loops and single-threaded code. <strong>StringBuffer</strong> is mutable and thread-safe (synchronized) but slower.</li>
<li>Avoid using <span class="inline-code">+</span> or <span class="inline-code">+=</span> for String concatenation in loops — it's O(n²). Use <span class="inline-code">StringBuilder.append()</span> instead for O(n) performance.</li>
</ul></div>`
            }
        ]
    }
};
