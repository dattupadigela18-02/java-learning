// Module 4: Control Flow Statements (TEMPORARY - will be merged)
window._MOD4 = {
    4: {
        title: "Control Flow Statements",
        description: "Master decision-making and looping constructs in Java to control program execution flow.",
        sections: [
            // ==================== SECTION 1: if / else if / else ====================
            {
                title: "if / else if / else",
                content: `
<p>Control flow statements allow your program to make <strong>decisions</strong> — choosing different paths of execution based on conditions. The most fundamental decision-making construct in Java is the <span class="inline-code">if</span> statement. Think of it like a <strong>fork in the road</strong>: when you reach it, you check a condition and decide which path to take.</p>

<div class="callout callout-info">
    <span class="callout-icon">ℹ️</span>
    <div><strong>Analogy:</strong> Imagine you're driving and reach a fork in the road. You check a sign (the condition): if the sign says "Bridge Open," you go straight; otherwise, you take the detour. That's exactly how <span class="inline-code">if-else</span> works — your program checks a condition and chooses a path.</div>
</div>

<h3>The Simple <code>if</code> Statement</h3>
<p>The simplest form evaluates a boolean condition. If it's <span class="inline-code">true</span>, the block executes. If it's <span class="inline-code">false</span>, the block is skipped entirely.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Syntax
if (condition) {
    // executed only if condition is true
}

// Example: Check if a number is positive
int number = 10;
if (number > 0) {
    System.out.println(number + " is positive.");
}
// Output: 10 is positive.</code></div>
</div>

<h3>The <code>if-else</code> Statement</h3>
<p>When you need to handle both outcomes — what to do when the condition is true AND what to do when it's false — use <span class="inline-code">if-else</span>.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Voting age check
int age = 16;

if (age >= 18) {
    System.out.println("You are eligible to vote!");
} else {
    System.out.println("Sorry, you must be 18 or older to vote.");
    int yearsLeft = 18 - age;
    System.out.println("You need to wait " + yearsLeft + " more year(s).");
}
// Output:
// Sorry, you must be 18 or older to vote.
// You need to wait 2 more year(s).</code></div>
</div>

<div class="diagram-container">
    <svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" style="max-width:460px;">
        <!-- Start -->
        <rect x="190" y="10" width="120" height="40" rx="20" fill="#6366f1"/>
        <text x="250" y="35" text-anchor="middle" fill="white" font-size="14" font-weight="bold">Start</text>
        <line x1="250" y1="50" x2="250" y2="80" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s1)"/>
        <!-- Diamond -->
        <polygon points="250,80 380,150 250,220 120,150" fill="#8b5cf6" stroke="#8b5cf6" stroke-width="2"/>
        <text x="250" y="145" text-anchor="middle" fill="white" font-size="13" font-weight="bold">condition</text>
        <text x="250" y="162" text-anchor="middle" fill="white" font-size="11">true or false?</text>
        <!-- True branch -->
        <line x1="380" y1="150" x2="430" y2="150" stroke="#10b981" stroke-width="2"/>
        <line x1="430" y1="150" x2="430" y2="260" stroke="#10b981" stroke-width="2"/>
        <text x="395" y="140" fill="#10b981" font-size="12" font-weight="bold">true</text>
        <rect x="360" y="260" width="140" height="45" rx="8" fill="#10b981"/>
        <text x="430" y="287" text-anchor="middle" fill="white" font-size="12" font-weight="bold">if block</text>
        <!-- False branch -->
        <line x1="120" y1="150" x2="70" y2="150" stroke="#f59e0b" stroke-width="2"/>
        <line x1="70" y1="150" x2="70" y2="260" stroke="#f59e0b" stroke-width="2"/>
        <text x="100" y="140" fill="#f59e0b" font-size="12" font-weight="bold">false</text>
        <rect x="0" y="260" width="140" height="45" rx="8" fill="#f59e0b"/>
        <text x="70" y="287" text-anchor="middle" fill="white" font-size="12" font-weight="bold">else block</text>
        <!-- Merge -->
        <line x1="70" y1="305" x2="70" y2="345" stroke="#f59e0b" stroke-width="2"/>
        <line x1="430" y1="305" x2="430" y2="345" stroke="#10b981" stroke-width="2"/>
        <line x1="70" y1="345" x2="430" y2="345" stroke="#6366f1" stroke-width="2"/>
        <line x1="250" y1="345" x2="250" y2="375" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s1)"/>
        <rect x="190" y="370" width="120" height="30" rx="15" fill="#6366f1"/>
        <text x="250" y="390" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Continue</text>
        <defs><marker id="arrowM4s1" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#6366f1"/></marker></defs>
    </svg>
    <div class="diagram-caption">Figure: if-else flow — the program takes exactly one of two paths based on the condition.</div>
</div>

<h3>The <code>if-else if-else</code> Chain</h3>
<p>When you have <strong>multiple conditions</strong> to check, chain them with <span class="inline-code">else if</span>. The conditions are evaluated <strong>top-to-bottom</strong>; the first one that evaluates to <span class="inline-code">true</span> has its block executed, and all remaining conditions are skipped.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Grade Calculator
int score = 78;
char grade;

if (score >= 90) {
    grade = 'A';
} else if (score >= 80) {
    grade = 'B';
} else if (score >= 70) {
    grade = 'C';
} else if (score >= 60) {
    grade = 'D';
} else {
    grade = 'F';
}

System.out.println("Score: " + score + " → Grade: " + grade);
// Output: Score: 78 → Grade: C</code></div>
</div>

<h3>Nested <code>if</code> Statements</h3>
<p>You can place an <span class="inline-code">if</span> inside another <span class="inline-code">if</span> for more complex decision trees. However, avoid deep nesting as it reduces readability.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Check if a number is positive, negative, or zero, and even or odd
int num = -7;

if (num != 0) {
    if (num > 0) {
        System.out.println(num + " is positive.");
    } else {
        System.out.println(num + " is negative.");
    }

    if (num % 2 == 0) {
        System.out.println(num + " is even.");
    } else {
        System.out.println(num + " is odd.");
    }
} else {
    System.out.println("The number is zero.");
}
// Output:
// -7 is negative.
// -7 is odd.</code></div>
</div>

<h3>Common Mistakes to Avoid</h3>

<div class="callout callout-warning">
    <span class="callout-icon">⚠️</span>
    <div>
        <strong>Mistake #1: Using <code>=</code> instead of <code>==</code></strong><br/>
        <span class="inline-code">=</span> is the <em>assignment</em> operator; <span class="inline-code">==</span> is the <em>comparison</em> operator. Writing <code>if (x = 5)</code> assigns 5 to x instead of comparing — this causes a compilation error in Java (unlike C/C++).
    </div>
</div>

<div class="callout callout-warning">
    <span class="callout-icon">⚠️</span>
    <div>
        <strong>Mistake #2: Missing braces <code>{}</code></strong><br/>
        Without braces, only the <em>first statement</em> after <span class="inline-code">if</span> is conditional. The second statement always executes regardless of the condition. <strong>Always use braces</strong>, even for single-line bodies.
    </div>
</div>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// ❌ Bug: Missing braces
int x = 3;
if (x > 5)
    System.out.println("x is greater than 5");
    System.out.println("This ALWAYS executes!"); // Not part of if!

// ✅ Correct: Always use braces
if (x > 5) {
    System.out.println("x is greater than 5");
    System.out.println("This only executes when x > 5");
}</code></div>
</div>

<div class="callout callout-tip">
    <span class="callout-icon">💡</span>
    <div><strong>Best Practice:</strong> When comparing a variable to a constant using <span class="inline-code">equals()</span> for Strings, put the constant first: <span class="inline-code">"hello".equals(str)</span> instead of <span class="inline-code">str.equals("hello")</span>. This avoids a <span class="inline-code">NullPointerException</span> if <span class="inline-code">str</span> is <span class="inline-code">null</span>.</div>
</div>
`
            },

            // ==================== SECTION 2: switch-case ====================
            {
                title: "switch-case",
                content: `
<p>The <span class="inline-code">switch</span> statement provides an elegant alternative to long <span class="inline-code">if-else if</span> chains when you need to compare a single variable against multiple <strong>discrete values</strong>. It improves readability and can be more efficient.</p>

<h3>Basic Syntax</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>switch (expression) {
    case value1:
        // code for value1
        break;
    case value2:
        // code for value2
        break;
    case value3:
        // code for value3
        break;
    default:
        // code if no case matches
        break;  // optional but good practice
}</code></div>
</div>

<div class="diagram-container">
    <svg viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg" style="max-width:500px;">
        <!-- Start -->
        <rect x="200" y="10" width="120" height="36" rx="18" fill="#6366f1"/>
        <text x="260" y="33" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Evaluate expr</text>
        <line x1="260" y1="46" x2="260" y2="70" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s2)"/>
        <!-- Diamond case 1 -->
        <polygon points="260,70 360,110 260,150 160,110" fill="#8b5cf6"/>
        <text x="260" y="115" text-anchor="middle" fill="white" font-size="11" font-weight="bold">== case 1?</text>
        <text x="370" y="105" fill="#f59e0b" font-size="11" font-weight="bold">no</text>
        <line x1="360" y1="110" x2="420" y2="110" stroke="#f59e0b" stroke-width="2"/>
        <line x1="420" y1="110" x2="420" y2="180" stroke="#f59e0b" stroke-width="2"/>
        <text x="200" y="160" fill="#10b981" font-size="11" font-weight="bold">yes</text>
        <line x1="260" y1="150" x2="260" y2="170" stroke="#10b981" stroke-width="2"/>
        <rect x="180" y="170" width="160" height="30" rx="6" fill="#10b981"/>
        <text x="260" y="190" text-anchor="middle" fill="white" font-size="11">Execute block 1</text>
        <line x1="260" y1="200" x2="260" y2="380" stroke="#10b981" stroke-width="2" stroke-dasharray="4"/>
        <!-- Diamond case 2 -->
        <polygon points="420,180 500,210 420,240 340,210" fill="#8b5cf6"/>
        <text x="420" y="215" text-anchor="middle" fill="white" font-size="11" font-weight="bold">== case 2?</text>
        <text x="335" y="205" fill="#f59e0b" font-size="11" font-weight="bold">no</text>
        <line x1="340" y1="210" x2="260" y2="210" stroke="#f59e0b" stroke-width="1.5"/>
        <line x1="260" y1="210" x2="260" y2="270" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="428" y="250" fill="#10b981" font-size="11" font-weight="bold">yes</text>
        <line x1="420" y1="240" x2="420" y2="260" stroke="#10b981" stroke-width="2"/>
        <rect x="340" y="260" width="160" height="30" rx="6" fill="#10b981"/>
        <text x="420" y="280" text-anchor="middle" fill="white" font-size="11">Execute block 2</text>
        <line x1="420" y1="290" x2="420" y2="380" stroke="#10b981" stroke-width="2" stroke-dasharray="4"/>
        <!-- Default -->
        <rect x="170" y="270" width="160" height="30" rx="6" fill="#f59e0b"/>
        <text x="250" y="290" text-anchor="middle" fill="white" font-size="11" font-weight="bold">default block</text>
        <line x1="250" y1="300" x2="250" y2="380" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4"/>
        <!-- End -->
        <line x1="250" y1="380" x2="420" y2="380" stroke="#6366f1" stroke-width="2"/>
        <line x1="335" y1="380" x2="335" y2="405" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s2)"/>
        <rect x="285" y="400" width="100" height="20" rx="10" fill="#6366f1"/>
        <text x="335" y="414" text-anchor="middle" fill="white" font-size="11" font-weight="bold">End</text>
        <defs><marker id="arrowM4s2" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#6366f1"/></marker></defs>
    </svg>
    <div class="diagram-caption">Figure: switch-case flow — the expression is matched against each case value; on match, its block runs and break exits the switch.</div>
</div>

<h3>Example: Day of the Week</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>int dayNumber = 3;
String dayName;

switch (dayNumber) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    case 7:
        dayName = "Sunday";
        break;
    default:
        dayName = "Invalid day number";
        break;
}

System.out.println("Day " + dayNumber + " is " + dayName);
// Output: Day 3 is Wednesday</code></div>
</div>

<h3>Fall-Through Behavior</h3>
<p>If you <strong>omit the <span class="inline-code">break</span></strong> statement, execution "falls through" to the next case, executing its code regardless of whether the case value matches. This is sometimes intentional but often a bug.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Intentional fall-through: grouping cases
int month = 3;
String season;

switch (month) {
    case 12:
    case 1:
    case 2:
        season = "Winter";
        break;
    case 3:
    case 4:
    case 5:
        season = "Spring";
        break;
    case 6:
    case 7:
    case 8:
        season = "Summer";
        break;
    case 9:
    case 10:
    case 11:
        season = "Autumn";
        break;
    default:
        season = "Invalid month";
        break;
}

System.out.println("Month " + month + " → " + season);
// Output: Month 3 → Spring</code></div>
</div>

<div class="callout callout-warning">
    <span class="callout-icon">⚠️</span>
    <div><strong>Fall-through pitfall:</strong> Forgetting <span class="inline-code">break</span> causes all subsequent cases to execute until a <span class="inline-code">break</span> is encountered. This is one of the most common bugs with switch statements. Always double-check your breaks!</div>
</div>

<h3>The <code>default</code> Case</h3>
<p>The <span class="inline-code">default</span> case handles any value not matched by the other cases. It's similar to the final <span class="inline-code">else</span> in an if-else chain. While it can appear anywhere in the switch, by convention it's placed <strong>last</strong>.</p>

<h3>Example: Simple Calculator</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>double num1 = 20, num2 = 5;
char operator = '/';
double result;

switch (operator) {
    case '+':
        result = num1 + num2;
        break;
    case '-':
        result = num1 - num2;
        break;
    case '*':
        result = num1 * num2;
        break;
    case '/':
        if (num2 != 0) {
            result = num1 / num2;
        } else {
            System.out.println("Error: Division by zero!");
            result = 0;
        }
        break;
    default:
        System.out.println("Unknown operator: " + operator);
        result = 0;
        break;
}

System.out.println(num1 + " " + operator + " " + num2 + " = " + result);
// Output: 20.0 / 5.0 = 4.0</code></div>
</div>

<h3>Supported Data Types</h3>

<table class="comparison-table">
    <thead>
        <tr>
            <th>Type</th>
            <th>Supported Since</th>
            <th>Notes</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><span class="inline-code">byte</span>, <span class="inline-code">short</span>, <span class="inline-code">int</span></td>
            <td>Java 1.0</td>
            <td>Original supported types (and their wrapper classes)</td>
        </tr>
        <tr>
            <td><span class="inline-code">char</span></td>
            <td>Java 1.0</td>
            <td>Character literals like <span class="inline-code">'A'</span>, <span class="inline-code">'+'</span></td>
        </tr>
        <tr>
            <td><span class="inline-code">String</span></td>
            <td>Java 7</td>
            <td>String comparison using <span class="inline-code">equals()</span> internally</td>
        </tr>
        <tr>
            <td><span class="inline-code">enum</span></td>
            <td>Java 5</td>
            <td>Enum constants — clean and type-safe</td>
        </tr>
    </tbody>
</table>

<h3>switch vs if-else: When to Use Which</h3>

<table class="comparison-table">
    <thead>
        <tr>
            <th>Criteria</th>
            <th><code>switch</code></th>
            <th><code>if-else</code></th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Best for</td>
            <td>Comparing one variable to many <strong>discrete values</strong></td>
            <td>Complex conditions, <strong>ranges</strong>, boolean expressions</td>
        </tr>
        <tr>
            <td>Readability</td>
            <td>Cleaner when many values to check</td>
            <td>Better for 2-3 conditions or complex logic</td>
        </tr>
        <tr>
            <td>Range checks</td>
            <td>❌ Cannot do <code>case > 10</code></td>
            <td>✅ <code>if (x > 10 && x < 20)</code></td>
        </tr>
        <tr>
            <td>Multiple conditions</td>
            <td>❌ Single expression only</td>
            <td>✅ Can combine with <code>&&</code>, <code>||</code></td>
        </tr>
        <tr>
            <td>Performance</td>
            <td>May be optimized to jump table</td>
            <td>Sequential evaluation</td>
        </tr>
    </tbody>
</table>

<div class="callout callout-tip">
    <span class="callout-icon">💡</span>
    <div><strong>Rule of thumb:</strong> Use <span class="inline-code">switch</span> when comparing a single variable against specific constant values. Use <span class="inline-code">if-else</span> when dealing with ranges, complex boolean expressions, or non-constant comparisons.</div>
</div>
`
            },

            // ==================== SECTION 3: for Loop ====================
            {
                title: "for Loop",
                content: `
<p>The <span class="inline-code">for</span> loop is the most commonly used loop in Java. It's ideal when you know <strong>exactly how many times</strong> you want to repeat a block of code. It compactly bundles the initialization, condition check, and update expression in one line.</p>

<h3>Anatomy of a <code>for</code> Loop</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>for (initialization; condition; update) {
    // loop body — executes while condition is true
}

// Example
for (int i = 1; i <= 5; i++) {
    System.out.println("Iteration: " + i);
}
// Output:
// Iteration: 1
// Iteration: 2
// Iteration: 3
// Iteration: 4
// Iteration: 5</code></div>
</div>

<p>The three parts of a <span class="inline-code">for</span> loop header:</p>
<div class="flow-step">Initialization<br/><small>Runs once before the loop starts</small></div>
<span class="flow-arrow">→</span>
<div class="flow-step">Condition<br/><small>Checked before each iteration</small></div>
<span class="flow-arrow">→</span>
<div class="flow-step">Loop Body<br/><small>Executes if condition is true</small></div>
<span class="flow-arrow">→</span>
<div class="flow-step">Update<br/><small>Runs after each iteration</small></div>
<span class="flow-arrow">→</span>
<div class="flow-step">Condition<br/><small>Re-checked (loop continues or exits)</small></div>

<div class="diagram-container">
    <svg viewBox="0 0 480 350" xmlns="http://www.w3.org/2000/svg" style="max-width:460px;">
        <!-- Init -->
        <rect x="160" y="10" width="160" height="36" rx="8" fill="#6366f1"/>
        <text x="240" y="33" text-anchor="middle" fill="white" font-size="12" font-weight="bold">① Initialization</text>
        <line x1="240" y1="46" x2="240" y2="75" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s3)"/>
        <!-- Condition diamond -->
        <polygon points="240,75 370,125 240,175 110,125" fill="#8b5cf6"/>
        <text x="240" y="122" text-anchor="middle" fill="white" font-size="12" font-weight="bold">② Condition</text>
        <text x="240" y="138" text-anchor="middle" fill="white" font-size="10">true or false?</text>
        <!-- False -->
        <line x1="370" y1="125" x2="450" y2="125" stroke="#f59e0b" stroke-width="2"/>
        <text x="400" y="118" fill="#f59e0b" font-size="11" font-weight="bold">false</text>
        <line x1="450" y1="125" x2="450" y2="320" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowM4s3)"/>
        <!-- True / Body -->
        <line x1="240" y1="175" x2="240" y2="200" stroke="#10b981" stroke-width="2"/>
        <text x="255" y="193" fill="#10b981" font-size="11" font-weight="bold">true</text>
        <rect x="150" y="200" width="180" height="40" rx="8" fill="#10b981"/>
        <text x="240" y="225" text-anchor="middle" fill="white" font-size="12" font-weight="bold">③ Loop Body</text>
        <!-- Update -->
        <line x1="240" y1="240" x2="240" y2="270" stroke="#06b6d4" stroke-width="2"/>
        <rect x="150" y="270" width="180" height="36" rx="8" fill="#06b6d4"/>
        <text x="240" y="293" text-anchor="middle" fill="white" font-size="12" font-weight="bold">④ Update</text>
        <!-- Loop back -->
        <line x1="150" y1="288" x2="60" y2="288" stroke="#06b6d4" stroke-width="2"/>
        <line x1="60" y1="288" x2="60" y2="125" stroke="#8b5cf6" stroke-width="2"/>
        <line x1="60" y1="125" x2="110" y2="125" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arrowM4s3)"/>
        <!-- End -->
        <rect x="400" y="310" width="100" height="30" rx="15" fill="#6366f1"/>
        <text x="450" y="330" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Exit Loop</text>
        <defs><marker id="arrowM4s3" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#8b5cf6"/></marker></defs>
    </svg>
    <div class="diagram-caption">Figure: for loop execution flow — initialization happens once, then condition → body → update repeats until condition is false.</div>
</div>

<h3>Example: Sum of First N Numbers</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Calculate sum of 1 + 2 + 3 + ... + 100
int sum = 0;
for (int i = 1; i <= 100; i++) {
    sum += i;  // sum = sum + i
}
System.out.println("Sum of 1 to 100 = " + sum);
// Output: Sum of 1 to 100 = 5050</code></div>
</div>

<h3>Example: Factorial</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Calculate 5! = 5 × 4 × 3 × 2 × 1
int n = 5;
long factorial = 1;

for (int i = n; i >= 1; i--) {
    factorial *= i;  // factorial = factorial * i
}

System.out.println(n + "! = " + factorial);
// Output: 5! = 120</code></div>
</div>

<h3>Example: Counting Down</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Countdown from 10 to 1
System.out.print("Countdown: ");
for (int i = 10; i >= 1; i--) {
    System.out.print(i + " ");
}
System.out.println("🚀 Launch!");
// Output: Countdown: 10 9 8 7 6 5 4 3 2 1 🚀 Launch!</code></div>
</div>

<h3>Loop Variations</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Multiple initializations and updates (using comma)
for (int i = 0, j = 10; i < j; i++, j--) {
    System.out.println("i=" + i + ", j=" + j);
}
// Output:
// i=0, j=10
// i=1, j=9
// i=2, j=8
// i=3, j=7
// i=4, j=6

// Empty sections — infinite loop
// for (;;) {
//     // runs forever unless you break out
// }

// Step by 2
for (int i = 0; i <= 20; i += 2) {
    System.out.print(i + " ");
}
// Output: 0 2 4 6 8 10 12 14 16 18 20</code></div>
</div>

<h3>Example: Print a Pattern</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Print multiplication table for 7
for (int i = 1; i <= 10; i++) {
    System.out.println("7 x " + i + " = " + (7 * i));
}
// Output:
// 7 x 1 = 7
// 7 x 2 = 14
// 7 x 3 = 21
// ... (up to 7 x 10 = 70)</code></div>
</div>

<div class="callout callout-info">
    <span class="callout-icon">ℹ️</span>
    <div><strong>Scope note:</strong> A variable declared in the initialization part (like <span class="inline-code">int i = 0</span>) is scoped to the loop — it doesn't exist outside. If you need the loop variable after the loop ends, declare it before the loop.</div>
</div>
`
            },

            // ==================== SECTION 4: while & do-while Loops ====================
            {
                title: "while & do-while Loops",
                content: `
<p>While the <span class="inline-code">for</span> loop is great when you know the number of iterations in advance, the <span class="inline-code">while</span> and <span class="inline-code">do-while</span> loops are used when the number of iterations depends on a <strong>condition that may change during execution</strong>.</p>

<h3>The <code>while</code> Loop (Entry-Controlled)</h3>
<p>The <span class="inline-code">while</span> loop checks the condition <strong>before</strong> entering the loop body. If the condition is <span class="inline-code">false</span> from the start, the body is <strong>never executed</strong>.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Syntax
while (condition) {
    // loop body
    // must include something that eventually makes condition false!
}

// Example: Count from 1 to 5
int count = 1;
while (count <= 5) {
    System.out.println("Count: " + count);
    count++;  // Don't forget to update!
}
// Output:
// Count: 1
// Count: 2
// Count: 3
// Count: 4
// Count: 5</code></div>
</div>

<h3>The <code>do-while</code> Loop (Exit-Controlled)</h3>
<p>The <span class="inline-code">do-while</span> loop executes the body <strong>first</strong>, then checks the condition. This guarantees at least <strong>one execution</strong>, even if the condition is initially <span class="inline-code">false</span>.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Syntax
do {
    // loop body — always runs at least once
} while (condition);  // Note the semicolon!

// Example: Menu-driven input validation
int choice;
do {
    System.out.println("=== Menu ===");
    System.out.println("1. Start Game");
    System.out.println("2. Settings");
    System.out.println("3. Exit");
    System.out.print("Enter choice: ");
    choice = 2; // simulated input
    
    switch (choice) {
        case 1: System.out.println("Starting game..."); break;
        case 2: System.out.println("Opening settings..."); break;
        case 3: System.out.println("Goodbye!"); break;
        default: System.out.println("Invalid choice, try again.");
    }
} while (choice != 3);</code></div>
</div>

<div class="diagram-container">
    <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" style="max-width:580px;">
        <!-- while loop (left) -->
        <text x="140" y="20" text-anchor="middle" fill="#6366f1" font-size="15" font-weight="bold">while Loop</text>
        <text x="140" y="38" text-anchor="middle" fill="#8b5cf6" font-size="11">(Entry-Controlled)</text>
        <rect x="90" y="50" width="100" height="30" rx="15" fill="#6366f1"/>
        <text x="140" y="70" text-anchor="middle" fill="white" font-size="11" font-weight="bold">Start</text>
        <line x1="140" y1="80" x2="140" y2="105" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s4)"/>
        <polygon points="140,105 220,145 140,185 60,145" fill="#8b5cf6"/>
        <text x="140" y="148" text-anchor="middle" fill="white" font-size="11" font-weight="bold">Condition</text>
        <line x1="220" y1="145" x2="270" y2="145" stroke="#f59e0b" stroke-width="2"/>
        <text x="238" y="138" fill="#f59e0b" font-size="10" font-weight="bold">false</text>
        <rect x="255" y="130" width="55" height="30" rx="15" fill="#f59e0b"/>
        <text x="282" y="150" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Exit</text>
        <line x1="140" y1="185" x2="140" y2="210" stroke="#10b981" stroke-width="2"/>
        <text x="155" y="200" fill="#10b981" font-size="10" font-weight="bold">true</text>
        <rect x="70" y="210" width="140" height="35" rx="8" fill="#10b981"/>
        <text x="140" y="232" text-anchor="middle" fill="white" font-size="11" font-weight="bold">Loop Body</text>
        <line x1="70" y1="228" x2="30" y2="228" stroke="#06b6d4" stroke-width="2"/>
        <line x1="30" y1="228" x2="30" y2="145" stroke="#06b6d4" stroke-width="2"/>
        <line x1="30" y1="145" x2="60" y2="145" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arrowM4s4)"/>

        <!-- Divider -->
        <line x1="320" y1="15" x2="320" y2="320" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="5"/>

        <!-- do-while loop (right) -->
        <text x="460" y="20" text-anchor="middle" fill="#6366f1" font-size="15" font-weight="bold">do-while Loop</text>
        <text x="460" y="38" text-anchor="middle" fill="#8b5cf6" font-size="11">(Exit-Controlled)</text>
        <rect x="410" y="50" width="100" height="30" rx="15" fill="#6366f1"/>
        <text x="460" y="70" text-anchor="middle" fill="white" font-size="11" font-weight="bold">Start</text>
        <line x1="460" y1="80" x2="460" y2="110" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s4)"/>
        <rect x="390" y="110" width="140" height="35" rx="8" fill="#10b981"/>
        <text x="460" y="132" text-anchor="middle" fill="white" font-size="11" font-weight="bold">Loop Body</text>
        <text x="460" y="143" text-anchor="middle" fill="white" font-size="9">(always runs first)</text>
        <line x1="460" y1="145" x2="460" y2="175" stroke="#10b981" stroke-width="2" marker-end="url(#arrowM4s4)"/>
        <polygon points="460,175 550,215 460,255 370,215" fill="#8b5cf6"/>
        <text x="460" y="218" text-anchor="middle" fill="white" font-size="11" font-weight="bold">Condition</text>
        <line x1="550" y1="215" x2="590" y2="215" stroke="#f59e0b" stroke-width="2"/>
        <text x="563" y="208" fill="#f59e0b" font-size="10" font-weight="bold">false</text>
        <rect x="575" y="200" width="55" height="30" rx="15" fill="#f59e0b"/>
        <text x="602" y="220" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Exit</text>
        <line x1="370" y1="215" x2="345" y2="215" stroke="#06b6d4" stroke-width="2"/>
        <text x="370" y="230" fill="#06b6d4" font-size="10" font-weight="bold">true</text>
        <line x1="345" y1="215" x2="345" y2="128" stroke="#06b6d4" stroke-width="2"/>
        <line x1="345" y1="128" x2="390" y2="128" stroke="#06b6d4" stroke-width="2" marker-end="url(#arrowM4s4)"/>

        <defs><marker id="arrowM4s4" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#8b5cf6"/></marker></defs>
    </svg>
    <div class="diagram-caption">Figure: while (left) checks condition first; do-while (right) executes body first, then checks condition.</div>
</div>

<h3>Comparison: <code>while</code> vs <code>do-while</code></h3>

<table class="comparison-table">
    <thead>
        <tr>
            <th>Feature</th>
            <th><code>while</code></th>
            <th><code>do-while</code></th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Type</td>
            <td>Entry-controlled (pre-test)</td>
            <td>Exit-controlled (post-test)</td>
        </tr>
        <tr>
            <td>Condition check</td>
            <td>Before each iteration</td>
            <td>After each iteration</td>
        </tr>
        <tr>
            <td>Minimum executions</td>
            <td><strong>0</strong> (body may never run)</td>
            <td><strong>1</strong> (body always runs once)</td>
        </tr>
        <tr>
            <td>Syntax ends with</td>
            <td><span class="inline-code">}</span></td>
            <td><span class="inline-code">} while (condition);</span> ← semicolon!</td>
        </tr>
        <tr>
            <td>Best use case</td>
            <td>When loop may not need to run</td>
            <td>When body must run at least once (e.g., menus, input validation)</td>
        </tr>
    </tbody>
</table>

<h3>Example: Counting Digits</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Count the number of digits in a number
int number = 123456;
int temp = number;
int digitCount = 0;

while (temp != 0) {
    temp /= 10;      // Remove last digit
    digitCount++;     // Count it
}

System.out.println(number + " has " + digitCount + " digits.");
// Output: 123456 has 6 digits.</code></div>
</div>

<h3>Example: Reverse a Number</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Reverse the digits of a number
int original = 12345;
int num = original;
int reversed = 0;

while (num != 0) {
    int lastDigit = num % 10;         // Extract last digit
    reversed = reversed * 10 + lastDigit;  // Append to reversed
    num /= 10;                        // Remove last digit
}

System.out.println("Original: " + original);
System.out.println("Reversed: " + reversed);
// Output:
// Original: 12345
// Reversed: 54321</code></div>
</div>

<div class="callout callout-warning">
    <span class="callout-icon">⚠️</span>
    <div><strong>Infinite loop danger!</strong> Always ensure the loop condition will eventually become <span class="inline-code">false</span>. Forgetting to update the loop variable (e.g., <span class="inline-code">count++</span>) results in an infinite loop that hangs your program.</div>
</div>
`
            },

            // ==================== SECTION 5: Enhanced for-each Loop ====================
            {
                title: "Enhanced for-each Loop",
                content: `
<p>Introduced in <strong>Java 5</strong>, the enhanced <span class="inline-code">for</span> loop (commonly called <em>for-each</em>) provides a cleaner, more readable way to iterate over <strong>arrays</strong> and <strong>collections</strong>. It eliminates the need for an index variable and removes the possibility of off-by-one errors.</p>

<h3>Syntax</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>for (Type variableName : arrayOrCollection) {
    // use variableName — it holds the current element
}

// Read as: "for each element in the array, do..."</code></div>
</div>

<h3>Example: Iterating Over an Array</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Traditional for loop
String[] fruits = {"Apple", "Banana", "Cherry", "Date", "Elderberry"};

System.out.println("Using traditional for loop:");
for (int i = 0; i < fruits.length; i++) {
    System.out.println((i + 1) + ". " + fruits[i]);
}

// Enhanced for-each loop — much cleaner!
System.out.println("\\nUsing for-each loop:");
for (String fruit : fruits) {
    System.out.println("🍎 " + fruit);
}
// Output:
// 🍎 Apple
// 🍎 Banana
// 🍎 Cherry
// 🍎 Date
// 🍎 Elderberry</code></div>
</div>

<h3>Example: Summing Array Elements</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>int[] scores = {85, 92, 78, 95, 88};
int total = 0;

for (int score : scores) {
    total += score;
}

double average = (double) total / scores.length;
System.out.println("Total: " + total);
System.out.println("Average: " + average);
// Output:
// Total: 438
// Average: 87.6</code></div>
</div>

<h3>Example: Finding Maximum Value</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>int[] numbers = {34, 12, 78, 56, 91, 23, 67};
int max = numbers[0];  // Start with first element

for (int num : numbers) {
    if (num > max) {
        max = num;
    }
}

System.out.println("Maximum value: " + max);
// Output: Maximum value: 91</code></div>
</div>

<h3>Limitations of for-each</h3>

<div class="callout callout-warning">
    <span class="callout-icon">⚠️</span>
    <div>
        <strong>Limitations — when NOT to use for-each:</strong>
        <ul>
            <li><strong>Cannot access the index:</strong> You don't get the position of the current element. Use a traditional for loop if you need the index.</li>
            <li><strong>Cannot modify the array:</strong> Assigning to the loop variable does NOT change the array element. It only changes the local copy.</li>
            <li><strong>Cannot iterate in reverse:</strong> for-each only iterates forward, from first to last element.</li>
            <li><strong>Cannot skip elements:</strong> You can't control the step size (e.g., iterate every other element).</li>
        </ul>
    </div>
</div>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// ❌ This does NOT modify the array!
int[] nums = {1, 2, 3, 4, 5};

for (int n : nums) {
    n = n * 2;  // Only modifies the local copy 'n', not the array
}

// Array is unchanged: [1, 2, 3, 4, 5]
for (int n : nums) {
    System.out.print(n + " ");
}
// Output: 1 2 3 4 5

// ✅ To modify, use a traditional for loop:
for (int i = 0; i < nums.length; i++) {
    nums[i] = nums[i] * 2;  // This actually modifies the array
}
// Array is now: [2, 4, 6, 8, 10]</code></div>
</div>

<h3>When to Use for-each vs Traditional for</h3>

<table class="comparison-table">
    <thead>
        <tr>
            <th>Scenario</th>
            <th>Recommended Loop</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Read all elements sequentially</td>
            <td>✅ <span class="inline-code">for-each</span> — cleaner and safer</td>
        </tr>
        <tr>
            <td>Need the index of each element</td>
            <td>✅ Traditional <span class="inline-code">for</span></td>
        </tr>
        <tr>
            <td>Modify elements in place</td>
            <td>✅ Traditional <span class="inline-code">for</span></td>
        </tr>
        <tr>
            <td>Iterate backwards or skip elements</td>
            <td>✅ Traditional <span class="inline-code">for</span></td>
        </tr>
        <tr>
            <td>Iterate over a Collection (List, Set)</td>
            <td>✅ <span class="inline-code">for-each</span> — designed for this</td>
        </tr>
    </tbody>
</table>

<div class="callout callout-tip">
    <span class="callout-icon">💡</span>
    <div><strong>Best Practice:</strong> Prefer <span class="inline-code">for-each</span> whenever you simply need to read/process each element. It's more readable, less error-prone, and conveys your intent clearly: "I want to do something with every element."</div>
</div>
`
            },

            // ==================== SECTION 6: break, continue & Labels ====================
            {
                title: "break, continue & Labels",
                content: `
<p>Java provides two powerful keywords — <span class="inline-code">break</span> and <span class="inline-code">continue</span> — to alter the normal flow inside loops. Combined with <strong>labels</strong>, they give you fine-grained control over nested loops.</p>

<h3>The <code>break</code> Statement</h3>
<p><span class="inline-code">break</span> immediately <strong>exits</strong> the innermost loop (or switch statement) it's in. Execution continues with the first statement after the loop.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Find the first negative number in an array
int[] data = {5, 12, 8, -3, 7, -1, 15};

for (int i = 0; i < data.length; i++) {
    if (data[i] < 0) {
        System.out.println("First negative number: " + data[i] + " at index " + i);
        break;  // Exit the loop immediately
    }
}
// Output: First negative number: -3 at index 3</code></div>
</div>

<h3>The <code>continue</code> Statement</h3>
<p><span class="inline-code">continue</span> <strong>skips the rest</strong> of the current iteration and jumps to the next iteration of the loop (after the update expression in a <span class="inline-code">for</span> loop).</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Print only odd numbers from 1 to 10
System.out.print("Odd numbers: ");
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;  // Skip even numbers
    }
    System.out.print(i + " ");
}
// Output: Odd numbers: 1 3 5 7 9</code></div>
</div>

<div class="diagram-container">
    <svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" style="max-width:580px;">
        <!-- break side -->
        <text x="150" y="22" text-anchor="middle" fill="#6366f1" font-size="15" font-weight="bold">break</text>
        <rect x="60" y="35" width="180" height="240" rx="12" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="6"/>
        <text x="150" y="55" text-anchor="middle" fill="#6366f1" font-size="11">Loop</text>
        <rect x="85" y="65" width="130" height="30" rx="6" fill="#10b981"/>
        <text x="150" y="84" text-anchor="middle" fill="white" font-size="11">Statement 1</text>
        <rect x="85" y="105" width="130" height="30" rx="6" fill="#10b981"/>
        <text x="150" y="124" text-anchor="middle" fill="white" font-size="11">Statement 2</text>
        <rect x="85" y="148" width="130" height="30" rx="6" fill="#f59e0b"/>
        <text x="150" y="168" text-anchor="middle" fill="white" font-size="11" font-weight="bold">break;</text>
        <rect x="85" y="190" width="130" height="30" rx="6" fill="#e2e8f0"/>
        <text x="150" y="210" text-anchor="middle" fill="#94a3b8" font-size="11">Statement 3 ✗</text>
        <rect x="85" y="230" width="130" height="30" rx="6" fill="#e2e8f0"/>
        <text x="150" y="250" text-anchor="middle" fill="#94a3b8" font-size="11">Statement 4 ✗</text>
        <!-- Arrow out -->
        <line x1="215" y1="163" x2="260" y2="163" stroke="#f59e0b" stroke-width="3"/>
        <line x1="260" y1="163" x2="260" y2="290" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrowM4s6)"/>
        <text x="260" y="307" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="bold">Exits loop</text>

        <!-- Divider -->
        <line x1="300" y1="15" x2="300" y2="290" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="5"/>

        <!-- continue side -->
        <text x="450" y="22" text-anchor="middle" fill="#6366f1" font-size="15" font-weight="bold">continue</text>
        <rect x="360" y="35" width="180" height="240" rx="12" fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="6"/>
        <text x="450" y="55" text-anchor="middle" fill="#6366f1" font-size="11">Loop</text>
        <rect x="385" y="65" width="130" height="30" rx="6" fill="#10b981"/>
        <text x="450" y="84" text-anchor="middle" fill="white" font-size="11">Statement 1</text>
        <rect x="385" y="105" width="130" height="30" rx="6" fill="#10b981"/>
        <text x="450" y="124" text-anchor="middle" fill="white" font-size="11">Statement 2</text>
        <rect x="385" y="148" width="130" height="30" rx="6" fill="#06b6d4"/>
        <text x="450" y="168" text-anchor="middle" fill="white" font-size="11" font-weight="bold">continue;</text>
        <rect x="385" y="190" width="130" height="30" rx="6" fill="#e2e8f0"/>
        <text x="450" y="210" text-anchor="middle" fill="#94a3b8" font-size="11">Statement 3 ✗</text>
        <rect x="385" y="230" width="130" height="30" rx="6" fill="#e2e8f0"/>
        <text x="450" y="250" text-anchor="middle" fill="#94a3b8" font-size="11">Statement 4 ✗</text>
        <!-- Arrow up to loop start -->
        <line x1="515" y1="163" x2="560" y2="163" stroke="#06b6d4" stroke-width="3"/>
        <line x1="560" y1="163" x2="560" y2="42" stroke="#06b6d4" stroke-width="3"/>
        <line x1="560" y1="42" x2="540" y2="42" stroke="#06b6d4" stroke-width="3" marker-end="url(#arrowM4s6)"/>
        <text x="570" y="100" fill="#06b6d4" font-size="11" font-weight="bold" transform="rotate(-90,570,100)">Next iteration</text>

        <defs><marker id="arrowM4s6" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#6366f1"/></marker></defs>
    </svg>
    <div class="diagram-caption">Figure: break exits the loop entirely; continue skips to the next iteration, bypassing remaining statements.</div>
</div>

<h3>Labeled <code>break</code> and <code>continue</code></h3>
<p>By default, <span class="inline-code">break</span> and <span class="inline-code">continue</span> affect only the <strong>innermost loop</strong>. When working with <strong>nested loops</strong>, you can use <em>labels</em> to break out of or continue an outer loop.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Labeled break — exit outer loop from inner loop
outerLoop:
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= 5; j++) {
        if (i * j > 10) {
            System.out.println("Breaking at i=" + i + ", j=" + j + " (product=" + (i*j) + ")");
            break outerLoop;  // Exits BOTH loops
        }
        System.out.print(i * j + "\t");
    }
    System.out.println();
}
// Output:
// 1	2	3	4	5
// 2	4	6	8	10
// 3	6	9
// Breaking at i=3, j=4 (product=12)</code></div>
</div>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Labeled continue — skip to next iteration of outer loop
System.out.println("Pairs where j != i:");
outer:
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (i == j) {
            continue outer;  // Skip rest of inner loop, go to next i
        }
        System.out.println("(" + i + ", " + j + ")");
    }
}
// Output:
// Pairs where j != i:
// (2, 1)
// (3, 1)</code></div>
</div>

<div class="callout callout-tip">
    <span class="callout-icon">💡</span>
    <div><strong>When to use labels:</strong> Labeled break/continue should be used sparingly. They're most useful for search algorithms in nested loops where you want to exit all loops once a target is found. In most cases, restructuring your code (e.g., extracting a method) is a better approach.</div>
</div>

<h3>Summary Comparison</h3>

<table class="comparison-table">
    <thead>
        <tr>
            <th>Statement</th>
            <th>Effect</th>
            <th>Use Case</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><span class="inline-code">break</span></td>
            <td>Exits the innermost loop entirely</td>
            <td>Found what you're looking for, no need to continue</td>
        </tr>
        <tr>
            <td><span class="inline-code">continue</span></td>
            <td>Skips current iteration, moves to next</td>
            <td>Skip certain values (e.g., skip even numbers)</td>
        </tr>
        <tr>
            <td><span class="inline-code">break label</span></td>
            <td>Exits the labeled outer loop</td>
            <td>Exit nested loops from inside an inner loop</td>
        </tr>
        <tr>
            <td><span class="inline-code">continue label</span></td>
            <td>Skips to next iteration of labeled loop</td>
            <td>Skip to the next iteration of an outer loop</td>
        </tr>
    </tbody>
</table>
`
            },

            // ==================== SECTION 7: Nested Loops & Patterns ====================
            {
                title: "Nested Loops & Patterns",
                content: `
<p>A <strong>nested loop</strong> is a loop inside another loop. The inner loop completes <em>all its iterations</em> for each single iteration of the outer loop. Nested loops are fundamental for working with <strong>2D data</strong> (like tables, matrices, and grids) and for generating <strong>patterns</strong>.</p>

<h3>How Nested Loops Work</h3>
<p>Think of the outer loop as controlling <strong>rows</strong> and the inner loop as controlling <strong>columns</strong>.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Nested loop structure
for (int row = 1; row <= 3; row++) {         // Outer: rows
    for (int col = 1; col <= 4; col++) {     // Inner: columns
        System.out.print("(" + row + "," + col + ") ");
    }
    System.out.println();  // New line after each row
}
// Output:
// (1,1) (1,2) (1,3) (1,4)
// (2,1) (2,2) (2,3) (2,4)
// (3,1) (3,2) (3,3) (3,4)</code></div>
</div>

<div class="callout callout-info">
    <span class="callout-icon">ℹ️</span>
    <div><strong>Execution count:</strong> If the outer loop runs <em>m</em> times and the inner loop runs <em>n</em> times, the body of the inner loop executes <strong>m × n</strong> times total. For 3 rows × 4 columns = 12 total iterations.</div>
</div>

<h3>Pattern 1: Right-Aligned Triangle of Stars</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Right triangle pattern
int rows = 5;

for (int i = 1; i <= rows; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("* ");
    }
    System.out.println();
}
/*
Output:
*
* *
* * *
* * * *
* * * * *
*/</code></div>
</div>

<h3>Pattern 2: Inverted Triangle</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Inverted right triangle
int rows = 5;

for (int i = rows; i >= 1; i--) {
    for (int j = 1; j <= i; j++) {
        System.out.print("* ");
    }
    System.out.println();
}
/*
Output:
* * * * *
* * * *
* * *
* *
*
*/</code></div>
</div>

<h3>Pattern 3: Number Pyramid</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Number pyramid (centered)
int rows = 5;

for (int i = 1; i <= rows; i++) {
    // Print leading spaces for centering
    for (int s = 1; s <= rows - i; s++) {
        System.out.print("  ");
    }
    // Print numbers ascending
    for (int j = 1; j <= i; j++) {
        System.out.print(j + " ");
    }
    // Print numbers descending
    for (int j = i - 1; j >= 1; j--) {
        System.out.print(j + " ");
    }
    System.out.println();
}
/*
Output:
        1
      1 2 1
    1 2 3 2 1
  1 2 3 4 3 2 1
1 2 3 4 5 4 3 2 1
*/</code></div>
</div>

<h3>Pattern 4: Floyd's Triangle</h3>
<p>In Floyd's Triangle, consecutive natural numbers are arranged in rows, where row <em>n</em> has <em>n</em> numbers.</p>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Floyd's Triangle
int rows = 5;
int number = 1;

for (int i = 1; i <= rows; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.printf("%-4d", number);
        number++;
    }
    System.out.println();
}
/*
Output:
1
2   3
4   5   6
7   8   9   10
11  12  13  14  15
*/</code></div>
</div>

<h3>Pattern 5: Star Pyramid (Centered)</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Centered star pyramid
int rows = 5;

for (int i = 1; i <= rows; i++) {
    // Print leading spaces
    for (int s = 1; s <= rows - i; s++) {
        System.out.print(" ");
    }
    // Print stars
    for (int j = 1; j <= (2 * i - 1); j++) {
        System.out.print("*");
    }
    System.out.println();
}
/*
Output:
    *
   ***
  *****
 *******
*********
*/</code></div>
</div>

<h3>Pattern 6: Diamond</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Diamond pattern
int rows = 5;

// Upper half (including middle)
for (int i = 1; i <= rows; i++) {
    for (int s = 1; s <= rows - i; s++) {
        System.out.print(" ");
    }
    for (int j = 1; j <= (2 * i - 1); j++) {
        System.out.print("*");
    }
    System.out.println();
}

// Lower half
for (int i = rows - 1; i >= 1; i--) {
    for (int s = 1; s <= rows - i; s++) {
        System.out.print(" ");
    }
    for (int j = 1; j <= (2 * i - 1); j++) {
        System.out.print("*");
    }
    System.out.println();
}
/*
Output:
    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *
*/</code></div>
</div>

<h3>Pattern 7: Multiplication Table Grid</h3>

<div class="code-block">
    <div class="code-block-header"><span>Java</span></div>
    <div class="code-block-body"><code>// Multiplication table using nested loops
int size = 5;

// Header row
System.out.print("   |");
for (int j = 1; j <= size; j++) {
    System.out.printf("%4d", j);
}
System.out.println();
System.out.println("---|" + "----".repeat(size));

// Table body
for (int i = 1; i <= size; i++) {
    System.out.printf("%2d |", i);
    for (int j = 1; j <= size; j++) {
        System.out.printf("%4d", i * j);
    }
    System.out.println();
}
/*
Output:
   |   1   2   3   4   5
---|--------------------
 1 |   1   2   3   4   5
 2 |   2   4   6   8  10
 3 |   3   6   9  12  15
 4 |   4   8  12  16  20
 5 |   5  10  15  20  25
*/</code></div>
</div>

<div class="callout callout-tip">
    <span class="callout-icon">💡</span>
    <div><strong>Pattern-solving strategy:</strong>
        <ul>
            <li>Outer loop = rows (how many lines to print)</li>
            <li>Inner loop(s) = columns (what to print in each line)</li>
            <li>Find the relationship between the row number and: number of spaces, number of stars/numbers</li>
            <li>Write the formula and test it with the first few rows on paper</li>
        </ul>
    </div>
</div>
`
            },

            // ==================== SECTION 8: Key Takeaways ====================
            {
                title: "Key Takeaways",
                content: `
<div class="key-takeaway">
    <div class="key-takeaway-title">🔑 Key Takeaways</div>
    <ul>
        <li><strong>if-else</strong> is the most fundamental decision-making statement. Use <span class="inline-code">if-else if-else</span> chains for multiple mutually exclusive conditions. Always use braces <span class="inline-code">{}</span> for clarity, even for single-line bodies.</li>
        <li><strong>switch-case</strong> is ideal for comparing a single variable against multiple <strong>discrete constant values</strong>. Remember the <span class="inline-code">break</span> statement to avoid fall-through bugs. Supported types include <span class="inline-code">byte</span>, <span class="inline-code">short</span>, <span class="inline-code">int</span>, <span class="inline-code">char</span>, <span class="inline-code">String</span> (Java 7+), and <span class="inline-code">enum</span>.</li>
        <li>The <strong>for loop</strong> — <span class="inline-code">for(init; condition; update)</span> — is best when the number of iterations is known in advance. It bundles all loop control in one line for clarity.</li>
        <li><strong>while</strong> is an entry-controlled loop (condition checked first, body may execute 0 times). <strong>do-while</strong> is exit-controlled (body executes at least once, then condition is checked). Choose based on whether you need a guaranteed first execution.</li>
        <li>The <strong>enhanced for-each</strong> loop provides clean, readable iteration over arrays and collections, but cannot access indices or modify elements in place.</li>
        <li><strong>break</strong> exits a loop entirely; <strong>continue</strong> skips the current iteration. Use <strong>labeled break/continue</strong> to control outer loops from within nested loops — but use them sparingly.</li>
        <li><strong>Nested loops</strong> are essential for working with 2D data and generating patterns. The outer loop controls rows, the inner loop controls columns. Total iterations = outer × inner.</li>
        <li><strong>Avoid infinite loops</strong> — always ensure your loop condition will eventually become <span class="inline-code">false</span> by properly updating loop variables.</li>
    </ul>
</div>

<h3>Loop Selection Guide</h3>

<table class="comparison-table">
    <thead>
        <tr>
            <th>Scenario</th>
            <th>Recommended Loop</th>
            <th>Why</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Known number of iterations</td>
            <td><span class="inline-code">for</span></td>
            <td>Clean syntax, all control in one line</td>
        </tr>
        <tr>
            <td>Unknown iterations, condition first</td>
            <td><span class="inline-code">while</span></td>
            <td>Flexible, may not execute at all</td>
        </tr>
        <tr>
            <td>Must execute at least once</td>
            <td><span class="inline-code">do-while</span></td>
            <td>Guarantees one execution (menus, validation)</td>
        </tr>
        <tr>
            <td>Read all elements of an array/collection</td>
            <td><span class="inline-code">for-each</span></td>
            <td>No index management, cleaner code</td>
        </tr>
        <tr>
            <td>Need index or modification</td>
            <td><span class="inline-code">for</span></td>
            <td>Full control over traversal</td>
        </tr>
    </tbody>
</table>

<h3>Decision-Making Selection Guide</h3>

<div class="diagram-container">
    <svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" style="max-width:500px;">
        <!-- Start -->
        <rect x="170" y="5" width="180" height="35" rx="17" fill="#6366f1"/>
        <text x="260" y="28" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Need to make a decision?</text>
        <line x1="260" y1="40" x2="260" y2="65" stroke="#6366f1" stroke-width="2" marker-end="url(#arrowM4s8)"/>
        <!-- Diamond: how many conditions? -->
        <polygon points="260,65 400,115 260,165 120,115" fill="#8b5cf6"/>
        <text x="260" y="110" text-anchor="middle" fill="white" font-size="11" font-weight="bold">How many</text>
        <text x="260" y="125" text-anchor="middle" fill="white" font-size="11" font-weight="bold">conditions?</text>
        <!-- 1-2 conditions -->
        <line x1="120" y1="115" x2="50" y2="115" stroke="#10b981" stroke-width="2"/>
        <text x="90" y="108" fill="#10b981" font-size="10" font-weight="bold">1-2</text>
        <rect x="0" y="100" width="55" height="30" rx="6" fill="#10b981"/>
        <text x="28" y="119" text-anchor="middle" fill="white" font-size="10" font-weight="bold">if-else</text>
        <!-- Many conditions -->
        <line x1="400" y1="115" x2="430" y2="115" stroke="#06b6d4" stroke-width="2"/>
        <text x="410" y="108" fill="#06b6d4" font-size="10" font-weight="bold">many</text>
        <!-- Sub-diamond: discrete or range? -->
        <polygon points="480,115 520,145 480,175 440,145" fill="#06b6d4"/>
        <text x="480" y="142" text-anchor="middle" fill="white" font-size="9" font-weight="bold">Type?</text>
        <!-- Discrete -->
        <line x1="480" y1="175" x2="480" y2="200" stroke="#f59e0b" stroke-width="2"/>
        <text x="478" y="195" text-anchor="end" fill="#f59e0b" font-size="9" font-weight="bold">discrete</text>
        <rect x="445" y="200" width="70" height="28" rx="6" fill="#f59e0b"/>
        <text x="480" y="218" text-anchor="middle" fill="white" font-size="10" font-weight="bold">switch</text>
        <!-- Range -->
        <line x1="520" y1="145" x2="520" y2="200" stroke="#10b981" stroke-width="2"/>
        <text x="515" y="190" text-anchor="end" fill="#10b981" font-size="9" font-weight="bold">ranges</text>
        <rect x="490" y="200" width="60" height="28" rx="6" fill="#10b981"/>
        <text x="520" y="218" text-anchor="middle" fill="white" font-size="10" font-weight="bold">if-else if</text>
        <!-- Loop section -->
        <line x1="260" y1="165" x2="260" y2="200" stroke="#6366f1" stroke-width="2"/>
        <text x="275" y="187" fill="#6366f1" font-size="10">Need a loop?</text>
        <polygon points="260,200 370,240 260,280 150,240" fill="#8b5cf6"/>
        <text x="260" y="237" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Know count?</text>
        <text x="260" y="252" text-anchor="middle" fill="white" font-size="9">of iterations</text>
        <!-- Yes -->
        <line x1="150" y1="240" x2="90" y2="240" stroke="#10b981" stroke-width="2"/>
        <text x="125" y="233" fill="#10b981" font-size="10" font-weight="bold">yes</text>
        <rect x="50" y="225" width="45" height="28" rx="6" fill="#10b981"/>
        <text x="72" y="244" text-anchor="middle" fill="white" font-size="10" font-weight="bold">for</text>
        <!-- No -->
        <line x1="370" y1="240" x2="410" y2="240" stroke="#f59e0b" stroke-width="2"/>
        <text x="385" y="233" fill="#f59e0b" font-size="10" font-weight="bold">no</text>
        <rect x="410" y="225" width="70" height="28" rx="6" fill="#f59e0b"/>
        <text x="445" y="244" text-anchor="middle" fill="white" font-size="10" font-weight="bold">while / do</text>
        <defs><marker id="arrowM4s8" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#6366f1"/></marker></defs>
    </svg>
    <div class="diagram-caption">Figure: Quick decision tree for choosing the right control flow statement.</div>
</div>

<div class="callout callout-info">
    <span class="callout-icon">ℹ️</span>
    <div><strong>What's next?</strong> Now that you understand control flow, the next module will cover <strong>Arrays</strong> — Java's primary data structure for storing multiple values of the same type. You'll use the loops you just learned to process array data efficiently!</div>
</div>
`
            }
        ]
    }
};
