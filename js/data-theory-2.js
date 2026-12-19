window._MOD6 = {
    6: {
        title: "Methods (Functions)",
        description: "Learn how to write reusable code using methods, understand parameters, return types, overloading, recursion, and the call stack.",
        sections: [
            {
                title: "What are Methods?",
                content: `<p>A <strong>method</strong> is a block of code that performs a specific task. Methods allow us to write code once and reuse it many times — a fundamental principle called <em>code reuse</em>.</p>
<p>Think of a method like a <strong>recipe</strong>: you define the steps once, and then you can follow (call) that recipe whenever you need to cook that dish.</p>

<div class="diagram-container">
<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="mg1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#6366f1"/><stop offset="100%" style="stop-color:#8b5cf6"/></linearGradient></defs>
  <rect x="10" y="20" width="120" height="40" rx="8" fill="url(#mg1)"/><text x="70" y="45" fill="white" text-anchor="middle" font-size="13" font-weight="bold">Return Type</text>
  <rect x="140" y="20" width="130" height="40" rx="8" fill="#06b6d4"/><text x="205" y="45" fill="white" text-anchor="middle" font-size="13" font-weight="bold">Method Name</text>
  <rect x="280" y="20" width="140" height="40" rx="8" fill="#10b981"/><text x="350" y="45" fill="white" text-anchor="middle" font-size="13" font-weight="bold">Parameters</text>
  <rect x="430" y="20" width="160" height="40" rx="8" fill="#f59e0b"/><text x="510" y="45" fill="white" text-anchor="middle" font-size="13" font-weight="bold">Method Body { }</text>
  <text x="300" y="100" fill="#94a3b8" text-anchor="middle" font-size="14">public static <tspan fill="#6366f1" font-weight="bold">int</tspan> <tspan fill="#06b6d4" font-weight="bold">addNumbers</tspan>(<tspan fill="#10b981" font-weight="bold">int a, int b</tspan>) <tspan fill="#f59e0b" font-weight="bold">{ return a + b; }</tspan></text>
  <text x="300" y="140" fill="#64748b" text-anchor="middle" font-size="12">↑ Access Modifier + Static</text>
  <text x="300" y="165" fill="#64748b" text-anchor="middle" font-size="11">The method signature = name + parameter types</text>
</svg>
<div class="diagram-caption">Anatomy of a Java Method</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Calculator {
    // Method definition
    public static int add(int a, int b) {
        return a + b;  // returns the sum
    }

    public static void main(String[] args) {
        int result = add(5, 3);  // Method call
        System.out.println("Sum: " + result);  // Sum: 8
    }
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Why use methods?</strong> Methods help with code reuse, organization, readability, and debugging. Instead of writing the same logic 10 times, write it once in a method and call it 10 times.</div></div>`
            },
            {
                title: "Parameters & Return Types",
                content: `<p>Methods can accept <strong>parameters</strong> (inputs) and produce <strong>return values</strong> (outputs).</p>

<h3>Parameters</h3>
<p>Parameters are variables declared in the method signature that receive values when the method is called. The values passed during the call are called <strong>arguments</strong>.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// 'name' and 'age' are PARAMETERS (in definition)
public static void greet(String name, int age) {
    System.out.println("Hello " + name + ", you are " + age);
}

// "Alice" and 25 are ARGUMENTS (in call)
greet("Alice", 25);  // Hello Alice, you are 25</code></div></div>

<h3>Return Types</h3>
<p>A method can return a value using the <span class="inline-code">return</span> keyword. The return type is declared before the method name.</p>

<table class="comparison-table">
<thead><tr><th>Return Type</th><th>Meaning</th><th>Example</th></tr></thead>
<tbody>
<tr><td><span class="inline-code">void</span></td><td>Returns nothing</td><td><span class="inline-code">void printHello()</span></td></tr>
<tr><td><span class="inline-code">int</span></td><td>Returns an integer</td><td><span class="inline-code">int getAge()</span></td></tr>
<tr><td><span class="inline-code">String</span></td><td>Returns a String</td><td><span class="inline-code">String getName()</span></td></tr>
<tr><td><span class="inline-code">boolean</span></td><td>Returns true/false</td><td><span class="inline-code">boolean isValid()</span></td></tr>
<tr><td><span class="inline-code">double[]</span></td><td>Returns an array</td><td><span class="inline-code">double[] getScores()</span></td></tr>
</tbody></table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Method returning a value
public static double calculateArea(double radius) {
    return Math.PI * radius * radius;
}

// Method returning nothing (void)
public static void displayResult(double area) {
    System.out.println("Area: " + area);
}

public static void main(String[] args) {
    double area = calculateArea(5.0);
    displayResult(area);  // Area: 78.53981633974483
}</code></div></div>`
            },
            {
                title: "Method Overloading",
                content: `<p><strong>Method Overloading</strong> means defining multiple methods with the <strong>same name</strong> but <strong>different parameter lists</strong>. Java determines which method to call based on the arguments passed.</p>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div>Overloading is decided at <strong>compile time</strong> — it's a form of compile-time polymorphism (static binding).</div></div>

<h3>Rules for Overloading</h3>
<ul>
<li>Methods must have the <strong>same name</strong></li>
<li>Methods must differ in <strong>number, type, or order</strong> of parameters</li>
<li>Return type alone is NOT enough to overload</li>
</ul>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class MathHelper {
    // Overloaded add methods
    public static int add(int a, int b) {
        return a + b;
    }

    public static double add(double a, double b) {
        return a + b;
    }

    public static int add(int a, int b, int c) {
        return a + b + c;
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));        // Calls int version → 5
        System.out.println(add(2.5, 3.5));    // Calls double version → 6.0
        System.out.println(add(1, 2, 3));     // Calls 3-param version → 6
    }
}</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Common mistake:</strong> You CANNOT overload by only changing the return type. <span class="inline-code">int add(int a, int b)</span> and <span class="inline-code">double add(int a, int b)</span> will cause a compile error.</div></div>`
            },
            {
                title: "Static vs Instance Methods",
                content: `<p><strong>Static methods</strong> belong to the class itself and can be called without creating an object. <strong>Instance methods</strong> belong to objects and require an object to be called.</p>

<table class="comparison-table">
<thead><tr><th>Feature</th><th>Static Method</th><th>Instance Method</th></tr></thead>
<tbody>
<tr><td>Keyword</td><td><span class="inline-code">static</span></td><td>No static keyword</td></tr>
<tr><td>Called via</td><td>ClassName.method()</td><td>object.method()</td></tr>
<tr><td>Access</td><td>Only static members</td><td>Both static & instance</td></tr>
<tr><td>Use <span class="inline-code">this</span>?</td><td>❌ No</td><td>✅ Yes</td></tr>
<tr><td>Example</td><td>Math.sqrt()</td><td>str.length()</td></tr>
</tbody></table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Counter {
    int count = 0;          // Instance variable
    static int total = 0;   // Static variable

    // Instance method — needs an object
    public void increment() {
        count++;
        total++;
    }

    // Static method — called on class
    public static int getTotal() {
        return total;
    }

    public static void main(String[] args) {
        Counter c1 = new Counter();
        Counter c2 = new Counter();
        c1.increment();  // c1.count=1, total=1
        c2.increment();  // c2.count=1, total=2
        System.out.println(Counter.getTotal());  // 2
    }
}</code></div></div>`
            },
            {
                title: "Call Stack & Pass by Value",
                content: `<p>The <strong>call stack</strong> is a data structure that keeps track of method calls. Each time a method is called, a new <em>stack frame</em> is pushed onto the stack. When the method returns, its frame is popped off.</p>

<div class="diagram-container">
<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
  <text x="200" y="20" fill="#e2e8f0" text-anchor="middle" font-size="14" font-weight="bold">Call Stack Visualization</text>
  <rect x="100" y="35" width="200" height="50" rx="6" fill="#ef4444" opacity="0.8"/><text x="200" y="65" fill="white" text-anchor="middle" font-size="12" font-weight="bold">multiply(a=3, b=4)</text>
  <rect x="100" y="95" width="200" height="50" rx="6" fill="#f59e0b" opacity="0.8"/><text x="200" y="125" fill="white" text-anchor="middle" font-size="12" font-weight="bold">calculate(x=3)</text>
  <rect x="100" y="155" width="200" height="50" rx="6" fill="#6366f1" opacity="0.8"/><text x="200" y="185" fill="white" text-anchor="middle" font-size="12" font-weight="bold">main(args)</text>
  <text x="320" y="65" fill="#94a3b8" font-size="11">← Top (current)</text>
  <text x="320" y="185" fill="#94a3b8" font-size="11">← Bottom (entry)</text>
  <text x="200" y="230" fill="#64748b" text-anchor="middle" font-size="11">Each method call creates a new frame</text>
  <text x="200" y="250" fill="#64748b" text-anchor="middle" font-size="11">Frames are removed (popped) when methods return</text>
</svg>
<div class="diagram-caption">The Call Stack — Last In, First Out (LIFO)</div>
</div>

<h3>Java is Always Pass by Value</h3>
<p>Java <strong>always</strong> passes arguments by value. For primitives, the actual value is copied. For objects, the <strong>reference (address) is copied</strong> — but it's still pass by value of that reference.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class PassByValue {
    public static void changeValue(int x) {
        x = 100;  // Only changes the local copy
    }

    public static void changeArray(int[] arr) {
        arr[0] = 999;  // Modifies the actual array (same reference)
    }

    public static void main(String[] args) {
        int num = 5;
        changeValue(num);
        System.out.println(num);  // Still 5! (primitive copied)

        int[] myArr = {1, 2, 3};
        changeArray(myArr);
        System.out.println(myArr[0]);  // 999 (reference copied, same object)
    }
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Key insight:</strong> When passing objects, Java copies the reference — not the object itself. So both the original and the copy point to the same object in memory.</div></div>`
            },
            {
                title: "Recursion",
                content: `<p><strong>Recursion</strong> is when a method calls itself to solve a smaller version of the same problem. Every recursive method needs:</p>
<ul>
<li><strong>Base case:</strong> The condition where recursion stops</li>
<li><strong>Recursive case:</strong> The method calls itself with a smaller/simpler input</li>
</ul>

<div class="code-block"><div class="code-block-header"><span>Java — Factorial</span></div><div class="code-block-body"><code>// Factorial: n! = n × (n-1) × (n-2) × ... × 1
// 5! = 5 × 4 × 3 × 2 × 1 = 120
public static int factorial(int n) {
    if (n <= 1) return 1;     // Base case
    return n * factorial(n - 1); // Recursive case
}

// Trace: factorial(4)
// → 4 * factorial(3)
//   → 3 * factorial(2)
//     → 2 * factorial(1)
//       → 1 (base case!)
//     → 2 * 1 = 2
//   → 3 * 2 = 6
// → 4 * 6 = 24</code></div></div>

<div class="code-block"><div class="code-block-header"><span>Java — Fibonacci</span></div><div class="code-block-body"><code>// Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, 21, ...
public static int fibonacci(int n) {
    if (n <= 0) return 0;     // Base case 1
    if (n == 1) return 1;     // Base case 2
    return fibonacci(n - 1) + fibonacci(n - 2);
}

System.out.println(fibonacci(6)); // 8</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Watch out:</strong> Every recursive call adds a frame to the call stack. Too many calls without reaching the base case causes a <span class="inline-code">StackOverflowError</span>.</div></div>`
            },
            {
                title: "Varargs (Variable Arguments)",
                content: `<p><strong>Varargs</strong> allow a method to accept a variable number of arguments. Use the syntax <span class="inline-code">Type... paramName</span>.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public static int sum(int... numbers) {
    int total = 0;
    for (int n : numbers) {
        total += n;
    }
    return total;
}

// All of these work:
sum(1, 2);           // 3
sum(1, 2, 3, 4, 5);  // 15
sum();               // 0 (empty)</code></div></div>

<h3>Varargs Rules</h3>
<ul>
<li>Only ONE varargs parameter per method</li>
<li>Must be the LAST parameter</li>
<li>Internally treated as an array</li>
</ul>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li>Methods promote <strong>code reuse</strong> and organization</li>
<li>Parameters are inputs; return types are outputs. <span class="inline-code">void</span> means no return value</li>
<li>Method overloading = same name, different parameters (compile-time polymorphism)</li>
<li>Static methods belong to the class; instance methods belong to objects</li>
<li>Java is <strong>always pass by value</strong> — primitives copy values, objects copy references</li>
<li>Recursion needs a base case to prevent infinite loops and StackOverflowError</li>
<li>Varargs let methods accept variable numbers of arguments using <span class="inline-code">Type...</span></li>
</ul></div>`
            }
        ]
    }
};

