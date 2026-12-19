window._MOD11 = {
    11: {
        title: "Collections Framework",
        description: "Master Java's built-in data structures: List, Set, Map, Queue, Generics, and learn when to use each collection type.",
        sections: [
            {
                title: "Collections Overview",
                content: `<p>The <strong>Java Collections Framework</strong> provides pre-built data structures and algorithms. It's part of the <span class="inline-code">java.util</span> package.</p>

<div class="diagram-container">
<svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg">
  <rect x="220" y="5" width="160" height="35" rx="8" fill="#6366f1"/><text x="300" y="28" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Iterable</text>
  <line x1="300" y1="40" x2="300" y2="55" stroke="#8b5cf6" stroke-width="2"/>
  <rect x="220" y="55" width="160" height="35" rx="8" fill="#8b5cf6"/><text x="300" y="78" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Collection</text>
  <line x1="180" y1="90" x2="100" y2="115" stroke="#06b6d4" stroke-width="2"/>
  <line x1="300" y1="90" x2="300" y2="115" stroke="#10b981" stroke-width="2"/>
  <line x1="420" y1="90" x2="500" y2="115" stroke="#f59e0b" stroke-width="2"/>
  <rect x="30" y="115" width="140" height="35" rx="8" fill="#06b6d4"/><text x="100" y="138" fill="white" text-anchor="middle" font-size="12" font-weight="bold">List</text>
  <rect x="230" y="115" width="140" height="35" rx="8" fill="#10b981"/><text x="300" y="138" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Set</text>
  <rect x="430" y="115" width="140" height="35" rx="8" fill="#f59e0b"/><text x="500" y="138" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Queue</text>
  <text x="60" y="175" fill="#06b6d4" text-anchor="middle" font-size="10">ArrayList</text>
  <text x="140" y="175" fill="#06b6d4" text-anchor="middle" font-size="10">LinkedList</text>
  <text x="270" y="175" fill="#10b981" text-anchor="middle" font-size="10">HashSet</text>
  <text x="345" y="175" fill="#10b981" text-anchor="middle" font-size="10">TreeSet</text>
  <text x="500" y="175" fill="#f59e0b" text-anchor="middle" font-size="10">PriorityQueue</text>
  <rect x="230" y="205" width="140" height="35" rx="8" fill="#ef4444"/><text x="300" y="228" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Map (separate)</text>
  <text x="270" y="260" fill="#ef4444" text-anchor="middle" font-size="10">HashMap</text>
  <text x="345" y="260" fill="#ef4444" text-anchor="middle" font-size="10">TreeMap</text>
</svg>
<div class="diagram-caption">Java Collections Framework Hierarchy</div>
</div>

<table class="comparison-table">
<thead><tr><th>Interface</th><th>Duplicates?</th><th>Ordered?</th><th>Key-Value?</th></tr></thead>
<tbody>
<tr><td><strong>List</strong></td><td>✅ Yes</td><td>✅ Insertion order</td><td>❌</td></tr>
<tr><td><strong>Set</strong></td><td>❌ No</td><td>❌ (TreeSet: sorted)</td><td>❌</td></tr>
<tr><td><strong>Queue</strong></td><td>✅ Yes</td><td>✅ FIFO</td><td>❌</td></tr>
<tr><td><strong>Map</strong></td><td>Keys: No, Values: Yes</td><td>❌ (TreeMap: sorted)</td><td>✅</td></tr>
</tbody></table>`
            },
            {
                title: "ArrayList",
                content: `<p><strong>ArrayList</strong> is a resizable array implementation. It's the most commonly used collection.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.ArrayList;

ArrayList<String> names = new ArrayList<>();

// Add elements
names.add("Alice");
names.add("Bob");
names.add("Charlie");

// Access by index
System.out.println(names.get(0));  // Alice

// Size
System.out.println(names.size());  // 3

// Remove
names.remove("Bob");        // By value
names.remove(0);            // By index

// Check contains
System.out.println(names.contains("Charlie"));  // true

// Loop through
for (String name : names) {
    System.out.println(name);
}</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>ArrayList</strong> is fast for random access (get by index: O(1)) but slow for insertions/deletions in the middle (O(n)). Use <strong>LinkedList</strong> for frequent insertions/deletions.</div></div>`
            },
            {
                title: "LinkedList & Comparison",
                content: `<p><strong>LinkedList</strong> uses a doubly-linked node structure. Each element points to the next and previous.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.LinkedList;

LinkedList<String> list = new LinkedList<>();
list.add("A");
list.add("B");
list.add("C");
list.addFirst("Start");  // Add at beginning — O(1)
list.addLast("End");     // Add at end — O(1)

System.out.println(list);  // [Start, A, B, C, End]</code></div></div>

<table class="comparison-table">
<thead><tr><th>Operation</th><th>ArrayList</th><th>LinkedList</th></tr></thead>
<tbody>
<tr><td>Get by index</td><td>✅ O(1) — fast</td><td>❌ O(n) — slow</td></tr>
<tr><td>Add at end</td><td>✅ O(1) amortized</td><td>✅ O(1)</td></tr>
<tr><td>Add at beginning</td><td>❌ O(n) — slow</td><td>✅ O(1) — fast</td></tr>
<tr><td>Memory</td><td>Less (array)</td><td>More (nodes + pointers)</td></tr>
<tr><td>Best for</td><td>Random access</td><td>Frequent insert/delete</td></tr>
</tbody></table>`
            },
            {
                title: "HashSet & TreeSet",
                content: `<p><strong>Sets</strong> store unique elements — no duplicates allowed.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.HashSet;
import java.util.TreeSet;

// HashSet — unordered, uses hashing, O(1) operations
HashSet<String> hashSet = new HashSet<>();
hashSet.add("Banana");
hashSet.add("Apple");
hashSet.add("Cherry");
hashSet.add("Apple");  // Duplicate — ignored!
System.out.println(hashSet);  // [Banana, Cherry, Apple] (order varies)

// TreeSet — sorted, uses Red-Black tree, O(log n) operations
TreeSet<String> treeSet = new TreeSet<>();
treeSet.add("Banana");
treeSet.add("Apple");
treeSet.add("Cherry");
System.out.println(treeSet);  // [Apple, Banana, Cherry] (sorted!)</code></div></div>`
            },
            {
                title: "HashMap & TreeMap",
                content: `<p><strong>Map</strong> stores key-value pairs. Each key must be unique.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.HashMap;
import java.util.TreeMap;

// HashMap — unordered, O(1) operations
HashMap<String, Integer> scores = new HashMap<>();
scores.put("Alice", 95);
scores.put("Bob", 87);
scores.put("Charlie", 92);

System.out.println(scores.get("Alice"));       // 95
System.out.println(scores.containsKey("Bob")); // true
scores.remove("Bob");

// Iterate over a Map
for (Map.Entry<String, Integer> entry : scores.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}

// TreeMap — sorted by keys
TreeMap<String, Integer> sorted = new TreeMap<>(scores);
System.out.println(sorted);  // {Alice=95, Charlie=92}</code></div></div>`
            },
            {
                title: "Generics",
                content: `<p><strong>Generics</strong> provide type safety by letting you specify the type a collection holds.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Without generics (old, unsafe)
ArrayList list = new ArrayList();
list.add("Hello");
list.add(123);  // No error at compile time
String s = (String) list.get(1); // ClassCastException at runtime!

// With generics (type-safe)
ArrayList<String> names = new ArrayList<>();
names.add("Hello");
// names.add(123);  ❌ Compile error! Only Strings allowed

// Generic method
public static <T> void printArray(T[] array) {
    for (T item : array) {
        System.out.print(item + " ");
    }
}

// Generic class
public class Box<T> {
    private T value;
    public void set(T value) { this.value = value; }
    public T get() { return value; }
}

Box<String> stringBox = new Box<>();
stringBox.set("Hello");
Box<Integer> intBox = new Box<>();
intBox.set(42);</code></div></div>`
            },
            {
                title: "Comparable vs Comparator",
                content: `<p>Both are used for sorting custom objects, but they work differently.</p>

<div class="code-block"><div class="code-block-header"><span>Java — Comparable (natural ordering)</span></div><div class="code-block-body"><code>class Student implements Comparable<Student> {
    String name;
    int grade;

    public Student(String name, int grade) {
        this.name = name;
        this.grade = grade;
    }

    @Override
    public int compareTo(Student other) {
        return this.grade - other.grade;  // Sort by grade ascending
    }
}

List<Student> students = new ArrayList<>();
students.add(new Student("Alice", 90));
students.add(new Student("Bob", 85));
Collections.sort(students);  // Uses compareTo</code></div></div>

<div class="code-block"><div class="code-block-header"><span>Java — Comparator (custom ordering)</span></div><div class="code-block-body"><code>// Sort by name using Comparator
Comparator<Student> byName = (s1, s2) -> s1.name.compareTo(s2.name);
Collections.sort(students, byName);

// Sort by grade descending
Comparator<Student> byGradeDesc = (s1, s2) -> s2.grade - s1.grade;
students.sort(byGradeDesc);</code></div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>ArrayList</strong> for fast random access; <strong>LinkedList</strong> for frequent insertions</li>
<li><strong>HashSet</strong> for unique elements (unordered); <strong>TreeSet</strong> for sorted unique elements</li>
<li><strong>HashMap</strong> for key-value pairs (unordered); <strong>TreeMap</strong> for sorted keys</li>
<li><strong>Generics</strong> provide compile-time type safety</li>
<li><strong>Comparable</strong> defines natural ordering inside the class; <strong>Comparator</strong> defines custom ordering outside</li>
</ul></div>`
            }
        ]
    }
};

