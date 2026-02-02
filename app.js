// App State
const appState = {
    currentPage: 'home',
    currentLesson: null,
    progress: {
        completedLessons: [],
        quizScores: {},
        exercisesCompleted: [],
        totalQuizzes: 0,
        totalCorrect: 0
    }
};

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('jsLearnProgress');
    if (saved) {
        appState.progress = { ...appState.progress, ...JSON.parse(saved) };
    }
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('jsLearnProgress', JSON.stringify(appState.progress));
}

// Initialize
loadProgress();

// Lessons Data
const lessons = [
    {
        id: 1,
        title: 'Variables (let, const)',
        description: 'Learn how to store and use data with variables',
        content: `
            <div class="lesson-section">
                <h3>What are Variables?</h3>
                <p>Variables are containers that store data values. Think of them as labeled boxes where you can put things and retrieve them later.</p>
                <p>In JavaScript, we use <code>let</code> and <code>const</code> to declare variables:</p>
                <div class="code-example">
                    <code>let name = "JavaScript";<br>
const pi = 3.14;</code>
                </div>
                <p><strong>let</strong> - Used for variables that can change</p>
                <p><strong>const</strong> - Used for variables that won't change (constant)</p>
                <button class="btn btn-primary try-it-btn" onclick="openEditor('let name = \"Your Name\";\\nconsole.log(name);\\n\\nlet age = 25;\\nconsole.log(\"Age:\", age);\\n\\nconst greeting = \"Hello!\";\\nconsole.log(greeting);')">Try It!</button>
            </div>
            <div class="lesson-section">
                <h3>Examples</h3>
                <div class="code-example">
                    <code>// Using let (can be changed)<br>
let count = 0;<br>
count = 10; // This is allowed<br>
console.log(count); // Output: 10<br><br>
// Using const (cannot be changed)<br>
const maxUsers = 100;<br>
// maxUsers = 200; // This would cause an error!</code>
                </div>
            </div>
        `,
        exercise: {
            task: 'Create a variable called "message" with the value "Hello, World!" and log it to the console.',
            solution: 'let message = "Hello, World!";\\nconsole.log(message);',
            test: (code) => {
                try {
                    const result = executeCode(code);
                    return result.includes('Hello, World!');
                } catch (e) {
                    return false;
                }
            }
        },
        quiz: [
            {
                question: 'Which keyword is used for variables that can change?',
                options: ['let', 'const', 'var', 'both let and const'],
                correct: 0
            },
            {
                question: 'What happens if you try to change a const variable?',
                options: ['It changes successfully', 'An error occurs', 'Nothing happens', 'It becomes undefined'],
                correct: 1
            },
            {
                question: 'What is the correct way to declare a constant variable?',
                options: ['let PI = 3.14', 'const PI = 3.14', 'var PI = 3.14', 'PI = 3.14'],
                correct: 1
            }
        ]
    },
    {
        id: 2,
        title: 'Data Types',
        description: 'Understand different types of data in JavaScript',
        content: `
            <div class="lesson-section">
                <h3>JavaScript Data Types</h3>
                <p>JavaScript has several data types. The most common ones are:</p>
                <ul style="margin-left: 2rem; margin-top: 1rem; line-height: 2;">
                    <li><strong>String</strong> - Text data (e.g., "Hello")</li>
                    <li><strong>Number</strong> - Numeric data (e.g., 42, 3.14)</li>
                    <li><strong>Boolean</strong> - True or false</li>
                    <li><strong>Undefined</strong> - Variable declared but not assigned</li>
                    <li><strong>Null</strong> - Intentionally empty value</li>
                </ul>
                <div class="code-example">
                    <code>let text = "Hello"; // String<br>
let number = 42; // Number<br>
let isActive = true; // Boolean<br>
let nothing = null; // Null<br>
let notDefined; // Undefined</code>
                </div>
                <button class="btn btn-primary try-it-btn" onclick="openEditor('let name = \"JavaScript\";\\nlet age = 25;\\nlet isStudent = true;\\n\\nconsole.log(\"Name:\", name, \"Type:\", typeof name);\\nconsole.log(\"Age:\", age, \"Type:\", typeof age);\\nconsole.log(\"Is Student:\", isStudent, \"Type:\", typeof isStudent);')">Try It!</button>
            </div>
            <div class="lesson-section">
                <h3>Type Checking</h3>
                <p>You can check the type of a variable using <code>typeof</code>:</p>
                <div class="code-example">
                    <code>console.log(typeof "Hello"); // "string"<br>
console.log(typeof 42); // "number"<br>
console.log(typeof true); // "boolean"</code>
                </div>
            </div>
        `,
        exercise: {
            task: 'Create three variables: a string "JavaScript", a number 100, and a boolean true. Log each with its type.',
            solution: 'let str = "JavaScript";\\nlet num = 100;\\nlet bool = true;\\n\\nconsole.log(str, typeof str);\\nconsole.log(num, typeof num);\\nconsole.log(bool, typeof bool);',
            test: (code) => {
                try {
                    const result = executeCode(code);
                    return result.includes('string') && result.includes('number') && result.includes('boolean');
                } catch (e) {
                    return false;
                }
            }
        },
        quiz: [
            {
                question: 'What data type is "Hello World"?',
                options: ['Number', 'String', 'Boolean', 'Undefined'],
                correct: 1
            },
            {
                question: 'What does typeof return for the number 42?',
                options: ['"number"', '"string"', '"boolean"', '42'],
                correct: 0
            },
            {
                question: 'Which is a boolean value?',
                options: ['"true"', 'true', '1', '"1"'],
                correct: 1
            }
        ]
    },
    {
        id: 3,
        title: 'Conditions (if/else)',
        description: 'Make decisions in your code with conditional statements',
        content: `
            <div class="lesson-section">
                <h3>If/Else Statements</h3>
                <p>Conditional statements allow your code to make decisions. They execute different code based on whether a condition is true or false.</p>
                <div class="code-example">
                    <code>let age = 18;<br><br>
if (age >= 18) {<br>
&nbsp;&nbsp;console.log("You are an adult");<br>
} else {<br>
&nbsp;&nbsp;console.log("You are a minor");<br>
}</code>
                </div>
                <button class="btn btn-primary try-it-btn" onclick="openEditor('let temperature = 25;\\n\\nif (temperature > 30) {\\n  console.log(\"It\\'s hot!\");\\n} else if (temperature > 20) {\\n  console.log(\"It\\'s warm\");\\n} else {\\n  console.log(\"It\\'s cool\");\\n}')">Try It!</button>
            </div>
            <div class="lesson-section">
                <h3>Comparison Operators</h3>
                <p>Use these operators to compare values:</p>
                <ul style="margin-left: 2rem; margin-top: 1rem; line-height: 2;">
                    <li><code>==</code> - Equal to (loose)</li>
                    <li><code>===</code> - Equal to (strict)</li>
                    <li><code>!=</code> - Not equal</li>
                    <li><code>&gt;</code> - Greater than</li>
                    <li><code>&lt;</code> - Less than</li>
                    <li><code>&gt;=</code> - Greater than or equal</li>
                    <li><code>&lt;=</code> - Less than or equal</li>
                </ul>
            </div>
        `,
        exercise: {
            task: 'Write code that checks if a number is positive, negative, or zero, and logs the result.',
            solution: 'let number = 5;\\n\\nif (number > 0) {\\n  console.log("Positive");\\n} else if (number < 0) {\\n  console.log("Negative");\\n} else {\\n  console.log("Zero");\\n}',
            test: (code) => {
                try {
                    const result = executeCode(code);
                    return result.includes('Positive') || result.includes('Negative') || result.includes('Zero');
                } catch (e) {
                    return false;
                }
            }
        },
        quiz: [
            {
                question: 'What does the === operator check?',
                options: ['Only value', 'Value and type', 'Only type', 'Nothing'],
                correct: 1
            },
            {
                question: 'How many else if statements can you have?',
                options: ['Only one', 'Two', 'As many as needed', 'None'],
                correct: 2
            },
            {
                question: 'What will this code output? if (5 > 3) { console.log("Yes"); }',
                options: ['Nothing', '"Yes"', 'true', '5'],
                correct: 1
            }
        ]
    },
    {
        id: 4,
        title: 'Loops (for, while)',
        description: 'Repeat actions efficiently with loops',
        content: `
            <div class="lesson-section">
                <h3>For Loops</h3>
                <p>For loops repeat code a specific number of times. They're perfect when you know how many times to repeat.</p>
                <div class="code-example">
                    <code>for (let i = 0; i < 5; i++) {<br>
&nbsp;&nbsp;console.log("Count:", i);<br>
}<br>
// Output: Count: 0, Count: 1, Count: 2, Count: 3, Count: 4</code>
                </div>
                <p>The for loop has three parts:</p>
                <ul style="margin-left: 2rem; margin-top: 1rem; line-height: 2;">
                    <li><strong>Initialization:</strong> <code>let i = 0</code> - Start value</li>
                    <li><strong>Condition:</strong> <code>i < 5</code> - Keep looping while true</li>
                    <li><strong>Increment:</strong> <code>i++</code> - Increase i by 1 each time</li>
                </ul>
                <button class="btn btn-primary try-it-btn" onclick="openEditor('for (let i = 1; i <= 5; i++) {\\n  console.log(\"Number:\", i);\\n}\\n\\n// Sum numbers from 1 to 5\\nlet sum = 0;\\nfor (let i = 1; i <= 5; i++) {\\n  sum += i;\\n}\\nconsole.log(\"Sum:\", sum);')">Try It!</button>
            </div>
            <div class="lesson-section">
                <h3>While Loops</h3>
                <p>While loops repeat code as long as a condition is true. Use them when you don't know how many times to repeat.</p>
                <div class="code-example">
                    <code>let count = 0;<br>
while (count < 5) {<br>
&nbsp;&nbsp;console.log("Count:", count);<br>
&nbsp;&nbsp;count++;<br>
}</code>
                </div>
                <p><strong>Warning:</strong> Make sure your condition eventually becomes false, or you'll create an infinite loop!</p>
            </div>
        `,
        exercise: {
            task: 'Use a for loop to print numbers from 1 to 10.',
            solution: 'for (let i = 1; i <= 10; i++) {\\n  console.log(i);\\n}',
            test: (code) => {
                try {
                    const result = executeCode(code);
                    return result.includes('1') && result.includes('10') && (result.match(/\\d+/g) || []).length >= 10;
                } catch (e) {
                    return false;
                }
            }
        },
        quiz: [
            {
                question: 'What does i++ do?',
                options: ['Adds 2 to i', 'Increases i by 1', 'Decreases i by 1', 'Multiplies i by 2'],
                correct: 1
            },
            {
                question: 'How many times will this loop run? for (let i = 0; i < 3; i++)',
                options: ['2 times', '3 times', '4 times', 'Infinite'],
                correct: 1
            },
            {
                question: 'What is the main difference between for and while loops?',
                options: ['No difference', 'For loops are faster', 'For loops are for known iterations', 'While loops are always infinite'],
                correct: 2
            }
        ]
    },
    {
        id: 5,
        title: 'Functions',
        description: 'Create reusable blocks of code with functions',
        content: `
            <div class="lesson-section">
                <h3>What are Functions?</h3>
                <p>Functions are reusable blocks of code that perform a specific task. They help you avoid repeating code and make your programs more organized.</p>
                <div class="code-example">
                    <code>function greet(name) {<br>
&nbsp;&nbsp;return "Hello, " + name + "!";<br>
}<br><br>
let message = greet("JavaScript");<br>
console.log(message); // Output: Hello, JavaScript!</code>
                </div>
                <button class="btn btn-primary try-it-btn" onclick="openEditor('function add(a, b) {\\n  return a + b;\\n}\\n\\nlet result = add(5, 3);\\nconsole.log(\"Sum:\", result);\\n\\nfunction multiply(x, y) {\\n  return x * y;\\n}\\n\\nconsole.log(\"Product:\", multiply(4, 7));')">Try It!</button>
            </div>
            <div class="lesson-section">
                <h3>Function Parts</h3>
                <ul style="margin-left: 2rem; margin-top: 1rem; line-height: 2;">
                    <li><strong>function</strong> - Keyword to declare a function</li>
                    <li><strong>functionName</strong> - Name of your function</li>
                    <li><strong>(parameters)</strong> - Input values (optional)</li>
                    <li><strong>{ }</strong> - Function body with code</li>
                    <li><strong>return</strong> - Output value (optional)</li>
                </ul>
                <div class="code-example">
                    <code>// Function without parameters<br>
function sayHello() {<br>
&nbsp;&nbsp;console.log("Hello!");<br>
}<br><br>
// Function with parameters<br>
function calculateArea(width, height) {<br>
&nbsp;&nbsp;return width * height;<br>
}</code>
                </div>
            </div>
        `,
        exercise: {
            task: 'Create a function called "square" that takes a number and returns its square (number * number). Then call it with 5.',
            solution: 'function square(num) {\\n  return num * num;\\n}\\n\\nlet result = square(5);\\nconsole.log(result);',
            test: (code) => {
                try {
                    const result = executeCode(code);
                    return result.includes('25');
                } catch (e) {
                    return false;
                }
            }
        },
        quiz: [
            {
                question: 'What keyword is used to return a value from a function?',
                options: ['return', 'output', 'give', 'send'],
                correct: 0
            },
            {
                question: 'What are the values passed to a function called?',
                options: ['Returns', 'Parameters', 'Variables', 'Constants'],
                correct: 1
            },
            {
                question: 'Can a function have multiple parameters?',
                options: ['No', 'Yes, separated by commas', 'Yes, separated by semicolons', 'Only two'],
                correct: 1
            }
        ]
    },
    {
        id: 6,
        title: 'Arrays & Objects',
        description: 'Work with collections of data',
        content: `
            <div class="lesson-section">
                <h3>Arrays</h3>
                <p>Arrays store multiple values in a single variable. They use square brackets [ ] and items are separated by commas.</p>
                <div class="code-example">
                    <code>let fruits = ["Apple", "Banana", "Orange"];<br>
console.log(fruits[0]); // Output: Apple<br>
console.log(fruits.length); // Output: 3</code>
                </div>
                <p>Array indices start at 0, so the first item is at index 0.</p>
                <button class="btn btn-primary try-it-btn" onclick="openEditor('let numbers = [1, 2, 3, 4, 5];\\nconsole.log(\"First:\", numbers[0]);\\nconsole.log(\"Last:\", numbers[numbers.length - 1]);\\n\\n// Add item\\nnumbers.push(6);\\nconsole.log(\"After push:\", numbers);\\n\\n// Loop through array\\nfor (let i = 0; i < numbers.length; i++) {\\n  console.log(numbers[i]);\\n}')">Try It!</button>
            </div>
            <div class="lesson-section">
                <h3>Objects</h3>
                <p>Objects store data as key-value pairs. They use curly braces { } and are perfect for representing real-world things.</p>
                <div class="code-example">
                    <code>let person = {<br>
&nbsp;&nbsp;name: "John",<br>
&nbsp;&nbsp;age: 30,<br>
&nbsp;&nbsp;city: "New York"<br>
};<br><br>
console.log(person.name); // Output: John<br>
console.log(person.age); // Output: 30</code>
                </div>
                <p>You access object properties using dot notation (object.property) or bracket notation (object["property"]).</p>
            </div>
        `,
        exercise: {
            task: 'Create an array with 3 numbers and log each number. Then create an object with name and age properties.',
            solution: 'let numbers = [10, 20, 30];\\nfor (let i = 0; i < numbers.length; i++) {\\n  console.log(numbers[i]);\\n}\\n\\nlet person = {\\n  name: \"John\",\\n  age: 25\\n};\\nconsole.log(person.name, person.age);',
            test: (code) => {
                try {
                    const result = executeCode(code);
                    return result.includes('10') && result.includes('20') && result.includes('30');
                } catch (e) {
                    return false;
                }
            }
        },
        quiz: [
            {
                question: 'What index does the first item in an array have?',
                options: ['1', '0', '-1', 'first'],
                correct: 1
            },
            {
                question: 'How do you access a property in an object?',
                options: ['object[property]', 'object.property', 'Both of the above', 'object->property'],
                correct: 2
            },
            {
                question: 'What method adds an item to the end of an array?',
                options: ['add()', 'push()', 'append()', 'insert()'],
                correct: 1
            }
        ]
    }
];

// Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    const targetLink = document.querySelector(`[data-page="${pageId}"]`);
    if (targetLink) {
        targetLink.classList.add('active');
    }
    
    appState.currentPage = pageId;
    
    if (pageId === 'lessons') {
        renderLessons();
    } else if (pageId === 'progress') {
        renderProgress();
    }
}

// Render Lessons Grid
function renderLessons() {
    const grid = document.getElementById('lessonsGrid');
    grid.innerHTML = lessons.map(lesson => `
        <div class="lesson-card ${appState.progress.completedLessons.includes(lesson.id) ? 'completed' : ''}" 
             onclick="openLesson(${lesson.id})">
            <div class="lesson-number">Lesson ${lesson.id}</div>
            <h3>${lesson.title}</h3>
            <p>${lesson.description}</p>
        </div>
    `).join('');
}

// Open Lesson Detail
function openLesson(lessonId) {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    appState.currentLesson = lesson;
    
    const content = document.getElementById('lessonContent');
    content.innerHTML = `
        <h2 class="page-title">${lesson.title}</h2>
        ${lesson.content}
        <div class="exercise">
            <h4>Practice Exercise</h4>
            <p>${lesson.exercise.task}</p>
            <button class="btn btn-primary" onclick="openExercise(${lesson.id})">Try Exercise</button>
            <div class="exercise-feedback" id="exerciseFeedback${lesson.id}"></div>
        </div>
        <div class="exercise">
            <h4>Quiz</h4>
            <p>Test your understanding with this quiz!</p>
            <button class="btn btn-primary" onclick="openQuiz(${lesson.id})">Start Quiz</button>
        </div>
    `;
    
    showPage('lesson-detail');
}

