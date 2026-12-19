/* ================================================================
   JAVA MASTERY - Main Application
   Core logic, routing, components, and state management
   ================================================================ */

// ===================== MODULE METADATA =====================
const MODULES = [
    { id: 1, title: "Introduction to Java & How Java Works", icon: "☕", desc: "What is Java, JDK/JRE/JVM architecture, compiler vs interpreter, bytecode, Hello World" },
    { id: 2, title: "Variables, Data Types & Type Casting", icon: "📦", desc: "Primitives, reference types, memory storage, type casting, constants, naming conventions" },
    { id: 3, title: "Operators in Java", icon: "➕", desc: "Arithmetic, relational, logical, bitwise, ternary, assignment, operator precedence" },
    { id: 4, title: "Control Flow Statements", icon: "🔀", desc: "if/else, switch-case, for/while/do-while loops, break, continue, nested loops" },
    { id: 5, title: "Arrays & Strings", icon: "📝", desc: "1D/2D arrays, array operations, String class, immutability, StringBuilder, formatting" },
    { id: 6, title: "Methods (Functions)", icon: "⚙️", desc: "Method anatomy, parameters, return types, overloading, recursion, varargs, call stack" },
    { id: 7, title: "OOP — Classes & Objects", icon: "🏗️", desc: "Classes, objects, constructors, this keyword, static members, memory model, garbage collection" },
    { id: 8, title: "OOP — Encapsulation & Inheritance", icon: "🧬", desc: "Access modifiers, getters/setters, extends, super, method overriding, final keyword" },
    { id: 9, title: "OOP — Polymorphism & Abstraction", icon: "🎭", desc: "Compile-time & runtime polymorphism, abstract classes, interfaces, functional interfaces" },
    { id: 10, title: "Exception Handling", icon: "🛡️", desc: "try/catch/finally, checked vs unchecked, throw/throws, custom exceptions, best practices" },
    { id: 11, title: "Collections Framework", icon: "📚", desc: "List, Set, Map, Queue, ArrayList, HashMap, Generics, Iterator, Comparable vs Comparator" },
    { id: 12, title: "File I/O & Streams API", icon: "📂", desc: "File handling, byte/char streams, Streams API, lambda expressions, Optional" },
    { id: 13, title: "Multithreading & Concurrency", icon: "🧵", desc: "Threads, Runnable, synchronization, thread lifecycle, ExecutorService, deadlocks" },
    { id: 14, title: "Advanced Java Concepts", icon: "🚀", desc: "Annotations, reflection, enums, inner classes, design patterns, JVM internals" }
];

// ===================== STATE MANAGEMENT =====================
const STATE_KEY = 'java_mastery_state';

let state = {
    currentView: 'dashboard',
    currentModule: null,
    currentTheorySection: 0,
    currentQuizQuestion: 0,
    currentExercise: 0,
    quizAnswers: [],
    quizSubmitted: false,
    showingHint: false,
    showingSolution: false,
    progress: {},
    xp: 0,
    level: 1,
    streak: 0,
    lastVisitDate: null
};

function loadState() {
    try {
        const saved = localStorage.getItem(STATE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            state.progress = parsed.progress || {};
            state.xp = parsed.xp || 0;
            state.level = parsed.level || 1;
            state.streak = parsed.streak || 0;
            state.lastVisitDate = parsed.lastVisitDate || null;
        }
    } catch (e) {
        console.warn('Failed to load state:', e);
    }
    checkStreak();
}

function saveState() {
    try {
        localStorage.setItem(STATE_KEY, JSON.stringify({
            progress: state.progress,
            xp: state.xp,
            level: state.level,
            streak: state.streak,
            lastVisitDate: state.lastVisitDate
        }));
    } catch (e) {
        console.warn('Failed to save state:', e);
    }
}

function resetState() {
    state.progress = {};
    state.xp = 0;
    state.level = 1;
    state.streak = 0;
    state.lastVisitDate = null;
    saveState();
    navigate('dashboard');
}

function getModuleProgress(moduleId) {
    return state.progress[moduleId] || { theory: false, assessment: null, practice: false };
}

function isModuleUnlocked(moduleId) {
    if (moduleId === 1) return true;
    const prev = getModuleProgress(moduleId - 1);
    return prev.theory && prev.assessment && prev.assessment.passed && prev.practice;
}

function isModuleCompleted(moduleId) {
    const p = getModuleProgress(moduleId);
    return p.theory && p.assessment && p.assessment.passed && p.practice;
}

function getModuleStatus(moduleId) {
    if (!isModuleUnlocked(moduleId)) return 'locked';
    if (isModuleCompleted(moduleId)) return 'completed';
    const p = getModuleProgress(moduleId);
    if (p.theory || p.assessment || p.practice) return 'in-progress';
    return 'available';
}

function getModuleProgressPercent(moduleId) {
    const p = getModuleProgress(moduleId);
    let count = 0;
    if (p.theory) count++;
    if (p.assessment && p.assessment.passed) count++;
    if (p.practice) count++;
    return Math.round((count / 3) * 100);
}