window._MOD12 = {
    12: {
        title: "File I/O & Streams API",
        description: "Learn file handling, Java 8 Streams API for data processing, lambda expressions, and the Optional class.",
        sections: [
            {
                title: "File Handling Basics",
                content: `<p>Java's <span class="inline-code">java.io</span> and <span class="inline-code">java.nio</span> packages provide classes for reading and writing files.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.io.File;

File file = new File("example.txt");
System.out.println("Exists: " + file.exists());
System.out.println("Name: " + file.getName());
System.out.println("Path: " + file.getAbsolutePath());
System.out.println("Is File: " + file.isFile());
System.out.println("Is Dir: " + file.isDirectory());</code></div></div>

<div class="code-block"><div class="code-block-header"><span>Java — Reading a file</span></div><div class="code-block-body"><code>import java.io.BufferedReader;
import java.io.FileReader;

try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
} catch (IOException e) {
    System.out.println("Error reading file: " + e.getMessage());
}</code></div></div>

<div class="code-block"><div class="code-block-header"><span>Java — Writing to a file</span></div><div class="code-block-body"><code>import java.io.BufferedWriter;
import java.io.FileWriter;

try (BufferedWriter bw = new BufferedWriter(new FileWriter("output.txt"))) {
    bw.write("Hello, Java!");
    bw.newLine();
    bw.write("File I/O is easy.");
} catch (IOException e) {
    e.printStackTrace();
}</code></div></div>`
            },
            {
                title: "Serialization",
                content: `<p><strong>Serialization</strong> converts an object into a byte stream so it can be saved to a file or sent over a network. <strong>Deserialization</strong> reverses the process.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.io.*;

class Person implements Serializable {
    String name;
    int age;
    transient String password;  // NOT serialized

    public Person(String name, int age, String password) {
        this.name = name;
        this.age = age;
        this.password = password;
    }
}

// Serialize (save)
Person p = new Person("Alice", 25, "secret123");
try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("person.dat"))) {
    oos.writeObject(p);
}

// Deserialize (load)
try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream("person.dat"))) {
    Person loaded = (Person) ois.readObject();
    System.out.println(loaded.name);      // Alice
    System.out.println(loaded.password);  // null (transient!)
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div>The <span class="inline-code">transient</span> keyword prevents a field from being serialized — use it for sensitive data like passwords.</div></div>`
            },
            {
                title: "Java 8 Streams API",
                content: `<p>The <strong>Streams API</strong> (Java 8+) provides a functional approach to processing collections. It is NOT related to I/O streams — it's for data processing pipelines.</p>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div>Don't confuse <strong>java.util.stream.Stream</strong> (data processing) with <strong>java.io streams</strong> (file I/O). They are completely different!</div></div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.*;
import java.util.stream.*;

List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// Stream pipeline: source → intermediate ops → terminal op
List<Integer> evenDoubled = numbers.stream()
    .filter(n -> n % 2 == 0)    // Keep even: [2, 4, 6, 8, 10]
    .map(n -> n * 2)            // Double: [4, 8, 12, 16, 20]
    .collect(Collectors.toList());

System.out.println(evenDoubled);  // [4, 8, 12, 16, 20]</code></div></div>

<h3>Common Stream Operations</h3>
<table class="comparison-table">
<thead><tr><th>Operation</th><th>Type</th><th>Description</th></tr></thead>
<tbody>
<tr><td><span class="inline-code">filter()</span></td><td>Intermediate</td><td>Keeps elements matching a condition</td></tr>
<tr><td><span class="inline-code">map()</span></td><td>Intermediate</td><td>Transforms each element</td></tr>
<tr><td><span class="inline-code">sorted()</span></td><td>Intermediate</td><td>Sorts elements</td></tr>
<tr><td><span class="inline-code">distinct()</span></td><td>Intermediate</td><td>Removes duplicates</td></tr>
<tr><td><span class="inline-code">forEach()</span></td><td>Terminal</td><td>Performs action on each element</td></tr>
<tr><td><span class="inline-code">collect()</span></td><td>Terminal</td><td>Collects into a collection</td></tr>
<tr><td><span class="inline-code">reduce()</span></td><td>Terminal</td><td>Combines all elements into one</td></tr>
<tr><td><span class="inline-code">count()</span></td><td>Terminal</td><td>Counts elements</td></tr>
</tbody></table>`
            },
            {
                title: "Lambda Expressions",
                content: `<p><strong>Lambda expressions</strong> (Java 8+) are short, anonymous functions. They enable functional programming in Java.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Syntax: (parameters) -> expression
// Or:     (parameters) -> { statements; }

// Before lambdas (anonymous class)
Comparator<String> comp1 = new Comparator<String>() {
    @Override
    public int compare(String a, String b) {
        return a.length() - b.length();
    }
};

// With lambda — much cleaner!
Comparator<String> comp2 = (a, b) -> a.length() - b.length();

// Method reference — even shorter!
// When the lambda just calls an existing method
List<String> names = Arrays.asList("Charlie", "Alice", "Bob");
names.sort(String::compareToIgnoreCase);  // Method reference
names.forEach(System.out::println);       // Method reference</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Method references</strong> use <span class="inline-code">::</span> syntax and are shorthand for lambdas that just call a single method. <span class="inline-code">System.out::println</span> is equivalent to <span class="inline-code">x -> System.out.println(x)</span>.</div></div>`
            },
            {
                title: "Optional Class",
                content: `<p><strong>Optional</strong> (Java 8+) is a container that may or may not contain a value. It helps avoid <span class="inline-code">NullPointerException</span>.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.Optional;

// Creating Optionals
Optional<String> name = Optional.of("Alice");
Optional<String> empty = Optional.empty();
Optional<String> nullable = Optional.ofNullable(null);

// Using Optionals
name.isPresent();         // true
name.get();               // "Alice"
empty.orElse("Default");  // "Default"
nullable.orElseGet(() -> "Generated");  // "Generated"

// Chaining
Optional<String> result = Optional.of("hello world")
    .map(String::toUpperCase)
    .filter(s -> s.length() > 5);
System.out.println(result.get());  // HELLO WORLD</code></div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li>Use <strong>BufferedReader/Writer</strong> for efficient file I/O with try-with-resources</li>
<li><strong>Serialization</strong> saves objects to files; <span class="inline-code">transient</span> excludes fields</li>
<li><strong>Streams API</strong> = functional data processing pipelines (filter → map → collect)</li>
<li><strong>Lambdas</strong> are concise anonymous functions: <span class="inline-code">(params) -> expression</span></li>
<li><strong>Method references</strong> (<span class="inline-code">::</span>) are shorthand for simple lambdas</li>
<li><strong>Optional</strong> prevents NullPointerException with safe value wrapping</li>
</ul></div>`
            }
        ]
    }
};