// Code Editor
let currentExercise = null;

function openEditor(initialCode = '') {
    const modal = document.getElementById('codeEditorModal');
    const editor = document.getElementById('codeEditor');
    const title = document.getElementById('editorTitle');
    
    title.textContent = 'Code Editor';
    editor.value = initialCode;
    document.getElementById('codeOutput').textContent = '';
    currentExercise = null;
    
    modal.classList.add('active');
}

function openExercise(lessonId) {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    currentExercise = lesson.exercise;
    const modal = document.getElementById('codeEditorModal');
    const editor = document.getElementById('codeEditor');
    const title = document.getElementById('editorTitle');
    
    title.textContent = `Exercise: ${lesson.title}`;
    editor.value = '';
    document.getElementById('codeOutput').textContent = '';
    
    modal.classList.add('active');
}

function closeEditor() {
    document.getElementById('codeEditorModal').classList.remove('active');
    currentExercise = null;
}

function runCode() {
    const code = document.getElementById('codeEditor').value;
    const output = document.getElementById('codeOutput');
    
    if (!code.trim()) {
        output.textContent = 'Please write some code first!';
        output.className = 'output error';
        return;
    }
    
    try {
        const result = executeCode(code);
        output.textContent = result || '(No output)';
        output.className = 'output success';
        
        // Check exercise if active
        if (currentExercise) {
            checkExercise(code, currentExercise);
        }
    } catch (error) {
        output.textContent = `Error: ${error.message}`;
        output.className = 'output error';
    }
}