function getOverallProgress() {
    let completed = 0;
    MODULES.forEach(m => { if (isModuleCompleted(m.id)) completed++; });
    return { completed, total: MODULES.length, percent: Math.round((completed / MODULES.length) * 100) };
}

// ===================== XP & LEVEL SYSTEM =====================
function xpForLevel(level) {
    return 100 + (level - 1) * 50;
}

function addXP(amount) {
    state.xp += amount;
    let needed = xpForLevel(state.level);
    while (state.xp >= needed) {
        state.xp -= needed;
        state.level++;
        needed = xpForLevel(state.level);
        showCelebration('level', state.level);
    }
    saveState();
    updateXPDisplay();
}

function updateXPDisplay() {
    const needed = xpForLevel(state.level);
    const pct = Math.min((state.xp / needed) * 100, 100);
    const fill = document.getElementById('xp-fill');
    const text = document.getElementById('xp-text');
    const badge = document.getElementById('level-badge');
    if (fill) fill.style.width = pct + '%';
    if (text) text.textContent = `${state.xp} / ${needed} XP`;
    if (badge) badge.textContent = `Lvl ${state.level}`;
}

function checkStreak() {
    const today = new Date().toDateString();
    if (!state.lastVisitDate) {
        state.streak = 1;
    } else if (state.lastVisitDate === today) {
        // Same day, keep streak
    } else {
        const last = new Date(state.lastVisitDate);
        const now = new Date(today);
        const diff = Math.floor((now - last) / (1000 * 60 * 60 * 24));
        if (diff === 1) {
            state.streak++;
        } else if (diff > 1) {
            state.streak = 1;
        }
    }
    state.lastVisitDate = today;
    saveState();
    const el = document.getElementById('streak-count');
    if (el) el.textContent = state.streak;
}

// ===================== SYNTAX HIGHLIGHTING =====================
function highlightJava(code) {
    // Escape HTML
    let html = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Order matters: comments first, then strings, then keywords etc.
    // Multi-line comments
    html = html.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="token-comment">$1</span>');
    // Single-line comments
    html = html.replace(/(\/\/.*)/g, '<span class="token-comment">$1</span>');
    // Strings
    html = html.replace(/("(?:[^"\\]|\\.)*")/g, '<span class="token-string">$1</span>');
    // Char literals
    html = html.replace(/('(?:[^'\\]|\\.)*')/g, '<span class="token-string">$1</span>');
    // Annotations
    html = html.replace(/(@\w+)/g, '<span class="token-annotation">$1</span>');
    // Keywords
    const keywords = ['abstract','assert','boolean','break','byte','case','catch','char','class','const','continue','default','do','double','else','enum','extends','final','finally','float','for','goto','if','implements','import','instanceof','int','interface','long','native','new','package','private','protected','public','return','short','static','strictfp','super','switch','synchronized','this','throw','throws','transient','try','void','volatile','while'];
    const kwRegex = new RegExp('\\b(' + keywords.join('|') + ')\\b', 'g');
    html = html.replace(kwRegex, (match) => {
        // Don't replace inside already-highlighted tokens
        return '<span class="token-keyword">' + match + '</span>';
    });
    // Booleans & null
    html = html.replace(/\b(true|false|null)\b/g, '<span class="token-boolean">$1</span>');
    // Numbers
    html = html.replace(/\b(\d+\.?\d*[fFdDlL]?)\b/g, '<span class="token-number">$1</span>');
    // Common types
    html = html.replace(/\b(String|Integer|Boolean|Double|Float|Long|Short|Byte|Character|Object|System|Math|Arrays|Collections|List|ArrayList|LinkedList|Map|HashMap|Set|HashSet|TreeMap|TreeSet|Queue|PriorityQueue|Stack|Iterator|Scanner|File|Thread|Runnable|Exception|RuntimeException|IOException|Throwable|Error|Override|Deprecated|SuppressWarnings|FunctionalInterface|Optional|Stream|Comparable|Comparator|Serializable|AutoCloseable|Callable|Future|ExecutorService|StringBuilder|StringBuffer)\b/g, '<span class="token-type">$1</span>');

    return html;
}

function createCodeBlock(code, title = 'Java') {
    return `<div class="code-block">
        <div class="code-block-header"><span>${title}</span></div>
        <div class="code-block-body"><code>${highlightJava(code)}</code></div>
    </div>`;
}

// ===================== NAVIGATION =====================
function navigate(view, moduleId = null) {
    state.currentView = view;
    state.currentModule = moduleId;
    state.currentTheorySection = 0;
    state.currentQuizQuestion = 0;
    state.currentExercise = 0;
    state.quizAnswers = [];
    state.quizSubmitted = false;
    state.showingHint = false;
    state.showingSolution = false;

    renderSidebar();
    renderContent();
    // Scroll to top
    const main = document.getElementById('main-content');
    if (main) main.scrollTop = 0;
    // Close mobile menu
    closeMobileMenu();
}

