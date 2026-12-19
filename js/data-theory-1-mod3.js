window._MOD3 = {
    3: {
        title: "Operators in Java",
        description: "Understand all types of operators in Java, from basic arithmetic to bitwise operations, and master operator precedence.",
        sections: [
            {
                title: "Arithmetic Operators",
                content: `<p>Arithmetic operators are the foundation of mathematical computations in Java. They allow you to perform basic mathematical operations on numeric values, and each operator behaves slightly differently depending on the data types of the operands.</p>

<h3>The Five Arithmetic Operators</h3>

<div class="comparison-table">
<table>
<thead>
<tr><th>Operator</th><th>Name</th><th>Description</th><th>Example</th><th>Result</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">+</span></td><td>Addition</td><td>Adds two operands</td><td><span class="inline-code">7 + 3</span></td><td><span class="inline-code">10</span></td></tr>
<tr><td><span class="inline-code">-</span></td><td>Subtraction</td><td>Subtracts right from left</td><td><span class="inline-code">7 - 3</span></td><td><span class="inline-code">4</span></td></tr>
<tr><td><span class="inline-code">*</span></td><td>Multiplication</td><td>Multiplies two operands</td><td><span class="inline-code">7 * 3</span></td><td><span class="inline-code">21</span></td></tr>
<tr><td><span class="inline-code">/</span></td><td>Division</td><td>Divides left by right</td><td><span class="inline-code">7 / 3</span></td><td><span class="inline-code">2</span> (integer)</td></tr>
<tr><td><span class="inline-code">%</span></td><td>Modulus</td><td>Returns remainder</td><td><span class="inline-code">7 % 3</span></td><td><span class="inline-code">1</span></td></tr>
</tbody>
</table>
</div>

<h3>Basic Arithmetic Examples</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class ArithmeticDemo {
    public static void main(String[] args) {
        int a = 15, b = 4;

        System.out.println("a + b = " + (a + b));   // 19
        System.out.println("a - b = " + (a - b));   // 11
        System.out.println("a * b = " + (a * b));   // 60
        System.out.println("a / b = " + (a / b));   // 3 (integer division!)
        System.out.println("a % b = " + (a % b));   // 3

        double x = 15.0, y = 4.0;
        System.out.println("x / y = " + (x / y));   // 3.75 (decimal division)
        System.out.println("x % y = " + (x % y));   // 3.0
    }
}</code></div></div>

<h3>Integer Division — The Most Common Pitfall</h3>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div>When both operands are integers, Java performs <strong>integer division</strong>, which truncates the decimal portion. This means <span class="inline-code">5 / 2</span> gives <span class="inline-code">2</span>, not <span class="inline-code">2.5</span>! This is one of the most common sources of bugs for beginners.</div></div>

<div class="diagram-container">
<svg viewBox="0 0 700 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="arithGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
    <linearGradient id="arithGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#06b6d4"/>
      <stop offset="100%" style="stop-color:#10b981"/>
    </linearGradient>
  </defs>
  <text x="350" y="30" text-anchor="middle" fill="#c4b5fd" font-size="18" font-weight="bold">Integer Division vs Floating-Point Division</text>

  <!-- Integer Division -->
  <rect x="30" y="50" width="300" height="200" rx="16" fill="url(#arithGrad1)" opacity="0.9"/>
  <text x="180" y="80" text-anchor="middle" fill="white" font-size="16" font-weight="bold">Integer Division</text>
  <text x="180" y="115" text-anchor="middle" fill="#e0e7ff" font-size="14">5 / 2</text>
  <rect x="80" y="130" width="200" height="40" rx="8" fill="rgba(255,255,255,0.15)"/>
  <text x="180" y="155" text-anchor="middle" fill="#fbbf24" font-size="16" font-weight="bold">Result: 2</text>
  <text x="180" y="185" text-anchor="middle" fill="#c4b5fd" font-size="12">Decimal part (.5) is TRUNCATED</text>
  <text x="180" y="210" text-anchor="middle" fill="#c4b5fd" font-size="12">int / int → int</text>
  <text x="180" y="235" text-anchor="middle" fill="#fca5a5" font-size="13" font-weight="bold">⚠ NOT rounded, just dropped!</text>

  <!-- Floating-Point Division -->
  <rect x="370" y="50" width="300" height="200" rx="16" fill="url(#arithGrad2)" opacity="0.9"/>
  <text x="520" y="80" text-anchor="middle" fill="white" font-size="16" font-weight="bold">Floating-Point Division</text>
  <text x="520" y="115" text-anchor="middle" fill="#d1fae5" font-size="14">5.0 / 2</text>
  <rect x="420" y="130" width="200" height="40" rx="8" fill="rgba(255,255,255,0.15)"/>
  <text x="520" y="155" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">Result: 2.5</text>
  <text x="520" y="185" text-anchor="middle" fill="#d1fae5" font-size="12">Full decimal preserved</text>
  <text x="520" y="210" text-anchor="middle" fill="#d1fae5" font-size="12">double / int → double</text>
  <text x="520" y="235" text-anchor="middle" fill="#86efac" font-size="13" font-weight="bold">✓ Accurate result</text>
</svg>
<div class="diagram-caption">Integer division truncates the decimal — it does NOT round</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Integer Division Examples
System.out.println(5 / 2);      // 2 (not 2.5!)
System.out.println(7 / 2);      // 3 (not 3.5!)
System.out.println(-7 / 2);     // -3 (truncates toward zero)
System.out.println(1 / 3);      // 0 (not 0.333...)

// How to get decimal results:
System.out.println(5.0 / 2);    // 2.5 (one operand is double)
System.out.println(5 / 2.0);    // 2.5 (one operand is double)
System.out.println((double)5 / 2); // 2.5 (explicit cast)</code></div></div>

<h3>The Modulus Operator (%) — Remainder Division</h3>

<p>The modulus operator returns the <strong>remainder</strong> after integer division. It's incredibly useful for a variety of programming patterns:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Basic modulus
System.out.println(10 % 3);    // 1 (10 = 3*3 + 1)
System.out.println(15 % 5);    // 0 (15 = 5*3 + 0)
System.out.println(7 % 2);     // 1

// Practical Use 1: Check if number is even or odd
int num = 42;
if (num % 2 == 0) {
    System.out.println(num + " is even");   // 42 is even
} else {
    System.out.println(num + " is odd");
}

// Practical Use 2: Wrapping / Cycling (e.g., clock, array index)
for (int i = 0; i < 10; i++) {
    int position = i % 3;  // Cycles: 0, 1, 2, 0, 1, 2, 0, 1, 2, 0
    System.out.print(position + " ");
}

// Practical Use 3: Extracting digits
int number = 1234;
int lastDigit = number % 10;   // 4
int lastTwo = number % 100;    // 34

// Practical Use 4: Check divisibility
if (year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)) {
    System.out.println("Leap year!");
}</code></div></div>

<h3>The + Operator with Strings — Concatenation</h3>

<p>When the <span class="inline-code">+</span> operator is used with at least one <span class="inline-code">String</span> operand, it performs <strong>string concatenation</strong> instead of arithmetic addition. Java evaluates left to right, so the position of strings matters!</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// String concatenation with +
String firstName = "John";
String lastName = "Doe";
System.out.println(firstName + " " + lastName);  // "John Doe"

// Mixing numbers and strings — ORDER MATTERS!
System.out.println("Result: " + 5 + 3);   // "Result: 53" (both treated as strings!)
System.out.println("Result: " + (5 + 3));  // "Result: 8" (parentheses force addition first)
System.out.println(5 + 3 + " is the sum"); // "8 is the sum" (5+3 computed first as int)

// Type promotion in expressions
int i = 10;
double d = 3.5;
System.out.println(i + d);  // 13.5 (int promoted to double)
System.out.println(i / 3);  // 3 (int / int = int)
System.out.println(i / 3.0); // 3.333... (int promoted to double)</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Type Promotion Rule:</strong> In mixed-type arithmetic, Java automatically promotes the smaller type to the larger type: <span class="inline-code">byte → short → int → long → float → double</span>. The result takes the type of the largest operand.</div></div>`
            },
            {
                title: "Relational & Logical Operators",
                content: `<p>Relational and logical operators are the building blocks of decision-making in Java. Relational operators compare values, while logical operators combine multiple conditions. Together, they control the flow of your programs through if-else statements, loops, and conditional expressions.</p>

<h3>Relational (Comparison) Operators</h3>

<p>Relational operators compare two values and return a <span class="inline-code">boolean</span> result — either <span class="inline-code">true</span> or <span class="inline-code">false</span>.</p>

<div class="comparison-table">
<table>
<thead>
<tr><th>Operator</th><th>Name</th><th>Example</th><th>Result</th><th>Description</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">==</span></td><td>Equal to</td><td><span class="inline-code">5 == 5</span></td><td><span class="inline-code">true</span></td><td>Checks if two values are equal</td></tr>
<tr><td><span class="inline-code">!=</span></td><td>Not equal to</td><td><span class="inline-code">5 != 3</span></td><td><span class="inline-code">true</span></td><td>Checks if two values are NOT equal</td></tr>
<tr><td><span class="inline-code">></span></td><td>Greater than</td><td><span class="inline-code">5 > 3</span></td><td><span class="inline-code">true</span></td><td>Checks if left is greater than right</td></tr>
<tr><td><span class="inline-code"><</span></td><td>Less than</td><td><span class="inline-code">5 < 3</span></td><td><span class="inline-code">false</span></td><td>Checks if left is less than right</td></tr>
<tr><td><span class="inline-code">>=</span></td><td>Greater or equal</td><td><span class="inline-code">5 >= 5</span></td><td><span class="inline-code">true</span></td><td>Checks if left is greater than or equal to right</td></tr>
<tr><td><span class="inline-code"><=</span></td><td>Less or equal</td><td><span class="inline-code">5 <= 3</span></td><td><span class="inline-code">false</span></td><td>Checks if left is less than or equal to right</td></tr>
</tbody>
</table>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>int a = 10, b = 20;

System.out.println(a == b);   // false
System.out.println(a != b);   // true
System.out.println(a > b);    // false
System.out.println(a < b);    // true
System.out.println(a >= 10);  // true
System.out.println(b <= 15);  // false

// Relational operators with different types
System.out.println(10 == 10.0);   // true (int promoted to double)
System.out.println('A' == 65);    // true (char compared as ASCII value)
System.out.println('a' > 'A');    // true (97 > 65)</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Common Mistake:</strong> Don't confuse <span class="inline-code">==</span> (comparison) with <span class="inline-code">=</span> (assignment)! Writing <span class="inline-code">if (x = 5)</span> instead of <span class="inline-code">if (x == 5)</span> is a frequent bug. Java will catch this for booleans but not always for other types. Also, <span class="inline-code">==</span> compares <strong>references</strong> for objects (like Strings) — use <span class="inline-code">.equals()</span> instead.</div></div>

<h3>Logical Operators</h3>

<p>Logical operators combine multiple boolean expressions to create complex conditions:</p>

<div class="comparison-table">
<table>
<thead>
<tr><th>Operator</th><th>Name</th><th>Description</th><th>Example</th><th>Result</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">&&</span></td><td>Logical AND</td><td>True if BOTH operands are true</td><td><span class="inline-code">true && false</span></td><td><span class="inline-code">false</span></td></tr>
<tr><td><span class="inline-code">||</span></td><td>Logical OR</td><td>True if EITHER operand is true</td><td><span class="inline-code">true || false</span></td><td><span class="inline-code">true</span></td></tr>
<tr><td><span class="inline-code">!</span></td><td>Logical NOT</td><td>Inverts the boolean value</td><td><span class="inline-code">!true</span></td><td><span class="inline-code">false</span></td></tr>
</tbody>
</table>
</div>

<h3>Truth Tables</h3>

<p>Truth tables show all possible outcomes for logical operations. Memorize these — they're fundamental to programming logic:</p>

<h4>AND (&&) Truth Table</h4>
<div class="comparison-table">
<table>
<thead>
<tr><th>A</th><th>B</th><th>A && B</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">true</span></td><td><span class="inline-code">true</span></td><td><span class="inline-code">true</span></td></tr>
<tr><td><span class="inline-code">true</span></td><td><span class="inline-code">false</span></td><td><span class="inline-code">false</span></td></tr>
<tr><td><span class="inline-code">false</span></td><td><span class="inline-code">true</span></td><td><span class="inline-code">false</span></td></tr>
<tr><td><span class="inline-code">false</span></td><td><span class="inline-code">false</span></td><td><span class="inline-code">false</span></td></tr>
</tbody>
</table>
</div>

<h4>OR (||) Truth Table</h4>
<div class="comparison-table">
<table>
<thead>
<tr><th>A</th><th>B</th><th>A || B</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">true</span></td><td><span class="inline-code">true</span></td><td><span class="inline-code">true</span></td></tr>
<tr><td><span class="inline-code">true</span></td><td><span class="inline-code">false</span></td><td><span class="inline-code">true</span></td></tr>
<tr><td><span class="inline-code">false</span></td><td><span class="inline-code">true</span></td><td><span class="inline-code">true</span></td></tr>
<tr><td><span class="inline-code">false</span></td><td><span class="inline-code">false</span></td><td><span class="inline-code">false</span></td></tr>
</tbody>
</table>
</div>

<h4>NOT (!) Truth Table</h4>
<div class="comparison-table">
<table>
<thead>
<tr><th>A</th><th>!A</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">true</span></td><td><span class="inline-code">false</span></td></tr>
<tr><td><span class="inline-code">false</span></td><td><span class="inline-code">true</span></td></tr>
</tbody>
</table>
</div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Memory Aid:</strong> AND (&&) is like a strict teacher — <em>both</em> conditions must be true. OR (||) is like a lenient teacher — <em>at least one</em> condition must be true. NOT (!) simply flips the answer.</div></div>

<h3>Short-Circuit Evaluation</h3>

<p>Java uses <strong>short-circuit evaluation</strong> for <span class="inline-code">&&</span> and <span class="inline-code">||</span> — it stops evaluating as soon as the result is determined:</p>

<div class="diagram-container">
<svg viewBox="0 0 700 230" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
    <linearGradient id="scGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#06b6d4"/>
      <stop offset="100%" style="stop-color:#10b981"/>
    </linearGradient>
  </defs>
  <text x="350" y="28" text-anchor="middle" fill="#c4b5fd" font-size="18" font-weight="bold">Short-Circuit Evaluation</text>

  <!-- AND short-circuit -->
  <rect x="20" y="45" width="320" height="170" rx="14" fill="url(#scGrad1)" opacity="0.9"/>
  <text x="180" y="72" text-anchor="middle" fill="white" font-size="15" font-weight="bold">&& (AND) Short-Circuit</text>
  <text x="180" y="100" text-anchor="middle" fill="#e0e7ff" font-size="13">If first operand is FALSE</text>
  <rect x="60" y="110" width="240" height="30" rx="6" fill="rgba(255,255,255,0.15)"/>
  <text x="180" y="130" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="bold">→ Skip second operand, result = false</text>
  <text x="180" y="160" text-anchor="middle" fill="#e0e7ff" font-size="12">false && anything → false</text>
  <text x="180" y="182" text-anchor="middle" fill="#c4b5fd" font-size="11">Second operand is NEVER evaluated!</text>
  <text x="180" y="202" text-anchor="middle" fill="#fca5a5" font-size="11">Side effects won't execute!</text>

  <!-- OR short-circuit -->
  <rect x="360" y="45" width="320" height="170" rx="14" fill="url(#scGrad2)" opacity="0.9"/>
  <text x="520" y="72" text-anchor="middle" fill="white" font-size="15" font-weight="bold">|| (OR) Short-Circuit</text>
  <text x="520" y="100" text-anchor="middle" fill="#d1fae5" font-size="13">If first operand is TRUE</text>
  <rect x="400" y="110" width="240" height="30" rx="6" fill="rgba(255,255,255,0.15)"/>
  <text x="520" y="130" text-anchor="middle" fill="#34d399" font-size="13" font-weight="bold">→ Skip second operand, result = true</text>
  <text x="520" y="160" text-anchor="middle" fill="#d1fae5" font-size="12">true || anything → true</text>
  <text x="520" y="182" text-anchor="middle" fill="#a7f3d0" font-size="11">Second operand is NEVER evaluated!</text>
  <text x="520" y="202" text-anchor="middle" fill="#fca5a5" font-size="11">Side effects won't execute!</text>
</svg>
<div class="diagram-caption">Short-circuit evaluation skips unnecessary checks for better performance and safety</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Short-circuit with &&
int x = 0;
if (x != 0 && (10 / x) > 2) {
    // Safe! If x is 0, the division is NEVER executed
    // Without short-circuit, we'd get ArithmeticException
}

// Short-circuit with ||
String name = null;
if (name == null || name.isEmpty()) {
    System.out.println("Name is not set");
    // Safe! If name is null, name.isEmpty() is NEVER called
    // Without short-circuit, we'd get NullPointerException
}

// Demonstrating short-circuit behavior
int a = 5, b = 10;
boolean result = (a > 10) && (++b > 10);  // b is NOT incremented!
System.out.println(b);  // Still 10, because (a > 10) was false

result = (a < 10) || (++b > 10);  // b is NOT incremented!
System.out.println(b);  // Still 10, because (a < 10) was true</code></div></div>

<h3>Combining Relational and Logical Operators</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>int age = 25;
double salary = 50000;
boolean hasGoodCredit = true;

// Complex conditions using && and ||
if (age >= 18 && age <= 65 && salary > 30000) {
    System.out.println("Eligible for standard loan");
}

// Combining && and || (use parentheses for clarity!)
if ((age >= 21 && salary > 40000) || hasGoodCredit) {
    System.out.println("Eligible for premium loan");
}

// Using ! to negate conditions
boolean isWeekend = false;
boolean isHoliday = false;
if (!isWeekend && !isHoliday) {
    System.out.println("It's a working day");
}

// Range check pattern
int score = 85;
char grade;
if (score >= 90) grade = 'A';
else if (score >= 80 && score < 90) grade = 'B';
else if (score >= 70 && score < 80) grade = 'C';
else grade = 'F';
System.out.println("Grade: " + grade);  // Grade: B</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Best Practice:</strong> Always use parentheses to make complex conditions readable. Even when operator precedence would give the correct result, explicit grouping makes your intent clear: <span class="inline-code">(a && b) || c</span> is clearer than <span class="inline-code">a && b || c</span>.</div></div>`
            },
            {
                title: "Assignment & Unary Operators",
                content: `<p>Assignment operators store values in variables, while unary operators work on a single operand. Together, they provide powerful shorthand notation that makes your code more concise and expressive.</p>

<h3>Simple Assignment Operator</h3>

<p>The <span class="inline-code">=</span> operator assigns the value on the right to the variable on the left:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>int x = 10;          // Assigns 10 to x
String name = "Java"; // Assigns "Java" to name
double pi = 3.14159;  // Assigns 3.14159 to pi

// Chained assignment (evaluated right-to-left)
int a, b, c;
a = b = c = 100;  // c=100, then b=100, then a=100</code></div></div>

<h3>Compound Assignment Operators</h3>

<p>Compound assignment operators combine an arithmetic operation with assignment, providing a shorter way to update a variable's value:</p>

<div class="comparison-table">
<table>
<thead>
<tr><th>Operator</th><th>Example</th><th>Equivalent To</th><th>Description</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">+=</span></td><td><span class="inline-code">x += 5</span></td><td><span class="inline-code">x = x + 5</span></td><td>Add and assign</td></tr>
<tr><td><span class="inline-code">-=</span></td><td><span class="inline-code">x -= 5</span></td><td><span class="inline-code">x = x - 5</span></td><td>Subtract and assign</td></tr>
<tr><td><span class="inline-code">*=</span></td><td><span class="inline-code">x *= 5</span></td><td><span class="inline-code">x = x * 5</span></td><td>Multiply and assign</td></tr>
<tr><td><span class="inline-code">/=</span></td><td><span class="inline-code">x /= 5</span></td><td><span class="inline-code">x = x / 5</span></td><td>Divide and assign</td></tr>
<tr><td><span class="inline-code">%=</span></td><td><span class="inline-code">x %= 5</span></td><td><span class="inline-code">x = x % 5</span></td><td>Modulus and assign</td></tr>
</tbody>
</table>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>int score = 100;

score += 20;   // score = 120
score -= 10;   // score = 110
score *= 2;    // score = 220
score /= 4;    // score = 55
score %= 10;   // score = 5

System.out.println(score);  // 5

// Compound assignment with strings
String greeting = "Hello";
greeting += " World";       // greeting = "Hello World"
greeting += "!";            // greeting = "Hello World!"</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>Hidden Casting:</strong> Compound assignment operators include an implicit cast. <span class="inline-code">byte b = 10; b += 5;</span> works fine, but <span class="inline-code">byte b = 10; b = b + 5;</span> gives a compilation error because <span class="inline-code">b + 5</span> produces an <span class="inline-code">int</span>. The compound operator automatically casts back to byte.</div></div>

<h3>Unary Operators</h3>

<p>Unary operators require only <strong>one operand</strong>:</p>

<div class="comparison-table">
<table>
<thead>
<tr><th>Operator</th><th>Name</th><th>Example</th><th>Description</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">+</span></td><td>Unary plus</td><td><span class="inline-code">+5</span></td><td>Indicates positive value (rarely used)</td></tr>
<tr><td><span class="inline-code">-</span></td><td>Unary minus</td><td><span class="inline-code">-5</span></td><td>Negates the value</td></tr>
<tr><td><span class="inline-code">++</span></td><td>Increment</td><td><span class="inline-code">x++ or ++x</span></td><td>Increases value by 1</td></tr>
<tr><td><span class="inline-code">--</span></td><td>Decrement</td><td><span class="inline-code">x-- or --x</span></td><td>Decreases value by 1</td></tr>
<tr><td><span class="inline-code">!</span></td><td>Logical NOT</td><td><span class="inline-code">!true</span></td><td>Inverts boolean value</td></tr>
</tbody>
</table>
</div>

<h3>Pre-Increment vs Post-Increment — The Critical Difference</h3>

<p>This is one of the most important — and most confusing — concepts for beginners. The difference between <span class="inline-code">++x</span> (pre-increment) and <span class="inline-code">x++</span> (post-increment) lies in <strong>when</strong> the increment happens relative to the value being used in the expression:</p>

<div class="diagram-container">
<svg viewBox="0 0 750 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="preGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
    <linearGradient id="postGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#f59e0b"/>
      <stop offset="100%" style="stop-color:#ef4444"/>
    </linearGradient>
  </defs>

  <text x="375" y="28" text-anchor="middle" fill="#c4b5fd" font-size="18" font-weight="bold">Pre-Increment (++a) vs Post-Increment (a++)</text>

  <!-- PRE-INCREMENT SIDE -->
  <rect x="15" y="45" width="345" height="360" rx="16" fill="url(#preGrad)" opacity="0.85"/>
  <text x="187" y="75" text-anchor="middle" fill="white" font-size="16" font-weight="bold">PRE-INCREMENT: int b = ++a;</text>
  <text x="187" y="98" text-anchor="middle" fill="#e0e7ff" font-size="13">Starting: a = 5</text>

  <!-- Step 1 -->
  <rect x="35" y="112" width="305" height="48" rx="10" fill="rgba(255,255,255,0.12)"/>
  <text x="50" y="128" fill="#fbbf24" font-size="12" font-weight="bold">STEP 1:</text>
  <text x="50" y="148" fill="white" font-size="13">Increment a FIRST → a becomes 6</text>
  <rect x="270" y="118" width="55" height="34" rx="8" fill="rgba(255,255,255,0.2)"/>
  <text x="297" y="140" text-anchor="middle" fill="#34d399" font-size="14" font-weight="bold">a = 6</text>

  <!-- Arrow -->
  <text x="187" y="175" text-anchor="middle" fill="#a5b4fc" font-size="18">↓</text>

  <!-- Step 2 -->
  <rect x="35" y="185" width="305" height="48" rx="10" fill="rgba(255,255,255,0.12)"/>
  <text x="50" y="201" fill="#fbbf24" font-size="12" font-weight="bold">STEP 2:</text>
  <text x="50" y="221" fill="white" font-size="13">THEN assign to b → b gets 6</text>
  <rect x="270" y="191" width="55" height="34" rx="8" fill="rgba(255,255,255,0.2)"/>
  <text x="297" y="213" text-anchor="middle" fill="#34d399" font-size="14" font-weight="bold">b = 6</text>

  <!-- Arrow -->
  <text x="187" y="250" text-anchor="middle" fill="#a5b4fc" font-size="18">↓</text>

  <!-- Final Result -->
  <rect x="55" y="260" width="265" height="60" rx="12" fill="rgba(52,211,153,0.2)" stroke="#34d399" stroke-width="2"/>
  <text x="187" y="285" text-anchor="middle" fill="#34d399" font-size="15" font-weight="bold">Final: a = 6, b = 6</text>
  <text x="187" y="308" text-anchor="middle" fill="#a7f3d0" font-size="12">Increment → Use</text>

  <text x="187" y="380" text-anchor="middle" fill="#e0e7ff" font-size="12" font-style="italic">"Increment first, then use the value"</text>

  <!-- POST-INCREMENT SIDE -->
  <rect x="390" y="45" width="345" height="360" rx="16" fill="url(#postGrad)" opacity="0.85"/>
  <text x="562" y="75" text-anchor="middle" fill="white" font-size="16" font-weight="bold">POST-INCREMENT: int b = a++;</text>
  <text x="562" y="98" text-anchor="middle" fill="#fef3c7" font-size="13">Starting: a = 5</text>

  <!-- Step 1 -->
  <rect x="410" y="112" width="305" height="48" rx="10" fill="rgba(255,255,255,0.12)"/>
  <text x="425" y="128" fill="#93c5fd" font-size="12" font-weight="bold">STEP 1:</text>
  <text x="425" y="148" fill="white" font-size="13">Use current value FIRST → b gets 5</text>
  <rect x="645" y="118" width="55" height="34" rx="8" fill="rgba(255,255,255,0.2)"/>
  <text x="672" y="140" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="bold">b = 5</text>

  <!-- Arrow -->
  <text x="562" y="175" text-anchor="middle" fill="#fbbf24" font-size="18">↓</text>

  <!-- Step 2 -->
  <rect x="410" y="185" width="305" height="48" rx="10" fill="rgba(255,255,255,0.12)"/>
  <text x="425" y="201" fill="#93c5fd" font-size="12" font-weight="bold">STEP 2:</text>
  <text x="425" y="221" fill="white" font-size="13">THEN increment a → a becomes 6</text>
  <rect x="645" y="191" width="55" height="34" rx="8" fill="rgba(255,255,255,0.2)"/>
  <text x="672" y="213" text-anchor="middle" fill="#fbbf24" font-size="14" font-weight="bold">a = 6</text>

  <!-- Arrow -->
  <text x="562" y="250" text-anchor="middle" fill="#fbbf24" font-size="18">↓</text>

  <!-- Final Result -->
  <rect x="430" y="260" width="265" height="60" rx="12" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" stroke-width="2"/>
  <text x="562" y="285" text-anchor="middle" fill="#fbbf24" font-size="15" font-weight="bold">Final: a = 6, b = 5</text>
  <text x="562" y="308" text-anchor="middle" fill="#fde68a" font-size="12">Use → Increment</text>

  <text x="562" y="380" text-anchor="middle" fill="#fef3c7" font-size="12" font-style="italic">"Use the value first, then increment"</text>
</svg>
<div class="diagram-caption">Pre-increment (++a) increments BEFORE using the value; Post-increment (a++) uses the value BEFORE incrementing</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Pre-increment: INCREMENT first, THEN use the value
int a = 5;
int b = ++a;    // a is incremented to 6 FIRST, then 6 is assigned to b
System.out.println("a = " + a);  // a = 6
System.out.println("b = " + b);  // b = 6

// Post-increment: USE the value first, THEN increment
int c = 5;
int d = c++;    // current value (5) is assigned to d FIRST, then c is incremented to 6
System.out.println("c = " + c);  // c = 6
System.out.println("d = " + d);  // d = 5  ← This is the tricky part!

// Same applies to decrement
int e = 10;
int f = --e;    // e becomes 9, f gets 9 (pre-decrement)
int g = e--;    // g gets 9 (current value), then e becomes 8 (post-decrement)
System.out.println("e = " + e + ", f = " + f + ", g = " + g);
// e = 8, f = 9, g = 9</code></div></div>

<h3>Pre/Post Increment in Expressions and Loops</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// In standalone statements, both behave the same
int x = 5;
x++;    // x is now 6
++x;    // x is now 7
// When used alone (not in an expression), no practical difference

// In complex expressions, the difference matters!
int i = 5;
int result = i++ + ++i;
// Step 1: i++ returns 5 (then i becomes 6)
// Step 2: ++i increments i to 7 (then returns 7)
// result = 5 + 7 = 12
System.out.println("result = " + result);  // 12
System.out.println("i = " + i);            // 7

// In for loops — both work the same!
for (int j = 0; j < 5; j++) { }   // j++ is post
for (int j = 0; j < 5; ++j) { }   // ++j is pre
// Both loops iterate exactly the same way because the
// increment is a standalone statement, not part of an expression

// In array indexing
int[] arr = {10, 20, 30, 40, 50};
int idx = 0;
System.out.println(arr[idx++]);  // Prints 10, then idx becomes 1
System.out.println(arr[++idx]);  // idx becomes 2 first, prints 30</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Avoid Complex Increment Expressions!</strong> Expressions like <span class="inline-code">i++ + ++i</span> are hard to read and can lead to confusion. In real-world code, keep increment/decrement operations simple and separate from complex expressions. Clarity always wins over cleverness.</div></div>`
            },
            {
                title: "Bitwise Operators",
                content: `<p>Bitwise operators work directly on the <strong>individual bits</strong> (binary digits) of integer values. While they might seem low-level, they're essential for performance-critical code, flags/permissions systems, cryptography, and hardware programming.</p>

<h3>Understanding Binary Representation First</h3>

<p>Before diving into bitwise operators, you need to understand how numbers are stored in binary. Every number in a computer is represented as a sequence of 0s and 1s:</p>

<div class="diagram-container">
<svg viewBox="0 0 700 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="binGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
  </defs>
  <text x="350" y="25" text-anchor="middle" fill="#c4b5fd" font-size="17" font-weight="bold">Decimal to Binary Conversion</text>

  <!-- Number 5 -->
  <rect x="30" y="45" width="300" height="140" rx="14" fill="url(#binGrad)" opacity="0.85"/>
  <text x="180" y="70" text-anchor="middle" fill="white" font-size="15" font-weight="bold">Decimal 5</text>
  <text x="80" y="100" fill="#e0e7ff" font-size="12" font-weight="bold">Bit position:</text>
  <text x="97" y="125" fill="#a5b4fc" font-size="14">8</text>
  <text x="137" y="125" fill="#a5b4fc" font-size="14">4</text>
  <text x="177" y="125" fill="#a5b4fc" font-size="14">2</text>
  <text x="217" y="125" fill="#a5b4fc" font-size="14">1</text>

  <rect x="85" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.15)" stroke="#6366f1"/>
  <text x="100" y="155" text-anchor="middle" fill="white" font-size="14" font-weight="bold">0</text>
  <rect x="125" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.3)" stroke="#34d399"/>
  <text x="140" y="155" text-anchor="middle" fill="#34d399" font-size="14" font-weight="bold">1</text>
  <rect x="165" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.15)" stroke="#6366f1"/>
  <text x="180" y="155" text-anchor="middle" fill="white" font-size="14" font-weight="bold">0</text>
  <rect x="205" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.3)" stroke="#34d399"/>
  <text x="220" y="155" text-anchor="middle" fill="#34d399" font-size="14" font-weight="bold">1</text>

  <text x="270" y="155" fill="#fbbf24" font-size="13" font-weight="bold">= 4+1 = 5</text>

  <!-- Number 3 -->
  <rect x="370" y="45" width="300" height="140" rx="14" fill="url(#binGrad)" opacity="0.85"/>
  <text x="520" y="70" text-anchor="middle" fill="white" font-size="15" font-weight="bold">Decimal 3</text>
  <text x="420" y="100" fill="#e0e7ff" font-size="12" font-weight="bold">Bit position:</text>
  <text x="437" y="125" fill="#a5b4fc" font-size="14">8</text>
  <text x="477" y="125" fill="#a5b4fc" font-size="14">4</text>
  <text x="517" y="125" fill="#a5b4fc" font-size="14">2</text>
  <text x="557" y="125" fill="#a5b4fc" font-size="14">1</text>

  <rect x="425" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.15)" stroke="#6366f1"/>
  <text x="440" y="155" text-anchor="middle" fill="white" font-size="14" font-weight="bold">0</text>
  <rect x="465" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.15)" stroke="#6366f1"/>
  <text x="480" y="155" text-anchor="middle" fill="white" font-size="14" font-weight="bold">0</text>
  <rect x="505" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.3)" stroke="#34d399"/>
  <text x="520" y="155" text-anchor="middle" fill="#34d399" font-size="14" font-weight="bold">1</text>
  <rect x="545" y="135" width="30" height="30" rx="6" fill="rgba(255,255,255,0.3)" stroke="#34d399"/>
  <text x="560" y="155" text-anchor="middle" fill="#34d399" font-size="14" font-weight="bold">1</text>

  <text x="610" y="155" fill="#fbbf24" font-size="13" font-weight="bold">= 2+1 = 3</text>
</svg>
<div class="diagram-caption">Each bit position represents a power of 2: ...8, 4, 2, 1</div>
</div>

<h3>Bitwise Operators Reference</h3>

<div class="comparison-table">
<table>
<thead>
<tr><th>Operator</th><th>Name</th><th>Description</th><th>Example (5 op 3)</th><th>Result</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">&</span></td><td>Bitwise AND</td><td>1 if BOTH bits are 1</td><td><span class="inline-code">5 & 3</span> → 0101 & 0011</td><td><span class="inline-code">1</span> (0001)</td></tr>
<tr><td><span class="inline-code">|</span></td><td>Bitwise OR</td><td>1 if EITHER bit is 1</td><td><span class="inline-code">5 | 3</span> → 0101 | 0011</td><td><span class="inline-code">7</span> (0111)</td></tr>
<tr><td><span class="inline-code">^</span></td><td>Bitwise XOR</td><td>1 if bits are DIFFERENT</td><td><span class="inline-code">5 ^ 3</span> → 0101 ^ 0011</td><td><span class="inline-code">6</span> (0110)</td></tr>
<tr><td><span class="inline-code">~</span></td><td>Bitwise NOT</td><td>Flips all bits</td><td><span class="inline-code">~5</span> → ~00000101</td><td><span class="inline-code">-6</span> (11111010)</td></tr>
<tr><td><span class="inline-code"><<</span></td><td>Left shift</td><td>Shifts bits left, fills 0s</td><td><span class="inline-code">5 << 1</span></td><td><span class="inline-code">10</span> (1010)</td></tr>
<tr><td><span class="inline-code">>></span></td><td>Right shift</td><td>Shifts bits right (signed)</td><td><span class="inline-code">5 >> 1</span></td><td><span class="inline-code">2</span> (0010)</td></tr>
<tr><td><span class="inline-code">>>></span></td><td>Unsigned right shift</td><td>Shifts right, fills 0s</td><td><span class="inline-code">5 >>> 1</span></td><td><span class="inline-code">2</span> (0010)</td></tr>
</tbody>
</table>
</div>

<h3>Bitwise AND, OR, XOR — Visual Breakdown</h3>

<div class="diagram-container">
<svg viewBox="0 0 750 440" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bwGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#4f46e5"/>
    </linearGradient>
    <linearGradient id="bwGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#06b6d4"/>
      <stop offset="100%" style="stop-color:#0891b2"/>
    </linearGradient>
    <linearGradient id="bwGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#10b981"/>
      <stop offset="100%" style="stop-color:#059669"/>
    </linearGradient>
  </defs>

  <text x="375" y="28" text-anchor="middle" fill="#c4b5fd" font-size="18" font-weight="bold">Bitwise Operations: 5 &amp; 3, 5 | 3, 5 ^ 3</text>

  <!-- AND Operation -->
  <rect x="15" y="45" width="230" height="380" rx="14" fill="url(#bwGrad1)" opacity="0.9"/>
  <text x="130" y="72" text-anchor="middle" fill="white" font-size="15" font-weight="bold">AND (&amp;)</text>
  <text x="130" y="92" text-anchor="middle" fill="#c4b5fd" font-size="11">1 only if BOTH are 1</text>

  <text x="50" y="120" fill="#e0e7ff" font-size="13">5 =</text>
  <text x="85" y="120" fill="white" font-size="16" font-family="monospace" font-weight="bold">0 1 0 1</text>
  <text x="50" y="145" fill="#e0e7ff" font-size="13">3 =</text>
  <text x="85" y="145" fill="white" font-size="16" font-family="monospace" font-weight="bold">0 0 1 1</text>
  <line x1="50" y1="155" x2="210" y2="155" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
  <text x="50" y="180" fill="#fbbf24" font-size="13" font-weight="bold">R =</text>
  <text x="85" y="180" fill="#fbbf24" font-size="16" font-family="monospace" font-weight="bold">0 0 0 1</text>

  <text x="90" y="215" fill="#a5b4fc" font-size="11">0&amp;0</text>
  <text x="120" y="215" fill="#a5b4fc" font-size="11">1&amp;0</text>
  <text x="150" y="215" fill="#a5b4fc" font-size="11">0&amp;1</text>
  <text x="180" y="215" fill="#34d399" font-size="11" font-weight="bold">1&amp;1</text>
  <text x="90" y="235" fill="#a5b4fc" font-size="11">=0</text>
  <text x="123" y="235" fill="#a5b4fc" font-size="11">=0</text>
  <text x="153" y="235" fill="#a5b4fc" font-size="11">=0</text>
  <text x="183" y="235" fill="#34d399" font-size="11" font-weight="bold">=1</text>

  <rect x="55" y="260" width="150" height="40" rx="10" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="2"/>
  <text x="130" y="285" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">= 1</text>

  <text x="130" y="330" text-anchor="middle" fill="#e0e7ff" font-size="11">Only bit 0 has</text>
  <text x="130" y="348" text-anchor="middle" fill="#e0e7ff" font-size="11">both bits = 1</text>

  <!-- OR Operation -->
  <rect x="260" y="45" width="230" height="380" rx="14" fill="url(#bwGrad2)" opacity="0.9"/>
  <text x="375" y="72" text-anchor="middle" fill="white" font-size="15" font-weight="bold">OR (|)</text>
  <text x="375" y="92" text-anchor="middle" fill="#a5f3fc" font-size="11">1 if EITHER is 1</text>

  <text x="295" y="120" fill="#e0e7ff" font-size="13">5 =</text>
  <text x="330" y="120" fill="white" font-size="16" font-family="monospace" font-weight="bold">0 1 0 1</text>
  <text x="295" y="145" fill="#e0e7ff" font-size="13">3 =</text>
  <text x="330" y="145" fill="white" font-size="16" font-family="monospace" font-weight="bold">0 0 1 1</text>
  <line x1="295" y1="155" x2="455" y2="155" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
  <text x="295" y="180" fill="#fbbf24" font-size="13" font-weight="bold">R =</text>
  <text x="330" y="180" fill="#fbbf24" font-size="16" font-family="monospace" font-weight="bold">0 1 1 1</text>

  <text x="335" y="215" fill="#a5f3fc" font-size="11">0|0</text>
  <text x="365" y="215" fill="#34d399" font-size="11" font-weight="bold">1|0</text>
  <text x="395" y="215" fill="#34d399" font-size="11" font-weight="bold">0|1</text>
  <text x="425" y="215" fill="#34d399" font-size="11" font-weight="bold">1|1</text>
  <text x="335" y="235" fill="#a5f3fc" font-size="11">=0</text>
  <text x="368" y="235" fill="#34d399" font-size="11" font-weight="bold">=1</text>
  <text x="398" y="235" fill="#34d399" font-size="11" font-weight="bold">=1</text>
  <text x="428" y="235" fill="#34d399" font-size="11" font-weight="bold">=1</text>

  <rect x="300" y="260" width="150" height="40" rx="10" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="2"/>
  <text x="375" y="285" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">= 7</text>

  <text x="375" y="330" text-anchor="middle" fill="#e0e7ff" font-size="11">Bits 0, 1, and 2 have</text>
  <text x="375" y="348" text-anchor="middle" fill="#e0e7ff" font-size="11">at least one 1</text>

  <!-- XOR Operation -->
  <rect x="505" y="45" width="230" height="380" rx="14" fill="url(#bwGrad3)" opacity="0.9"/>
  <text x="620" y="72" text-anchor="middle" fill="white" font-size="15" font-weight="bold">XOR (^)</text>
  <text x="620" y="92" text-anchor="middle" fill="#d1fae5" font-size="11">1 if bits are DIFFERENT</text>

  <text x="540" y="120" fill="#e0e7ff" font-size="13">5 =</text>
  <text x="575" y="120" fill="white" font-size="16" font-family="monospace" font-weight="bold">0 1 0 1</text>
  <text x="540" y="145" fill="#e0e7ff" font-size="13">3 =</text>
  <text x="575" y="145" fill="white" font-size="16" font-family="monospace" font-weight="bold">0 0 1 1</text>
  <line x1="540" y1="155" x2="700" y2="155" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
  <text x="540" y="180" fill="#fbbf24" font-size="13" font-weight="bold">R =</text>
  <text x="575" y="180" fill="#fbbf24" font-size="16" font-family="monospace" font-weight="bold">0 1 1 0</text>

  <text x="580" y="215" fill="#d1fae5" font-size="11">0^0</text>
  <text x="610" y="215" fill="#34d399" font-size="11" font-weight="bold">1^0</text>
  <text x="640" y="215" fill="#34d399" font-size="11" font-weight="bold">0^1</text>
  <text x="670" y="215" fill="#d1fae5" font-size="11">1^1</text>
  <text x="580" y="235" fill="#d1fae5" font-size="11">=0</text>
  <text x="613" y="235" fill="#34d399" font-size="11" font-weight="bold">=1</text>
  <text x="643" y="235" fill="#34d399" font-size="11" font-weight="bold">=1</text>
  <text x="670" y="235" fill="#d1fae5" font-size="11">=0</text>

  <rect x="545" y="260" width="150" height="40" rx="10" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="2"/>
  <text x="620" y="285" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">= 6</text>

  <text x="620" y="330" text-anchor="middle" fill="#e0e7ff" font-size="11">Bits 1 and 2 are</text>
  <text x="620" y="348" text-anchor="middle" fill="#e0e7ff" font-size="11">different between 5 and 3</text>
</svg>
<div class="diagram-caption">Bitwise operators work on each bit position independently</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Bitwise AND (&)
System.out.println(5 & 3);    // 1   (0101 & 0011 = 0001)
System.out.println(12 & 10);  // 8   (1100 & 1010 = 1000)
System.out.println(15 & 9);   // 9   (1111 & 1001 = 1001)

// Bitwise OR (|)
System.out.println(5 | 3);    // 7   (0101 | 0011 = 0111)
System.out.println(12 | 10);  // 14  (1100 | 1010 = 1110)

// Bitwise XOR (^)
System.out.println(5 ^ 3);    // 6   (0101 ^ 0011 = 0110)
System.out.println(12 ^ 10);  // 6   (1100 ^ 1010 = 0110)

// Bitwise NOT (~)
System.out.println(~5);       // -6  (flips all 32 bits, two's complement)
System.out.println(~0);       // -1  (all bits become 1)</code></div></div>

<h3>Shift Operators</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Left shift (<<) — multiply by powers of 2
System.out.println(5 << 1);   // 10  (0101 → 1010) — multiply by 2
System.out.println(5 << 2);   // 20  (0101 → 10100) — multiply by 4
System.out.println(5 << 3);   // 40  (0101 → 101000) — multiply by 8
// Formula: x << n = x * 2^n

// Right shift (>>) — divide by powers of 2
System.out.println(20 >> 1);  // 10  (10100 → 01010) — divide by 2
System.out.println(20 >> 2);  // 5   (10100 → 00101) — divide by 4
// Formula: x >> n = x / 2^n

// Signed right shift preserves the sign bit
System.out.println(-8 >> 1);  // -4  (sign bit remains 1)

// Unsigned right shift (>>>) fills with 0s regardless of sign
System.out.println(-8 >>> 1); // 2147483644 (fills leading 0)</code></div></div>

<h3>Practical Uses of Bitwise Operators</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// 1. Check if number is even/odd (faster than %)
int num = 7;
if ((num & 1) == 0) {
    System.out.println("Even");
} else {
    System.out.println("Odd");  // 7 is odd (last bit is 1)
}

// 2. Swap two numbers without a temp variable
int a = 5, b = 3;
a = a ^ b;  // a = 6
b = a ^ b;  // b = 5 (original a)
a = a ^ b;  // a = 3 (original b)
System.out.println("a = " + a + ", b = " + b);  // a = 3, b = 5

// 3. Flag/permission system
final int READ    = 1;  // 0001
final int WRITE   = 2;  // 0010
final int EXECUTE = 4;  // 0100

int permissions = READ | WRITE;  // 0011 — read + write
// Check if has read permission
if ((permissions & READ) != 0) {
    System.out.println("Has read permission");
}
// Add execute permission
permissions |= EXECUTE;  // 0111
// Remove write permission
permissions &= ~WRITE;   // 0101

// 4. Fast multiplication/division by powers of 2
int x = 10;
System.out.println(x << 3);  // 80 (10 * 8) — faster than x * 8
System.out.println(x >> 1);  // 5  (10 / 2) — faster than x / 2</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>When to Use Bitwise Operators:</strong> In everyday application programming, you'll rarely need bitwise operators. They shine in systems programming, game development, networking (IP address masking), cryptography, and performance-critical algorithms. Understanding them makes you a more complete programmer.</div></div>`
            },
            {
                title: "Ternary & instanceof Operators",
                content: `<p>The ternary operator provides a concise way to write simple conditional expressions, while the <span class="inline-code">instanceof</span> operator checks an object's type at runtime. Both are essential tools in a Java programmer's toolkit.</p>

<h3>The Ternary Operator ( ? : )</h3>

<p>The ternary operator is the only operator in Java that takes <strong>three operands</strong>. It's a shorthand for simple if-else statements:</p>

<div class="diagram-container">
<svg viewBox="0 0 700 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ternGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
  </defs>
  <text x="350" y="28" text-anchor="middle" fill="#c4b5fd" font-size="18" font-weight="bold">Ternary Operator Syntax</text>

  <rect x="50" y="50" width="600" height="60" rx="14" fill="url(#ternGrad)" opacity="0.9"/>

  <text x="115" y="85" text-anchor="middle" fill="#fbbf24" font-size="16" font-weight="bold">condition</text>
  <text x="175" y="85" text-anchor="middle" fill="white" font-size="20" font-weight="bold">?</text>
  <text x="275" y="85" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">valueIfTrue</text>
  <text x="370" y="85" text-anchor="middle" fill="white" font-size="20" font-weight="bold">:</text>
  <text x="480" y="85" text-anchor="middle" fill="#f87171" font-size="16" font-weight="bold">valueIfFalse</text>

  <!-- Arrows and labels -->
  <line x1="115" y1="115" x2="115" y2="145" stroke="#fbbf24" stroke-width="2"/>
  <text x="115" y="165" text-anchor="middle" fill="#fbbf24" font-size="12">Boolean</text>
  <text x="115" y="180" text-anchor="middle" fill="#fbbf24" font-size="12">expression</text>

  <line x1="275" y1="115" x2="275" y2="145" stroke="#34d399" stroke-width="2"/>
  <text x="275" y="165" text-anchor="middle" fill="#34d399" font-size="12">Returned when</text>
  <text x="275" y="180" text-anchor="middle" fill="#34d399" font-size="12">condition is true</text>

  <line x1="480" y1="115" x2="480" y2="145" stroke="#f87171" stroke-width="2"/>
  <text x="480" y="165" text-anchor="middle" fill="#f87171" font-size="12">Returned when</text>
  <text x="480" y="180" text-anchor="middle" fill="#f87171" font-size="12">condition is false</text>
</svg>
<div class="diagram-caption">The ternary operator evaluates the condition and returns one of two values</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Basic ternary operator
int age = 20;
String status = (age >= 18) ? "Adult" : "Minor";
System.out.println(status);  // "Adult"

// Equivalent if-else (longer version)
String status2;
if (age >= 18) {
    status2 = "Adult";
} else {
    status2 = "Minor";
}

// Ternary with numbers
int a = 10, b = 20;
int max = (a > b) ? a : b;
System.out.println("Max: " + max);  // Max: 20

// Ternary in print statements
int score = 85;
System.out.println("Result: " + (score >= 60 ? "PASS" : "FAIL"));
// Output: Result: PASS

// Ternary for absolute value
int num = -15;
int absolute = (num < 0) ? -num : num;
System.out.println("Absolute: " + absolute);  // 15

// Ternary with method calls
int x = 7;
System.out.println(x + " is " + (x % 2 == 0 ? "even" : "odd"));
// Output: 7 is odd</code></div></div>

<h3>Nested Ternary Operator</h3>

<p>You can nest ternary operators to handle multiple conditions, but this should be done sparingly as it can hurt readability:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Nested ternary — grading system
int score = 85;
char grade = (score >= 90) ? 'A' :
             (score >= 80) ? 'B' :
             (score >= 70) ? 'C' :
             (score >= 60) ? 'D' : 'F';
System.out.println("Grade: " + grade);  // Grade: B

// How Java evaluates the nested ternary above:
// 1. Is score >= 90? NO (85 >= 90 is false)
// 2. Move to second ternary: Is score >= 80? YES (85 >= 80 is true)
// 3. Return 'B' ✓

// Equivalent if-else chain (MUCH more readable)
char grade2;
if (score >= 90) grade2 = 'A';
else if (score >= 80) grade2 = 'B';
else if (score >= 70) grade2 = 'C';
else if (score >= 60) grade2 = 'D';
else grade2 = 'F';</code></div></div>

<div class="callout callout-warning"><span class="callout-icon">⚠️</span><div><strong>Readability Warning:</strong> While nested ternary operators are powerful, they quickly become unreadable. As a rule of thumb: <strong>one level of nesting is acceptable</strong>; anything deeper should use if-else statements instead. Code is read far more often than it's written — prioritize clarity.</div></div>

<h3>The instanceof Operator</h3>

<p>The <span class="inline-code">instanceof</span> operator checks whether an object is an instance of a particular class, subclass, or implements a particular interface. It returns a <span class="inline-code">boolean</span> value and is commonly used before type casting to avoid <span class="inline-code">ClassCastException</span>.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Basic instanceof usage
String text = "Hello";
System.out.println(text instanceof String);  // true
System.out.println(text instanceof Object);  // true (String extends Object)

// instanceof with inheritance
class Animal { }
class Dog extends Animal { }
class Cat extends Animal { }

Animal myAnimal = new Dog();
System.out.println(myAnimal instanceof Animal);  // true
System.out.println(myAnimal instanceof Dog);     // true (actual type is Dog)
System.out.println(myAnimal instanceof Cat);     // false

// Practical use: Safe casting
Animal pet = getAnimal();  // Could be Dog, Cat, etc.

if (pet instanceof Dog) {
    Dog dog = (Dog) pet;   // Safe to cast!
    dog.fetch();
} else if (pet instanceof Cat) {
    Cat cat = (Cat) pet;   // Safe to cast!
    cat.purr();
}

// instanceof with null
String str = null;
System.out.println(str instanceof String);  // false (null is not an instance of anything)

// Pattern matching instanceof (Java 16+)
// Combines type check and cast in one step!
if (pet instanceof Dog dog) {
    // 'dog' is already cast — no explicit cast needed!
    dog.fetch();
}</code></div></div>

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><div><strong>When to Use instanceof:</strong> You'll commonly use <span class="inline-code">instanceof</span> when working with polymorphism and inheritance — for example, when a method receives a superclass type but you need to call subclass-specific methods. It's essential for safe downcasting and is frequently used in <span class="inline-code">equals()</span> method implementations.</div></div>

<h3>Ternary vs if-else — When to Use Which</h3>

<div class="comparison-table">
<table>
<thead>
<tr><th>Scenario</th><th>Use Ternary</th><th>Use if-else</th></tr>
</thead>
<tbody>
<tr><td>Simple value assignment</td><td>✅ <span class="inline-code">int max = (a > b) ? a : b;</span></td><td>❌ Unnecessarily verbose</td></tr>
<tr><td>Inline in expressions</td><td>✅ <span class="inline-code">println(x > 0 ? "positive" : "negative")</span></td><td>❌ Requires temp variable</td></tr>
<tr><td>Multiple statements per branch</td><td>❌ Not possible</td><td>✅ Use if-else blocks</td></tr>
<tr><td>More than 2 conditions</td><td>⚠️ Gets unreadable</td><td>✅ Use if-else if chain</td></tr>
<tr><td>Side effects (method calls)</td><td>⚠️ Avoid — confusing</td><td>✅ Clearer intent</td></tr>
</tbody>
</table>
</div>`
            },
            {
                title: "Operator Precedence",
                content: `<p>Operator precedence determines the <strong>order in which operators are evaluated</strong> when an expression contains multiple operators. Just like in mathematics where multiplication is performed before addition, Java follows a strict precedence hierarchy. Understanding this prevents subtle bugs and helps you write correct expressions.</p>

<h3>Why Precedence Matters</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Without understanding precedence, this is confusing:
int result = 2 + 3 * 4;
// Is it (2 + 3) * 4 = 20?
// Or is it 2 + (3 * 4) = 14?

System.out.println(result);  // 14! Because * has higher precedence than +

// Another tricky example:
boolean check = 5 > 3 && 2 < 4 || false;
// Evaluated as: ((5 > 3) && (2 < 4)) || false
// = (true && true) || false
// = true || false
// = true</code></div></div>

<h3>Complete Operator Precedence Table</h3>

<p>Operators are listed from <strong>highest precedence</strong> (evaluated first) to <strong>lowest precedence</strong> (evaluated last):</p>

<div class="comparison-table">
<table>
<thead>
<tr><th>Priority</th><th>Category</th><th>Operators</th><th>Associativity</th></tr>
</thead>
<tbody>
<tr><td>1 (Highest)</td><td>Postfix</td><td><span class="inline-code">expr++ expr--</span></td><td>Left to Right</td></tr>
<tr><td>2</td><td>Unary</td><td><span class="inline-code">++expr --expr +expr -expr ~ !</span></td><td>Right to Left</td></tr>
<tr><td>3</td><td>Multiplicative</td><td><span class="inline-code">* / %</span></td><td>Left to Right</td></tr>
<tr><td>4</td><td>Additive</td><td><span class="inline-code">+ -</span></td><td>Left to Right</td></tr>
<tr><td>5</td><td>Shift</td><td><span class="inline-code"><< >> >>></span></td><td>Left to Right</td></tr>
<tr><td>6</td><td>Relational</td><td><span class="inline-code">< > <= >= instanceof</span></td><td>Left to Right</td></tr>
<tr><td>7</td><td>Equality</td><td><span class="inline-code">== !=</span></td><td>Left to Right</td></tr>
<tr><td>8</td><td>Bitwise AND</td><td><span class="inline-code">&</span></td><td>Left to Right</td></tr>
<tr><td>9</td><td>Bitwise XOR</td><td><span class="inline-code">^</span></td><td>Left to Right</td></tr>
<tr><td>10</td><td>Bitwise OR</td><td><span class="inline-code">|</span></td><td>Left to Right</td></tr>
<tr><td>11</td><td>Logical AND</td><td><span class="inline-code">&&</span></td><td>Left to Right</td></tr>
<tr><td>12</td><td>Logical OR</td><td><span class="inline-code">||</span></td><td>Left to Right</td></tr>
<tr><td>13</td><td>Ternary</td><td><span class="inline-code">? :</span></td><td>Right to Left</td></tr>
<tr><td>14 (Lowest)</td><td>Assignment</td><td><span class="inline-code">= += -= *= /= %= &= ^= |= <<= >>= >>>=</span></td><td>Right to Left</td></tr>
</tbody>
</table>
</div>

<h3>Understanding Associativity</h3>

<p><strong>Associativity</strong> determines the order of evaluation when operators of the <strong>same precedence</strong> appear in an expression:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Left-to-Right associativity (most operators)
int result1 = 10 - 5 - 2;
// Evaluated as: (10 - 5) - 2 = 3
// NOT as: 10 - (5 - 2) = 7

int result2 = 100 / 10 / 2;
// Evaluated as: (100 / 10) / 2 = 5
// NOT as: 100 / (10 / 2) = 20

// Right-to-Left associativity (assignment, unary, ternary)
int a, b, c;
a = b = c = 10;
// Evaluated as: a = (b = (c = 10))
// First c = 10, then b = 10, then a = 10

// Ternary is also right-to-left
int x = 1;
String result3 = x == 1 ? "one" : x == 2 ? "two" : "other";
// Evaluated as: x == 1 ? "one" : (x == 2 ? "two" : "other")</code></div></div>

<h3>Step-by-Step Expression Evaluation</h3>

<p>Let's trace through a complex expression step by step to see how precedence rules apply:</p>

<div class="diagram-container">
<svg viewBox="0 0 750 380" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="evalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
  </defs>
  <text x="375" y="28" text-anchor="middle" fill="#c4b5fd" font-size="17" font-weight="bold">Evaluating: int result = 2 + 3 * 4 - 8 / 2 + 1;</text>

  <rect x="40" y="45" width="670" height="320" rx="16" fill="url(#evalGrad)" opacity="0.85"/>

  <text x="375" y="75" text-anchor="middle" fill="white" font-size="14" font-weight="bold">Original: 2 + 3 * 4 - 8 / 2 + 1</text>

  <!-- Step 1 -->
  <rect x="70" y="90" width="610" height="42" rx="8" fill="rgba(255,255,255,0.1)"/>
  <text x="85" y="105" fill="#fbbf24" font-size="12" font-weight="bold">Step 1:</text>
  <text x="85" y="123" fill="white" font-size="13">Multiplicative first (* /) → 3 * 4 = 12,  8 / 2 = 4</text>
  <text x="540" y="115" fill="#34d399" font-size="13" font-weight="bold">→ 2 + 12 - 4 + 1</text>

  <!-- Step 2 -->
  <rect x="70" y="142" width="610" height="42" rx="8" fill="rgba(255,255,255,0.1)"/>
  <text x="85" y="157" fill="#fbbf24" font-size="12" font-weight="bold">Step 2:</text>
  <text x="85" y="175" fill="white" font-size="13">Additive next (+ -), left to right → 2 + 12 = 14</text>
  <text x="540" y="167" fill="#34d399" font-size="13" font-weight="bold">→ 14 - 4 + 1</text>

  <!-- Step 3 -->
  <rect x="70" y="194" width="610" height="42" rx="8" fill="rgba(255,255,255,0.1)"/>
  <text x="85" y="209" fill="#fbbf24" font-size="12" font-weight="bold">Step 3:</text>
  <text x="85" y="227" fill="white" font-size="13">Continue left to right → 14 - 4 = 10</text>
  <text x="540" y="219" fill="#34d399" font-size="13" font-weight="bold">→ 10 + 1</text>

  <!-- Step 4 -->
  <rect x="70" y="246" width="610" height="42" rx="8" fill="rgba(255,255,255,0.1)"/>
  <text x="85" y="261" fill="#fbbf24" font-size="12" font-weight="bold">Step 4:</text>
  <text x="85" y="279" fill="white" font-size="13">Continue left to right → 10 + 1 = 11</text>
  <text x="540" y="271" fill="#34d399" font-size="13" font-weight="bold">→ 11</text>

  <!-- Final -->
  <rect x="200" y="300" width="350" height="48" rx="12" fill="rgba(52,211,153,0.2)" stroke="#34d399" stroke-width="2"/>
  <text x="375" y="320" text-anchor="middle" fill="white" font-size="13">Assignment (lowest precedence):</text>
  <text x="375" y="340" text-anchor="middle" fill="#34d399" font-size="16" font-weight="bold">result = 11</text>
</svg>
<div class="diagram-caption">Operators are evaluated by precedence first, then by associativity (left-to-right for arithmetic)</div>
</div>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Let's verify with code:
int result = 2 + 3 * 4 - 8 / 2 + 1;
System.out.println(result);  // 11

// Step-by-step:
// Original: 2 + 3 * 4 - 8 / 2 + 1
// Step 1 (* and / first): 2 + 12 - 4 + 1
// Step 2 (left to right): 14 - 4 + 1
// Step 3: 10 + 1
// Step 4: 11

// More complex example with logical operators:
int x = 5, y = 10, z = 15;
boolean result2 = x < y && y < z || x > z;
// Step 1: Relational first → (5 < 10) && (10 < 15) || (5 > 15)
// Step 2: → true && true || false
// Step 3: && before || → (true && true) || false
// Step 4: → true || false
// Step 5: → true

// Using parentheses to override precedence
System.out.println(2 + 3 * 4);     // 14 (multiplication first)
System.out.println((2 + 3) * 4);   // 20 (parentheses force addition first)

// Parentheses with logical operators
boolean a = true, b = false, c = true;
System.out.println(a || b && c);    // true  (&&  before ||)
System.out.println((a || b) && c);  // true  (|| forced first by parens)
System.out.println(a || (b && c));  // true  (same as without parens)</code></div></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Golden Rule:</strong> When in doubt, <strong>use parentheses!</strong> Even if you know the precedence rules perfectly, explicit parentheses make your code self-documenting. Your future self (and your teammates) will thank you. The small effort of adding <span class="inline-code">()</span> can prevent hours of debugging.</div></div>

<h3>Common Precedence Pitfalls</h3>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>// Pitfall 1: Bitwise vs Comparison
int flags = 5;
if (flags & 1 == 1) { }    // WRONG! == has higher precedence than &
// Evaluated as: flags & (1 == 1) → flags & true → ERROR!
if ((flags & 1) == 1) { }  // CORRECT! Parentheses force & first

// Pitfall 2: Assignment in condition
int val;
if (val = getValue() != 0) { }    // WRONG! != evaluated before =
if ((val = getValue()) != 0) { }  // CORRECT!

// Pitfall 3: Shift vs Addition
int shifted = 1 << 2 + 3;      // Evaluates as 1 << (2 + 3) = 1 << 5 = 32
int intended = (1 << 2) + 3;   // = 4 + 3 = 7

// Pitfall 4: String concatenation precedence
System.out.println("Sum: " + 1 + 2);    // "Sum: 12" (string concat left-to-right)
System.out.println("Sum: " + (1 + 2));  // "Sum: 3" (parens force addition)</code></div></div>`
            },
            {
                title: "Key Takeaways",
                content: `<div class="key-takeaway"><div class="key-takeaway-title">🔑 Key Takeaways</div><ul>
<li><strong>Arithmetic Operators</strong> (<span class="inline-code">+ - * / %</span>) perform mathematical operations. Remember that <strong>integer division truncates</strong> the decimal (5/2 = 2, not 2.5). The modulus <span class="inline-code">%</span> operator returns the remainder and is great for checking even/odd numbers, cycling, and extracting digits.</li>

<li><strong>String Concatenation</strong> uses the <span class="inline-code">+</span> operator. When mixing strings and numbers, Java evaluates left to right — <span class="inline-code">"Sum: " + 5 + 3</span> gives <span class="inline-code">"Sum: 53"</span>, not <span class="inline-code">"Sum: 8"</span>. Use parentheses to force arithmetic first.</li>

<li><strong>Relational Operators</strong> (<span class="inline-code">== != > < >= <=</span>) compare values and return <span class="inline-code">boolean</span>. Don't confuse <span class="inline-code">==</span> (comparison) with <span class="inline-code">=</span> (assignment). For objects like Strings, use <span class="inline-code">.equals()</span> instead of <span class="inline-code">==</span>.</li>

<li><strong>Logical Operators</strong> (<span class="inline-code">&& || !</span>) combine boolean expressions. <span class="inline-code">&&</span> requires BOTH conditions to be true; <span class="inline-code">||</span> requires at least ONE. They use <strong>short-circuit evaluation</strong> — if the result is determined by the first operand, the second is never evaluated.</li>

<li><strong>Compound Assignment</strong> (<span class="inline-code">+= -= *= /= %=</span>) combines an operation with assignment and includes an implicit cast. <span class="inline-code">x += 5</span> is equivalent to <span class="inline-code">x = (type)(x + 5)</span>.</li>

<li><strong>Pre vs Post Increment</strong> is critical: <span class="inline-code">++a</span> increments first then uses the value; <span class="inline-code">a++</span> uses the value first then increments. In standalone statements, both behave identically — the difference only matters inside expressions.</li>

<li><strong>Bitwise Operators</strong> (<span class="inline-code">& | ^ ~ << >> >>></span>) work on individual bits. Useful for flag systems, fast math (shifting = multiplying/dividing by powers of 2), and low-level programming. <span class="inline-code">&</span> (AND) keeps common bits; <span class="inline-code">|</span> (OR) combines bits; <span class="inline-code">^</span> (XOR) finds different bits.</li>

<li><strong>Ternary Operator</strong> (<span class="inline-code">condition ? a : b</span>) is a compact if-else for simple assignments. Avoid nesting more than one level deep — use if-else chains for complex conditions.</li>

<li><strong>instanceof Operator</strong> checks an object's type at runtime and is essential for safe downcasting in inheritance hierarchies. It returns <span class="inline-code">false</span> for <span class="inline-code">null</span> references.</li>

<li><strong>Operator Precedence</strong> determines evaluation order: postfix → unary → multiplicative → additive → shift → relational → equality → bitwise → logical → ternary → assignment. <strong>When in doubt, use parentheses</strong> — they override all precedence rules and make code self-documenting.</li>

<li><strong>Associativity</strong> resolves evaluation order for operators of equal precedence. Most operators are left-to-right; assignment, unary, and ternary operators are right-to-left.</li>
</ul></div>

<div class="callout callout-tip"><span class="callout-icon">💡</span><div><strong>Practice Tip:</strong> The best way to master operators is through practice. Try evaluating complex expressions by hand, then verify with code. Pay special attention to integer division, short-circuit evaluation, and pre/post increment — these are the most common sources of bugs and frequently appear in interviews.</div></div>`
            }
        ]
    }
};