window._MOD7 = {
    7: {
        title: "OOP — Classes & Objects",
        description: "Understand the foundation of Object-Oriented Programming: classes, objects, constructors, the 'this' keyword, static members, and Java's memory model.",
        sections: [
            {
                title: "What is OOP?",
                content: `<p><strong>Object-Oriented Programming (OOP)</strong> is a programming paradigm that organizes code around <em>objects</em> rather than functions. Java is fundamentally an OOP language.</p>

<p>OOP rests on <strong>4 pillars</strong>:</p>

<div class="diagram-container">
<svg viewBox="0 0 600 160" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="135" height="70" rx="10" fill="#6366f1"/><text x="77" y="40" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Encapsulation</text><text x="77" y="60" fill="#c7d2fe" text-anchor="middle" font-size="9">Data hiding</text>
  <rect x="155" y="10" width="135" height="70" rx="10" fill="#8b5cf6"/><text x="222" y="40" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Inheritance</text><text x="222" y="60" fill="#ddd6fe" text-anchor="middle" font-size="9">Code reuse</text>
  <rect x="300" y="10" width="135" height="70" rx="10" fill="#06b6d4"/><text x="367" y="40" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Polymorphism</text><text x="367" y="60" fill="#a5f3fc" text-anchor="middle" font-size="9">Many forms</text>
  <rect x="445" y="10" width="135" height="70" rx="10" fill="#10b981"/><text x="512" y="40" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Abstraction</text><text x="512" y="60" fill="#a7f3d0" text-anchor="middle" font-size="9">Hide complexity</text>
  <text x="300" y="120" fill="#94a3b8" text-anchor="middle" font-size="13">The 4 Pillars of Object-Oriented Programming</text>
</svg>
<div class="diagram-caption">The Four Pillars of OOP</div>
</div>

<p>We'll explore each pillar in detail across this and the next two modules.</p>`
            },
            {
                title: "Classes vs Objects",
                content: `<p>A <strong>class</strong> is a blueprint or template. An <strong>object</strong> is an instance created from that blueprint.</p>

<p>Think of it like this: a <em>class</em> is like an architectural blueprint for a house. An <em>object</em> is an actual house built from that blueprint. You can build many houses from the same blueprint.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Class = Blueprint
public class Car {
    // Fields (attributes/properties)
    String brand;
    String color;
    int speed;

    // Method (behavior)
    public void accelerate() {
        speed += 10;
        System.out.println(brand + " is now going " + speed + " km/h");
    }
}

// Objects = Instances
Car myCar = new Car();     // Object 1
myCar.brand = "Toyota";
myCar.color = "Red";
myCar.accelerate();        // Toyota is now going 10 km/h

Car yourCar = new Car();   // Object 2
yourCar.brand = "Honda";
yourCar.accelerate();      // Honda is now going 10 km/h</code></div></div>

<table class="comparison-table">
<thead><tr><th>Class</th><th>Object</th></tr></thead>
<tbody>
<tr><td>Blueprint / Template</td><td>Instance / Reality</td></tr>
<tr><td>Defined once</td><td>Created multiple times</td></tr>
<tr><td>No memory allocated</td><td>Memory allocated on heap</td></tr>
<tr><td>Declared with <span class="inline-code">class</span></td><td>Created with <span class="inline-code">new</span></td></tr>
</tbody></table>`
            },
            {
                title: "Creating Objects & Memory",
                content: `<p>Objects are created using the <span class="inline-code">new</span> keyword. When you create an object, Java allocates memory on the <strong>heap</strong>, and the reference variable is stored on the <strong>stack</strong>.</p>

<div class="diagram-container">
<svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="10" width="180" height="180" rx="8" fill="none" stroke="#6366f1" stroke-width="2"/>
  <text x="100" y="35" fill="#6366f1" text-anchor="middle" font-size="14" font-weight="bold">Stack</text>
  <rect x="20" y="50" width="160" height="30" rx="4" fill="rgba(99,102,241,0.2)"/><text x="100" y="70" fill="#e2e8f0" text-anchor="middle" font-size="11">myCar → 0x2A3F</text>
  <rect x="20" y="90" width="160" height="30" rx="4" fill="rgba(99,102,241,0.2)"/><text x="100" y="110" fill="#e2e8f0" text-anchor="middle" font-size="11">main() frame</text>

  <rect x="260" y="10" width="230" height="180" rx="8" fill="none" stroke="#10b981" stroke-width="2"/>
  <text x="375" y="35" fill="#10b981" text-anchor="middle" font-size="14" font-weight="bold">Heap</text>
  <rect x="270" y="50" width="210" height="100" rx="6" fill="rgba(16,185,129,0.15)"/>
  <text x="375" y="70" fill="#e2e8f0" text-anchor="middle" font-size="11" font-weight="bold">Car Object @ 0x2A3F</text>
  <text x="375" y="95" fill="#94a3b8" text-anchor="middle" font-size="11">brand = "Toyota"</text>
  <text x="375" y="115" fill="#94a3b8" text-anchor="middle" font-size="11">color = "Red"</text>
  <text x="375" y="135" fill="#94a3b8" text-anchor="middle" font-size="11">speed = 0</text>

  <line x1="180" y1="65" x2="270" y2="90" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,5"/>
  <text x="225" y="60" fill="#f59e0b" font-size="10">reference</text>
</svg>
<div class="diagram-caption">Stack stores references, Heap stores actual objects</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>Car myCar = new Car();
//  ↑         ↑     ↑
//  Type    'new'   Constructor call
//          keyword
// myCar is a REFERENCE stored on the Stack
// The actual Car object is on the Heap</code></div></div>`
            },
            {
                title: "Constructors",
                content: `<p>A <strong>constructor</strong> is a special method called automatically when an object is created. It initializes the object's fields.</p>

<h3>Rules for Constructors</h3>
<ul>
<li>Name must match the class name exactly</li>
<li>No return type (not even void)</li>
<li>Called automatically with <span class="inline-code">new</span></li>
<li>If you don't write any, Java provides a default no-arg constructor</li>
</ul>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Student {
    String name;
    int age;

    // Default constructor (no parameters)
    public Student() {
        name = "Unknown";
        age = 0;
    }

    // Parameterized constructor
    public Student(String name, int age) {
        this.name = name;   // 'this' differentiates field from parameter
        this.age = age;
    }

    // Constructor overloading
    public Student(String name) {
        this(name, 18);  // Calls the 2-param constructor (chaining)
    }

    public void display() {
        System.out.println(name + " (age " + age + ")");
    }
}

// Usage
Student s1 = new Student();            // Unknown (age 0)
Student s2 = new Student("Alice", 20); // Alice (age 20)
Student s3 = new Student("Bob");       // Bob (age 18)</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Constructor chaining:</strong> Use <span class="inline-code">this(...)</span> to call another constructor in the same class. It must be the FIRST statement in the constructor.</div></div>`
            },
            {
                title: "The 'this' Keyword",
                content: `<p>The <span class="inline-code">this</span> keyword refers to the <strong>current object</strong> — the object on which the method is being called.</p>

<h3>Uses of <span class="inline-code">this</span>:</h3>
<ul>
<li><strong>Distinguish fields from parameters</strong> when they have the same name</li>
<li><strong>Call another constructor</strong> using <span class="inline-code">this()</span></li>
<li><strong>Pass current object</strong> as an argument</li>
<li><strong>Return current object</strong> for method chaining</li>
</ul>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Person {
    String name;
    int age;

    public Person(String name, int age) {
        this.name = name;  // this.name = field, name = parameter
        this.age = age;
    }

    // Method chaining using 'this'
    public Person setName(String name) {
        this.name = name;
        return this;  // returns current object
    }

    public Person setAge(int age) {
        this.age = age;
        return this;
    }
}

// Method chaining in action:
Person p = new Person("Alice", 20)
    .setName("Bob")
    .setAge(25);</code></div></div>`
            },
            {
                title: "Static Members",
                content: `<p><strong>Static</strong> members (fields and methods) belong to the <strong>class</strong>, not to any specific object. They're shared across all instances.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Employee {
    String name;             // Instance variable (per object)
    static int totalCount = 0; // Static variable (shared)

    public Employee(String name) {
        this.name = name;
        totalCount++;  // Incremented for every new Employee
    }

    // Static method
    public static int getTotalCount() {
        return totalCount;
    }
}

Employee e1 = new Employee("Alice");
Employee e2 = new Employee("Bob");
Employee e3 = new Employee("Charlie");
System.out.println(Employee.getTotalCount()); // 3</code></div></div>

<table class="comparison-table">
<thead><tr><th>Feature</th><th>Instance Member</th><th>Static Member</th></tr></thead>
<tbody>
<tr><td>Belongs to</td><td>Object</td><td>Class</td></tr>
<tr><td>Memory</td><td>One copy per object</td><td>One copy for all</td></tr>
<tr><td>Access</td><td>object.member</td><td>ClassName.member</td></tr>
<tr><td>Can access static?</td><td>✅ Yes</td><td>✅ Yes</td></tr>
<tr><td>Can access instance?</td><td>✅ Yes</td><td>❌ No</td></tr>
</tbody></table>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div>Static methods <strong>cannot</strong> use <span class="inline-code">this</span> because they don't belong to any object instance.</div></div>`
            },
            {
                title: "Garbage Collection",
                content: `<p>Java has <strong>automatic garbage collection</strong>. When an object has no more references pointing to it, the JVM's garbage collector reclaims that memory.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>Car myCar = new Car("Toyota");  // Object created on heap
myCar = new Car("Honda");       // Toyota object is now unreachable
// The Toyota object is eligible for garbage collection

myCar = null;  // Honda object is now also unreachable
// Both objects will be cleaned up by GC</code></div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li>OOP organizes code around objects with 4 pillars: Encapsulation, Inheritance, Polymorphism, Abstraction</li>
<li>A <strong>class</strong> is a blueprint; an <strong>object</strong> is an instance created with <span class="inline-code">new</span></li>
<li>Objects live on the <strong>heap</strong>; references live on the <strong>stack</strong></li>
<li>Constructors initialize objects — same name as class, no return type</li>
<li><span class="inline-code">this</span> refers to the current object, used to resolve naming conflicts</li>
<li><span class="inline-code">static</span> members belong to the class, shared across all instances</li>
<li>Java's GC automatically cleans up unreachable objects</li>
</ul></div>`
            }
        ]
    }
};