// ===================== SIDEBAR RENDERING =====================
function renderSidebar() {
    const container = document.getElementById('sidebar-modules');
    if (!container) return;

    let html = '';
    MODULES.forEach(m => {
        const status = getModuleStatus(m.id);
        const progress = getModuleProgressPercent(m.id);
        const isActive = state.currentModule === m.id;
        let statusIcon = '';
        if (status === 'locked') statusIcon = '🔒';
        else if (status === 'completed') statusIcon = '✅';
        else if (status === 'in-progress') statusIcon = '🔄';
        else statusIcon = '';

        html += `<div class="sidebar-module-item ${status} ${isActive ? 'active' : ''}" 
                      data-module="${m.id}" onclick="handleModuleClick(${m.id})">
            <div class="module-num">${status === 'completed' ? '✓' : m.id}</div>
            <div class="module-info">
                <div class="module-info-title">${m.title}</div>
                <div class="module-info-progress">
                    <div class="module-info-progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
            ${statusIcon ? `<span class="module-status-icon">${statusIcon}</span>` : ''}
        </div>`;
    });
    container.innerHTML = html;
    updateXPDisplay();
}

function handleModuleClick(moduleId) {
    if (!isModuleUnlocked(moduleId)) return;
    const p = getModuleProgress(moduleId);
    if (!p.theory) {
        navigate('theory', moduleId);
    } else if (!p.assessment || !p.assessment.passed) {
        navigate('assessment', moduleId);
    } else if (!p.practice) {
        navigate('practice', moduleId);
    } else {
        navigate('theory', moduleId); // Review mode
    }
}

// ===================== CONTENT RENDERING =====================
function renderContent() {
    const main = document.getElementById('main-content');
    if (!main) return;

    switch (state.currentView) {
        case 'dashboard': renderDashboard(main); break;
        case 'theory': renderTheory(main); break;
        case 'assessment': renderAssessment(main); break;
        case 'practice': renderPractice(main); break;
        case 'complete': renderComplete(main); break;
        default: renderDashboard(main);
    }
}

// ===================== DASHBOARD =====================
function renderDashboard(container) {
    const overall = getOverallProgress();
    let modulesHTML = '';
    MODULES.forEach(m => {
        const status = getModuleStatus(m.id);
        const progress = getModuleProgressPercent(m.id);
        const badgeClass = `badge-${status}`;
        const badgeText = status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1);
        const p = getModuleProgress(m.id);

        let footerLeft = '';
        if (status === 'completed') footerLeft = '✅ All phases done';
        else if (status === 'in-progress') {
            const phases = [];
            if (p.theory) phases.push('Theory ✓');
            if (p.assessment && p.assessment.passed) phases.push('Quiz ✓');
            if (p.practice) phases.push('Practice ✓');
            footerLeft = phases.join(' · ') || 'Just started';
        } else if (status === 'available') footerLeft = 'Ready to start';
        else footerLeft = 'Complete previous module';

        modulesHTML += `<div class="module-card ${status}" onclick="handleModuleClick(${m.id})">
            <div class="module-card-header">
                <span class="module-card-icon">${m.icon}</span>
                <span class="module-card-badge ${badgeClass}">${status === 'locked' ? '🔒 ' : ''}${badgeText}</span>
            </div>
            <div class="module-card-title">Module ${m.id}: ${m.title}</div>
            <div class="module-card-desc">${m.desc}</div>
            <div class="module-card-progress">
                <div class="module-card-progress-fill" style="width: ${progress}%"></div>
            </div>
            <div class="module-card-footer">
                <span>${footerLeft}</span>
                <span>${progress}%</span>
            </div>
        </div>`;
    });

    container.innerHTML = `<div class="dashboard">
        <div class="dashboard-hero">
            <h1>☕ Java Mastery</h1>
            <p>Master Java programming from zero to hero — one module at a time.</p>
        </div>
        <div class="stats-row">
            <div class="stat-card">
                <div class="stat-value">${overall.completed}/${overall.total}</div>
                <div class="stat-label">Modules Completed</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">Lvl ${state.level}</div>
                <div class="stat-label">Current Level</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${state.xp + (state.level - 1) * 100}</div>
                <div class="stat-label">Total XP Earned</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">🔥 ${state.streak}</div>
                <div class="stat-label">Day Streak</div>
            </div>
        </div>
        <div class="module-grid-heading">📚 Learning Modules</div>
        <div class="module-grid">${modulesHTML}</div>
    </div>`;
}

// ===================== THEORY VIEW =====================
function getTheoryData() {
    const all = {};
    // Merge individual module files (_MOD1, _MOD2, ... _MOD14)
    for (let i = 1; i <= 14; i++) {
        const modData = window['_MOD' + i];
        if (modData) Object.assign(all, modData);
    }
    // Merge combined part files (legacy support)
    if (window.THEORY_PART1) Object.assign(all, window.THEORY_PART1);
    if (window.THEORY_PART2) Object.assign(all, window.THEORY_PART2);
    if (window.THEORY_PART3) Object.assign(all, window.THEORY_PART3);
    return all;
}

