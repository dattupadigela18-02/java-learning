window._MOD2 = {
    2: {
        title: "Variables, Data Types & Type Casting",
        description: "Master Java's type system, understand how data is stored in memory, and learn the rules of type conversion.",
        sections: [
            {
                title: "What are Variables?",
                content: `<p>In programming, a <strong>variable</strong> is a named container that holds a value in your computer's memory. Think of it as a labeled box in a warehouse — the label (variable name) tells you what's inside, and the box itself occupies a specific location on a shelf (memory address). Every time you create a variable in Java, you're essentially reserving a small chunk of the computer's RAM to store a piece of data that your program can read, modify, or use later.</p>

<p>Variables are fundamental to every Java program. Without them, you'd have no way to store user input, track scores in a game, hold the results of calculations, or manage any kind of state. They are the building blocks upon which all program logic is constructed.</p>

<div class="diagram-container">
<svg viewBox="0 0 750 380" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:750px;">
  <!-- Title -->
  <text x="375" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#6366f1">Variables in Memory (Stack)</text>
  
  <!-- Memory column -->
  <rect x="400" y="55" width="300" height="40" rx="6" fill="#1e1b4b" stroke="#6366f1" stroke-width="2"/>
  <text x="550" y="80" text-anchor="middle" font-size="14" font-weight="bold" fill="#c7d2fe">STACK MEMORY</text>
  
  <!-- Variable boxes in memory -->
  <rect x="400" y="105" width="300" height="55" rx="4" fill="#312e81" stroke="#6366f1" stroke-width="1.5"/>
  <text x="420" y="128" font-size="12" fill="#a5b4fc">Address: 0x7FF01</text>
  <text x="420" y="148" font-size="16" font-weight="bold" fill="#e0e7ff">age = 25</text>
  <text x="680" y="138" text-anchor="end" font-size="12" fill="#818cf8">int (4 bytes)</text>
  
  <rect x="400" y="170" width="300" height="55" rx="4" fill="#312e81" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="420" y="193" font-size="12" fill="#c4b5fd">Address: 0x7FF05</text>
  <text x="420" y="213" font-size="16" font-weight="bold" fill="#ede9fe">price = 9.99</text>
  <text x="680" y="203" text-anchor="end" font-size="12" fill="#a78bfa">double (8 bytes)</text>
  
  <rect x="400" y="235" width="300" height="55" rx="4" fill="#312e81" stroke="#06b6d4" stroke-width="1.5"/>
  <text x="420" y="258" font-size="12" fill="#a5f3fc">Address: 0x7FF0D</text>
  <text x="420" y="278" font-size="16" font-weight="bold" fill="#ecfeff">grade = 'A'</text>
  <text x="680" y="268" text-anchor="end" font-size="12" fill="#67e8f9">char (2 bytes)</text>
  
  <rect x="400" y="300" width="300" height="55" rx="4" fill="#312e81" stroke="#10b981" stroke-width="1.5"/>
  <text x="420" y="323" font-size="12" fill="#a7f3d0">Address: 0x7FF0F</text>
  <text x="420" y="343" font-size="16" font-weight="bold" fill="#ecfdf5">isActive = true</text>
  <text x="680" y="333" text-anchor="end" font-size="12" fill="#6ee7b7">boolean</text>
  
  <!-- Warehouse analogy -->
  <rect x="40" y="55" width="300" height="40" rx="6" fill="#1e1b4b" stroke="#f59e0b" stroke-width="2"/>
  <text x="190" y="80" text-anchor="middle" font-size="14" font-weight="bold" fill="#fef3c7">WAREHOUSE ANALOGY</text>
  
  <!-- Boxes -->
  <rect x="40" y="105" width="300" height="55" rx="4" fill="#451a03" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="60" y="128" font-size="12" fill="#fde68a">📦 Box labeled "age"</text>
  <text x="60" y="148" font-size="16" font-weight="bold" fill="#fefce8">Contains: 25</text>
  
  <rect x="40" y="170" width="300" height="55" rx="4" fill="#451a03" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="60" y="193" font-size="12" fill="#fde68a">📦 Box labeled "price"</text>
  <text x="60" y="213" font-size="16" font-weight="bold" fill="#fefce8">Contains: 9.99</text>
  
  <rect x="40" y="235" width="300" height="55" rx="4" fill="#451a03" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="60" y="258" font-size="12" fill="#fde68a">📦 Box labeled "grade"</text>
  <text x="60" y="278" font-size="16" font-weight="bold" fill="#fefce8">Contains: 'A'</text>
  
  <rect x="40" y="300" width="300" height="55" rx="4" fill="#451a03" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="60" y="323" font-size="12" fill="#fde68a">📦 Box labeled "isActive"</text>
  <text x="60" y="343" font-size="16" font-weight="bold" fill="#fefce8">Contains: true</text>
  
  <!-- Arrows connecting analogy to memory -->
  <line x1="340" y1="132" x2="400" y2="132" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="340" y1="197" x2="400" y2="197" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="340" y1="262" x2="400" y2="262" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="340" y1="327" x2="400" y2="327" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5,3"/>
</svg>
<div class="diagram-caption">Variables are like labeled boxes in a warehouse — each has a name, a value, and a specific memory address</div>
</div>

<h3>Three Stages of a Variable's Life</h3>

<p>In Java, working with variables involves three key concepts that are important to distinguish:</p>

<p><strong>1. Declaration</strong> — This tells the compiler: "I need a box of this type with this label." You specify the data type and the variable name. At this point, no value is assigned (for local variables), and using the variable before assigning a value will cause a compilation error.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Declaration: reserve memory, no value yet
int age;
double salary;
String name;</code></div></div>

<p><strong>2. Initialization</strong> — This means assigning a value to the variable for the very first time. Once initialized, the variable can be safely used in expressions, printed, or passed to methods.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Initialization: assign value for the first time
age = 25;
salary = 75000.50;
name = "Alice";</code></div></div>

<p><strong>3. Declaration + Initialization (Combined)</strong> — The most common approach is to declare and initialize a variable in a single statement. This is considered best practice because it ensures the variable always has a valid value from the moment it's created.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Combined: declare and initialize in one step
int age = 25;
double salary = 75000.50;
String name = "Alice";
boolean isEmployed = true;
char grade = 'A';</code></div></div>

<h3>Variable Naming Rules</h3>

<p>Java enforces strict rules about what constitutes a valid variable name (also called an <strong>identifier</strong>). Understanding these rules is essential to writing code that compiles correctly:</p>

<ul>
<li><strong>Must begin with</strong> a letter (a-z, A-Z), an underscore (<span class="inline-code">_</span>), or a dollar sign (<span class="inline-code">$</span>)</li>
<li><strong>After the first character</strong>, may contain letters, digits (0-9), underscores, or dollar signs</li>
<li><strong>Cannot be a reserved keyword</strong> (like <span class="inline-code">int</span>, <span class="inline-code">class</span>, <span class="inline-code">return</span>, <span class="inline-code">if</span>, etc.)</li>
<li><strong>Case-sensitive</strong> — <span class="inline-code">age</span>, <span class="inline-code">Age</span>, and <span class="inline-code">AGE</span> are three different variables</li>
<li><strong>No spaces allowed</strong> — use camelCase for multi-word names</li>
<li><strong>No length limit</strong> — but keep names meaningful and reasonably short</li>
</ul>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// ✅ Valid variable names
int age = 25;
int _count = 0;
int $price = 100;
int myAge = 25;
int student1Score = 95;
int numberOfStudents = 30;
double _salary2024 = 50000.0;

// ❌ Invalid variable names
// int 1stPlace = 1;     // Cannot start with digit
// int my age = 25;      // Cannot contain spaces
// int my-score = 90;    // Cannot contain hyphens
// int class = 10;       // Cannot use reserved keywords
// int #total = 100;     // Cannot start with #
// int float = 3.14;     // 'float' is a reserved keyword</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Best Practice:</strong> Always use descriptive, meaningful variable names. <span class="inline-code">studentAge</span> is far better than <span class="inline-code">x</span> or <span class="inline-code">sa</span>. Your code should read like prose — someone looking at it for the first time should understand what each variable represents. This is not just about aesthetics; it significantly reduces bugs and makes maintenance easier.</div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Common Pitfall:</strong> In Java, local variables (those declared inside methods) are <strong>not</strong> automatically initialized. If you try to use a local variable before assigning it a value, the compiler will throw an error: <span class="inline-code">"variable might not have been initialized"</span>. Instance variables (class fields), on the other hand, receive default values automatically (0 for numbers, false for boolean, null for objects).</div></div>`
            },
            {
                title: "Primitive Data Types",
                content: `<p>Java is a <strong>statically-typed</strong> language, which means every variable must be declared with a specific data type before it can be used. The compiler uses this type information to allocate the right amount of memory, enforce type safety, and optimize performance. Java provides <strong>8 primitive data types</strong> that serve as the foundational building blocks for all data manipulation in the language.</p>

<p>These 8 primitives are divided into four categories:</p>
<ul>
<li><strong>Integer types</strong>: <span class="inline-code">byte</span>, <span class="inline-code">short</span>, <span class="inline-code">int</span>, <span class="inline-code">long</span> — for whole numbers</li>
<li><strong>Floating-point types</strong>: <span class="inline-code">float</span>, <span class="inline-code">double</span> — for decimal numbers</li>
<li><strong>Character type</strong>: <span class="inline-code">char</span> — for single Unicode characters</li>
<li><strong>Boolean type</strong>: <span class="inline-code">boolean</span> — for true/false values</li>
</ul>

<p>Unlike reference types (which store addresses pointing to objects on the heap), primitive types store their actual values directly in the stack memory. This makes them faster to access and more memory-efficient — a critical consideration in performance-sensitive applications.</p>

<h3>Complete Primitive Data Types Reference</h3>

<table class="comparison-table">
<thead>
<tr><th>Type</th><th>Size (bytes)</th><th>Size (bits)</th><th>Default Value</th><th>Range</th><th>Example</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">byte</span></td><td>1</td><td>8</td><td>0</td><td>-128 to 127</td><td><span class="inline-code">byte b = 100;</span></td></tr>
<tr><td><span class="inline-code">short</span></td><td>2</td><td>16</td><td>0</td><td>-32,768 to 32,767</td><td><span class="inline-code">short s = 30000;</span></td></tr>
<tr><td><span class="inline-code">int</span></td><td>4</td><td>32</td><td>0</td><td>-2<sup>31</sup> to 2<sup>31</sup>-1</td><td><span class="inline-code">int i = 100000;</span></td></tr>
<tr><td><span class="inline-code">long</span></td><td>8</td><td>64</td><td>0L</td><td>-2<sup>63</sup> to 2<sup>63</sup>-1</td><td><span class="inline-code">long l = 100000L;</span></td></tr>
<tr><td><span class="inline-code">float</span></td><td>4</td><td>32</td><td>0.0f</td><td>±3.4 × 10<sup>38</sup></td><td><span class="inline-code">float f = 3.14f;</span></td></tr>
<tr><td><span class="inline-code">double</span></td><td>8</td><td>64</td><td>0.0d</td><td>±1.7 × 10<sup>308</sup></td><td><span class="inline-code">double d = 3.14159;</span></td></tr>
<tr><td><span class="inline-code">char</span></td><td>2</td><td>16</td><td>'\\u0000'</td><td>0 to 65,535</td><td><span class="inline-code">char c = 'A';</span></td></tr>
<tr><td><span class="inline-code">boolean</span></td><td>JVM-specific</td><td>JVM-specific</td><td>false</td><td>true / false</td><td><span class="inline-code">boolean b = true;</span></td></tr>
</tbody>
</table>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Why is boolean "JVM-specific"?</strong> The Java Language Specification does not define the exact size of a <span class="inline-code">boolean</span>. While it logically needs only 1 bit, most JVM implementations use 1 byte (8 bits) for individual booleans and 1 bit per element in boolean arrays. The actual implementation depends on the JVM vendor and platform.</div></div>

<h3>Integer Types in Detail</h3>

<p>The four integer types differ only in the amount of memory they consume and, consequently, the range of values they can represent. For everyday programming, <span class="inline-code">int</span> is the default choice. Use <span class="inline-code">long</span> when you need to handle very large numbers (like timestamps in milliseconds, or population counts), and <span class="inline-code">byte</span>/<span class="inline-code">short</span> when memory optimization is critical (e.g., processing large arrays of small numbers).</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// byte: 1 byte, range -128 to 127
byte temperature = -20;
byte maxByte = 127;
// byte overflow = 128;  // ERROR: out of range

// short: 2 bytes, range -32,768 to 32,767
short year = 2024;
short elevation = -413;  // Dead Sea elevation in meters

// int: 4 bytes (DEFAULT for integer literals)
int population = 1400000000;
int distance = 384400;  // Moon distance in km
int hexValue = 0xFF;    // Hexadecimal literal (255)
int binValue = 0b1010;  // Binary literal (10)
int withUnderscore = 1_000_000;  // Underscores for readability

// long: 8 bytes (suffix L required)
long worldPopulation = 8_000_000_000L;
long lightSpeed = 299_792_458L;  // meters per second
long nanoseconds = System.nanoTime();</code></div></div>

<h3>Floating-Point Types in Detail</h3>

<p>Floating-point types are used for numbers with decimal points. <span class="inline-code">double</span> is the default for decimal literals in Java and provides roughly 15-16 significant decimal digits of precision. <span class="inline-code">float</span> provides about 6-7 significant digits but uses half the memory. For most applications, <span class="inline-code">double</span> is preferred for its superior precision.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// float: 4 bytes, ~7 significant digits (suffix f required)
float pi = 3.14159f;
float temperature = 98.6f;
float price = 19.99f;

// double: 8 bytes, ~15-16 significant digits (DEFAULT for decimals)
double precisePi = 3.141592653589793;
double avogadro = 6.022e23;      // Scientific notation
double planck = 6.626e-34;       // Very small number
double bankBalance = 1234567.89;  // Prefer for financial (but BigDecimal is best)

// Precision comparison
float floatCalc = 1.0f / 3.0f;
double doubleCalc = 1.0 / 3.0;
System.out.println("float:  " + floatCalc);   // 0.33333334
System.out.println("double: " + doubleCalc);  // 0.3333333333333333</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Floating-Point Precision Warning:</strong> Floating-point numbers use IEEE 754 representation and cannot represent all decimal values exactly. For example, <span class="inline-code">0.1 + 0.2</span> does not equal <span class="inline-code">0.3</span> in floating-point arithmetic — it produces <span class="inline-code">0.30000000000000004</span>. For financial calculations or anywhere exact decimal precision is required, use <span class="inline-code">java.math.BigDecimal</span> instead.</div></div>

<h3>Character and Boolean Types</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// char: 2 bytes, stores a single Unicode character
char letter = 'A';
char digit = '9';
char symbol = '@';
char unicode = '\u0041';   // Unicode for 'A'
char newline = '\n';        // Escape character
char tab = '\t';            // Tab character
char copyrightSymbol = '©'; // Extended Unicode

// char is internally an unsigned integer (0 to 65535)
char c = 65;               // Same as 'A' (ASCII value)
System.out.println(c);     // Prints: A

// boolean: true or false only
boolean isJavaFun = true;
boolean isRaining = false;
boolean isAdult = (age >= 18);  // Result of expression
boolean hasPermission = isAdult && isEmployed;  // Logical AND</code></div></div>

<h3>Relative Memory Sizes</h3>

<div class="diagram-container">
<svg viewBox="0 0 750 340" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:750px;">
  <text x="375" y="30" text-anchor="middle" font-size="18" font-weight="bold" fill="#6366f1">Relative Memory Sizes of Primitive Types</text>
  
  <!-- byte - 1 unit -->
  <rect x="50" y="60" width="40" height="35" rx="4" fill="#6366f1"/>
  <text x="70" y="82" text-anchor="middle" font-size="11" font-weight="bold" fill="white">1B</text>
  <text x="70" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#c7d2fe">byte</text>
  
  <!-- short - 2 units -->
  <rect x="120" y="60" width="80" height="35" rx="4" fill="#8b5cf6"/>
  <text x="160" y="82" text-anchor="middle" font-size="11" font-weight="bold" fill="white">2 Bytes</text>
  <text x="160" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#c4b5fd">short</text>
  
  <!-- char - 2 units -->
  <rect x="230" y="60" width="80" height="35" rx="4" fill="#06b6d4"/>
  <text x="270" y="82" text-anchor="middle" font-size="11" font-weight="bold" fill="white">2 Bytes</text>
  <text x="270" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#a5f3fc">char</text>
  
  <!-- int - 4 units -->
  <rect x="50" y="140" width="160" height="35" rx="4" fill="#10b981"/>
  <text x="130" y="162" text-anchor="middle" font-size="11" font-weight="bold" fill="white">4 Bytes</text>
  <text x="130" y="192" text-anchor="middle" font-size="12" font-weight="bold" fill="#a7f3d0">int</text>
  
  <!-- float - 4 units -->
  <rect x="240" y="140" width="160" height="35" rx="4" fill="#f59e0b"/>
  <text x="320" y="162" text-anchor="middle" font-size="11" font-weight="bold" fill="white">4 Bytes</text>
  <text x="320" y="192" text-anchor="middle" font-size="12" font-weight="bold" fill="#fde68a">float</text>
  
  <!-- long - 8 units -->
  <rect x="50" y="220" width="320" height="35" rx="4" fill="#ef4444"/>
  <text x="210" y="242" text-anchor="middle" font-size="11" font-weight="bold" fill="white">8 Bytes</text>
  <text x="210" y="272" text-anchor="middle" font-size="12" font-weight="bold" fill="#fca5a5">long</text>
  
  <!-- double - 8 units -->
  <rect x="400" y="220" width="320" height="35" rx="4" fill="#ec4899"/>
  <text x="560" y="242" text-anchor="middle" font-size="11" font-weight="bold" fill="white">8 Bytes</text>
  <text x="560" y="272" text-anchor="middle" font-size="12" font-weight="bold" fill="#f9a8d4">double</text>
  
  <!-- boolean note -->
  <rect x="430" y="60" width="280" height="55" rx="6" fill="#1e1b4b" stroke="#6366f1" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="570" y="82" text-anchor="middle" font-size="12" fill="#a5b4fc">boolean: JVM-specific size</text>
  <text x="570" y="100" text-anchor="middle" font-size="11" fill="#818cf8">(typically 1 byte, logically 1 bit)</text>
  
  <!-- Scale indicator -->
  <rect x="50" y="300" width="40" height="15" rx="2" fill="#374151"/>
  <text x="100" y="312" font-size="11" fill="#9ca3af">= 1 Byte (8 bits)</text>
</svg>
<div class="diagram-caption">Visual comparison of memory consumed by each primitive type — notice how long and double use 8× more memory than byte</div>
</div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Choosing the Right Type:</strong> For most integer operations, use <span class="inline-code">int</span>. It's the "Goldilocks" type — large enough for most use cases and optimized by the JVM for 32/64-bit processors. Use <span class="inline-code">long</span> only when <span class="inline-code">int</span>'s range (~2.1 billion) isn't sufficient. Use <span class="inline-code">byte</span> or <span class="inline-code">short</span> only when you're working with large arrays where memory savings are significant. For decimals, prefer <span class="inline-code">double</span> over <span class="inline-code">float</span> unless memory is extremely constrained.</div></div>`
            },
            {
                title: "Reference Types & Strings",
                content: `<p>While primitive types store actual values directly in memory, <strong>reference types</strong> work fundamentally differently. A reference variable doesn't hold the data itself — instead, it stores a <strong>memory address</strong> (a reference or pointer) that points to an object located on the <strong>heap</strong>. This distinction is one of the most important concepts in Java programming and has implications for how data is passed to methods, compared, and garbage-collected.</p>

<p>Every type in Java that is not one of the 8 primitives is a reference type. This includes:</p>
<ul>
<li><strong>Classes</strong> — <span class="inline-code">String</span>, <span class="inline-code">Scanner</span>, <span class="inline-code">ArrayList</span>, and any custom class you define</li>
<li><strong>Interfaces</strong> — <span class="inline-code">List</span>, <span class="inline-code">Comparable</span>, <span class="inline-code">Runnable</span></li>
<li><strong>Arrays</strong> — Even arrays of primitives like <span class="inline-code">int[]</span> are reference types</li>
<li><strong>Enums</strong> — Custom enumeration types</li>
</ul>

<h3>Primitive vs. Reference Types: Key Differences</h3>

<table class="comparison-table">
<thead>
<tr><th>Feature</th><th>Primitive Types</th><th>Reference Types</th></tr>
</thead>
<tbody>
<tr><td><strong>Stores</strong></td><td>Actual value</td><td>Memory address (reference)</td></tr>
<tr><td><strong>Memory Location</strong></td><td>Stack</td><td>Reference on Stack, Object on Heap</td></tr>
<tr><td><strong>Default Value</strong></td><td>Type-specific (0, false, '\\u0000')</td><td>null</td></tr>
<tr><td><strong>Can be null?</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>Has methods?</strong></td><td>No</td><td>Yes</td></tr>
<tr><td><strong>== compares</strong></td><td>Values</td><td>References (memory addresses)</td></tr>
<tr><td><strong>Examples</strong></td><td>int, double, boolean, char</td><td>String, Array, Object, Scanner</td></tr>
<tr><td><strong>Size</strong></td><td>Fixed (1 to 8 bytes)</td><td>Varies (object-dependent)</td></tr>
</tbody>
</table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Primitive: value is stored directly
int x = 10;
int y = x;      // y gets a COPY of x's value
y = 20;         // Changing y does NOT affect x
System.out.println(x);  // 10 (unchanged)

// Reference: address is stored, not the object itself
int[] arr1 = {1, 2, 3};
int[] arr2 = arr1;       // arr2 gets a COPY of the REFERENCE (same object!)
arr2[0] = 99;            // Modifying through arr2 CHANGES arr1's data
System.out.println(arr1[0]);  // 99 (changed!!)

// null: reference that points to nothing
String name = null;
// name.length();  // NullPointerException at runtime!</code></div></div>

<h3>The String Type</h3>

<p><span class="inline-code">String</span> is Java's most commonly used reference type. It represents a sequence of characters and is <strong>immutable</strong> — once a String object is created, its value cannot be changed. Any operation that appears to modify a String actually creates a new String object. This design choice provides thread safety and enables an important optimization called the <strong>String Pool</strong>.</p>

<h3>String Pool (String Intern Pool)</h3>

<p>The String Pool is a special area of memory within the heap where Java stores unique string literals. When you create a string using a literal (e.g., <span class="inline-code">"Hello"</span>), Java first checks the pool to see if an identical string already exists. If it does, Java returns a reference to the existing string rather than creating a new object. This saves memory when the same string value appears multiple times in your program.</p>

<p>However, when you create a string using the <span class="inline-code">new</span> keyword, Java always creates a new object on the heap, bypassing the pool. This is an important distinction that affects how string comparison works.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// String literal: uses the String Pool
String s1 = "Hello";
String s2 = "Hello";
System.out.println(s1 == s2);      // true (same reference from pool)
System.out.println(s1.equals(s2)); // true (same content)

// new String(): creates new object on heap (NOT from pool)
String s3 = new String("Hello");
String s4 = new String("Hello");
System.out.println(s3 == s4);      // false (different references!)
System.out.println(s3.equals(s4)); // true (same content)

// Comparing literal with new
System.out.println(s1 == s3);      // false (different objects)
System.out.println(s1.equals(s3)); // true (same content)

// intern(): explicitly adds to pool / returns pool reference
String s5 = s3.intern();
System.out.println(s1 == s5);      // true (both from pool now)</code></div></div>

<div class="diagram-container">
<svg viewBox="0 0 780 420" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:780px;">
  <text x="390" y="28" text-anchor="middle" font-size="18" font-weight="bold" fill="#6366f1">String Pool &amp; Heap Memory</text>
  
  <!-- Stack section -->
  <rect x="30" y="50" width="180" height="350" rx="8" fill="#1e1b4b" stroke="#6366f1" stroke-width="2"/>
  <text x="120" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#c7d2fe">STACK</text>
  
  <rect x="45" y="90" width="150" height="40" rx="4" fill="#312e81" stroke="#6366f1" stroke-width="1"/>
  <text x="120" y="115" text-anchor="middle" font-size="13" font-weight="bold" fill="#e0e7ff">s1 → 0x100</text>
  
  <rect x="45" y="140" width="150" height="40" rx="4" fill="#312e81" stroke="#6366f1" stroke-width="1"/>
  <text x="120" y="165" text-anchor="middle" font-size="13" font-weight="bold" fill="#e0e7ff">s2 → 0x100</text>
  
  <rect x="45" y="200" width="150" height="40" rx="4" fill="#312e81" stroke="#8b5cf6" stroke-width="1"/>
  <text x="120" y="225" text-anchor="middle" font-size="13" font-weight="bold" fill="#ede9fe">s3 → 0x200</text>
  
  <rect x="45" y="250" width="150" height="40" rx="4" fill="#312e81" stroke="#8b5cf6" stroke-width="1"/>
  <text x="120" y="275" text-anchor="middle" font-size="13" font-weight="bold" fill="#ede9fe">s4 → 0x300</text>
  
  <!-- Heap section -->
  <rect x="260" y="50" width="490" height="350" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
  <text x="505" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#a7f3d0">HEAP MEMORY</text>
  
  <!-- String Pool inside Heap -->
  <rect x="280" y="90" width="220" height="140" rx="6" fill="#1a1a2e" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,3"/>
  <text x="390" y="115" text-anchor="middle" font-size="13" font-weight="bold" fill="#fde68a">STRING POOL</text>
  
  <rect x="300" y="130" width="180" height="40" rx="4" fill="#451a03" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="390" y="147" text-anchor="middle" font-size="11" fill="#fde68a">0x100</text>
  <text x="390" y="163" text-anchor="middle" font-size="14" font-weight="bold" fill="#fefce8">"Hello"</text>
  
  <rect x="300" y="180" width="180" height="35" rx="4" fill="#451a03" stroke="#f59e0b" stroke-width="1"/>
  <text x="390" y="202" text-anchor="middle" font-size="12" fill="#fde68a">"World", "Java", ...</text>
  
  <!-- Non-pool heap objects -->
  <rect x="530" y="130" width="200" height="50" rx="4" fill="#1e1b4b" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="630" y="150" text-anchor="middle" font-size="11" fill="#c4b5fd">0x200</text>
  <text x="630" y="170" text-anchor="middle" font-size="14" font-weight="bold" fill="#ede9fe">"Hello" (new)</text>
  
  <rect x="530" y="200" width="200" height="50" rx="4" fill="#1e1b4b" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="630" y="220" text-anchor="middle" font-size="11" fill="#c4b5fd">0x300</text>
  <text x="630" y="240" text-anchor="middle" font-size="14" font-weight="bold" fill="#ede9fe">"Hello" (new)</text>
  
  <!-- Arrows from stack to heap -->
  <line x1="195" y1="110" x2="298" y2="150" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowGold)"/>
  <line x1="195" y1="160" x2="298" y2="150" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowGold)"/>
  <line x1="195" y1="220" x2="528" y2="155" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arrowPurple)"/>
  <line x1="195" y1="270" x2="528" y2="225" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arrowPurple)"/>
  
  <!-- Annotations -->
  <rect x="280" y="280" width="450" height="100" rx="6" fill="#1a1a2e" stroke="#06b6d4" stroke-width="1"/>
  <text x="300" y="305" font-size="12" font-weight="bold" fill="#67e8f9">Key Observations:</text>
  <text x="300" y="325" font-size="11" fill="#a5f3fc">• s1 and s2 point to the SAME object in the String Pool</text>
  <text x="300" y="345" font-size="11" fill="#a5f3fc">• s3 and s4 are SEPARATE objects on the heap (created with new)</text>
  <text x="300" y="365" font-size="11" fill="#a5f3fc">• All four contain "Hello" but s1==s2 is true, s3==s4 is false</text>
  
  <!-- Arrow markers -->
  <defs>
    <marker id="arrowGold" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 Z" fill="#f59e0b"/>
    </marker>
    <marker id="arrowPurple" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 Z" fill="#8b5cf6"/>
    </marker>
  </defs>
</svg>
<div class="diagram-caption">String literals share objects from the String Pool, while <code>new String()</code> always creates separate heap objects — use <code>.equals()</code> for content comparison</div>
</div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Critical Rule:</strong> Always use <span class="inline-code">.equals()</span> to compare String content, never <span class="inline-code">==</span>. The <span class="inline-code">==</span> operator compares references (memory addresses), not values. Two strings can have identical content but be different objects in memory. Using <span class="inline-code">==</span> for string comparison is one of the most common bugs in Java programs.</div></div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Common String operations
String greeting = "Hello, World!";

// Length
int len = greeting.length();           // 13

// Character access
char first = greeting.charAt(0);       // 'H'

// Substring
String sub = greeting.substring(0, 5); // "Hello"

// Case conversion
String upper = greeting.toUpperCase(); // "HELLO, WORLD!"
String lower = greeting.toLowerCase(); // "hello, world!"

// Search
int index = greeting.indexOf("World"); // 7
boolean has = greeting.contains("Hello"); // true

// Concatenation (creates new String objects)
String name = "Alice";
String message = "Hello, " + name + "!";  // "Hello, Alice!"

// String immutability: original is never modified
String original = "Java";
String modified = original.concat(" Programming");
System.out.println(original);  // "Java" (unchanged!)
System.out.println(modified);  // "Java Programming" (new object)</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Performance Tip:</strong> Since strings are immutable, concatenating strings in a loop creates many intermediate objects. For heavy string manipulation, use <span class="inline-code">StringBuilder</span> (single-threaded) or <span class="inline-code">StringBuffer</span> (thread-safe) instead. These mutable classes modify an internal buffer rather than creating new objects each time.</div></div>`
            },
            {
                title: "Type Casting",
                content: `<p><strong>Type casting</strong> (also called type conversion) is the process of converting a value from one data type to another. Since Java is a strongly typed language, you cannot freely mix types in expressions and assignments — the compiler enforces strict type compatibility. Understanding when and how type casting occurs is essential for writing correct Java programs and avoiding subtle data-loss bugs.</p>

<p>Java supports two main types of casting:</p>
<ul>
<li><strong>Widening (Implicit) Casting</strong> — automatic, safe, no data loss</li>
<li><strong>Narrowing (Explicit) Casting</strong> — manual, risky, possible data loss</li>
</ul>

<h3>Widening Casting (Implicit / Automatic)</h3>

<p>Widening casting happens <strong>automatically</strong> when you assign a value of a smaller type to a larger type. Since the destination type can hold all possible values of the source type, no data is lost and no explicit cast is needed. The compiler handles this silently.</p>

<p>The widening path follows this hierarchy:</p>

<div class="flow-step">byte</div><span class="flow-arrow">→</span>
<div class="flow-step">short</div><span class="flow-arrow">→</span>
<div class="flow-step">int</div><span class="flow-arrow">→</span>
<div class="flow-step">long</div><span class="flow-arrow">→</span>
<div class="flow-step">float</div><span class="flow-arrow">→</span>
<div class="flow-step">double</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Widening: automatic, safe conversions
byte b = 42;
short s = b;      // byte → short (automatic)
int i = s;        // short → int (automatic)
long l = i;       // int → long (automatic)
float f = l;      // long → float (automatic)
double d = f;     // float → double (automatic)

System.out.println("byte:   " + b);   // 42
System.out.println("short:  " + s);   // 42
System.out.println("int:    " + i);   // 42
System.out.println("long:   " + l);   // 42
System.out.println("float:  " + f);   // 42.0
System.out.println("double: " + d);   // 42.0

// Widening in expressions
int x = 10;
double result = x + 2.5;  // x is automatically widened to double
System.out.println(result); // 12.5

// char to int (widening)
char letter = 'A';
int ascii = letter;  // Automatic: 'A' becomes 65
System.out.println(ascii); // 65</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Subtle Precision Loss:</strong> While widening from <span class="inline-code">int</span>/<span class="inline-code">long</span> to <span class="inline-code">float</span> is considered a widening conversion, it can actually lose precision (not magnitude). A <span class="inline-code">float</span> has only ~7 significant digits, so large <span class="inline-code">int</span> values may be rounded. For example, <span class="inline-code">int i = 123456789; float f = i;</span> results in <span class="inline-code">f</span> being <span class="inline-code">1.23456792E8</span> — not exactly the original value. For exact conversion, use <span class="inline-code">double</span>.</div></div>

<h3>Narrowing Casting (Explicit / Manual)</h3>

<p>Narrowing casting is required when you want to assign a value of a larger type to a smaller type. Since the destination type cannot represent all values of the source type, data loss is possible — the extra bits are simply truncated. Java requires you to explicitly acknowledge this risk by using the <strong>cast operator</strong>: <span class="inline-code">(targetType)</span>.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Narrowing: manual, potentially lossy
double d = 9.78;
float f = (float) d;       // double → float (explicit)
long l = (long) d;          // double → long (truncates decimal: 9)
int i = (int) l;            // long → int (explicit)
short s = (short) i;        // int → short (explicit)
byte b = (byte) s;          // short → byte (explicit)

System.out.println("double: " + d);   // 9.78
System.out.println("float:  " + f);   // 9.78
System.out.println("long:   " + l);   // 9 (decimal truncated!)
System.out.println("int:    " + i);   // 9
System.out.println("short:  " + s);   // 9
System.out.println("byte:   " + b);   // 9

// ⚠️ Data loss example: value exceeds target range
int bigValue = 130;
byte smallByte = (byte) bigValue;
System.out.println(smallByte);  // -126 (overflow! 130 wraps around)

// ⚠️ Decimal truncation (NOT rounding)
double pi = 3.99;
int truncated = (int) pi;
System.out.println(truncated);  // 3 (not 4! decimal part is dropped)

// To round properly, use Math.round()
long rounded = Math.round(pi);
System.out.println(rounded);    // 4</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Overflow Danger:</strong> When narrowing causes a value to exceed the target type's range, Java doesn't throw an error — it silently wraps around using modular arithmetic. The value 130 as a <span class="inline-code">byte</span> becomes -126 because <span class="inline-code">byte</span> only holds -128 to 127. This silent overflow is a common source of hard-to-find bugs. Always validate that values are within range before narrowing.</div></div>

<h3>Type Casting Hierarchy</h3>

<div class="diagram-container">
<svg viewBox="0 0 750 380" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:750px;">
  <text x="375" y="28" text-anchor="middle" font-size="18" font-weight="bold" fill="#6366f1">Type Casting Hierarchy</text>
  
  <!-- Widening arrow (left side) -->
  <text x="65" y="195" text-anchor="middle" font-size="13" font-weight="bold" fill="#10b981" transform="rotate(-90, 65, 195)">WIDENING (Automatic) →</text>
  
  <!-- Narrowing arrow (right side) -->
  <text x="710" y="195" text-anchor="middle" font-size="13" font-weight="bold" fill="#ef4444" transform="rotate(90, 710, 195)">NARROWING (Manual) →</text>
  
  <!-- Type boxes arranged vertically -->
  <rect x="250" y="50" width="220" height="40" rx="20" fill="#312e81" stroke="#6366f1" stroke-width="2"/>
  <text x="360" y="75" text-anchor="middle" font-size="15" font-weight="bold" fill="white">byte (1 byte)</text>
  
  <rect x="250" y="105" width="220" height="40" rx="20" fill="#312e81" stroke="#8b5cf6" stroke-width="2"/>
  <text x="360" y="130" text-anchor="middle" font-size="15" font-weight="bold" fill="white">short (2 bytes)</text>
  
  <rect x="250" y="160" width="220" height="40" rx="20" fill="#312e81" stroke="#06b6d4" stroke-width="2"/>
  <text x="360" y="185" text-anchor="middle" font-size="15" font-weight="bold" fill="white">int (4 bytes)</text>
  
  <rect x="250" y="215" width="220" height="40" rx="20" fill="#312e81" stroke="#10b981" stroke-width="2"/>
  <text x="360" y="240" text-anchor="middle" font-size="15" font-weight="bold" fill="white">long (8 bytes)</text>
  
  <rect x="250" y="270" width="220" height="40" rx="20" fill="#312e81" stroke="#f59e0b" stroke-width="2"/>
  <text x="360" y="295" text-anchor="middle" font-size="15" font-weight="bold" fill="white">float (4 bytes)</text>
  
  <rect x="250" y="325" width="220" height="40" rx="20" fill="#312e81" stroke="#ef4444" stroke-width="2"/>
  <text x="360" y="350" text-anchor="middle" font-size="15" font-weight="bold" fill="white">double (8 bytes)</text>
  
  <!-- Widening arrows (down) -->
  <line x1="320" y1="90" x2="320" y2="105" stroke="#10b981" stroke-width="2" marker-end="url(#arrowGreen)"/>
  <line x1="320" y1="145" x2="320" y2="160" stroke="#10b981" stroke-width="2" marker-end="url(#arrowGreen)"/>
  <line x1="320" y1="200" x2="320" y2="215" stroke="#10b981" stroke-width="2" marker-end="url(#arrowGreen)"/>
  <line x1="320" y1="255" x2="320" y2="270" stroke="#10b981" stroke-width="2" marker-end="url(#arrowGreen)"/>
  <line x1="320" y1="310" x2="320" y2="325" stroke="#10b981" stroke-width="2" marker-end="url(#arrowGreen)"/>
  
  <!-- Narrowing arrows (up) -->
  <line x1="400" y1="325" x2="400" y2="310" stroke="#ef4444" stroke-width="2" marker-end="url(#arrowRed)"/>
  <line x1="400" y1="270" x2="400" y2="255" stroke="#ef4444" stroke-width="2" marker-end="url(#arrowRed)"/>
  <line x1="400" y1="215" x2="400" y2="200" stroke="#ef4444" stroke-width="2" marker-end="url(#arrowRed)"/>
  <line x1="400" y1="160" x2="400" y2="145" stroke="#ef4444" stroke-width="2" marker-end="url(#arrowRed)"/>
  <line x1="400" y1="105" x2="400" y2="90" stroke="#ef4444" stroke-width="2" marker-end="url(#arrowRed)"/>
  
  <!-- char side branch -->
  <rect x="530" y="130" width="140" height="40" rx="20" fill="#312e81" stroke="#06b6d4" stroke-width="2"/>
  <text x="600" y="155" text-anchor="middle" font-size="14" font-weight="bold" fill="white">char (2 bytes)</text>
  
  <line x1="530" y1="150" x2="472" y2="180" stroke="#06b6d4" stroke-width="2" marker-end="url(#arrowCyan)"/>
  <text x="520" y="178" font-size="10" fill="#67e8f9">to int</text>
  
  <!-- Legend -->
  <rect x="100" y="330" width="130" height="30" rx="4" fill="none" stroke="#10b981" stroke-width="1.5"/>
  <text x="165" y="350" text-anchor="middle" font-size="11" fill="#a7f3d0">↓ Widening (safe)</text>
  
  <rect x="100" y="296" width="130" height="30" rx="4" fill="none" stroke="#ef4444" stroke-width="1.5"/>
  <text x="165" y="316" text-anchor="middle" font-size="11" fill="#fca5a5">↑ Narrowing (risky)</text>
  
  <defs>
    <marker id="arrowGreen" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 Z" fill="#10b981"/>
    </marker>
    <marker id="arrowRed" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 Z" fill="#ef4444"/>
    </marker>
    <marker id="arrowCyan" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M 0 0 L 10 5 L 0 10 Z" fill="#06b6d4"/>
    </marker>
  </defs>
</svg>
<div class="diagram-caption">Widening (downward) is automatic and safe; Narrowing (upward) requires explicit casting and may lose data. Note: char connects to int for character-number conversions.</div>
</div>

<h3>char ↔ int Casting</h3>

<p>The <span class="inline-code">char</span> type in Java is unique — it's technically an unsigned 16-bit integer that represents a Unicode character. This means you can freely convert between <span class="inline-code">char</span> and numeric types. When you cast a <span class="inline-code">char</span> to an <span class="inline-code">int</span>, you get its Unicode/ASCII code point. When you cast an <span class="inline-code">int</span> to a <span class="inline-code">char</span>, you get the corresponding character.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// char to int (widening - automatic)
char letter = 'A';
int asciiValue = letter;        // 65 (no cast needed)
System.out.println(asciiValue); // 65

// int to char (narrowing - explicit cast required)
int code = 90;
char character = (char) code;
System.out.println(character);  // Z

// Arithmetic with characters
char ch = 'A';
ch = (char) (ch + 1);          // 'A' + 1 = 66 = 'B'
System.out.println(ch);        // B

// Character range demo
for (int i = 65; i <= 90; i++) {
    System.out.print((char) i + " "); // A B C D ... Z
}

// Lowercase to uppercase conversion (manual)
char lower = 'h';
char upper = (char) (lower - 32);  // ASCII difference
System.out.println(upper);  // H

// Check if character is a digit
char c = '7';
int numericValue = c - '0';  // '7' - '0' = 55 - 48 = 7
System.out.println(numericValue);  // 7</code></div></div>

<h3>Type Promotion in Expressions</h3>

<p>When Java evaluates an expression containing mixed types, it automatically promotes smaller types to larger ones before performing the operation. This is called <strong>type promotion</strong> and follows specific rules:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Rule 1: byte, short, char are promoted to int in expressions
byte a = 10;
byte b = 20;
// byte c = a + b;    // ERROR! Result is int, not byte
int c = a + b;        // Correct: result is int
byte d = (byte)(a + b); // Also correct: explicit cast

// Rule 2: If any operand is long, result is long
int x = 100;
long y = 200L;
long result = x + y;  // int promoted to long

// Rule 3: If any operand is float, result is float
int m = 5;
float n = 2.5f;
float answer = m + n;  // int promoted to float

// Rule 4: If any operand is double, result is double
float f = 3.14f;
double d = 2.0;
double total = f + d;  // float promoted to double

// Common gotcha: integer division
int numerator = 7;
int denominator = 2;
int intResult = numerator / denominator;      // 3 (integer division!)
double doubleResult = (double) numerator / denominator; // 3.5 (correct)</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Remember:</strong> In Java, dividing two integers always produces an integer (the decimal part is discarded). To get a decimal result, cast at least one operand to <span class="inline-code">double</span> or <span class="inline-code">float</span> before the division: <span class="inline-code">(double) a / b</span>.</div></div>`
            },
            {
                title: "Constants & Naming Conventions",
                content: `<p>In software development, <strong>naming conventions</strong> are agreed-upon rules for how to name your variables, methods, classes, and other identifiers. While the compiler doesn't enforce most of these conventions (they're not syntax rules), following them consistently is critical for writing professional, readable, and maintainable Java code. Every Java developer worldwide follows the same conventions, which makes it easy to read and understand each other's code.</p>

<h3>The <span class="inline-code">final</span> Keyword: Creating Constants</h3>

<p>A <strong>constant</strong> is a variable whose value, once assigned, can never be changed. In Java, you create constants using the <span class="inline-code">final</span> keyword. Attempting to reassign a <span class="inline-code">final</span> variable results in a compilation error. Constants are useful for values that should remain fixed throughout the program's execution — like mathematical constants, configuration values, or fixed messages.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Declaring constants with final
final double PI = 3.14159265358979;
final int MAX_STUDENTS = 30;
final String COMPANY_NAME = "TechCorp";
final int HTTP_OK = 200;
final int HTTP_NOT_FOUND = 404;
final double TAX_RATE = 0.18;

// Using constants
double area = PI * radius * radius;
double taxAmount = price * TAX_RATE;

// ❌ Cannot reassign a final variable
// PI = 3.14;  // ERROR: cannot assign a value to final variable PI
// MAX_STUDENTS = 40;  // ERROR: cannot assign a value to final variable MAX_STUDENTS

// final with reference types: reference can't change, but object contents CAN
final int[] scores = {90, 85, 77};
scores[0] = 95;  // ✅ OK: modifying array contents
// scores = new int[]{100, 90, 80};  // ❌ ERROR: can't reassign the reference

// Constants are often declared as class-level static fields
public class GameConfig {
    public static final int MAX_LIVES = 3;
    public static final int BOARD_SIZE = 8;
    public static final String GAME_TITLE = "Chess Master";
    public static final double GRAVITY = 9.81;
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>static final vs final:</strong> When you declare a constant as <span class="inline-code">static final</span> at the class level, it becomes a class-level constant shared by all instances. When you use just <span class="inline-code">final</span> inside a method, it's a local constant — it can't be changed within that method but isn't accessible outside of it. Class-level constants with <span class="inline-code">public static final</span> are the Java equivalent of constants in other languages.</div></div>

<h3>Java Naming Conventions</h3>

<p>Java uses different casing styles for different types of identifiers. Here's the complete guide:</p>

<table class="comparison-table">
<thead>
<tr><th>Element</th><th>Convention</th><th>Style</th><th>Examples</th></tr>
</thead>
<tbody>
<tr><td><strong>Variables</strong></td><td>camelCase</td><td>Start with lowercase, capitalize each subsequent word</td><td><span class="inline-code">age</span>, <span class="inline-code">firstName</span>, <span class="inline-code">isActive</span>, <span class="inline-code">totalScore</span></td></tr>
<tr><td><strong>Methods</strong></td><td>camelCase</td><td>Same as variables, usually start with a verb</td><td><span class="inline-code">getName()</span>, <span class="inline-code">calculateTotal()</span>, <span class="inline-code">isValid()</span></td></tr>
<tr><td><strong>Classes</strong></td><td>PascalCase</td><td>Start with uppercase, capitalize each word</td><td><span class="inline-code">Student</span>, <span class="inline-code">BankAccount</span>, <span class="inline-code">HttpRequest</span></td></tr>
<tr><td><strong>Interfaces</strong></td><td>PascalCase</td><td>Same as classes</td><td><span class="inline-code">Comparable</span>, <span class="inline-code">Serializable</span>, <span class="inline-code">Runnable</span></td></tr>
<tr><td><strong>Constants</strong></td><td>UPPER_SNAKE_CASE</td><td>All uppercase, words separated by underscores</td><td><span class="inline-code">MAX_SIZE</span>, <span class="inline-code">PI</span>, <span class="inline-code">DEFAULT_TIMEOUT</span></td></tr>
<tr><td><strong>Packages</strong></td><td>lowercase</td><td>All lowercase, typically reverse domain name</td><td><span class="inline-code">com.example.myapp</span>, <span class="inline-code">java.util</span></td></tr>
<tr><td><strong>Enums</strong></td><td>PascalCase (type) / UPPER_SNAKE_CASE (values)</td><td>Type is PascalCase, values are like constants</td><td><span class="inline-code">enum Color { RED, GREEN, BLUE }</span></td></tr>
</tbody>
</table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// PACKAGE: all lowercase
package com.mycompany.projectname;

// CLASS: PascalCase
public class StudentReport {

    // CONSTANTS: UPPER_SNAKE_CASE
    public static final int MAX_GRADE = 100;
    public static final String SCHOOL_NAME = "Java Academy";
    private static final double PASS_THRESHOLD = 0.6;

    // VARIABLES: camelCase
    private String studentName;
    private int totalMarks;
    private double averageScore;
    private boolean isEligibleForHonors;

    // METHODS: camelCase (start with verb)
    public double calculatePercentage() {
        return (double) totalMarks / MAX_GRADE * 100;
    }

    public boolean isPassingGrade() {
        return averageScore >= PASS_THRESHOLD;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }
}

// INTERFACE: PascalCase
interface Gradeable {
    double getGrade();
    boolean isPassing();
}

// ENUM: PascalCase name, UPPER_SNAKE_CASE values
enum DayOfWeek {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY,
    FRIDAY, SATURDAY, SUNDAY
}</code></div></div>

<h3>Boolean Variable Naming</h3>

<p>Boolean variables deserve special attention. They should be named so that they naturally read as a true/false question. Common prefixes include <span class="inline-code">is</span>, <span class="inline-code">has</span>, <span class="inline-code">can</span>, <span class="inline-code">should</span>, and <span class="inline-code">was</span>:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Good boolean names (read as questions)
boolean isActive = true;         // Is it active? Yes.
boolean hasPermission = false;   // Has permission? No.
boolean canEdit = true;          // Can edit? Yes.
boolean shouldRetry = false;     // Should retry? No.
boolean wasProcessed = true;     // Was processed? Yes.
boolean isValidEmail = checkEmail(input);

// Poor boolean names (avoid these)
// boolean flag = true;     // What flag? Meaningless!
// boolean status = false;  // Status of what?
// boolean check = true;    // Check what?</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Professional Tip:</strong> Code is read far more often than it is written. Investing time in clear, consistent naming pays enormous dividends in long-term maintainability. A good variable name eliminates the need for comments — the code becomes self-documenting. When you return to your code after weeks or months, or when a teammate reads it for the first time, clear names make the difference between quickly understanding the logic and spending hours deciphering it.</div></div>`
            },
            {
                title: "Key Takeaways",
                content: `<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>Variables</strong> are named containers in memory that store data. Every variable in Java must be declared with a specific <strong>data type</strong> before use. Variables go through three stages: declaration, initialization, and usage.</li>
<li><strong>Variable naming rules</strong>: Must start with a letter, underscore, or dollar sign. Cannot use reserved keywords. Names are case-sensitive. Use descriptive, meaningful camelCase names for readability.</li>
<li>Java has <strong>8 primitive data types</strong> divided into four categories: integers (<span class="inline-code">byte</span>, <span class="inline-code">short</span>, <span class="inline-code">int</span>, <span class="inline-code">long</span>), floating-point (<span class="inline-code">float</span>, <span class="inline-code">double</span>), character (<span class="inline-code">char</span>), and boolean (<span class="inline-code">boolean</span>). Each has a fixed size and range.</li>
<li><strong>Primitives store actual values</strong> directly on the stack, while <strong>reference types store memory addresses</strong> pointing to objects on the heap. This distinction affects comparison behavior (<span class="inline-code">==</span> vs <span class="inline-code">.equals()</span>) and assignment semantics.</li>
<li><strong>Strings are immutable reference types</strong> with a special optimization called the <strong>String Pool</strong>. String literals are reused from the pool, while <span class="inline-code">new String()</span> always creates separate heap objects. Always use <span class="inline-code">.equals()</span> for string comparison.</li>
<li><strong>Widening casting</strong> (small → large type) is automatic and safe: <span class="inline-code">byte → short → int → long → float → double</span>. No explicit cast needed.</li>
<li><strong>Narrowing casting</strong> (large → small type) is manual and risky. Requires the cast operator <span class="inline-code">(type)</span> and may cause data loss through truncation or overflow. Always validate values before narrowing.</li>
<li><strong>Type promotion in expressions</strong>: <span class="inline-code">byte</span>, <span class="inline-code">short</span>, and <span class="inline-code">char</span> are automatically promoted to <span class="inline-code">int</span> in arithmetic expressions. The result type matches the largest operand type.</li>
<li><strong>Integer division</strong> truncates the decimal part. To get accurate decimal results, cast at least one operand to <span class="inline-code">double</span> before dividing.</li>
<li>Use the <strong><span class="inline-code">final</span> keyword</strong> to create constants — variables whose values cannot be changed after assignment. Constants use <span class="inline-code">UPPER_SNAKE_CASE</span> naming.</li>
<li><strong>Naming conventions</strong>: <span class="inline-code">camelCase</span> for variables and methods, <span class="inline-code">PascalCase</span> for classes and interfaces, <span class="inline-code">UPPER_SNAKE_CASE</span> for constants, and <span class="inline-code">lowercase</span> for packages. Following these conventions is essential for professional Java development.</li>
</ul></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>What's Next?</strong> Now that you understand how data is stored and typed in Java, the next module will teach you how to <strong>manipulate</strong> that data using operators — arithmetic, comparison, logical, and bitwise operations that form the building blocks of program logic.</div></div>`
            }
        ]
    }
};