window._MOD8 = {
    8: {
        title: "OOP — Encapsulation & Inheritance",
        description: "Master data hiding with access modifiers and getters/setters, then learn how to build class hierarchies with inheritance.",
        sections: [
            {
                title: "Encapsulation",
                content: `<p><strong>Encapsulation</strong> is the practice of bundling data (fields) and methods that operate on that data into a single class, and <strong>restricting direct access</strong> to the data from outside.</p>
<p>Think of it like a <strong>capsule</strong> — the medicine is inside, protected by the outer shell. You interact with it through a defined interface (swallowing it), not by directly touching the ingredients.</p>

<h3>Why Encapsulation?</h3>
<ul>
<li><strong>Data protection</strong> — prevent invalid data from being set</li>
<li><strong>Flexibility</strong> — change internal implementation without affecting users</li>
<li><strong>Control</strong> — validate data before accepting it</li>
</ul>

<div class="code-block"><div class="code-block-header"><span>Java — Without Encapsulation (Bad)</span></div><div class="code-block-body"><code>public class BankAccount {
    public double balance;  // Anyone can set this directly!
}

BankAccount acc = new BankAccount();
acc.balance = -1000;  // ❌ Negative balance allowed! No validation!</code></div></div>

<div class="code-block"><div class="code-block-header"><span>Java — With Encapsulation (Good)</span></div><div class="code-block-body"><code>public class BankAccount {
    private double balance;  // Hidden from outside

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public void withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
        } else {
            System.out.println("Invalid withdrawal!");
        }
    }
}</code></div></div>`
            },
            {
                title: "Access Modifiers",
                content: `<p>Java provides 4 access levels to control visibility:</p>

<table class="comparison-table">
<thead><tr><th>Modifier</th><th>Class</th><th>Package</th><th>Subclass</th><th>World</th></tr></thead>
<tbody>
<tr><td><span class="inline-code">public</span></td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr>
<tr><td><span class="inline-code">protected</span></td><td>✅</td><td>✅</td><td>✅</td><td>❌</td></tr>
<tr><td><em>default</em> (no keyword)</td><td>✅</td><td>✅</td><td>❌</td><td>❌</td></tr>
<tr><td><span class="inline-code">private</span></td><td>✅</td><td>❌</td><td>❌</td><td>❌</td></tr>
</tbody></table>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Best practice:</strong> Make fields <span class="inline-code">private</span> and provide <span class="inline-code">public</span> getters/setters. This is the essence of encapsulation.</div></div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Person {
    private String name;      // Only accessible within this class
    protected int age;        // Accessible in same package + subclasses
    String city;              // Default — accessible in same package
    public String email;      // Accessible everywhere

    // Getter
    public String getName() { return name; }
    // Setter with validation
    public void setName(String name) {
        if (name != null && !name.isEmpty()) {
            this.name = name;
        }
    }
}</code></div></div>`
            },
            {
                title: "Inheritance Basics",
                content: `<p><strong>Inheritance</strong> allows a class to inherit fields and methods from another class. The child class <em>extends</em> the parent class.</p>

<div class="diagram-container">
<svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="175" y="10" width="150" height="50" rx="8" fill="#6366f1"/><text x="250" y="40" fill="white" text-anchor="middle" font-size="13" font-weight="bold">Animal (Parent)</text>
  <line x1="200" y1="60" x2="120" y2="110" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="300" y1="60" x2="380" y2="110" stroke="#8b5cf6" stroke-width="2"/>
  <polygon points="120,110 115,100 125,100" fill="#8b5cf6"/>
  <polygon points="380,110 375,100 385,100" fill="#8b5cf6"/>
  <rect x="50" y="110" width="140" height="50" rx="8" fill="#06b6d4"/><text x="120" y="140" fill="white" text-anchor="middle" font-size="13" font-weight="bold">Dog (Child)</text>
  <rect x="310" y="110" width="140" height="50" rx="8" fill="#10b981"/><text x="380" y="140" fill="white" text-anchor="middle" font-size="13" font-weight="bold">Cat (Child)</text>
  <text x="250" y="190" fill="#94a3b8" text-anchor="middle" font-size="11">Dog IS-A Animal, Cat IS-A Animal</text>
</svg>
<div class="diagram-caption">Inheritance — IS-A Relationship</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Parent class
public class Animal {
    String name;

    public void eat() {
        System.out.println(name + " is eating");
    }
}

// Child class — inherits name and eat()
public class Dog extends Animal {
    public void bark() {
        System.out.println(name + " says Woof!");
    }
}

Dog d = new Dog();
d.name = "Buddy";
d.eat();   // Inherited from Animal: Buddy is eating
d.bark();  // Dog's own method: Buddy says Woof!</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div>Java supports <strong>single inheritance</strong> only — a class can extend only ONE parent class. This avoids the "Diamond Problem." However, a class can implement multiple interfaces.</div></div>`
            },
            {
                title: "The 'super' Keyword",
                content: `<p><span class="inline-code">super</span> refers to the parent class. It's used to:</p>
<ul>
<li>Access parent class fields and methods</li>
<li>Call the parent class constructor</li>
</ul>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Animal {
    String name;

    public Animal(String name) {
        this.name = name;
    }

    public void makeSound() {
        System.out.println("Some sound...");
    }
}

public class Dog extends Animal {
    String breed;

    public Dog(String name, String breed) {
        super(name);  // Calls Animal's constructor — MUST be first line
        this.breed = breed;
    }

    public void makeSound() {
        super.makeSound();  // Calls parent's version first
        System.out.println("Woof! Woof!");
    }
}

Dog d = new Dog("Buddy", "Golden Retriever");
d.makeSound();
// Output: Some sound...
//         Woof! Woof!</code></div></div>`
            },
            {
                title: "Method Overriding",
                content: `<p><strong>Method overriding</strong> occurs when a child class provides its own implementation of a method that already exists in the parent class.</p>

<h3>Rules for Overriding</h3>
<ul>
<li>Method name and parameters must be <strong>exactly the same</strong></li>
<li>Return type must be same or a subtype (covariant return)</li>
<li>Access modifier can be same or <strong>more permissive</strong> (not less)</li>
<li>Use <span class="inline-code">@Override</span> annotation for safety</li>
</ul>

<table class="comparison-table">
<thead><tr><th>Feature</th><th>Overloading</th><th>Overriding</th></tr></thead>
<tbody>
<tr><td>Where?</td><td>Same class</td><td>Parent-child classes</td></tr>
<tr><td>Parameters</td><td>Must differ</td><td>Must be same</td></tr>
<tr><td>Return type</td><td>Can differ</td><td>Must be same/subtype</td></tr>
<tr><td>Binding</td><td>Compile-time</td><td>Runtime</td></tr>
<tr><td>Keyword</td><td>None needed</td><td>@Override recommended</td></tr>
</tbody></table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Shape {
    public double area() {
        return 0;
    }
}

public class Circle extends Shape {
    double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    @Override   // Tells compiler: I'm overriding a parent method
    public double area() {
        return Math.PI * radius * radius;
    }
}

Shape s = new Circle(5);
System.out.println(s.area());  // 78.54 (Circle's version runs!)</code></div></div>`
            },
            {
                title: "The 'final' Keyword",
                content: `<p>The <span class="inline-code">final</span> keyword restricts modification:</p>

<table class="comparison-table">
<thead><tr><th>Usage</th><th>Effect</th></tr></thead>
<tbody>
<tr><td><span class="inline-code">final</span> variable</td><td>Value cannot be changed after initialization (constant)</td></tr>
<tr><td><span class="inline-code">final</span> method</td><td>Method cannot be overridden by child classes</td></tr>
<tr><td><span class="inline-code">final</span> class</td><td>Class cannot be extended (no children)</td></tr>
</tbody></table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>final double PI = 3.14159;    // Constant — can't change
// PI = 3.14;  ❌ Compile error!

final class MathUtils {        // Can't extend this class
    public static int add(int a, int b) { return a + b; }
}

class Parent {
    final void display() {     // Can't override this method
        System.out.println("Parent display");
    }
}</code></div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>Encapsulation</strong> = private fields + public getters/setters</li>
<li>4 access levels: <span class="inline-code">private</span> → default → <span class="inline-code">protected</span> → <span class="inline-code">public</span></li>
<li><strong>Inheritance</strong> uses <span class="inline-code">extends</span> — child inherits parent's members</li>
<li><span class="inline-code">super</span> accesses parent class members and constructors</li>
<li><strong>Overriding</strong> replaces parent's method behavior in the child (runtime binding)</li>
<li><span class="inline-code">final</span> prevents changes: constant values, non-overridable methods, non-extendable classes</li>
</ul></div>`
            }
        ]
    }
};