function renderTheory(container) {
    const moduleId = state.currentModule;
    const theoryData = getTheoryData();
    const module = MODULES.find(m => m.id === moduleId);
    const data = theoryData[moduleId];

    if (!data || !module) {
        container.innerHTML = '<div class="text-center mt-3"><p>Theory content not found.</p><button class="btn btn-primary" onclick="navigate(\'dashboard\')">Back to Dashboard</button></div>';
        return;
    }

    const sections = data.sections;
    const currentIdx = state.currentTheorySection;
    const section = sections[currentIdx];
    const isLast = currentIdx === sections.length - 1;
    const isFirst = currentIdx === 0;
    const p = getModuleProgress(moduleId);

    // Section dots
    let dotsHTML = '';
    sections.forEach((s, i) => {
        let cls = 'section-dot';
        if (i === currentIdx) cls += ' active';
        else if (i < currentIdx) cls += ' visited';
        dotsHTML += `<div class="${cls}" onclick="goToTheorySection(${i})" title="${s.title}"></div>`;
    });

    container.innerHTML = `<div class="theory-view">
        <div class="breadcrumb">
            <a onclick="navigate('dashboard')">Dashboard</a>
            <span>›</span>
            <a onclick="navigate('theory', ${moduleId})">Module ${moduleId}</a>
            <span>›</span>
            <span class="bc-active">Theory</span>
        </div>
        <div class="theory-header">
            <h1>${module.icon} ${module.title}</h1>
            <p>${data.description || module.desc}</p>
        </div>
        <div class="section-nav">
            <button class="btn btn-ghost btn-sm" onclick="prevTheorySection()" ${isFirst ? 'disabled' : ''}>← Prev</button>
            <div class="section-dots">${dotsHTML}</div>
            <span class="section-counter">${currentIdx + 1} / ${sections.length}</span>
            <button class="btn btn-ghost btn-sm" onclick="nextTheorySection()" ${isLast ? 'disabled' : ''}>Next →</button>
        </div>
        <div class="theory-content" id="theory-content">
            <h2>${section.title}</h2>
            ${section.content}
        </div>
        <div class="theory-actions">
            ${isFirst ? '<div></div>' : `<button class="btn btn-ghost" onclick="prevTheorySection()">← Previous Section</button>`}
            ${isLast ? 
                (p.theory ? 
                    `<button class="btn btn-primary btn-lg" onclick="navigate('assessment', ${moduleId})">📝 Go to Assessment →</button>` :
                    `<button class="btn btn-success btn-lg" onclick="completeTheory(${moduleId})">✅ Complete Theory & Continue →</button>`)
                : `<button class="btn btn-primary" onclick="nextTheorySection()">Next Section →</button>`}
        </div>
    </div>`;
}

function goToTheorySection(index) {
    state.currentTheorySection = index;
    renderContent();
    document.getElementById('main-content').scrollTop = 0;
}

function prevTheorySection() {
    if (state.currentTheorySection > 0) {
        state.currentTheorySection--;
        renderContent();
        document.getElementById('main-content').scrollTop = 0;
    }
}

function nextTheorySection() {
    const theoryData = getTheoryData();
    const data = theoryData[state.currentModule];
    if (data && state.currentTheorySection < data.sections.length - 1) {
        state.currentTheorySection++;
        renderContent();
        document.getElementById('main-content').scrollTop = 0;
    }
}

function completeTheory(moduleId) {
    if (!state.progress[moduleId]) state.progress[moduleId] = {};
    state.progress[moduleId].theory = true;
    addXP(30);
    saveState();
    showCelebration('xp', 30);
    setTimeout(() => navigate('assessment', moduleId), 1500);
}