function executeCode(code) {
    const logs = [];
    const originalLog = console.log;
    console.log = (...args) => {
        logs.push(args.map(arg => {
            if (typeof arg === 'object') {
                try {
                    return JSON.stringify(arg);
                } catch (e) {
                    return String(arg);
                }
            }
            return String(arg);
        }).join(' '));
    };
    
    try {
        eval(code);
    } finally {
        console.log = originalLog;
    }
    
    return logs.join('\\n');
}

function checkExercise(code, exercise) {
    const lesson = lessons.find(l => l.exercise === exercise);
    const feedback = document.getElementById(`exerciseFeedback${lesson.id}`);
    
    if (exercise.test(code)) {
        feedback.textContent = '✓ Correct! Well done!';
        feedback.className = 'exercise-feedback show correct';
        
        if (!appState.progress.exercisesCompleted.includes(lesson.id)) {
            appState.progress.exercisesCompleted.push(lesson.id);
            saveProgress();
        }
    } else {
        feedback.textContent = 'Not quite right. Try again! Hint: Make sure your code matches the requirements.';
        feedback.className = 'exercise-feedback show incorrect';
    }
}

function resetCode() {
    if (currentExercise) {
        document.getElementById('codeEditor').value = '';
    } else {
        document.getElementById('codeEditor').value = '';
    }
    document.getElementById('codeOutput').textContent = '';
}