window._MOD9 = {
    9: {
        title: "OOP — Polymorphism & Abstraction",
        description: "Understand compile-time and runtime polymorphism, abstract classes, interfaces, and when to use each.",
        sections: [
            {
                title: "Polymorphism Overview",
                content: `<p><strong>Polymorphism</strong> means "many forms." In Java, it allows the same method name to behave differently depending on the context.</p>

<table class="comparison-table">
<thead><tr><th>Type</th><th>Mechanism</th><th>Binding</th></tr></thead>
<tbody>
<tr><td><strong>Compile-time</strong> (Static)</td><td>Method Overloading</td><td>Determined at compile time</td></tr>
<tr><td><strong>Runtime</strong> (Dynamic)</td><td>Method Overriding</td><td>Determined at runtime</td></tr>
</tbody></table>`
            },
            {
                title: "Runtime Polymorphism",
                content: `<p><strong>Runtime polymorphism</strong> happens through method overriding and <strong>upcasting</strong>. The JVM decides which method to call at runtime based on the actual object type, not the reference type.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>class Animal {
    public void speak() {
        System.out.println("Animal speaks");
    }
}

class Dog extends Animal {
    @Override
    public void speak() {
        System.out.println("Dog barks");
    }
}

class Cat extends Animal {
    @Override
    public void speak() {
        System.out.println("Cat meows");
    }
}

// Upcasting — Parent reference, Child object
Animal a1 = new Dog();   // Upcasting
Animal a2 = new Cat();   // Upcasting

a1.speak();  // Dog barks   (runtime decision!)
a2.speak();  // Cat meows   (runtime decision!)

// Polymorphic array
Animal[] animals = { new Dog(), new Cat(), new Dog() };
for (Animal a : animals) {
    a.speak();  // Each calls its own version
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Upcasting</strong> is safe and automatic: <span class="inline-code">Animal a = new Dog();</span>. <strong>Downcasting</strong> requires an explicit cast: <span class="inline-code">Dog d = (Dog) a;</span> and can throw ClassCastException if the object isn't actually a Dog. Use <span class="inline-code">instanceof</span> to check first.</div></div>`
            },
            {
                title: "Abstract Classes",
                content: `<p>An <strong>abstract class</strong> is a class that cannot be instantiated and may contain abstract methods (methods without a body). It serves as a partial blueprint.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>abstract class Shape {
    String color;

    // Abstract method — no body, must be overridden
    public abstract double area();

    // Concrete method — has a body, can be inherited
    public void display() {
        System.out.println("Shape color: " + color);
    }
}

class Circle extends Shape {
    double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double area() {
        return Math.PI * radius * radius;  // MUST implement
    }
}

// Shape s = new Shape(); ❌ Cannot instantiate abstract class!
Shape s = new Circle(5);  // ✅ OK — Circle is concrete
System.out.println(s.area());  // 78.54</code></div></div>`
            },
            {
                title: "Interfaces",
                content: `<p>An <strong>interface</strong> defines a contract — a set of methods that implementing classes must provide. Interfaces support multiple inheritance in Java.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>interface Drawable {
    void draw();  // abstract by default

    // Default method (Java 8+)
    default void describe() {
        System.out.println("This is drawable");
    }

    // Static method (Java 8+)
    static void info() {
        System.out.println("Drawable interface v1.0");
    }
}

interface Resizable {
    void resize(double factor);
}

// A class can implement MULTIPLE interfaces
class Rectangle implements Drawable, Resizable {
    double width, height;

    @Override
    public void draw() {
        System.out.println("Drawing rectangle " + width + "x" + height);
    }

    @Override
    public void resize(double factor) {
        width *= factor;
        height *= factor;
    }
}</code></div></div>`
            },
            {
                title: "Abstract Class vs Interface",
                content: `<table class="comparison-table">
<thead><tr><th>Feature</th><th>Abstract Class</th><th>Interface</th></tr></thead>
<tbody>
<tr><td>Keyword</td><td><span class="inline-code">abstract class</span></td><td><span class="inline-code">interface</span></td></tr>
<tr><td>Instantiate?</td><td>❌ No</td><td>❌ No</td></tr>
<tr><td>Methods</td><td>Abstract + Concrete</td><td>Abstract (+ default, static)</td></tr>
<tr><td>Fields</td><td>Any type</td><td>Only <span class="inline-code">public static final</span></td></tr>
<tr><td>Constructors?</td><td>✅ Yes</td><td>❌ No</td></tr>
<tr><td>Inheritance</td><td>Single (<span class="inline-code">extends</span>)</td><td>Multiple (<span class="inline-code">implements</span>)</td></tr>
<tr><td>When to use?</td><td>Shared code + IS-A</td><td>Contract / CAN-DO</td></tr>
</tbody></table>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Rule of thumb:</strong> Use an <strong>abstract class</strong> when classes share common code. Use an <strong>interface</strong> when unrelated classes share a capability (e.g., Drawable, Serializable).</div></div>`
            },
            {
                title: "Functional Interfaces",
                content: `<p>A <strong>functional interface</strong> has exactly ONE abstract method. It can be used with lambda expressions (Java 8+).</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>@FunctionalInterface
interface Calculator {
    int compute(int a, int b);  // Single abstract method
}

// Using lambda expression
Calculator add = (a, b) -> a + b;
Calculator multiply = (a, b) -> a * b;

System.out.println(add.compute(5, 3));      // 8
System.out.println(multiply.compute(5, 3)); // 15</code></div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>Compile-time polymorphism</strong> = method overloading (static binding)</li>
<li><strong>Runtime polymorphism</strong> = method overriding + upcasting (dynamic dispatch)</li>
<li><strong>Abstract classes</strong> can have both abstract and concrete methods, constructors, and fields</li>
<li><strong>Interfaces</strong> define contracts; classes can implement multiple interfaces</li>
<li>Use abstract classes for shared behavior, interfaces for shared capability</li>
<li>Functional interfaces have one abstract method and enable lambda expressions</li>
</ul></div>`
            }
        ]
    }
};