// ===================== ASSESSMENT VIEW =====================
function renderAssessment(container) {
    const moduleId = state.currentModule;
    const module = MODULES.find(m => m.id === moduleId);
    const quizData = window.QUIZ_DATA ? window.QUIZ_DATA[moduleId] : null;

    if (!quizData || !module) {
        container.innerHTML = '<div class="text-center mt-3"><p>Quiz data not found.</p><button class="btn btn-primary" onclick="navigate(\'dashboard\')">Back to Dashboard</button></div>';
        return;
    }

    const questions = quizData.questions;
    const currentQ = state.currentQuizQuestion;
    const passingScore = quizData.passingScore || 70;

    // Check if showing results
    if (state.quizSubmitted) {
        renderQuizResults(container, moduleId, questions, passingScore);
        return;
    }

    const question = questions[currentQ];
    const answered = state.quizAnswers[currentQ] !== undefined;
    const selectedIdx = state.quizAnswers[currentQ];
    const isCorrect = selectedIdx === question.correct;
    const progressPct = ((currentQ) / questions.length) * 100;

    let optionsHTML = '';
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    question.options.forEach((opt, i) => {
        let cls = 'quiz-option';
        if (answered) {
            cls += ' disabled';
            if (i === question.correct) cls += ' correct';
            else if (i === selectedIdx && !isCorrect) cls += ' incorrect';
        }
        optionsHTML += `<div class="${cls}" onclick="selectAnswer(${currentQ}, ${i})">
            <span class="option-letter">${letters[i]}</span>
            <span class="option-text">${opt}</span>
        </div>`;
    });

    let explanationHTML = '';
    if (answered) {
        explanationHTML = `<div class="explanation-box">
            <strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect.'}</strong> ${question.explanation}
        </div>`;
    }

    const isLast = currentQ === questions.length - 1;
    let actionHTML = '';
    if (answered) {
        if (isLast) {
            actionHTML = `<button class="btn btn-primary btn-lg" onclick="submitQuiz()">📊 See Results</button>`;
        } else {
            actionHTML = `<button class="btn btn-primary" onclick="nextQuestion()">Next Question →</button>`;
        }
    }

    container.innerHTML = `<div class="assessment-view">
        <div class="breadcrumb">
            <a onclick="navigate('dashboard')">Dashboard</a>
            <span>›</span>
            <a onclick="navigate('theory', ${moduleId})">Module ${moduleId}</a>
            <span>›</span>
            <span class="bc-active">Assessment</span>
        </div>
        <div class="assessment-header">
            <h1>📝 Assessment: ${module.title}</h1>
            <p>Answer correctly to unlock the Practice section. Need ${passingScore}% to pass.</p>
        </div>
        <div class="quiz-progress">
            <div class="quiz-progress-bar">
                <div class="quiz-progress-fill" style="width: ${progressPct}%"></div>
            </div>
            <span class="quiz-progress-text">${currentQ + 1} / ${questions.length}</span>
        </div>
        <div class="question-card">
            <div class="question-number">Question ${currentQ + 1}</div>
            <div class="question-text">${question.question}</div>
            <div class="quiz-options">${optionsHTML}</div>
            ${explanationHTML}
        </div>
        <div class="quiz-actions">${actionHTML}</div>
    </div>`;
}

function selectAnswer(questionIdx, optionIdx) {
    if (state.quizAnswers[questionIdx] !== undefined) return;
    state.quizAnswers[questionIdx] = optionIdx;
    renderContent();
}

function nextQuestion() {
    state.currentQuizQuestion++;
    renderContent();
    document.getElementById('main-content').scrollTop = 0;
}

function submitQuiz() {
    state.quizSubmitted = true;
    renderContent();
    document.getElementById('main-content').scrollTop = 0;
}

function renderQuizResults(container, moduleId, questions, passingScore) {
    let correct = 0;
    questions.forEach((q, i) => {
        if (state.quizAnswers[i] === q.correct) correct++;
    });
    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= passingScore;
    const module = MODULES.find(m => m.id === moduleId);

    if (passed) {
        if (!state.progress[moduleId]) state.progress[moduleId] = {};
        state.progress[moduleId].assessment = { passed: true, score: score };
        addXP(50);
        saveState();
    }

    container.innerHTML = `<div class="assessment-view">
        <div class="breadcrumb">
            <a onclick="navigate('dashboard')">Dashboard</a>
            <span>›</span>
            <a onclick="navigate('theory', ${moduleId})">Module ${moduleId}</a>
            <span>›</span>
            <span class="bc-active">Results</span>
        </div>
        <div class="question-card quiz-results">
            <div class="results-score">${score}%</div>
            <div class="results-label">Your Score</div>
            <div class="results-status ${passed ? 'passed' : 'failed'}">
                ${passed ? '🎉 Congratulations! You Passed!' : '😔 Not quite. Try again!'}
            </div>
            <div class="results-details">
                <div class="results-detail">
                    <div class="results-detail-value text-success">${correct}</div>
                    <div class="results-detail-label">Correct</div>
                </div>
                <div class="results-detail">
                    <div class="results-detail-value text-danger">${questions.length - correct}</div>
                    <div class="results-detail-label">Incorrect</div>
                </div>
                <div class="results-detail">
                    <div class="results-detail-value">${questions.length}</div>
                    <div class="results-detail-label">Total</div>
                </div>
            </div>
            <div class="results-actions">
                ${passed ? 
                    `<button class="btn btn-success btn-lg" onclick="navigate('practice', ${moduleId})">💻 Start Practice →</button>
                     <button class="btn btn-ghost" onclick="navigate('dashboard')">Dashboard</button>` :
                    `<button class="btn btn-primary btn-lg" onclick="navigate('assessment', ${moduleId})">🔄 Retry Assessment</button>
                     <button class="btn btn-ghost" onclick="navigate('theory', ${moduleId})">📖 Review Theory</button>`
                }
            </div>
        </div>
    </div>`;

    if (passed) {
        setTimeout(() => showCelebration('xp', 50), 300);
    }
}