window._MOD13 = {
    13: {
        title: "Multithreading & Concurrency",
        description: "Learn how to run tasks in parallel using threads, handle synchronization, and avoid common concurrency issues.",
        sections: [
            {
                title: "Threads Introduction",
                content: `<p>A <strong>thread</strong> is a lightweight sub-process — the smallest unit of execution. Java supports multithreading natively.</p>

<div class="diagram-container">
<svg viewBox="0 0 500 160" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="220" height="130" rx="10" fill="rgba(99,102,241,0.15)" stroke="#6366f1" stroke-width="2"/>
  <text x="120" y="35" fill="#6366f1" text-anchor="middle" font-size="13" font-weight="bold">Process (e.g., JVM)</text>
  <rect x="25" y="50" width="85" height="35" rx="6" fill="#06b6d4"/><text x="67" y="72" fill="white" text-anchor="middle" font-size="10" font-weight="bold">Thread 1</text>
  <rect x="25" y="95" width="85" height="35" rx="6" fill="#10b981"/><text x="67" y="117" fill="white" text-anchor="middle" font-size="10" font-weight="bold">Thread 2</text>
  <rect x="130" y="50" width="85" height="35" rx="6" fill="#f59e0b"/><text x="172" y="72" fill="white" text-anchor="middle" font-size="10" font-weight="bold">Thread 3</text>
  <text x="370" y="40" fill="#e2e8f0" text-anchor="middle" font-size="12">All threads share the</text>
  <text x="370" y="60" fill="#e2e8f0" text-anchor="middle" font-size="12">same memory space</text>
  <text x="370" y="85" fill="#94a3b8" text-anchor="middle" font-size="11">but have their own</text>
  <text x="370" y="105" fill="#94a3b8" text-anchor="middle" font-size="11">call stack</text>
</svg>
<div class="diagram-caption">A process contains multiple threads sharing memory</div>
</div>`
            },
            {
                title: "Creating Threads",
                content: `<p>Two ways to create threads:</p>

<div class="code-block"><div class="code-block-header"><span>Java — Extending Thread class</span></div><div class="code-block-body"><code>class MyThread extends Thread {
    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            System.out.println(Thread.currentThread().getName() + ": " + i);
        }
    }
}

MyThread t1 = new MyThread();
t1.start();  // start() creates a new thread and calls run()
// t1.run()  ← DON'T do this! It runs in the SAME thread</code></div></div>

<div class="code-block"><div class="code-block-header"><span>Java — Implementing Runnable (preferred)</span></div><div class="code-block-body"><code>class MyTask implements Runnable {
    @Override
    public void run() {
        System.out.println("Running in: " + Thread.currentThread().getName());
    }
}

Thread t = new Thread(new MyTask());
t.start();

// Even shorter with lambda:
Thread t2 = new Thread(() -> {
    System.out.println("Lambda thread running!");
});
t2.start();</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div>Prefer <strong>Runnable</strong> over extending Thread because Java doesn't support multiple inheritance. With Runnable, your class can still extend another class.</div></div>`
            },
            {
                title: "Thread Lifecycle",
                content: `<div class="diagram-container">
<svg viewBox="0 0 550 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="80" width="80" height="40" rx="8" fill="#6366f1"/><text x="50" y="105" fill="white" text-anchor="middle" font-size="11" font-weight="bold">NEW</text>
  <rect x="120" y="80" width="100" height="40" rx="8" fill="#06b6d4"/><text x="170" y="105" fill="white" text-anchor="middle" font-size="11" font-weight="bold">RUNNABLE</text>
  <rect x="250" y="80" width="100" height="40" rx="8" fill="#10b981"/><text x="300" y="105" fill="white" text-anchor="middle" font-size="11" font-weight="bold">RUNNING</text>
  <rect x="250" y="15" width="100" height="40" rx="8" fill="#f59e0b"/><text x="300" y="40" fill="white" text-anchor="middle" font-size="11" font-weight="bold">BLOCKED</text>
  <rect x="250" y="145" width="100" height="40" rx="8" fill="#f59e0b"/><text x="300" y="170" fill="white" text-anchor="middle" font-size="11" font-weight="bold">WAITING</text>
  <rect x="400" y="80" width="120" height="40" rx="8" fill="#ef4444"/><text x="460" y="105" fill="white" text-anchor="middle" font-size="11" font-weight="bold">TERMINATED</text>
  <line x1="90" y1="100" x2="120" y2="100" stroke="white" stroke-width="1.5" marker-end="url(#arrowhead)"/>
  <line x1="220" y1="100" x2="250" y2="100" stroke="white" stroke-width="1.5"/>
  <line x1="350" y1="100" x2="400" y2="100" stroke="white" stroke-width="1.5"/>
  <line x1="300" y1="80" x2="300" y2="55" stroke="#f59e0b" stroke-width="1.5"/>
  <line x1="300" y1="120" x2="300" y2="145" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="50" y="140" fill="#94a3b8" text-anchor="middle" font-size="9">new Thread()</text>
  <text x="170" y="140" fill="#94a3b8" text-anchor="middle" font-size="9">start()</text>
  <text x="460" y="140" fill="#94a3b8" text-anchor="middle" font-size="9">run() completes</text>
</svg>
<div class="diagram-caption">Thread Lifecycle States</div>
</div>`
            },
            {
                title: "Synchronization",
                content: `<p>When multiple threads access shared data, <strong>race conditions</strong> can occur. Use <span class="inline-code">synchronized</span> to prevent this.</p>

<div class="code-block"><div class="code-block-header"><span>Java — Race condition problem</span></div><div class="code-block-body"><code>class Counter {
    int count = 0;

    // Without synchronized — race condition!
    public void increment() {
        count++;  // Not atomic: read → modify → write
    }
}

// With synchronized — thread-safe
class SafeCounter {
    int count = 0;

    public synchronized void increment() {
        count++;  // Only one thread at a time
    }
}</code></div></div>

<div class="code-block"><div class="code-block-header"><span>Java — Synchronized block (finer control)</span></div><div class="code-block-body"><code>class BankAccount {
    private double balance;
    private final Object lock = new Object();

    public void transfer(double amount) {
        synchronized (lock) {  // Only lock this specific section
            balance += amount;
        }
    }
}</code></div></div>`
            },
            {
                title: "ExecutorService & Thread Pools",
                content: `<p>Creating threads manually is expensive. <strong>Thread pools</strong> reuse a fixed number of threads.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>import java.util.concurrent.*;

// Create a pool of 3 threads
ExecutorService executor = Executors.newFixedThreadPool(3);

// Submit tasks
for (int i = 0; i < 10; i++) {
    final int taskId = i;
    executor.submit(() -> {
        System.out.println("Task " + taskId + " on " +
            Thread.currentThread().getName());
    });
}

executor.shutdown();  // Graceful shutdown</code></div></div>

<h3>Callable & Future — Getting Results</h3>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>Callable<Integer> task = () -> {
    Thread.sleep(1000);
    return 42;
};

ExecutorService executor = Executors.newSingleThreadExecutor();
Future<Integer> future = executor.submit(task);

// future.get() blocks until result is ready
System.out.println("Result: " + future.get());  // 42
executor.shutdown();</code></div></div>`
            },
            {
                title: "Deadlock",
                content: `<p><strong>Deadlock</strong> occurs when two or more threads wait for each other to release locks, creating a circular dependency — nobody can proceed.</p>

<div class="code-block"><div class="code-block-header"><span>Java — Deadlock example</span></div><div class="code-block-body"><code>Object lockA = new Object();
Object lockB = new Object();

// Thread 1: locks A, then tries to lock B
new Thread(() -> {
    synchronized (lockA) {
        System.out.println("Thread 1: Locked A");
        synchronized (lockB) {  // Waits for Thread 2 to release B
            System.out.println("Thread 1: Locked B");
        }
    }
}).start();

// Thread 2: locks B, then tries to lock A
new Thread(() -> {
    synchronized (lockB) {
        System.out.println("Thread 2: Locked B");
        synchronized (lockA) {  // Waits for Thread 1 to release A
            System.out.println("Thread 2: Locked A");
        }
    }
}).start();
// DEADLOCK! Both threads wait forever.</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Prevention:</strong> Always acquire locks in the same order across all threads, use timeouts, or use <span class="inline-code">java.util.concurrent</span> utilities.</div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li>Threads enable parallel execution; create with <strong>Runnable</strong> (preferred) or extend <strong>Thread</strong></li>
<li>Use <span class="inline-code">start()</span> not <span class="inline-code">run()</span> to create a new thread</li>
<li><span class="inline-code">synchronized</span> prevents race conditions by allowing only one thread at a time</li>
<li><strong>ExecutorService</strong> manages thread pools for efficient thread reuse</li>
<li><strong>Callable/Future</strong> lets threads return values</li>
<li><strong>Deadlock</strong> = circular lock dependency; prevent by consistent lock ordering</li>
</ul></div>`
            }
        ]
    }
};