// Quiz System
function openQuiz(lessonId) {
    const lesson = lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const modal = document.getElementById('quizModal');
    const content = document.getElementById('quizContent');
    const title = document.getElementById('quizTitle');
    
    title.textContent = `Quiz: ${lesson.title}`;
    
    let currentQuestion = 0;
    let userAnswers = [];
    
    function renderQuestion() {
        if (currentQuestion >= lesson.quiz.length) {
            showQuizResult(lesson, userAnswers);
            return;
        }
        
        const question = lesson.quiz[currentQuestion];
        content.innerHTML = `
            <div class="quiz-question">
                <h4>Question ${currentQuestion + 1} of ${lesson.quiz.length}</h4>
                <p>${question.question}</p>
                <ul class="quiz-options">
                    ${question.options.map((option, index) => `
                        <li class="quiz-option" onclick="selectOption(${index})">${option}</li>
                    `).join('')}
                </ul>
            </div>
            <div class="quiz-actions">
                <button class="btn btn-secondary" onclick="previousQuestion()" ${currentQuestion === 0 ? 'disabled' : ''}>Previous</button>
                <button class="btn btn-primary" id="nextQuizBtn" onclick="nextQuestion()" disabled>Next</button>
            </div>
            <div class="quiz-result" id="quizResult"></div>
        `;
        
        window.selectOption = (index) => {
            document.querySelectorAll('.quiz-option').forEach((opt, i) => {
                opt.classList.remove('selected');
                if (i === index) {
                    opt.classList.add('selected');
                }
            });
            userAnswers[currentQuestion] = index;
            document.getElementById('nextQuizBtn').disabled = false;
        };
        
        window.nextQuestion = () => {
            if (userAnswers[currentQuestion] !== undefined) {
                currentQuestion++;
                renderQuestion();
            }
        };
        
        window.previousQuestion = () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                renderQuestion();
            }
        };
        
        // Restore previous answer if exists
        if (userAnswers[currentQuestion] !== undefined) {
            document.querySelectorAll('.quiz-option')[userAnswers[currentQuestion]].classList.add('selected');
            document.getElementById('nextQuizBtn').disabled = false;
        }
    }
    
    renderQuestion();
    modal.classList.add('active');
}