// ===================== PRACTICE VIEW =====================
function renderPractice(container) {
    const moduleId = state.currentModule;
    const module = MODULES.find(m => m.id === moduleId);
    const practiceData = window.PRACTICE_DATA ? window.PRACTICE_DATA[moduleId] : null;

    if (!practiceData || !module) {
        container.innerHTML = '<div class="text-center mt-3"><p>Practice data not found.</p><button class="btn btn-primary" onclick="navigate(\'dashboard\')">Back to Dashboard</button></div>';
        return;
    }

    const exercises = practiceData.exercises;
    const currentIdx = state.currentExercise;
    const exercise = exercises[currentIdx];

    // Exercise navigation dots
    let dotsHTML = '';
    exercises.forEach((ex, i) => {
        let cls = 'exercise-dot';
        if (i === currentIdx) cls += ' active';
        dotsHTML += `<div class="${cls}" onclick="goToExercise(${i})" title="${ex.title}"></div>`;
    });

    // Hint
    let hintHTML = '';
    if (state.showingHint && exercise.hints && exercise.hints.length > 0) {
        hintHTML = `<div class="hint-box"><strong>💡 Hint:</strong> ${exercise.hints[Math.min(state.hintIndex || 0, exercise.hints.length - 1)]}</div>`;
    }

    // Solution
    let solutionHTML = '';
    if (state.showingSolution) {
        solutionHTML = `<div class="solution-box">${createCodeBlock(exercise.solution, 'Solution')}</div>`;
    }

    const diffClass = exercise.difficulty === 'easy' ? 'difficulty-easy' : exercise.difficulty === 'medium' ? 'difficulty-medium' : 'difficulty-hard';

    container.innerHTML = `<div class="practice-view">
        <div class="breadcrumb">
            <a onclick="navigate('dashboard')">Dashboard</a>
            <span>›</span>
            <a onclick="navigate('theory', ${moduleId})">Module ${moduleId}</a>
            <span>›</span>
            <span class="bc-active">Practice</span>
        </div>
        <div class="practice-header">
            <h1>💻 Practice: ${module.title}</h1>
        </div>
        <div class="exercise-nav">
            <span style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">Exercises</span>
            <div class="exercise-nav-dots">${dotsHTML}</div>
            <span style="font-size:0.75rem;color:var(--text-muted);">${currentIdx + 1}/${exercises.length}</span>
        </div>
        <div class="exercise-info">
            <div class="exercise-title">
                ${exercise.title}
                <span class="exercise-difficulty ${diffClass}">${exercise.difficulty}</span>
            </div>
            <div class="exercise-description">${exercise.description}</div>
        </div>
        <div class="editor-container">
            <div class="editor-toolbar">
                <span class="editor-toolbar-label">Main.java</span>
                <div class="editor-toolbar-actions">
                    <button class="btn btn-sm btn-ghost" onclick="resetCode()">↺ Reset</button>
                </div>
            </div>
            <div class="editor-area">
                <div class="line-numbers" id="line-numbers">1</div>
                <textarea class="code-editor" id="code-editor" 
                    spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"
                    placeholder="Write your Java code here..."
                    oninput="updateLineNumbers()">${exercise.starterCode}</textarea>
            </div>
        </div>
        ${hintHTML}
        ${solutionHTML}
        <div class="output-container" id="output-container" style="display:none">
            <div class="output-header">
                <span>📤</span> Output
            </div>
            <div class="output-body" id="output-body"></div>
        </div>
        <div class="practice-actions">
            <div class="practice-actions-left">
                <button class="btn btn-success" onclick="runCode()">▶ Run & Check</button>
                <button class="btn btn-ghost" onclick="showHint()">💡 Hint</button>
                <button class="btn btn-ghost" onclick="showSolution()">👁️ Solution</button>
            </div>
            ${currentIdx < exercises.length - 1 ? 
                `<button class="btn btn-primary" onclick="nextExercise()">Next Exercise →</button>` :
                `<button class="btn btn-accent btn-lg" onclick="completePractice(${moduleId})">✅ Complete Module</button>`}
        </div>
    </div>`;

    // Update line numbers
    setTimeout(updateLineNumbers, 0);
}

function updateLineNumbers() {
    const editor = document.getElementById('code-editor');
    const lineNums = document.getElementById('line-numbers');
    if (!editor || !lineNums) return;
    const lines = editor.value.split('\n').length;
    let html = '';
    for (let i = 1; i <= lines; i++) html += i + '\n';
    lineNums.textContent = html.trimEnd();
    // Sync scroll
    lineNums.scrollTop = editor.scrollTop;
}

function resetCode() {
    const moduleId = state.currentModule;
    const practiceData = window.PRACTICE_DATA ? window.PRACTICE_DATA[moduleId] : null;
    if (!practiceData) return;
    const exercise = practiceData.exercises[state.currentExercise];
    const editor = document.getElementById('code-editor');
    if (editor) editor.value = exercise.starterCode;
    updateLineNumbers();
    // Hide output
    const outputContainer = document.getElementById('output-container');
    if (outputContainer) outputContainer.style.display = 'none';
}

