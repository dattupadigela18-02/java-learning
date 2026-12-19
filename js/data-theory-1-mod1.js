window._MOD1 = {
    1: {
        title: "Introduction to Java & How Java Works",
        description: "Learn the fundamentals of Java programming, understand how Java code is compiled and executed, and explore the Java ecosystem.",
        sections: [
            {
                title: "What is Java?",
                content: `<p>Java is one of the most popular and widely-used programming languages in the world. It was created by <strong>James Gosling</strong> and his team at <strong>Sun Microsystems</strong> in <strong>1995</strong>. Originally, the language was called <strong>"Oak"</strong> (named after an oak tree outside Gosling's office), and it was designed for interactive television and embedded devices. However, the technology was too advanced for the digital cable television industry at the time. The language was later renamed to <strong>"Java"</strong> — inspired by Java coffee from Indonesia — and was repositioned as a general-purpose programming language for the internet era.</p>

<p>In <strong>2010</strong>, Oracle Corporation acquired Sun Microsystems, and Java has been maintained and developed by Oracle ever since. Today, Java powers billions of devices worldwide — from Android smartphones and enterprise web applications to scientific supercomputers and IoT devices. It consistently ranks among the top 3 programming languages globally, with an estimated <strong>9+ million developers</strong> using it actively.</p>

<div class="callout callout-info">
<span class="callout-icon">ℹ️</span>
<div><strong>Fun Fact:</strong> The original name "Oak" had to be changed because there was already a programming language called Oak. The team brainstormed names while drinking coffee at a local café, and "Java" — a slang term for coffee — stuck!</div>
</div>

<h3>Key Features of Java</h3>

<p>Java's enduring popularity comes from its powerful set of features that make it ideal for building reliable, scalable software:</p>

<p><strong>1. Platform Independent (Write Once, Run Anywhere — WORA):</strong> This is Java's most famous feature. Java code is compiled into <em>bytecode</em>, which can run on any device that has a Java Virtual Machine (JVM). Whether you're on Windows, macOS, or Linux, the same Java program runs without modification. This is fundamentally different from languages like C/C++, where you must recompile for each platform.</p>

<p><strong>2. Object-Oriented:</strong> Java follows the Object-Oriented Programming (OOP) paradigm. Everything in Java revolves around <em>objects</em> and <em>classes</em>. OOP principles like Encapsulation, Inheritance, Polymorphism, and Abstraction help organize code into reusable, maintainable structures. This makes large-scale software development much more manageable.</p>

<p><strong>3. Simple & Familiar:</strong> Java was designed to be easy to learn, especially for programmers coming from C/C++. It removed complex and error-prone features like explicit pointers, operator overloading, and manual memory management (via garbage collection). The syntax is clean and straightforward.</p>

<p><strong>4. Secure:</strong> Java provides a robust security model. The JVM runs code in a sandboxed environment, the bytecode verifier checks code before execution, and there are no explicit pointers (preventing direct memory access). This makes Java ideal for networked and distributed environments.</p>

<p><strong>5. Robust:</strong> Java emphasizes early checking for possible errors. It has strong type checking, exception handling, and automatic garbage collection. These features help eliminate many common programming errors that plague other languages.</p>

<p><strong>6. Multithreaded:</strong> Java has built-in support for multithreading — the ability to run multiple threads (lightweight processes) simultaneously. This is crucial for building responsive applications, web servers, and any software that needs to handle concurrent operations.</p>

<p><strong>7. High Performance:</strong> While Java is an interpreted language at its core, the <strong>Just-In-Time (JIT) compiler</strong> significantly boosts performance by compiling frequently-used bytecode into native machine code at runtime. Modern Java performance is remarkably close to C/C++ for many applications.</p>

<div class="callout callout-tip">
<span class="callout-icon">💡</span>
<div><strong>Real-World Analogy:</strong> Think of Java as a <strong>universal translator</strong>. Just like a universal translator can convert your speech into any language so anyone can understand you — Java compiles your code into bytecode that any machine (with a JVM) can understand and execute. You write the code once, and it "speaks" to every platform!</div>
</div>

<h3>Java Editions</h3>

<p>Java comes in different editions, each tailored for specific types of development:</p>

<table class="comparison-table">
<thead>
<tr><th>Edition</th><th>Full Name</th><th>Purpose</th><th>Use Cases</th></tr>
</thead>
<tbody>
<tr><td><strong>Java SE</strong></td><td>Standard Edition</td><td>Core Java platform with fundamental APIs</td><td>Desktop apps, command-line tools, basic applications</td></tr>
<tr><td><strong>Java EE</strong></td><td>Enterprise Edition (now Jakarta EE)</td><td>Enterprise-scale applications built on top of SE</td><td>Web servers, large-scale business apps, microservices</td></tr>
<tr><td><strong>Java ME</strong></td><td>Micro Edition</td><td>Lightweight version for resource-constrained devices</td><td>IoT devices, embedded systems, older mobile phones</td></tr>
</tbody>
</table>

<p>As a beginner, you'll start with <strong>Java SE</strong> — it contains everything you need to learn the language fundamentals. Java EE builds upon SE for enterprise development, and Java ME is a subset designed for devices with limited memory and processing power.</p>

<div class="diagram-container">
<svg viewBox="0 0 700 350" xmlns="http://www.w3.org/2000/svg" style="width:700px;max-width:100%;">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#06b6d4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect x="10" y="10" width="680" height="330" rx="16" fill="#1e1b4b" opacity="0.95"/>
  <text x="350" y="50" text-anchor="middle" fill="#e0e7ff" font-size="20" font-weight="bold">Java Timeline</text>
  <line x1="80" y1="120" x2="620" y2="120" stroke="#6366f1" stroke-width="3"/>
  <circle cx="120" cy="120" r="10" fill="#f59e0b"/>
  <text x="120" y="100" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="bold">1991</text>
  <text x="120" y="155" text-anchor="middle" fill="#c4b5fd" font-size="11">"Oak"</text>
  <text x="120" y="172" text-anchor="middle" fill="#a5b4fc" font-size="10">Project Started</text>
  <circle cx="240" cy="120" r="10" fill="#10b981"/>
  <text x="240" y="100" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="bold">1995</text>
  <text x="240" y="155" text-anchor="middle" fill="#c4b5fd" font-size="11">Java 1.0</text>
  <text x="240" y="172" text-anchor="middle" fill="#a5b4fc" font-size="10">Released</text>
  <circle cx="360" cy="120" r="10" fill="#06b6d4"/>
  <text x="360" y="100" text-anchor="middle" fill="#67e8f9" font-size="12" font-weight="bold">2004</text>
  <text x="360" y="155" text-anchor="middle" fill="#c4b5fd" font-size="11">Java 5</text>
  <text x="360" y="172" text-anchor="middle" fill="#a5b4fc" font-size="10">Generics, Enums</text>
  <circle cx="480" cy="120" r="10" fill="#8b5cf6"/>
  <text x="480" y="100" text-anchor="middle" fill="#ddd6fe" font-size="12" font-weight="bold">2010</text>
  <text x="480" y="155" text-anchor="middle" fill="#c4b5fd" font-size="11">Oracle Acquires</text>
  <text x="480" y="172" text-anchor="middle" fill="#a5b4fc" font-size="10">Sun Microsystems</text>
  <circle cx="580" cy="120" r="10" fill="#f59e0b"/>
  <text x="580" y="100" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="bold">2024</text>
  <text x="580" y="155" text-anchor="middle" fill="#c4b5fd" font-size="11">Java 21+ LTS</text>
  <text x="580" y="172" text-anchor="middle" fill="#a5b4fc" font-size="10">Modern Java</text>
  <rect x="60" y="210" width="180" height="55" rx="10" fill="url(#grad1)"/>
  <text x="150" y="235" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Java SE</text>
  <text x="150" y="253" text-anchor="middle" fill="#e0e7ff" font-size="10">Core Platform</text>
  <rect x="260" y="210" width="180" height="55" rx="10" fill="url(#grad2)"/>
  <text x="350" y="235" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Java EE</text>
  <text x="350" y="253" text-anchor="middle" fill="#e0e7ff" font-size="10">Enterprise Apps</text>
  <rect x="460" y="210" width="180" height="55" rx="10" fill="#f59e0b"/>
  <text x="550" y="235" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Java ME</text>
  <text x="550" y="253" text-anchor="middle" fill="white" font-size="10">Micro/Embedded</text>
  <text x="350" y="310" text-anchor="middle" fill="#94a3b8" font-size="12">9+ Million Developers • Billions of Devices • 29+ Years of Innovation</text>
</svg>
<div class="diagram-caption">Java Timeline and Editions Overview</div>
</div>

<div class="key-takeaway">
<div class="key-takeaway-title">🔑 Key Takeaways</div>
<ul>
<li>Java was created by James Gosling at Sun Microsystems in 1995, originally named "Oak"</li>
<li>Oracle acquired Sun Microsystems in 2010 and now maintains Java</li>
<li>Java's motto is "Write Once, Run Anywhere" (WORA) — code runs on any platform with a JVM</li>
<li>Key features: Platform Independent, Object-Oriented, Simple, Secure, Robust, Multithreaded, High Performance</li>
<li>Three editions exist: Java SE (Standard), Java EE (Enterprise), and Java ME (Micro)</li>
</ul>
</div>`
            },
            {
                title: "Compiler vs Interpreter",
                content: `<p>Before understanding how Java works, it's essential to understand two fundamental approaches to translating human-readable source code into machine-executable instructions: <strong>compilation</strong> and <strong>interpretation</strong>. These are the two primary methods by which programming languages bridge the gap between what developers write and what computers can actually execute.</p>

<h3>What is a Compiler?</h3>

<p>A <strong>compiler</strong> is a program that translates the <em>entire</em> source code of a program into machine code (or an intermediate form) <strong>all at once</strong>, before the program runs. Think of it like translating an entire book from English to French — the translator reads the whole book, translates everything, and produces a complete French version. Once translated, you can read the French version anytime without needing the translator again.</p>

<p>The compilation process typically involves several phases: <strong>lexical analysis</strong> (breaking code into tokens), <strong>syntax analysis</strong> (checking grammar), <strong>semantic analysis</strong> (checking meaning), <strong>optimization</strong> (improving efficiency), and <strong>code generation</strong> (producing machine code). If any errors are found during these phases, the compiler reports ALL errors at once — the program won't run until every error is fixed.</p>

<p>Languages like <strong>C, C++, Rust, and Go</strong> are compiled languages. The resulting compiled file (like a <span class="inline-code">.exe</span> on Windows) is a standalone executable that runs directly on the hardware — it's very fast because there's no translation step at runtime.</p>

<div class="code-block"><div class="code-block-header"><span>C (Compiled Language Example)</span></div><div class="code-block-body"><code>// hello.c - This entire file gets compiled BEFORE running
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}

// Compilation: gcc hello.c -o hello
// Execution:   ./hello
// The compiler translates ALL code into machine code first</code></div></div>

<h3>What is an Interpreter?</h3>

<p>An <strong>interpreter</strong> translates and executes source code <strong>line by line</strong> (or statement by statement) in real-time. Think of it like a live translator at a United Nations conference — they listen to each sentence, translate it immediately, and speak the translation. There's no "pre-translated document"; the translation happens on-the-fly as the speaker talks.</p>

<p>With an interpreter, if there's an error on line 50, lines 1-49 will still execute successfully before the error is encountered. This makes debugging somewhat easier (you can see partial results) but also means errors might hide in rarely-executed code paths until that code actually runs.</p>

<p>Languages like <strong>Python, JavaScript, Ruby, and PHP</strong> are traditionally interpreted languages. They tend to be slower than compiled languages because the translation overhead occurs every time the program runs.</p>

<div class="code-block"><div class="code-block-header"><span>Python (Interpreted Language Example)</span></div><div class="code-block-body"><code># script.py - This gets translated line-by-line at runtime
print("This line executes first")      # Line 1: translated & run
print("This line executes second")     # Line 2: translated & run
print(1 / 0)                           # Line 3: ERROR! But lines 1-2 already ran

# Execution: python script.py
# The interpreter processes each line as it encounters it</code></div></div>

<h3>Compiler vs Interpreter — Comparison</h3>

<table class="comparison-table">
<thead>
<tr><th>Feature</th><th>Compiler</th><th>Interpreter</th></tr>
</thead>
<tbody>
<tr><td><strong>Translation</strong></td><td>Translates entire program at once</td><td>Translates line by line at runtime</td></tr>
<tr><td><strong>Execution Speed</strong></td><td>Faster (pre-compiled machine code)</td><td>Slower (real-time translation overhead)</td></tr>
<tr><td><strong>Error Detection</strong></td><td>Reports all errors before execution</td><td>Stops at first error encountered</td></tr>
<tr><td><strong>Output</strong></td><td>Produces executable file (.exe, .out)</td><td>No separate output file produced</td></tr>
<tr><td><strong>Memory Usage</strong></td><td>More memory during compilation</td><td>Less memory, translates as needed</td></tr>
<tr><td><strong>Debugging</strong></td><td>Harder (must recompile after fixes)</td><td>Easier (test changes immediately)</td></tr>
<tr><td><strong>Platform Dependency</strong></td><td>Compiled for specific platform</td><td>Platform independent (needs interpreter)</td></tr>
<tr><td><strong>Examples</strong></td><td>C, C++, Rust, Go</td><td>Python, JavaScript, Ruby, PHP</td></tr>
</tbody>
</table>

<h3>Why Does Java Use BOTH?</h3>

<p>Here's where Java gets clever. Java uses a <strong>hybrid approach</strong> — it combines the best of both worlds:</p>

<p><strong>Step 1 — Compilation:</strong> The Java compiler (<span class="inline-code">javac</span>) compiles your <span class="inline-code">.java</span> source file into <strong>bytecode</strong> (a <span class="inline-code">.class</span> file). This bytecode is NOT machine code — it's an intermediate, platform-independent representation. This step catches syntax errors, type errors, and other compile-time problems before the code ever runs.</p>

<p><strong>Step 2 — Interpretation/JIT Compilation:</strong> The Java Virtual Machine (JVM) then either <em>interprets</em> the bytecode line by line or uses the <strong>Just-In-Time (JIT) compiler</strong> to compile frequently-used bytecode sections ("hot spots") into native machine code for maximum performance.</p>

<p>This hybrid approach gives Java the <strong>error-checking benefits of compilation</strong> and the <strong>platform independence of interpretation</strong>. The bytecode is the same regardless of the platform — only the JVM differs per operating system.</p>

<div class="callout callout-info">
<span class="callout-icon">ℹ️</span>
<div><strong>Why Not Just Compile to Machine Code?</strong> If Java compiled directly to machine code (like C), you'd need to recompile for every platform (Windows, Mac, Linux). By compiling to bytecode instead, Java achieves true platform independence — the same <span class="inline-code">.class</span> file runs everywhere a JVM exists.</div>
</div>

<div class="diagram-container">
<svg viewBox="0 0 750 400" xmlns="http://www.w3.org/2000/svg" style="width:750px;max-width:100%;">
  <defs>
    <linearGradient id="compGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1"/>
    </linearGradient>
    <linearGradient id="intGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#06b6d4;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#10b981;stop-opacity:1"/>
    </linearGradient>
    <linearGradient id="javaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#f59e0b;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#ef4444;stop-opacity:1"/>
    </linearGradient>
  </defs>
  <rect x="5" y="5" width="740" height="390" rx="16" fill="#1e1b4b" opacity="0.95"/>
  <text x="375" y="40" text-anchor="middle" fill="#e0e7ff" font-size="18" font-weight="bold">Compiler vs Interpreter vs Java's Hybrid Approach</text>

  <!-- Compiler Row -->
  <text x="30" y="85" fill="#c4b5fd" font-size="14" font-weight="bold">Compiled (C/C++)</text>
  <rect x="30" y="95" width="130" height="45" rx="8" fill="url(#compGrad)"/>
  <text x="95" y="122" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Source Code</text>
  <text x="175" y="122" fill="#a5b4fc" font-size="20">→</text>
  <rect x="195" y="95" width="130" height="45" rx="8" fill="#6366f1"/>
  <text x="260" y="116" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Compiler</text>
  <text x="260" y="131" text-anchor="middle" fill="#e0e7ff" font-size="10">(all at once)</text>
  <text x="340" y="122" fill="#a5b4fc" font-size="20">→</text>
  <rect x="360" y="95" width="140" height="45" rx="8" fill="#4f46e5"/>
  <text x="430" y="116" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Machine Code</text>
  <text x="430" y="131" text-anchor="middle" fill="#e0e7ff" font-size="10">(.exe / binary)</text>
  <text x="515" y="122" fill="#a5b4fc" font-size="20">→</text>
  <rect x="535" y="95" width="100" height="45" rx="8" fill="#10b981"/>
  <text x="585" y="122" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Output</text>
  <text x="660" y="122" fill="#6ee7b7" font-size="11">⚡ Fast</text>

  <!-- Interpreter Row -->
  <text x="30" y="185" fill="#67e8f9" font-size="14" font-weight="bold">Interpreted (Python)</text>
  <rect x="30" y="195" width="130" height="45" rx="8" fill="url(#intGrad)"/>
  <text x="95" y="222" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Source Code</text>
  <text x="175" y="222" fill="#67e8f9" font-size="20">→</text>
  <rect x="195" y="195" width="280" height="45" rx="8" fill="#0891b2"/>
  <text x="335" y="216" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Interpreter</text>
  <text x="335" y="231" text-anchor="middle" fill="#e0e7ff" font-size="10">(line by line translation + execution)</text>
  <text x="490" y="222" fill="#67e8f9" font-size="20">→</text>
  <rect x="510" y="195" width="100" height="45" rx="8" fill="#10b981"/>
  <text x="560" y="222" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Output</text>
  <text x="635" y="222" fill="#fcd34d" font-size="11">🐢 Slower</text>

  <!-- Java Row -->
  <text x="30" y="290" fill="#fcd34d" font-size="14" font-weight="bold">Java (Hybrid)</text>
  <rect x="30" y="300" width="100" height="45" rx="8" fill="url(#javaGrad)"/>
  <text x="80" y="320" text-anchor="middle" fill="white" font-size="11" font-weight="bold">.java</text>
  <text x="80" y="335" text-anchor="middle" fill="white" font-size="9">Source</text>
  <text x="140" y="327" fill="#fcd34d" font-size="16">→</text>
  <rect x="155" y="300" width="100" height="45" rx="8" fill="#6366f1"/>
  <text x="205" y="320" text-anchor="middle" fill="white" font-size="11" font-weight="bold">javac</text>
  <text x="205" y="335" text-anchor="middle" fill="#e0e7ff" font-size="9">Compiler</text>
  <text x="265" y="327" fill="#fcd34d" font-size="16">→</text>
  <rect x="280" y="300" width="110" height="45" rx="8" fill="#8b5cf6"/>
  <text x="335" y="320" text-anchor="middle" fill="white" font-size="11" font-weight="bold">.class</text>
  <text x="335" y="335" text-anchor="middle" fill="#e0e7ff" font-size="9">Bytecode</text>
  <text x="400" y="327" fill="#fcd34d" font-size="16">→</text>
  <rect x="415" y="300" width="110" height="45" rx="8" fill="#0891b2"/>
  <text x="470" y="320" text-anchor="middle" fill="white" font-size="11" font-weight="bold">JVM</text>
  <text x="470" y="335" text-anchor="middle" fill="#e0e7ff" font-size="9">Interpret + JIT</text>
  <text x="535" y="327" fill="#fcd34d" font-size="16">→</text>
  <rect x="550" y="300" width="90" height="45" rx="8" fill="#10b981"/>
  <text x="595" y="327" text-anchor="middle" fill="white" font-size="11" font-weight="bold">Output</text>
  <text x="660" y="327" fill="#10b981" font-size="11">✅ Best</text>

  <text x="375" y="380" text-anchor="middle" fill="#94a3b8" font-size="12">Java combines compilation (error checking) with interpretation (platform independence)</text>
</svg>
<div class="diagram-caption">Comparison of Compilation, Interpretation, and Java's Hybrid Approach</div>
</div>

<div class="key-takeaway">
<div class="key-takeaway-title">🔑 Key Takeaways</div>
<ul>
<li>A <strong>compiler</strong> translates the entire source code at once into machine code — fast execution but platform-specific</li>
<li>An <strong>interpreter</strong> translates code line by line at runtime — platform independent but slower</li>
<li>Java uses a <strong>hybrid approach</strong>: compile to bytecode (with <span class="inline-code">javac</span>), then interpret/JIT compile on the JVM</li>
<li>This gives Java both <strong>compile-time error checking</strong> and <strong>runtime platform independence</strong></li>
</ul>
</div>`
            },
            {
                title: "JDK, JRE, and JVM",
                content: `<p>To develop and run Java programs, you need to understand three critical components of the Java ecosystem: the <strong>JDK</strong> (Java Development Kit), <strong>JRE</strong> (Java Runtime Environment), and <strong>JVM</strong> (Java Virtual Machine). These three form a nested, layered architecture — each one builds upon the other, and understanding their relationship is fundamental to working with Java.</p>

<h3>JVM — Java Virtual Machine</h3>

<p>The <strong>JVM</strong> is the heart of the Java platform. It is an abstract computing machine — a virtual computer that provides a runtime environment to execute Java bytecode. The JVM is <em>not</em> a physical machine; it's a specification that defines how bytecode should be executed. Each operating system (Windows, macOS, Linux) has its own JVM implementation, but they all execute the same bytecode — this is what makes Java platform-independent.</p>

<p>The JVM consists of several sub-components:</p>
<ul>
<li><strong>Class Loader Subsystem:</strong> Loads <span class="inline-code">.class</span> files into memory</li>
<li><strong>Bytecode Verifier:</strong> Checks that bytecode is valid and doesn't violate security constraints</li>
<li><strong>Execution Engine:</strong> Contains the interpreter and JIT compiler that actually run the bytecode</li>
<li><strong>Memory Areas:</strong> Manages Heap (objects), Stack (method calls), Method Area (class data), and more</li>
<li><strong>Garbage Collector:</strong> Automatically frees memory used by objects that are no longer referenced</li>
</ul>

<div class="callout callout-info">
<span class="callout-icon">ℹ️</span>
<div><strong>Important:</strong> The JVM is platform-<em>dependent</em> (there's a different JVM for Windows, Mac, Linux), but the bytecode it runs is platform-<em>independent</em>. This is how Java achieves "Write Once, Run Anywhere."</div>
</div>

<h3>JRE — Java Runtime Environment</h3>

<p>The <strong>JRE</strong> provides everything needed to <em>run</em> a Java application (but not to develop one). It bundles the JVM together with the core class libraries that Java programs need at runtime — things like <span class="inline-code">java.lang</span>, <span class="inline-code">java.util</span>, <span class="inline-code">java.io</span>, and many more.</p>

<p>Think of it this way: if someone sends you a compiled Java program (<span class="inline-code">.class</span> or <span class="inline-code">.jar</span> file), you only need the JRE installed to run it. You don't need the full development toolkit. The JRE includes:</p>
<ul>
<li>The JVM</li>
<li>Core Java class libraries (rt.jar, etc.)</li>
<li>Supporting files and configuration</li>
<li>Deployment technologies (Java Web Start, applet support — now deprecated)</li>
</ul>

<h3>JDK — Java Development Kit</h3>

<p>The <strong>JDK</strong> is the complete package for Java development. It includes everything in the JRE plus all the development tools you need to write, compile, debug, and package Java applications. If you're a Java developer, you need the JDK installed.</p>

<p>The JDK adds these development tools on top of the JRE:</p>
<ul>
<li><span class="inline-code">javac</span> — the Java compiler (compiles <span class="inline-code">.java</span> to <span class="inline-code">.class</span>)</li>
<li><span class="inline-code">java</span> — the Java application launcher</li>
<li><span class="inline-code">javadoc</span> — documentation generator</li>
<li><span class="inline-code">jar</span> — archive tool for packaging</li>
<li><span class="inline-code">jdb</span> — the Java debugger</li>
<li><span class="inline-code">jshell</span> — interactive Java shell (REPL, since Java 9)</li>
<li>And many more profiling, monitoring, and diagnostic tools</li>
</ul>

<h3>The Relationship: JDK ⊃ JRE ⊃ JVM</h3>

<p>The relationship is hierarchical and nesting:</p>

<div class="code-block"><div class="code-block-header"><span>Relationship Structure</span></div><div class="code-block-body"><code>JDK (Java Development Kit)
├── Development Tools (javac, javadoc, jar, jdb, jshell, etc.)
└── JRE (Java Runtime Environment)
    ├── Core Libraries (java.lang, java.util, java.io, java.net, etc.)
    └── JVM (Java Virtual Machine)
        ├── Class Loader
        ├── Bytecode Verifier
        ├── Execution Engine (Interpreter + JIT Compiler)
        ├── Memory Manager (Heap, Stack, Method Area)
        └── Garbage Collector</code></div></div>

<div class="callout callout-tip">
<span class="callout-icon">💡</span>
<div><strong>Kitchen Analogy:</strong> Think of it this way:
<br><br>🔧 <strong>JDK = A Complete Kitchen</strong> — Everything you need to create meals: oven, utensils, ingredients, recipe books, and the kitchen itself.
<br>🍳 <strong>JRE = Appliances + Ingredients</strong> — The oven, pots, pans, and ingredients — everything needed to cook (run) a meal (program), but not the recipe books or specialized prep tools.
<br>🔥 <strong>JVM = The Oven</strong> — The core appliance that actually transforms raw ingredients (bytecode) into the finished meal (running program). Without the oven, nothing gets cooked!</div>
</div>

<p>Here's a practical way to think about who needs what:</p>

<table class="comparison-table">
<thead>
<tr><th>You want to...</th><th>You need...</th><th>Contains</th></tr>
</thead>
<tbody>
<tr><td>Only run Java programs</td><td><strong>JRE</strong></td><td>JVM + Libraries</td></tr>
<tr><td>Develop + run Java programs</td><td><strong>JDK</strong></td><td>JRE + Dev Tools</td></tr>
<tr><td>Understand Java internals</td><td><strong>JVM</strong> knowledge</td><td>Execution engine</td></tr>
</tbody>
</table>

<div class="callout callout-warning">
<span class="callout-icon">⚠️</span>
<div><strong>Note:</strong> Starting from JDK 11, Oracle no longer provides a standalone JRE download. The JRE is bundled within the JDK. If you install a modern JDK, you automatically get the JRE. You can also create custom, smaller runtimes using the <span class="inline-code">jlink</span> tool.</div>
</div>

<div class="diagram-container">
<svg viewBox="0 0 750 480" xmlns="http://www.w3.org/2000/svg" style="width:750px;max-width:100%;">
  <defs>
    <linearGradient id="jdkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#6366f1;stop-opacity:0.1"/>
    </linearGradient>
    <linearGradient id="jreGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#06b6d4;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:0.1"/>
    </linearGradient>
    <linearGradient id="jvmGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#10b981;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#10b981;stop-opacity:0.1"/>
    </linearGradient>
  </defs>
  <rect x="5" y="5" width="740" height="470" rx="16" fill="#1e1b4b" opacity="0.95"/>
  <text x="375" y="38" text-anchor="middle" fill="#e0e7ff" font-size="18" font-weight="bold">JDK, JRE, and JVM — Layered Architecture</text>

  <!-- JDK Outer Box -->
  <rect x="30" y="55" width="690" height="400" rx="14" fill="url(#jdkGrad)" stroke="#6366f1" stroke-width="2"/>
  <text x="50" y="80" fill="#a5b4fc" font-size="16" font-weight="bold">JDK — Java Development Kit</text>

  <!-- Dev Tools Row -->
  <rect x="50" y="92" width="120" height="40" rx="8" fill="#6366f1"/>
  <text x="110" y="116" text-anchor="middle" fill="white" font-size="11" font-weight="bold">javac</text>
  <rect x="180" y="92" width="120" height="40" rx="8" fill="#6366f1"/>
  <text x="240" y="116" text-anchor="middle" fill="white" font-size="11" font-weight="bold">javadoc</text>
  <rect x="310" y="92" width="90" height="40" rx="8" fill="#6366f1"/>
  <text x="355" y="116" text-anchor="middle" fill="white" font-size="11" font-weight="bold">jar</text>
  <rect x="410" y="92" width="90" height="40" rx="8" fill="#6366f1"/>
  <text x="455" y="116" text-anchor="middle" fill="white" font-size="11" font-weight="bold">jdb</text>
  <rect x="510" y="92" width="90" height="40" rx="8" fill="#6366f1"/>
  <text x="555" y="116" text-anchor="middle" fill="white" font-size="11" font-weight="bold">jshell</text>
  <rect x="610" y="92" width="90" height="40" rx="8" fill="#6366f1"/>
  <text x="655" y="116" text-anchor="middle" fill="white" font-size="11" font-weight="bold">jlink</text>
  <text x="375" y="152" text-anchor="middle" fill="#a5b4fc" font-size="11">Development Tools</text>

  <!-- JRE Box -->
  <rect x="50" y="165" width="670" height="270" rx="12" fill="url(#jreGrad)" stroke="#06b6d4" stroke-width="2"/>
  <text x="70" y="190" fill="#67e8f9" font-size="15" font-weight="bold">JRE — Java Runtime Environment</text>

  <!-- Libraries Row -->
  <rect x="70" y="200" width="130" height="38" rx="8" fill="#0891b2"/>
  <text x="135" y="223" text-anchor="middle" fill="white" font-size="10" font-weight="bold">java.lang</text>
  <rect x="210" y="200" width="120" height="38" rx="8" fill="#0891b2"/>
  <text x="270" y="223" text-anchor="middle" fill="white" font-size="10" font-weight="bold">java.util</text>
  <rect x="340" y="200" width="110" height="38" rx="8" fill="#0891b2"/>
  <text x="395" y="223" text-anchor="middle" fill="white" font-size="10" font-weight="bold">java.io</text>
  <rect x="460" y="200" width="120" height="38" rx="8" fill="#0891b2"/>
  <text x="520" y="223" text-anchor="middle" fill="white" font-size="10" font-weight="bold">java.net</text>
  <rect x="590" y="200" width="110" height="38" rx="8" fill="#0891b2"/>
  <text x="645" y="223" text-anchor="middle" fill="white" font-size="10" font-weight="bold">java.sql</text>
  <text x="375" y="258" text-anchor="middle" fill="#67e8f9" font-size="11">Core Class Libraries</text>

  <!-- JVM Box -->
  <rect x="70" y="270" width="630" height="148" rx="10" fill="url(#jvmGrad)" stroke="#10b981" stroke-width="2"/>
  <text x="90" y="295" fill="#6ee7b7" font-size="14" font-weight="bold">JVM — Java Virtual Machine</text>

  <rect x="90" y="305" width="140" height="45" rx="8" fill="#10b981"/>
  <text x="160" y="325" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Class Loader</text>
  <text x="160" y="340" text-anchor="middle" fill="#d1fae5" font-size="9">Loads .class files</text>

  <rect x="245" y="305" width="140" height="45" rx="8" fill="#10b981"/>
  <text x="315" y="325" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Bytecode Verifier</text>
  <text x="315" y="340" text-anchor="middle" fill="#d1fae5" font-size="9">Security checks</text>

  <rect x="400" y="305" width="140" height="45" rx="8" fill="#10b981"/>
  <text x="470" y="325" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Execution Engine</text>
  <text x="470" y="340" text-anchor="middle" fill="#d1fae5" font-size="9">Interpreter + JIT</text>

  <rect x="555" y="305" width="130" height="45" rx="8" fill="#10b981"/>
  <text x="620" y="325" text-anchor="middle" fill="white" font-size="10" font-weight="bold">GC</text>
  <text x="620" y="340" text-anchor="middle" fill="#d1fae5" font-size="9">Garbage Collector</text>

  <rect x="90" y="360" width="200" height="35" rx="8" fill="#059669"/>
  <text x="190" y="382" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Heap Memory (Objects)</text>
  <rect x="305" y="360" width="190" height="35" rx="8" fill="#059669"/>
  <text x="400" y="382" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Stack Memory (Methods)</text>
  <rect x="510" y="360" width="175" height="35" rx="8" fill="#059669"/>
  <text x="597" y="382" text-anchor="middle" fill="white" font-size="10" font-weight="bold">Method Area (Metadata)</text>

  <text x="375" y="425" text-anchor="middle" fill="#6ee7b7" font-size="11">Runtime Data Areas</text>
</svg>
<div class="diagram-caption">JDK, JRE, and JVM — Nested Architecture Diagram</div>
</div>

<div class="key-takeaway">
<div class="key-takeaway-title">🔑 Key Takeaways</div>
<ul>
<li><strong>JVM</strong> is the engine that executes Java bytecode — it's platform-dependent but runs platform-independent bytecode</li>
<li><strong>JRE</strong> = JVM + Core Libraries — everything needed to <em>run</em> Java programs</li>
<li><strong>JDK</strong> = JRE + Development Tools — everything needed to <em>develop and run</em> Java programs</li>
<li>As a developer, always install the <strong>JDK</strong> — it includes the JRE and JVM automatically</li>
<li>From JDK 11 onwards, there is no separate JRE download — it's bundled with the JDK</li>
</ul>
</div>`
            },
            {
                title: "How Java Code Executes",
                content: `<p>Understanding the complete execution pipeline of a Java program — from the source code you write to the output you see on screen — is crucial for any Java developer. This knowledge helps you debug issues, understand performance characteristics, and appreciate why Java is designed the way it is. Let's trace the entire journey step by step.</p>

<h3>The Complete Execution Flow</h3>

<p>When you write and run a Java program, it goes through the following stages:</p>

<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;justify-content:center;margin:20px 0;">
<div class="flow-step">📝 Write .java</div>
<span class="flow-arrow">→</span>
<div class="flow-step">⚙️ javac compiles</div>
<span class="flow-arrow">→</span>
<div class="flow-step">📦 .class bytecode</div>
<span class="flow-arrow">→</span>
<div class="flow-step">📥 Class Loader</div>
<span class="flow-arrow">→</span>
<div class="flow-step">🔍 Bytecode Verifier</div>
<span class="flow-arrow">→</span>
<div class="flow-step">🚀 Execution Engine</div>
<span class="flow-arrow">→</span>
<div class="flow-step">💻 Machine Code</div>
<span class="flow-arrow">→</span>
<div class="flow-step">✅ Output</div>
</div>

<p>Let's dive deep into each stage:</p>

<h3>Stage 1: Writing the Source Code (.java file)</h3>

<p>Everything begins when you write Java code in a text file with the <span class="inline-code">.java</span> extension. This is human-readable code that follows Java's syntax rules. The filename must match the public class name — for example, a class named <span class="inline-code">HelloWorld</span> must be saved as <span class="inline-code">HelloWorld.java</span>.</p>

<div class="code-block"><div class="code-block-header"><span>HelloWorld.java</span></div><div class="code-block-body"><code>// Stage 1: You write this source code
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}</code></div></div>

<h3>Stage 2: Compilation (javac → .class file)</h3>

<p>You invoke the Java compiler using the <span class="inline-code">javac</span> command. The compiler performs lexical analysis, parsing, type checking, and optimization. If your code has syntax errors or type mismatches, the compiler will report them and refuse to produce a <span class="inline-code">.class</span> file. If compilation succeeds, it generates a <strong>bytecode</strong> file (<span class="inline-code">.class</span> extension).</p>

<div class="code-block"><div class="code-block-header"><span>Terminal Commands</span></div><div class="code-block-body"><code># Compile the Java source code
javac HelloWorld.java

# This creates HelloWorld.class (bytecode file)
# If there are errors, they'll be shown here and no .class file is created

# You can also compile with verbose output to see what's happening:
javac -verbose HelloWorld.java</code></div></div>

<div class="callout callout-info">
<span class="callout-icon">ℹ️</span>
<div><strong>What the Compiler Checks:</strong> The <span class="inline-code">javac</span> compiler checks for syntax errors (missing semicolons, wrong brackets), type errors (assigning a String to an int), unresolved references (using a variable that doesn't exist), and access violations (accessing private members from outside). Only code that passes ALL checks gets compiled to bytecode.</div>
</div>

<h3>Stage 3: Class Loading</h3>

<p>When you run the program with <span class="inline-code">java HelloWorld</span>, the JVM's <strong>Class Loader</strong> subsystem kicks in. It locates the <span class="inline-code">HelloWorld.class</span> file, reads the bytecode, and loads it into memory. The Class Loader also loads any other classes that your program depends on (like <span class="inline-code">System</span>, <span class="inline-code">String</span>, <span class="inline-code">PrintStream</span>, etc.).</p>

<h3>Stage 4: Bytecode Verification</h3>

<p>Before the bytecode can execute, the <strong>Bytecode Verifier</strong> performs security and validity checks. It ensures that the bytecode is structurally correct, doesn't violate access restrictions, doesn't perform illegal type conversions, and won't cause the JVM to crash. This is a critical security feature — it prevents malicious or corrupted code from executing.</p>

<h3>Stage 5: Execution Engine</h3>

<p>The <strong>Execution Engine</strong> is where bytecode actually gets executed. It has two main components:</p>

<ul>
<li><strong>Interpreter:</strong> Reads and executes bytecode instructions one by one. This is simple but can be slow for frequently-executed code.</li>
<li><strong>JIT (Just-In-Time) Compiler:</strong> Identifies "hot spots" — methods or loops that are called repeatedly — and compiles them into native machine code for the underlying hardware. Once compiled to native code, these sections execute at near-C-speed.</li>
</ul>

<h3>Stage 6: Machine Code Execution & Output</h3>

<p>The native machine code runs directly on the processor, producing the program's output. In our example, the text "Hello, World!" is sent to the standard output stream and displayed in the terminal.</p>

<div class="code-block"><div class="code-block-header"><span>Complete Execution Commands</span></div><div class="code-block-body"><code># Step 1: Write the code (using any text editor)
# Save as HelloWorld.java

# Step 2: Compile
javac HelloWorld.java
# Creates: HelloWorld.class

# Step 3: Run (launches JVM → Class Loading → Verification → Execution)
java HelloWorld
# Output: Hello, World!

# NOTE: When running, do NOT include .class or .java extension
# Correct:   java HelloWorld
# Wrong:     java HelloWorld.class
# Wrong:     java HelloWorld.java</code></div></div>

<div class="callout callout-warning">
<span class="callout-icon">⚠️</span>
<div><strong>Common Mistake:</strong> When running a Java program, use <span class="inline-code">java HelloWorld</span> — NOT <span class="inline-code">java HelloWorld.class</span>. The <span class="inline-code">java</span> command expects the class name, not the filename. Including <span class="inline-code">.class</span> will cause a "Could not find or load main class" error.</div>
</div>

<div class="diagram-container">
<svg viewBox="0 0 780 520" xmlns="http://www.w3.org/2000/svg" style="width:780px;max-width:100%;">
  <defs>
    <linearGradient id="execGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1"/>
    </linearGradient>
    <linearGradient id="execGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#06b6d4;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#10b981;stop-opacity:1"/>
    </linearGradient>
    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="5" y="5" width="770" height="510" rx="16" fill="#1e1b4b" opacity="0.95"/>
  <text x="390" y="38" text-anchor="middle" fill="#e0e7ff" font-size="18" font-weight="bold">Java Code Execution Pipeline</text>

  <!-- Stage 1: Source Code -->
  <rect x="30" y="60" width="150" height="70" rx="10" fill="#f59e0b"/>
  <text x="105" y="90" text-anchor="middle" fill="white" font-size="13" font-weight="bold">📝 .java</text>
  <text x="105" y="110" text-anchor="middle" fill="white" font-size="10">Source Code</text>
  <text x="105" y="145" text-anchor="middle" fill="#fcd34d" font-size="10">You write this!</text>

  <!-- Arrow 1 -->
  <line x1="180" y1="95" x2="220" y2="95" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- Stage 2: Compiler -->
  <rect x="225" y="60" width="150" height="70" rx="10" fill="url(#execGrad1)"/>
  <text x="300" y="90" text-anchor="middle" fill="white" font-size="13" font-weight="bold">⚙️ javac</text>
  <text x="300" y="110" text-anchor="middle" fill="#e0e7ff" font-size="10">Java Compiler</text>

  <!-- Arrow 2 -->
  <line x1="375" y1="95" x2="415" y2="95" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- Stage 3: Bytecode -->
  <rect x="420" y="60" width="150" height="70" rx="10" fill="#8b5cf6"/>
  <text x="495" y="90" text-anchor="middle" fill="white" font-size="13" font-weight="bold">📦 .class</text>
  <text x="495" y="110" text-anchor="middle" fill="#e0e7ff" font-size="10">Bytecode</text>
  <text x="495" y="145" text-anchor="middle" fill="#c4b5fd" font-size="10">Platform Independent!</text>

  <!-- Arrow down to JVM section -->
  <line x1="495" y1="130" x2="495" y2="175" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- JVM Box -->
  <rect x="30" y="180" width="720" height="300" rx="14" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="2"/>
  <text x="390" y="205" text-anchor="middle" fill="#6ee7b7" font-size="16" font-weight="bold">JVM (Java Virtual Machine)</text>

  <!-- Stage 4: Class Loader -->
  <rect x="60" y="220" width="200" height="65" rx="10" fill="#0891b2"/>
  <text x="160" y="248" text-anchor="middle" fill="white" font-size="12" font-weight="bold">📥 Class Loader</text>
  <text x="160" y="268" text-anchor="middle" fill="#cffafe" font-size="10">Loads .class into memory</text>

  <!-- Arrow -->
  <line x1="260" y1="252" x2="290" y2="252" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- Stage 5: Bytecode Verifier -->
  <rect x="295" y="220" width="200" height="65" rx="10" fill="#6366f1"/>
  <text x="395" y="248" text-anchor="middle" fill="white" font-size="12" font-weight="bold">🔍 Bytecode Verifier</text>
  <text x="395" y="268" text-anchor="middle" fill="#e0e7ff" font-size="10">Security & validity checks</text>

  <!-- Arrow -->
  <line x1="495" y1="252" x2="525" y2="252" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- Stage 6: Execution Engine -->
  <rect x="530" y="220" width="200" height="65" rx="10" fill="#8b5cf6"/>
  <text x="630" y="248" text-anchor="middle" fill="white" font-size="12" font-weight="bold">🚀 Execution Engine</text>
  <text x="630" y="268" text-anchor="middle" fill="#e0e7ff" font-size="10">Interpreter + JIT</text>

  <!-- Arrow down from Execution Engine -->
  <line x1="630" y1="285" x2="630" y2="320" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- Interpreter and JIT -->
  <rect x="60" y="325" width="300" height="60" rx="10" fill="#059669"/>
  <text x="210" y="352" text-anchor="middle" fill="white" font-size="12" font-weight="bold">🔄 Interpreter</text>
  <text x="210" y="370" text-anchor="middle" fill="#d1fae5" font-size="10">Executes bytecode line by line</text>

  <rect x="390" y="325" width="340" height="60" rx="10" fill="#f59e0b"/>
  <text x="560" y="352" text-anchor="middle" fill="white" font-size="12" font-weight="bold">⚡ JIT Compiler</text>
  <text x="560" y="370" text-anchor="middle" fill="white" font-size="10">Compiles hot spots to native code</text>

  <!-- Arrow down to machine code -->
  <line x1="390" y1="400" x2="390" y2="420" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <!-- Machine Code / Output -->
  <rect x="200" y="425" width="200" height="45" rx="10" fill="#10b981"/>
  <text x="300" y="452" text-anchor="middle" fill="white" font-size="13" font-weight="bold">💻 Native Machine Code</text>

  <line x1="400" y1="447" x2="440" y2="447" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowhead)"/>

  <rect x="445" y="425" width="160" height="45" rx="10" fill="#ef4444"/>
  <text x="525" y="452" text-anchor="middle" fill="white" font-size="13" font-weight="bold">✅ Output!</text>

  <text x="390" y="500" text-anchor="middle" fill="#94a3b8" font-size="11">The JVM abstracts away the underlying OS — same bytecode, any platform</text>
</svg>
<div class="diagram-caption">Complete Java Code Execution Pipeline — From Source to Output</div>
</div>

<div class="key-takeaway">
<div class="key-takeaway-title">🔑 Key Takeaways</div>
<ul>
<li>Java code goes through: <strong>Source (.java) → Compiler (javac) → Bytecode (.class) → Class Loader → Verifier → Execution Engine → Output</strong></li>
<li>The <span class="inline-code">javac</span> compiler catches errors BEFORE the program runs</li>
<li>The JVM's Execution Engine uses both an <strong>interpreter</strong> (for initial execution) and a <strong>JIT compiler</strong> (for performance optimization)</li>
<li>Remember: <span class="inline-code">javac HelloWorld.java</span> to compile, <span class="inline-code">java HelloWorld</span> to run (no extension!)</li>
</ul>
</div>`
            },
            {
                title: "Bytecode & Class Loader",
                content: `<p>Two of the most important concepts in Java's architecture are <strong>bytecode</strong> and the <strong>Class Loader subsystem</strong>. Together, they enable Java's famous platform independence and its robust security model. Let's explore both in detail.</p>

<h3>What is Bytecode?</h3>

<p>Bytecode is the <strong>intermediate, platform-independent code</strong> that the Java compiler (<span class="inline-code">javac</span>) produces from your source code. It's not human-readable source code, and it's not native machine code — it sits in between. Bytecode consists of a compact set of instructions designed for the JVM, much like assembly language is designed for a physical processor.</p>

<p>Each bytecode instruction is one byte in size (hence the name "bytecode"), followed by optional parameters. The JVM has approximately <strong>200 opcodes</strong> (operation codes) — instructions like <span class="inline-code">iload</span> (load integer), <span class="inline-code">iadd</span> (add integers), <span class="inline-code">invokevirtual</span> (call a method), and <span class="inline-code">return</span>.</p>

<div class="callout callout-tip">
<span class="callout-icon">💡</span>
<div><strong>Analogy:</strong> Think of bytecode as <strong>Esperanto</strong> — a universal language. Just as Esperanto was designed to be understood by speakers of any language (with a translator), bytecode is designed to be understood by any JVM (regardless of the underlying operating system). You "translate" your Java source code into this universal language (bytecode), and then any JVM can "speak" it on its native platform.</div>
</div>

<p>You can actually inspect bytecode using the <span class="inline-code">javap</span> disassembler tool that comes with the JDK:</p>

<div class="code-block"><div class="code-block-header"><span>Inspecting Bytecode with javap</span></div><div class="code-block-body"><code>// First, let's write a simple program:
public class Addition {
    public static void main(String[] args) {
        int a = 10;
        int b = 20;
        int sum = a + b;
        System.out.println(sum);
    }
}

// Compile it:
// javac Addition.java

// Disassemble the bytecode:
// javap -c Addition.class

// Output (simplified):
// public static void main(java.lang.String[]);
//   Code:
//      0: bipush  10          // Push 10 onto the stack
//      2: istore_1            // Store in variable 'a' (local var 1)
//      3: bipush  20          // Push 20 onto the stack
//      5: istore_2            // Store in variable 'b' (local var 2)
//      6: iload_1             // Load 'a' onto the stack
//      7: iload_2             // Load 'b' onto the stack
//      8: iadd                // Add top two stack values
//      9: istore_3            // Store result in 'sum' (local var 3)
//     10: getstatic #7        // Get System.out
//     13: iload_3             // Load 'sum'
//     14: invokevirtual #13   // Call println
//     17: return              // Return from main</code></div></div>

<p>Key characteristics of bytecode:</p>
<ul>
<li><strong>Platform independent:</strong> The same <span class="inline-code">.class</span> file runs on any JVM, regardless of the underlying OS or CPU architecture</li>
<li><strong>Compact:</strong> Bytecode is more compact than source code, leading to smaller file sizes and faster network transfer</li>
<li><strong>Verifiable:</strong> The structured format allows the JVM to verify bytecode for safety before execution</li>
<li><strong>Optimizable:</strong> The JIT compiler can analyze and optimize bytecode at runtime for the specific hardware</li>
</ul>

<h3>The Class Loader Subsystem</h3>

<p>The <strong>Class Loader</strong> is a subsystem of the JVM responsible for loading class files into memory. It's one of the first components that activates when you run a Java program. The Class Loader follows a sophisticated process with three main phases: <strong>Loading</strong>, <strong>Linking</strong>, and <strong>Initialization</strong>.</p>

<h4>Phase 1: Loading</h4>

<p>During the loading phase, the Class Loader reads the <span class="inline-code">.class</span> file and creates a binary representation in the JVM's memory. Java uses a hierarchical delegation model with three built-in class loaders:</p>

<table class="comparison-table">
<thead>
<tr><th>Class Loader</th><th>Also Known As</th><th>What It Loads</th><th>Location</th></tr>
</thead>
<tbody>
<tr><td><strong>Bootstrap Class Loader</strong></td><td>Primordial Loader</td><td>Core Java classes (java.lang, java.util, etc.)</td><td>JRE/lib/rt.jar (or jrt:/java.base in Java 9+)</td></tr>
<tr><td><strong>Extension Class Loader</strong></td><td>Platform Class Loader (Java 9+)</td><td>Extension classes and platform modules</td><td>JRE/lib/ext/ directory</td></tr>
<tr><td><strong>Application Class Loader</strong></td><td>System Class Loader</td><td>Your application classes from the classpath</td><td>Classpath (-cp or CLASSPATH)</td></tr>
</tbody>
</table>

<div class="callout callout-info">
<span class="callout-icon">ℹ️</span>
<div><strong>Delegation Model:</strong> When a class needs to be loaded, the Application Class Loader first <em>delegates</em> the request to its parent (Extension Class Loader), which in turn delegates to its parent (Bootstrap Class Loader). If the parent can load the class, it does so. Only if the parent <em>cannot</em> find the class does the child attempt to load it. This "parent-first" delegation ensures that core Java classes (like <span class="inline-code">java.lang.String</span>) are always loaded by the Bootstrap loader, preventing malicious code from substituting fake core classes.</div>
</div>

<h4>Phase 2: Linking</h4>

<p>Linking connects the loaded class with other classes and resources it depends on. It consists of three sub-steps:</p>

<ol>
<li><strong>Verification:</strong> The bytecode verifier checks that the <span class="inline-code">.class</span> file is well-formed, follows Java language rules, doesn't perform illegal operations (like stack overflows), and was generated by a valid compiler. This is a crucial security layer.</li>
<li><strong>Preparation:</strong> The JVM allocates memory for class-level (static) variables and sets them to their default values (<span class="inline-code">0</span> for int, <span class="inline-code">null</span> for objects, <span class="inline-code">false</span> for boolean, etc.). Note: it does NOT assign the programmer's initial values yet.</li>
<li><strong>Resolution:</strong> Symbolic references in the constant pool (like class names, method names, field names) are replaced with direct references (actual memory addresses). This can happen eagerly (all at once) or lazily (on first use).</li>
</ol>

<h4>Phase 3: Initialization</h4>

<p>In the initialization phase, the JVM executes the class's static initializers and assigns the actual values to static variables (the values you wrote in your code). This is when <span class="inline-code">static</span> blocks and <span class="inline-code">static</span> variable assignments actually run.</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class LoadingDemo {
    // During PREPARATION: counter is set to 0 (default)
    // During INITIALIZATION: counter is set to 42
    static int counter = 42;
    
    // This static block runs during INITIALIZATION
    static {
        System.out.println("Class is being initialized!");
        System.out.println("Counter value: " + counter); // prints 42
    }
    
    public static void main(String[] args) {
        System.out.println("Main method running");
    }
}

// Output:
// Class is being initialized!
// Counter value: 42
// Main method running</code></div></div>

<h3>The JIT Compiler</h3>

<p>The <strong>Just-In-Time (JIT) Compiler</strong> is a performance-critical component of the Execution Engine. While the interpreter executes bytecode one instruction at a time (which is relatively slow), the JIT compiler works in the background to identify "hot spots" — methods or loops that are executed frequently.</p>

<p>When a hot spot is identified (typically after a method has been called thousands of times), the JIT compiler compiles that entire method from bytecode into <strong>native machine code</strong> specific to the hardware. This compiled native code is cached, so the next time that method is called, the JVM runs the much faster native code instead of re-interpreting the bytecode.</p>

<p>JIT optimizations include:</p>
<ul>
<li><strong>Method Inlining:</strong> Replacing a method call with the method's body to avoid call overhead</li>
<li><strong>Loop Unrolling:</strong> Expanding small loops to reduce branch overhead</li>
<li><strong>Dead Code Elimination:</strong> Removing code that will never be executed</li>
<li><strong>Escape Analysis:</strong> Determining if an object can be allocated on the stack instead of the heap</li>
</ul>

<div class="diagram-container">
<svg viewBox="0 0 700 430" xmlns="http://www.w3.org/2000/svg" style="width:700px;max-width:100%;">
  <defs>
    <marker id="arrowDown" markerWidth="10" markerHeight="7" refX="5" refY="7" orient="auto">
      <polygon points="0 0, 10 0, 5 7" fill="#f59e0b"/>
    </marker>
    <marker id="arrowRight2" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
      <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="5" y="5" width="690" height="420" rx="16" fill="#1e1b4b" opacity="0.95"/>
  <text x="350" y="38" text-anchor="middle" fill="#e0e7ff" font-size="17" font-weight="bold">Class Loader Hierarchy & Delegation Model</text>

  <!-- Bootstrap -->
  <rect x="220" y="55" width="260" height="55" rx="10" fill="#6366f1"/>
  <text x="350" y="80" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Bootstrap Class Loader</text>
  <text x="350" y="98" text-anchor="middle" fill="#e0e7ff" font-size="10">Core Java: java.lang.*, java.util.*, java.io.*</text>

  <!-- Arrow -->
  <line x1="350" y1="110" x2="350" y2="130" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowDown)"/>
  <text x="365" y="125" fill="#94a3b8" font-size="9">delegates to parent ↑</text>

  <!-- Extension -->
  <rect x="220" y="135" width="260" height="55" rx="10" fill="#8b5cf6"/>
  <text x="350" y="160" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Extension Class Loader</text>
  <text x="350" y="178" text-anchor="middle" fill="#e0e7ff" font-size="10">Platform Modules: javax.*, JRE/lib/ext</text>

  <!-- Arrow -->
  <line x1="350" y1="190" x2="350" y2="210" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowDown)"/>
  <text x="365" y="205" fill="#94a3b8" font-size="9">delegates to parent ↑</text>

  <!-- Application -->
  <rect x="220" y="215" width="260" height="55" rx="10" fill="#06b6d4"/>
  <text x="350" y="240" text-anchor="middle" fill="white" font-size="13" font-weight="bold">Application Class Loader</text>
  <text x="350" y="258" text-anchor="middle" fill="#e0e7ff" font-size="10">Your Code: classpath classes</text>

  <!-- Loading Process below -->
  <line x1="350" y1="270" x2="350" y2="300" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowDown)"/>

  <text x="350" y="320" text-anchor="middle" fill="#fcd34d" font-size="14" font-weight="bold">Class Loading Phases</text>

  <!-- Three phases -->
  <rect x="40" y="335" width="180" height="65" rx="10" fill="#10b981"/>
  <text x="130" y="360" text-anchor="middle" fill="white" font-size="12" font-weight="bold">1. Loading</text>
  <text x="130" y="378" text-anchor="middle" fill="#d1fae5" font-size="9">Read .class file</text>
  <text x="130" y="392" text-anchor="middle" fill="#d1fae5" font-size="9">Create binary data</text>

  <line x1="220" y1="367" x2="255" y2="367" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowRight2)"/>

  <rect x="260" y="335" width="180" height="65" rx="10" fill="#f59e0b"/>
  <text x="350" y="360" text-anchor="middle" fill="white" font-size="12" font-weight="bold">2. Linking</text>
  <text x="350" y="378" text-anchor="middle" fill="white" font-size="9">Verify → Prepare → Resolve</text>
  <text x="350" y="392" text-anchor="middle" fill="white" font-size="9">Set default values</text>

  <line x1="440" y1="367" x2="475" y2="367" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrowRight2)"/>

  <rect x="480" y="335" width="180" height="65" rx="10" fill="#ef4444"/>
  <text x="570" y="360" text-anchor="middle" fill="white" font-size="12" font-weight="bold">3. Initialization</text>
  <text x="570" y="378" text-anchor="middle" fill="white" font-size="9">Execute static blocks</text>
  <text x="570" y="392" text-anchor="middle" fill="white" font-size="9">Assign actual values</text>
</svg>
<div class="diagram-caption">Class Loader Hierarchy with Delegation Model and Loading Phases</div>
</div>

<div class="key-takeaway">
<div class="key-takeaway-title">🔑 Key Takeaways</div>
<ul>
<li><strong>Bytecode</strong> is platform-independent intermediate code — NOT machine code and NOT source code</li>
<li>Use <span class="inline-code">javap -c ClassName</span> to disassemble and inspect bytecode</li>
<li>The <strong>Class Loader</strong> uses a parent-delegation model: Application → Extension → Bootstrap</li>
<li>Class loading has 3 phases: <strong>Loading</strong> (read file), <strong>Linking</strong> (verify/prepare/resolve), <strong>Initialization</strong> (execute static code)</li>
<li>The <strong>JIT Compiler</strong> optimizes hot spots by compiling them to native machine code for maximum speed</li>
</ul>
</div>`
            },
            {
                title: "Your First Java Program",
                content: `<p>Now it's time to write, understand, compile, and run your very first Java program! The classic "Hello, World!" program is the traditional starting point for every programming language, and Java is no exception. But we won't just write it — we'll dissect <strong>every single keyword</strong> so you understand exactly what each part does and why it's there.</p>

<h3>The Complete Program</h3>

<div class="code-block"><div class="code-block-header"><span>HelloWorld.java</span></div><div class="code-block-body"><code>public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}</code></div></div>

<p>This tiny program might look intimidating at first, but every part has a specific purpose. Let's break it down keyword by keyword:</p>

<h3>Line-by-Line Breakdown</h3>

<h4><span class="inline-code">public class HelloWorld {</span></h4>

<table class="comparison-table">
<thead>
<tr><th>Keyword</th><th>Meaning</th><th>Explanation</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">public</span></td><td>Access Modifier</td><td>This class is accessible from anywhere — other classes, other packages, everywhere. It's the most permissive access level. Every Java file can have only one <span class="inline-code">public</span> class, and it must match the filename.</td></tr>
<tr><td><span class="inline-code">class</span></td><td>Class Declaration</td><td>This keyword declares a class — the fundamental building block of Java. Every piece of Java code must be inside a class. A class is a blueprint/template that defines the structure and behavior of objects.</td></tr>
<tr><td><span class="inline-code">HelloWorld</span></td><td>Class Name</td><td>The name of our class. By Java convention, class names use <strong>PascalCase</strong> (each word capitalized). The filename MUST match the public class name: <span class="inline-code">HelloWorld.java</span>.</td></tr>
<tr><td><span class="inline-code">{</span></td><td>Opening Brace</td><td>Marks the beginning of the class body. Everything between <span class="inline-code">{</span> and its matching <span class="inline-code">}</span> belongs to this class.</td></tr>
</tbody>
</table>

<h4><span class="inline-code">public static void main(String[] args) {</span></h4>

<p>This is the <strong>main method</strong> — the entry point of every Java application. When you run a Java program, the JVM looks for this exact method signature and starts execution from here.</p>

<table class="comparison-table">
<thead>
<tr><th>Keyword</th><th>Meaning</th><th>Explanation</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">public</span></td><td>Access Modifier</td><td>The main method must be public so the JVM can access it from outside the class to start the program.</td></tr>
<tr><td><span class="inline-code">static</span></td><td>Static Method</td><td>The method belongs to the <em>class</em> itself, not to any specific object/instance. This is necessary because the JVM needs to call <span class="inline-code">main()</span> without creating an object of the class first.</td></tr>
<tr><td><span class="inline-code">void</span></td><td>Return Type</td><td>The method doesn't return any value. <span class="inline-code">void</span> means "nothing" — after <span class="inline-code">main()</span> finishes, it doesn't send back a result.</td></tr>
<tr><td><span class="inline-code">main</span></td><td>Method Name</td><td>This is the special, reserved name that the JVM looks for as the program's starting point. It must be exactly <span class="inline-code">main</span> — not <span class="inline-code">Main</span>, not <span class="inline-code">MAIN</span>, not <span class="inline-code">start</span>.</td></tr>
<tr><td><span class="inline-code">String[] args</span></td><td>Parameter</td><td>An array of <span class="inline-code">String</span> objects that accepts command-line arguments. Even if you don't use command-line arguments, this parameter is required. <span class="inline-code">args</span> is just a variable name — you could name it anything, but <span class="inline-code">args</span> is the convention.</td></tr>
</tbody>
</table>

<div class="callout callout-warning">
<span class="callout-icon">⚠️</span>
<div><strong>The main method signature must be EXACTLY:</strong> <span class="inline-code">public static void main(String[] args)</span>. Change any keyword and the JVM won't recognize it as the entry point. Common mistakes include:
<br>• Writing <span class="inline-code">static public</span> instead of <span class="inline-code">public static</span> — this actually works (order of modifiers doesn't matter)!
<br>• Using <span class="inline-code">string</span> instead of <span class="inline-code">String</span> — Java is case-sensitive, so this fails.
<br>• Forgetting <span class="inline-code">static</span> — the JVM can't call a non-static method without an object.
<br>• Using <span class="inline-code">String args</span> instead of <span class="inline-code">String[] args</span> — must be an array.</div>
</div>

<h4><span class="inline-code">System.out.println("Hello, World!");</span></h4>

<table class="comparison-table">
<thead>
<tr><th>Part</th><th>What It Is</th><th>Explanation</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">System</span></td><td>Built-in Class</td><td>A final class in the <span class="inline-code">java.lang</span> package. It provides access to the standard input, output, and error streams, as well as system properties.</td></tr>
<tr><td><span class="inline-code">out</span></td><td>Static Field</td><td>A static field of the <span class="inline-code">System</span> class. It's a <span class="inline-code">PrintStream</span> object connected to the console's standard output (your terminal/command prompt).</td></tr>
<tr><td><span class="inline-code">println</span></td><td>Method</td><td>A method of <span class="inline-code">PrintStream</span> that prints the given string to the console followed by a newline character. <span class="inline-code">println</span> = "print line".</td></tr>
<tr><td><span class="inline-code">"Hello, World!"</span></td><td>String Literal</td><td>The text to be printed. String literals in Java are always enclosed in double quotes (<span class="inline-code">"..."</span>).</td></tr>
<tr><td><span class="inline-code">;</span></td><td>Statement Terminator</td><td>Every statement in Java must end with a semicolon. This tells the compiler where one statement ends.</td></tr>
</tbody>
</table>

<h3>Compile and Run</h3>

<div class="code-block"><div class="code-block-header"><span>Terminal</span></div><div class="code-block-body"><code># Step 1: Make sure Java is installed
java -version
# Should display something like: java version "21.0.1"

javac -version
# Should display something like: javac 21.0.1

# Step 2: Navigate to the directory containing your file
# cd path/to/your/file

# Step 3: Compile
javac HelloWorld.java
# If successful, creates HelloWorld.class (no output = success!)

# Step 4: Run
java HelloWorld
# Output: Hello, World!</code></div></div>

<h3>print vs println vs printf</h3>

<p>Java provides three common methods for console output. Understanding their differences is important:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class PrintDemo {
    public static void main(String[] args) {
        // 1. print() - prints WITHOUT a newline at the end
        System.out.print("Hello ");
        System.out.print("World");
        // Output: Hello World (on same line)
        
        System.out.println(); // Just adds a newline
        
        // 2. println() - prints WITH a newline at the end
        System.out.println("Hello");
        System.out.println("World");
        // Output:
        // Hello
        // World
        
        // 3. printf() - formatted output (like C's printf)
        String name = "Java";
        int version = 21;
        double price = 0.0;
        System.out.printf("Language: %s, Version: %d, Price: $%.2f%n", 
                          name, version, price);
        // Output: Language: Java, Version: 21, Price: $0.00
        
        // Common format specifiers:
        // %s = String
        // %d = integer (decimal)
        // %f = floating-point, %.2f = 2 decimal places
        // %n = platform-independent newline
        // %b = boolean
        // %c = character
    }
}</code></div></div>

<table class="comparison-table">
<thead>
<tr><th>Method</th><th>Newline?</th><th>Formatted?</th><th>Use When</th></tr>
</thead>
<tbody>
<tr><td><span class="inline-code">print()</span></td><td>❌ No</td><td>❌ No</td><td>Printing without moving to next line</td></tr>
<tr><td><span class="inline-code">println()</span></td><td>✅ Yes</td><td>❌ No</td><td>Printing with automatic newline (most common)</td></tr>
<tr><td><span class="inline-code">printf()</span></td><td>❌ No (use %n)</td><td>✅ Yes</td><td>Printing with precise formatting control</td></tr>
</tbody>
</table>

<div class="callout callout-tip">
<span class="callout-icon">💡</span>
<div><strong>Pro Tip:</strong> In most IDEs (IntelliJ, Eclipse, VS Code), you can type <span class="inline-code">sout</span> and press Tab to auto-generate <span class="inline-code">System.out.println()</span>. This shortcut saves a lot of typing! In IntelliJ, you can also use <span class="inline-code">soutv</span> to print a variable with its name.</div>
</div>

<h3>Command-Line Arguments</h3>

<p>Remember that <span class="inline-code">String[] args</span> parameter? Here's how it works:</p>

<div class="code-block"><div class="code-block-header"><span>Java</span></div><div class="code-block-body"><code>public class Greeting {
    public static void main(String[] args) {
        if (args.length > 0) {
            System.out.println("Hello, " + args[0] + "!");
        } else {
            System.out.println("Hello, World!");
        }
    }
}

// Compile: javac Greeting.java
// Run without args: java Greeting         → Hello, World!
// Run with args:    java Greeting Alice    → Hello, Alice!
// Run with args:    java Greeting Bob      → Hello, Bob!</code></div></div>

<div class="key-takeaway">
<div class="key-takeaway-title">🔑 Key Takeaways</div>
<ul>
<li>Every Java program needs a <span class="inline-code">public static void main(String[] args)</span> method as the entry point</li>
<li><span class="inline-code">public</span> = accessible everywhere, <span class="inline-code">static</span> = no object needed, <span class="inline-code">void</span> = returns nothing</li>
<li>The filename MUST match the public class name (e.g., <span class="inline-code">HelloWorld</span> → <span class="inline-code">HelloWorld.java</span>)</li>
<li><span class="inline-code">System.out.println()</span> prints text to the console with a newline</li>
<li>Use <span class="inline-code">print()</span> for no newline, <span class="inline-code">println()</span> for automatic newline, <span class="inline-code">printf()</span> for formatted output</li>
<li>Compile with <span class="inline-code">javac FileName.java</span>, run with <span class="inline-code">java ClassName</span> (no extension)</li>
</ul>
</div>`
            },
            {
                title: "Key Takeaways",
                content: `<p>Congratulations on completing Module 1! 🎉 You've covered a tremendous amount of foundational knowledge about Java. Let's consolidate everything you've learned into a comprehensive summary that you can reference as you continue your Java journey.</p>

<div class="key-takeaway">
<div class="key-takeaway-title">🔑 Module 1 — Complete Summary</div>
<ul>
<li><strong>Java's Origin:</strong> Created by James Gosling at Sun Microsystems in 1995. Originally called "Oak," renamed to "Java." Oracle acquired Sun in 2010 and now maintains Java.</li>
<li><strong>WORA Principle:</strong> "Write Once, Run Anywhere" — Java source code is compiled to platform-independent bytecode that runs on any JVM, regardless of the underlying operating system.</li>
<li><strong>Java's Key Features:</strong> Platform Independent, Object-Oriented, Simple, Secure, Robust, Multithreaded, and High Performance (via JIT compilation).</li>
<li><strong>Java Editions:</strong> Java SE (Standard — core platform), Java EE/Jakarta EE (Enterprise — large-scale apps), Java ME (Micro — embedded/IoT devices).</li>
<li><strong>Compiler vs Interpreter:</strong> A compiler translates entire code at once (fast execution, platform-specific); an interpreter translates line-by-line (slower, platform-independent). Java uses BOTH — compile to bytecode, then interpret/JIT on the JVM.</li>
<li><strong>JDK ⊃ JRE ⊃ JVM:</strong> JDK = complete development kit (compiler + tools + JRE). JRE = runtime environment (JVM + libraries). JVM = virtual machine that executes bytecode.</li>
<li><strong>Execution Pipeline:</strong> .java source → javac compiler → .class bytecode → Class Loader → Bytecode Verifier → Execution Engine (Interpreter + JIT) → Native Machine Code → Output.</li>
<li><strong>Bytecode:</strong> Platform-independent intermediate code. Can be inspected with <span class="inline-code">javap -c</span>. Each instruction is approximately one byte. ~200 opcodes available.</li>
<li><strong>Class Loader Hierarchy:</strong> Bootstrap (core Java) → Extension/Platform (extensions) → Application (your code). Uses parent-delegation model for security.</li>
<li><strong>Class Loading Phases:</strong> Loading (read .class file) → Linking (Verify + Prepare + Resolve) → Initialization (execute static blocks and assignments).</li>
<li><strong>JIT Compiler:</strong> Identifies "hot spots" (frequently executed code) and compiles them to native machine code for near-C performance. Techniques include method inlining, loop unrolling, and dead code elimination.</li>
<li><strong>Main Method:</strong> <span class="inline-code">public static void main(String[] args)</span> — the mandatory entry point. Each keyword has a specific purpose: public (JVM access), static (no object needed), void (no return), main (JVM convention), String[] args (command-line arguments).</li>
<li><strong>Output Methods:</strong> <span class="inline-code">print()</span> (no newline), <span class="inline-code">println()</span> (with newline), <span class="inline-code">printf()</span> (formatted output with specifiers like %s, %d, %f).</li>
<li><strong>Compilation Commands:</strong> <span class="inline-code">javac FileName.java</span> to compile, <span class="inline-code">java ClassName</span> to run (without extension!).</li>
</ul>
</div>

<div class="callout callout-tip">
<span class="callout-icon">💡</span>
<div><strong>What's Next?</strong> In the next module, you'll dive into <strong>Variables, Data Types, and Operators</strong> — the building blocks you'll use in every Java program. You'll learn about primitive types (int, double, boolean, char), reference types (String, arrays), type casting, and all the operators Java provides.</div>
</div>

<h3>Quick Reference Card</h3>

<table class="comparison-table">
<thead>
<tr><th>Concept</th><th>Command / Syntax</th><th>Example</th></tr>
</thead>
<tbody>
<tr><td>Check Java version</td><td><span class="inline-code">java -version</span></td><td>java version "21.0.1"</td></tr>
<tr><td>Check compiler version</td><td><span class="inline-code">javac -version</span></td><td>javac 21.0.1</td></tr>
<tr><td>Compile Java code</td><td><span class="inline-code">javac FileName.java</span></td><td>javac HelloWorld.java</td></tr>
<tr><td>Run Java program</td><td><span class="inline-code">java ClassName</span></td><td>java HelloWorld</td></tr>
<tr><td>Inspect bytecode</td><td><span class="inline-code">javap -c ClassName</span></td><td>javap -c HelloWorld</td></tr>
<tr><td>Interactive shell</td><td><span class="inline-code">jshell</span></td><td>jshell (then type Java expressions)</td></tr>
<tr><td>Print with newline</td><td><span class="inline-code">System.out.println()</span></td><td>System.out.println("Hi!");</td></tr>
<tr><td>Print without newline</td><td><span class="inline-code">System.out.print()</span></td><td>System.out.print("Hi ");</td></tr>
<tr><td>Formatted print</td><td><span class="inline-code">System.out.printf()</span></td><td>System.out.printf("Age: %d", 25);</td></tr>
</tbody>
</table>

<div class="callout callout-info">
<span class="callout-icon">ℹ️</span>
<div><strong>Practice Tip:</strong> The best way to solidify these concepts is to actually write and run Java programs. Open your terminal, write a simple <span class="inline-code">HelloWorld.java</span>, compile it with <span class="inline-code">javac</span>, and run it with <span class="inline-code">java</span>. Experiment with <span class="inline-code">print</span>, <span class="inline-code">println</span>, and <span class="inline-code">printf</span>. Try passing command-line arguments. Break things on purpose to see what errors look like!</div>
</div>`
            }
        ]
    }
};