function showQuizResult(lesson, userAnswers) {
    const content = document.getElementById('quizContent');
    let correct = 0;
    
    lesson.quiz.forEach((q, i) => {
        if (userAnswers[i] === q.correct) {
            correct++;
        }
    });
    
    const score = Math.round((correct / lesson.quiz.length) * 100);
    
    // Update progress
    appState.progress.quizScores[lesson.id] = score;
    appState.progress.totalQuizzes += lesson.quiz.length;
    appState.progress.totalCorrect += correct;
    saveProgress();
    
    content.innerHTML = `
        <div class="quiz-result ${score >= 70 ? 'success' : ''} show">
            <h3>Quiz Complete!</h3>
            <p>You got ${correct} out of ${lesson.quiz.length} questions correct.</p>
            <p style="font-size: 2rem; font-weight: bold; color: var(--primary-color);">Score: ${score}%</p>
            ${score >= 70 ? '<p>Great job! 🎉</p>' : '<p>Keep practicing! You can try again.</p>'}
            <button class="btn btn-primary" onclick="closeQuiz()">Close</button>
        </div>
    `;
}

function closeQuiz() {
    document.getElementById('quizModal').classList.remove('active');
    // Mark lesson as completed if quiz passed
    const lesson = appState.currentLesson;
    if (lesson && appState.progress.quizScores[lesson.id] >= 70) {
        if (!appState.progress.completedLessons.includes(lesson.id)) {
            appState.progress.completedLessons.push(lesson.id);
            saveProgress();
        }
    }
}