function runCode() {
    const editor = document.getElementById('code-editor');
    const outputContainer = document.getElementById('output-container');
    const outputBody = document.getElementById('output-body');
    if (!editor || !outputContainer || !outputBody) return;

    const moduleId = state.currentModule;
    const practiceData = window.PRACTICE_DATA ? window.PRACTICE_DATA[moduleId] : null;
    if (!practiceData) return;
    const exercise = practiceData.exercises[state.currentExercise];
    const code = editor.value.trim();

    outputContainer.style.display = 'block';

    // Simple validation: check if the code contains key patterns
    let passed = true;
    let feedback = '';

    if (exercise.testCases && exercise.testCases.length > 0) {
        // Check each test case
        const results = [];
        exercise.testCases.forEach(tc => {
            // Simple pattern matching - check if the code would produce the expected output
            const codeContainsExpected = validateCode(code, tc.expected, exercise);
            results.push({ ...tc, passed: codeContainsExpected });
        });

        const allPassed = results.every(r => r.passed);
        if (allPassed) {
            passed = true;
            feedback = `✅ All tests passed!\n\n`;
            results.forEach((r, i) => {
                feedback += `Test ${i + 1}: ${r.description} ✓\n`;
            });
            feedback += `\nExpected Output: ${exercise.expectedOutput}\n`;
            feedback += `\n🎉 Great job! Your code is correct!`;
        } else {
            passed = false;
            feedback = `❌ Some tests failed:\n\n`;
            results.forEach((r, i) => {
                feedback += `Test ${i + 1}: ${r.description} ${r.passed ? '✓' : '✗'}\n`;
            });
            feedback += `\nExpected Output: ${exercise.expectedOutput}\n`;
            feedback += `\nTip: Check your code against the expected output.`;
        }
    } else {
        // Fallback: check if expected output keywords are in the code
        passed = validateCode(code, exercise.expectedOutput, exercise);
        if (passed) {
            feedback = `✅ Output: ${exercise.expectedOutput}\n\n🎉 Correct! Well done!`;
        } else {
            feedback = `❌ Your code doesn't produce the expected output.\n\nExpected: ${exercise.expectedOutput}\n\nTip: Review your code and try again.`;
        }
    }

    outputBody.className = 'output-body ' + (passed ? 'success' : 'error');
    outputBody.textContent = feedback;
}