window._MOD14 = {
    14: {
        title: "Advanced Java Concepts",
        description: "Explore annotations, reflection, enums, inner classes, design patterns, and JVM internals.",
        sections: [
            {
                title: "Annotations",
                content: `<p><strong>Annotations</strong> provide metadata about code. They don't change behavior directly but can be read by the compiler or runtime tools.</p>

<h3>Built-in Annotations</h3>
<table class="comparison-table">
<thead><tr><th>Annotation</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><span class="inline-code">@Override</span></td><td>Ensures method overrides a parent method</td></tr>
<tr><td><span class="inline-code">@Deprecated</span></td><td>Marks code as outdated (generates warning)</td></tr>
<tr><td><span class="inline-code">@SuppressWarnings</span></td><td>Suppresses compiler warnings</td></tr>
<tr><td><span class="inline-code">@FunctionalInterface</span></td><td>Ensures interface has exactly one abstract method</td></tr>
</tbody></table>

<div class="code-block"><div class="code-block-header"><span>Java — Custom annotation</span></div><div class="code-block-body"><code>import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface TestInfo {
    String author();
    String date();
    int version() default 1;
}

class MyClass {
    @TestInfo(author = "Alice", date = "2024-01-15", version = 2)
    public void myMethod() {
        // ...
    }
}</code></div></div>`
            },
            {
                title: "Enums",
                content: `<p><strong>Enums</strong> represent a fixed set of constants. They're type-safe and can have fields, methods, and constructors.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Simple enum
enum Day {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY
}

// Enum with fields and methods
enum Planet {
    MERCURY(3.303e+23, 2.4397e6),
    VENUS(4.869e+24, 6.0518e6),
    EARTH(5.976e+24, 6.37814e6);

    private final double mass;
    private final double radius;

    Planet(double mass, double radius) {
        this.mass = mass;
        this.radius = radius;
    }

    double surfaceGravity() {
        final double G = 6.67300E-11;
        return G * mass / (radius * radius);
    }
}

Day today = Day.MONDAY;
System.out.println(today);           // MONDAY
System.out.println(today.ordinal()); // 0

for (Day d : Day.values()) {
    System.out.println(d);  // Prints all days
}</code></div></div>`
            },
            {
                title: "Inner & Nested Classes",
                content: `<p>Java supports classes defined inside other classes.</p>

<table class="comparison-table">
<thead><tr><th>Type</th><th>Keyword</th><th>Access Outer?</th></tr></thead>
<tbody>
<tr><td>Static Nested Class</td><td><span class="inline-code">static class Inner</span></td><td>Only static members</td></tr>
<tr><td>Inner Class (Non-static)</td><td><span class="inline-code">class Inner</span></td><td>All members (including private)</td></tr>
<tr><td>Local Class</td><td>Defined inside a method</td><td>Method's final/effectively final vars</td></tr>
<tr><td>Anonymous Class</td><td>No name, inline</td><td>Enclosing scope's final vars</td></tr>
</tbody></table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>class Outer {
    private int x = 10;

    // Inner class — can access outer's private members
    class Inner {
        void display() {
            System.out.println("x = " + x);  // Accesses Outer.x
        }
    }

    // Static nested class
    static class StaticNested {
        void display() {
            System.out.println("Static nested class");
        }
    }
}

// Usage
Outer outer = new Outer();
Outer.Inner inner = outer.new Inner();
inner.display();  // x = 10

Outer.StaticNested sn = new Outer.StaticNested();
sn.display();</code></div></div>`
            },
            {
                title: "Design Patterns — Singleton",
                content: `<p><strong>Design patterns</strong> are reusable solutions to common software design problems. The <strong>Singleton</strong> pattern ensures only ONE instance of a class exists.</p>

<div class="code-block"><div class="code-block-header"><span>Java — Singleton Pattern</span></div><div class="code-block-body"><code>public class Database {
    // 1. Private static instance
    private static Database instance;

    // 2. Private constructor — prevents external instantiation
    private Database() {
        System.out.println("Database connection created");
    }

    // 3. Public static method to get the instance
    public static Database getInstance() {
        if (instance == null) {
            instance = new Database();  // Created only once
        }
        return instance;
    }

    public void query(String sql) {
        System.out.println("Executing: " + sql);
    }
}

// Usage — always gets the SAME instance
Database db1 = Database.getInstance();
Database db2 = Database.getInstance();
System.out.println(db1 == db2);  // true — same object!</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Other common patterns:</strong> Factory (creates objects without specifying exact class), Observer (pub-sub notifications), Strategy (interchangeable algorithms), Builder (step-by-step object construction).</div></div>`
            },
            {
                title: "JVM Memory Areas",
                content: `<div class="diagram-container">
<svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg">
  <text x="300" y="20" fill="#e2e8f0" text-anchor="middle" font-size="14" font-weight="bold">JVM Memory Architecture</text>
  <rect x="10" y="35" width="170" height="80" rx="8" fill="rgba(99,102,241,0.2)" stroke="#6366f1" stroke-width="2"/>
  <text x="95" y="55" fill="#6366f1" text-anchor="middle" font-size="12" font-weight="bold">Heap</text>
  <text x="95" y="75" fill="#94a3b8" text-anchor="middle" font-size="10">Objects, Arrays</text>
  <text x="95" y="95" fill="#94a3b8" text-anchor="middle" font-size="10">Shared across threads</text>
  <text x="95" y="105" fill="#94a3b8" text-anchor="middle" font-size="9">GC manages this</text>

  <rect x="195" y="35" width="170" height="80" rx="8" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" stroke-width="2"/>
  <text x="280" y="55" fill="#06b6d4" text-anchor="middle" font-size="12" font-weight="bold">Stack</text>
  <text x="280" y="75" fill="#94a3b8" text-anchor="middle" font-size="10">Method frames</text>
  <text x="280" y="95" fill="#94a3b8" text-anchor="middle" font-size="10">Local vars, references</text>
  <text x="280" y="105" fill="#94a3b8" text-anchor="middle" font-size="9">Per thread</text>

  <rect x="380" y="35" width="210" height="80" rx="8" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2"/>
  <text x="485" y="55" fill="#10b981" text-anchor="middle" font-size="12" font-weight="bold">Method Area</text>
  <text x="485" y="75" fill="#94a3b8" text-anchor="middle" font-size="10">Class data, static vars</text>
  <text x="485" y="95" fill="#94a3b8" text-anchor="middle" font-size="10">Constant pool</text>
  <text x="485" y="105" fill="#94a3b8" text-anchor="middle" font-size="9">Shared across threads</text>

  <rect x="10" y="130" width="280" height="60" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/>
  <text x="150" y="155" fill="#f59e0b" text-anchor="middle" font-size="12" font-weight="bold">PC Register (per thread)</text>
  <text x="150" y="175" fill="#94a3b8" text-anchor="middle" font-size="10">Address of current instruction</text>

  <rect x="305" y="130" width="285" height="60" rx="8" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="2"/>
  <text x="447" y="155" fill="#ef4444" text-anchor="middle" font-size="12" font-weight="bold">Native Method Stack</text>
  <text x="447" y="175" fill="#94a3b8" text-anchor="middle" font-size="10">For native (non-Java) methods</text>
</svg>
<div class="diagram-caption">JVM Runtime Memory Areas</div>
</div>`
            },
            {
                title: "Garbage Collection",
                content: `<p>Java's <strong>Garbage Collector (GC)</strong> automatically reclaims memory from unreachable objects.</p>

<h3>How GC Works (Mark & Sweep)</h3>
<ol>
<li><strong>Mark:</strong> Starting from root references (stack, static fields), mark all reachable objects</li>
<li><strong>Sweep:</strong> Remove all unmarked (unreachable) objects</li>
<li><strong>Compact:</strong> (Optional) Move surviving objects together to reduce fragmentation</li>
</ol>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Object becomes eligible for GC when no references point to it:
String s = new String("Hello");
s = null;  // "Hello" object is now eligible for GC

// System.gc() — SUGGESTS garbage collection (not guaranteed)
System.gc();

// Memory leak example — objects added but never removed
List<Object> leakyList = new ArrayList<>();
while (true) {
    leakyList.add(new byte[1024 * 1024]);  // 1MB each
    // Never cleared → OutOfMemoryError eventually!
}</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Preventing memory leaks:</strong> Close resources (streams, connections), remove unused references from collections, avoid static collections that grow unbounded, and use weak references where appropriate.</div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>Annotations</strong> add metadata; custom annotations use <span class="inline-code">@interface</span></li>
<li><strong>Enums</strong> are type-safe constants that can have fields and methods</li>
<li><strong>Inner classes</strong> can access outer class's private members</li>
<li><strong>Singleton</strong> ensures one instance — private constructor + static getInstance()</li>
<li>JVM memory: <strong>Heap</strong> (objects), <strong>Stack</strong> (method frames), <strong>Method Area</strong> (class data)</li>
<li><strong>GC</strong> uses Mark & Sweep; prevent leaks by closing resources and clearing references</li>
<li>🎉 You've completed the entire Java curriculum!</li>
</ul></div>`
            }
        ]
    }
};