// Progress Tracking
function renderProgress() {
    const totalLessons = lessons.length;
    const completed = appState.progress.completedLessons.length;
    const progressPercent = Math.round((completed / totalLessons) * 100);
    
    document.getElementById('completedLessons').textContent = completed;
    document.getElementById('progressFill').style.width = progressPercent + '%';
    document.getElementById('progressText').textContent = progressPercent + '% Complete';
    
    const totalQuizScore = appState.progress.totalQuizzes > 0 
        ? Math.round((appState.progress.totalCorrect / appState.progress.totalQuizzes) * 100)
        : 0;
    document.getElementById('quizScore').textContent = totalQuizScore + '%';
    
    document.getElementById('exercisesCompleted').textContent = appState.progress.exercisesCompleted.length;
    
    // Render lesson progress
    const progressContainer = document.getElementById('lessonsProgress');
    progressContainer.innerHTML = lessons.map(lesson => {
        const isCompleted = appState.progress.completedLessons.includes(lesson.id);
        const quizScore = appState.progress.quizScores[lesson.id] || 0;
        const exerciseDone = appState.progress.exercisesCompleted.includes(lesson.id);
        
        return `
            <div class="lesson-progress-item ${isCompleted ? 'completed' : ''}">
                <div>
                    <strong>${lesson.title}</strong>
                    <div style="font-size: 0.9rem; color: var(--text-light); margin-top: 0.25rem;">
                        Quiz: ${quizScore}% | Exercise: ${exerciseDone ? '✓' : '✗'}
                    </div>
                </div>
                <div>${isCompleted ? '✓ Completed' : 'In Progress'}</div>
            </div>
        `;
    }).join('');
}

// Dark Mode Toggle
function initTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('themeToggle');
    if (icon) {
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page) {
                showPage(page);
            }
        });
    });
    
    // Start Learning Button
    document.getElementById('startLearningBtn').addEventListener('click', () => {
        showPage('lessons');
    });
    
    // Back to Lessons
    document.getElementById('backToLessons').addEventListener('click', () => {
        showPage('lessons');
    });
    
    // Code Editor
    document.getElementById('runCodeBtn').addEventListener('click', runCode);
    document.getElementById('resetCodeBtn').addEventListener('click', resetCode);
    document.getElementById('closeEditor').addEventListener('click', closeEditor);
    
    // Quiz Modal
    document.getElementById('closeQuiz').addEventListener('click', closeQuiz);
    
    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // Close modals on outside click
    document.getElementById('codeEditorModal').addEventListener('click', (e) => {
        if (e.target.id === 'codeEditorModal') {
            closeEditor();
        }
    });
    
    document.getElementById('quizModal').addEventListener('click', (e) => {
        if (e.target.id === 'quizModal') {
            closeQuiz();
        }
    });
    
    // Initialize
    initTheme();
    renderLessons();
    renderProgress();
});