window._MOD10 = {
    10: {
        title: "Exception Handling",
        description: "Learn how Java handles errors gracefully using try-catch-finally, custom exceptions, and best practices.",
        sections: [
            {
                title: "What are Exceptions?",
                content: `<p>An <strong>exception</strong> is an event that disrupts the normal flow of a program. Java has a robust exception handling framework built around the <span class="inline-code">Throwable</span> class hierarchy.</p>

<div class="diagram-container">
<svg viewBox="0 0 550 240" xmlns="http://www.w3.org/2000/svg">
  <rect x="200" y="5" width="150" height="40" rx="8" fill="#6366f1"/><text x="275" y="30" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Throwable</text>
  <line x1="230" y1="45" x2="130" y2="75" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="320" y1="45" x2="420" y2="75" stroke="#8b5cf6" stroke-width="2"/>
  <rect x="55" y="75" width="150" height="40" rx="8" fill="#ef4444"/><text x="130" y="100" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Error</text>
  <rect x="345" y="75" width="150" height="40" rx="8" fill="#f59e0b"/><text x="420" y="100" fill="white" text-anchor="middle" font-size="12" font-weight="bold">Exception</text>
  <text x="130" y="135" fill="#94a3b8" text-anchor="middle" font-size="10">StackOverflowError</text>
  <text x="130" y="150" fill="#94a3b8" text-anchor="middle" font-size="10">OutOfMemoryError</text>
  <text x="130" y="165" fill="#ef4444" text-anchor="middle" font-size="9">(Don't catch these!)</text>
  <line x1="380" y1="115" x2="310" y2="150" stroke="#06b6d4" stroke-width="1.5"/>
  <line x1="460" y1="115" x2="460" y2="150" stroke="#10b981" stroke-width="1.5"/>
  <rect x="220" y="150" width="180" height="35" rx="6" fill="#06b6d4" opacity="0.8"/><text x="310" y="172" fill="white" text-anchor="middle" font-size="11" font-weight="bold">RuntimeException</text>
  <rect x="380" y="150" width="160" height="35" rx="6" fill="#10b981" opacity="0.8"/><text x="460" y="172" fill="white" text-anchor="middle" font-size="11" font-weight="bold">IOException, etc.</text>
  <text x="310" y="205" fill="#06b6d4" text-anchor="middle" font-size="9">Unchecked Exceptions</text>
  <text x="460" y="205" fill="#10b981" text-anchor="middle" font-size="9">Checked Exceptions</text>
</svg>
<div class="diagram-caption">Java Exception Hierarchy</div>
</div>

<table class="comparison-table">
<thead><tr><th>Type</th><th>Checked at</th><th>Must Handle?</th><th>Examples</th></tr></thead>
<tbody>
<tr><td><strong>Checked</strong></td><td>Compile time</td><td>✅ Yes (try-catch or throws)</td><td>IOException, SQLException</td></tr>
<tr><td><strong>Unchecked</strong></td><td>Runtime</td><td>❌ Optional</td><td>NullPointerException, ArrayIndexOutOfBoundsException</td></tr>
<tr><td><strong>Error</strong></td><td>Runtime</td><td>❌ Don't catch</td><td>StackOverflowError, OutOfMemoryError</td></tr>
</tbody></table>`
            },
            {
                title: "try-catch-finally",
                content: `<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>try {
    // Code that might throw an exception
    int result = 10 / 0;  // ArithmeticException!
} catch (ArithmeticException e) {
    // Handle the exception
    System.out.println("Cannot divide by zero: " + e.getMessage());
} catch (Exception e) {
    // Catch any other exception (more general — must come LAST)
    System.out.println("Something went wrong: " + e.getMessage());
} finally {
    // ALWAYS executes, whether exception occurred or not
    System.out.println("Cleanup done.");
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div>The <span class="inline-code">finally</span> block always runs — even if there's a <span class="inline-code">return</span> in the try or catch block. It's perfect for cleanup (closing files, database connections, etc.).</div></div>

<h3>Multiple Catch Blocks</h3>
<p>Order matters! More specific exceptions must come before more general ones.</p>
<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>try {
    int[] arr = new int[5];
    arr[10] = 50;
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Index error: " + e.getMessage());
} catch (RuntimeException e) {
    System.out.println("Runtime error");
} catch (Exception e) {
    System.out.println("General error");
}
// Must go: Specific → General</code></div></div>`
            },
            {
                title: "throw vs throws",
                content: `<table class="comparison-table">
<thead><tr><th>Feature</th><th>throw</th><th>throws</th></tr></thead>
<tbody>
<tr><td>Purpose</td><td>Actually throws an exception</td><td>Declares that a method might throw</td></tr>
<tr><td>Location</td><td>Inside method body</td><td>In method signature</td></tr>
<tr><td>Count</td><td>One exception at a time</td><td>Can declare multiple</td></tr>
</tbody></table>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// 'throws' — declares the method might throw IOException
public static void readFile(String path) throws IOException {
    if (path == null) {
        throw new IOException("Path cannot be null");  // 'throw'
    }
    // ... read file
}

// Caller must handle it
try {
    readFile(null);
} catch (IOException e) {
    System.out.println(e.getMessage());
}</code></div></div>`
            },
            {
                title: "Custom Exceptions",
                content: `<p>You can create your own exception classes by extending <span class="inline-code">Exception</span> (checked) or <span class="inline-code">RuntimeException</span> (unchecked).</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Custom checked exception
class InsufficientFundsException extends Exception {
    private double amount;

    public InsufficientFundsException(double amount) {
        super("Insufficient funds. Short by: $" + amount);
        this.amount = amount;
    }

    public double getAmount() { return amount; }
}

// Using the custom exception
class BankAccount {
    private double balance = 1000;

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance) {
            throw new InsufficientFundsException(amount - balance);
        }
        balance -= amount;
    }
}

try {
    BankAccount acc = new BankAccount();
    acc.withdraw(1500);
} catch (InsufficientFundsException e) {
    System.out.println(e.getMessage());
    // Insufficient funds. Short by: $500.0
}</code></div></div>`
            },
            {
                title: "try-with-resources",
                content: `<p><strong>try-with-resources</strong> (Java 7+) automatically closes resources that implement <span class="inline-code">AutoCloseable</span>. No need for a finally block!</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Old way — manual close in finally
BufferedReader br = null;
try {
    br = new BufferedReader(new FileReader("file.txt"));
    System.out.println(br.readLine());
} catch (IOException e) {
    e.printStackTrace();
} finally {
    if (br != null) br.close();  // Must close manually
}

// New way — try-with-resources (automatic close)
try (BufferedReader br2 = new BufferedReader(new FileReader("file.txt"))) {
    System.out.println(br2.readLine());
} catch (IOException e) {
    e.printStackTrace();
}
// br2 is automatically closed here!</code></div></div>

<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>Checked exceptions</strong> must be handled (try-catch) or declared (throws)</li>
<li><strong>Unchecked exceptions</strong> (RuntimeException) don't require handling but should be prevented</li>
<li><span class="inline-code">finally</span> always executes — use for cleanup</li>
<li><span class="inline-code">throw</span> creates an exception; <span class="inline-code">throws</span> declares one</li>
<li>Create <strong>custom exceptions</strong> for domain-specific error handling</li>
<li>Use <strong>try-with-resources</strong> for automatic resource management</li>
</ul></div>`
            }
        ]
    }
};