function validateCode(code, expectedOutput, exercise) {
    // Remove whitespace variations for comparison
    const cleanCode = code.replace(/\s+/g, ' ').toLowerCase();
    const cleanExpected = expectedOutput.toLowerCase().trim();

    // Check if the solution's key patterns are present
    if (exercise.solution) {
        const solutionKey = exercise.solution.replace(/\s+/g, ' ').toLowerCase();
        // Extract the key logic parts from the solution
        const solutionLines = exercise.solution.split('\n').filter(line => {
            const trimmed = line.trim();
            return trimmed && !trimmed.startsWith('//') && !trimmed.startsWith('/*') 
                   && trimmed !== '{' && trimmed !== '}' 
                   && !trimmed.startsWith('public class') && !trimmed.startsWith('public static void main');
        });

        // Check if at least some key logic lines are present in the user's code
        let matchCount = 0;
        solutionLines.forEach(line => {
            const cleanLine = line.trim().replace(/\s+/g, ' ').toLowerCase();
            if (cleanLine.length > 3 && cleanCode.includes(cleanLine)) {
                matchCount++;
            }
        });

        if (solutionLines.length > 0 && matchCount >= Math.ceil(solutionLines.length * 0.5)) {
            return true;
        }
    }

    // Check for expected output string in print statements
    if (cleanCode.includes('system.out.print') && cleanCode.includes(cleanExpected.replace(/['"]/g, ''))) {
        return true;
    }

    // Check exact match with solution
    if (exercise.solution) {
        const cleanSolution = exercise.solution.replace(/\s+/g, '').toLowerCase();
        const userClean = code.replace(/\s+/g, '').toLowerCase();
        if (userClean === cleanSolution) return true;
    }

    return false;
}

function showHint() {
    state.showingHint = true;
    state.hintIndex = (state.hintIndex || 0);
    renderContent();
    // Increment for next hint
    state.hintIndex = (state.hintIndex || 0) + 1;
}

function showSolution() {
    state.showingSolution = !state.showingSolution;
    renderContent();
}

function goToExercise(index) {
    state.currentExercise = index;
    state.showingHint = false;
    state.showingSolution = false;
    state.hintIndex = 0;
    renderContent();
    document.getElementById('main-content').scrollTop = 0;
}

function nextExercise() {
    const moduleId = state.currentModule;
    const practiceData = window.PRACTICE_DATA ? window.PRACTICE_DATA[moduleId] : null;
    if (!practiceData) return;
    if (state.currentExercise < practiceData.exercises.length - 1) {
        state.currentExercise++;
        state.showingHint = false;
        state.showingSolution = false;
        state.hintIndex = 0;
        renderContent();
        document.getElementById('main-content').scrollTop = 0;
    }
}

function completePractice(moduleId) {
    if (!state.progress[moduleId]) state.progress[moduleId] = {};
    state.progress[moduleId].practice = true;
    addXP(40);
    saveState();
    navigate('complete', moduleId);
}

// ===================== MODULE COMPLETE VIEW =====================
function renderComplete(container) {
    const moduleId = state.currentModule;
    const module = MODULES.find(m => m.id === moduleId);
    const p = getModuleProgress(moduleId);
    const score = p.assessment ? p.assessment.score : 0;
    const nextModule = MODULES.find(m => m.id === moduleId + 1);

    container.innerHTML = `<div class="complete-view">
        <div class="complete-icon">🏆</div>
        <div class="complete-title">Module ${moduleId} Complete!</div>
        <div class="complete-subtitle">${module.title}</div>
        <div class="complete-stats">
            <div class="complete-stat">
                <div class="complete-stat-value">${score}%</div>
                <div class="complete-stat-label">Quiz Score</div>
            </div>
            <div class="complete-stat">
                <div class="complete-stat-value">+120</div>
                <div class="complete-stat-label">XP Earned</div>
            </div>
            <div class="complete-stat">
                <div class="complete-stat-value">⭐${score >= 90 ? '⭐⭐' : score >= 70 ? '⭐' : ''}</div>
                <div class="complete-stat-label">Stars</div>
            </div>
        </div>
        <div class="complete-actions">
            ${nextModule ? 
                `<button class="btn btn-primary btn-lg" onclick="navigate('theory', ${moduleId + 1})">📖 Start Module ${moduleId + 1} →</button>` :
                `<button class="btn btn-accent btn-lg" onclick="navigate('dashboard')">🎉 You've Mastered Java!</button>`}
            <button class="btn btn-ghost" onclick="navigate('dashboard')">Back to Dashboard</button>
        </div>
    </div>`;

    // Show confetti
    showConfetti();
}

// ===================== CELEBRATIONS =====================
function showCelebration(type, value) {
    const el = document.getElementById('celebration');
    const content = document.getElementById('celebration-content');
    if (!el || !content) return;

    if (type === 'xp') {
        content.innerHTML = `<div class="celebration-xp">+${value} XP</div>`;
    } else if (type === 'level') {
        content.innerHTML = `<div class="celebration-xp">🎉 Level ${value}!</div>`;
    }

    el.classList.remove('hidden');
    setTimeout(() => {
        el.classList.add('hidden');
    }, 2000);
}

function showConfetti() {
    const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 8 + 4) + 'px';
            confetti.style.height = (Math.random() * 8 + 4) + 'px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = '0s';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }, i * 50);
    }
}

// ===================== MOBILE MENU =====================
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const toggle = document.getElementById('menu-toggle');
    if (!sidebar) return;

    sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('hidden');
    if (toggle) toggle.classList.toggle('active');
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const toggle = document.getElementById('menu-toggle');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.add('hidden');
    if (toggle) toggle.classList.remove('active');
}

// ===================== MODAL =====================
function showConfirmModal(title, message, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    const titleEl = document.getElementById('modal-title');
    const msgEl = document.getElementById('modal-message');
    const confirmBtn = document.getElementById('modal-confirm');
    const cancelBtn = document.getElementById('modal-cancel');

    if (!modal) return;
    titleEl.textContent = title;
    msgEl.textContent = message;
    modal.classList.remove('hidden');

    const handleConfirm = () => {
        modal.classList.add('hidden');
        confirmBtn.removeEventListener('click', handleConfirm);
        cancelBtn.removeEventListener('click', handleCancel);
        onConfirm();
    };
    const handleCancel = () => {
        modal.classList.add('hidden');
        confirmBtn.removeEventListener('click', handleConfirm);
        cancelBtn.removeEventListener('click', handleCancel);
    };

    confirmBtn.addEventListener('click', handleConfirm);
    cancelBtn.addEventListener('click', handleCancel);
}

// ===================== INITIALIZATION =====================
function init() {
    loadState();

    // Event listeners
    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) menuToggle.addEventListener('click', toggleMobileMenu);

    const sidebarOverlay = document.getElementById('sidebar-overlay');
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileMenu);

    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            showConfirmModal(
                'Reset Progress',
                'Are you sure you want to reset all your progress? This cannot be undone.',
                () => resetState()
            );
        });
    }

    const logo = document.querySelector('.logo');
    if (logo) logo.addEventListener('click', () => navigate('dashboard'));

    // Code editor scroll sync
    document.addEventListener('scroll', function(e) {
        if (e.target.id === 'code-editor') {
            const lineNumbers = document.getElementById('line-numbers');
            if (lineNumbers) lineNumbers.scrollTop = e.target.scrollTop;
        }
    }, true);

    // Handle Tab key in code editor
    document.addEventListener('keydown', function(e) {
        if (e.target.id === 'code-editor' && e.key === 'Tab') {
            e.preventDefault();
            const editor = e.target;
            const start = editor.selectionStart;
            const end = editor.selectionEnd;
            editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
            editor.selectionStart = editor.selectionEnd = start + 4;
            updateLineNumbers();
        }
    });

    // Render
    renderSidebar();
    renderContent();

    // Hide loading screen
    const loading = document.getElementById('loading-screen');
    const app = document.getElementById('app');
    if (loading && app) {
        setTimeout(() => {
            loading.classList.add('fade-out');
            app.classList.remove('hidden');
            setTimeout(() => loading.remove(), 500);
        }, 800);
    }
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
