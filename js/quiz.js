var quizQuestions = [
    { q: "What is the difference between the Internet and the Web?", o: ["They are the same thing", "The Internet is the network infrastructure; the Web uses HTTP on top of it", "The Web is hardware; the Internet is software", "The Internet only uses email"], c: 1 },
    { q: "What does HTTP stand for?", o: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process", "High Tech Transfer Protocol"], c: 0 },
    { q: "Which HTTP method submits data to a server?", o: ["GET", "POST", "PUT", "DELETE"], c: 1 },
    { q: "In web architecture, what is a client?", o: ["A database server", "A user device that requests and renders content", "A network protocol", "A CMS platform"], c: 1 },
    { q: "Which database type uses tables and SQL?", o: ["NoSQL", "Document-based", "SQL (Relational)", "Key-value store"], c: 2 },
    { q: "What does API stand for?", o: ["Application Programming Integration", "Application Programming Interface", "Automated Program Integration", "Application Process Interface"], c: 1 },
    { q: "Which role focuses on client-side development?", o: ["Back-end", "Full Stack", "Front-end", "DBA"], c: 2 },
    { q: "What is a CMS?", o: ["Content Management System", "Computer Management System", "Code Management Service", "Content Maintenance Service"], c: 0 },
    { q: "What does REST stand for?", o: ["Representational State Transfer", "Remote State Transfer", "Representational Server Transfer", "Restricted State Transfer"], c: 0 },
    { q: "Which tool is essential for version control?", o: ["Prettier", "Git & GitHub", "VSCode", "Chrome DevTools"], c: 1 }
];

var currentQuestion = 0;
var score = 0;
var answered = false;
var questionEl = document.getElementById('question-text');
var optionsEl = document.getElementById('options-container');
var feedbackEl = document.getElementById('feedback');
var nextBtn = document.getElementById('next-btn');
var progressBar = document.getElementById('progress-bar');
var progressText = document.getElementById('progress-text');
var scoreText = document.getElementById('score-text');
var quizContent = document.getElementById('quiz-content');
var resultsEl = document.getElementById('results');

function loadQuestion() {
    if (!questionEl) return;
    var q = quizQuestions[currentQuestion];
    questionEl.textContent = q.q;
    progressText.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + quizQuestions.length;
    progressBar.style.width = ((currentQuestion + 1) / quizQuestions.length * 100) + '%';
    optionsEl.innerHTML = '';
    q.o.forEach(function (opt, i) {
        var btn = document.createElement('button');
        btn.className = 'w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 font-medium';
        btn.textContent = opt;
        btn.onclick = function () { checkAnswer(i); };
        optionsEl.appendChild(btn);
    });
    feedbackEl.classList.add('hidden');
    nextBtn.classList.add('hidden');
    answered = false;
}

function checkAnswer(index) {
    if (answered) return;
    answered = true;
    var q = quizQuestions[currentQuestion];
    var btns = optionsEl.querySelectorAll('button');
    btns.forEach(function (btn, i) {
        btn.disabled = true;
        btn.classList.remove('border-gray-200', 'hover:border-blue-500', 'hover:bg-blue-50');
        if (i === q.c) {
            btn.classList.add('border-emerald-500', 'bg-emerald-50');
        } else if (i === index && i !== q.c) {
            btn.classList.add('border-red-500', 'bg-red-50');
        }
    });
    if (index === q.c) {
        score++;
        feedbackEl.className = 'mt-4 p-4 bg-emerald-50 border border-emerald-500 rounded-lg text-emerald-700 font-medium';
        feedbackEl.textContent = 'Correct!';
    } else {
        feedbackEl.className = 'mt-4 p-4 bg-red-50 border border-red-500 rounded-lg text-red-700 font-medium';
        feedbackEl.textContent = 'Incorrect. The answer is: ' + q.o[q.c];
    }
    feedbackEl.classList.remove('hidden');
    scoreText.textContent = 'Score: ' + score + '/' + quizQuestions.length;
    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizQuestions.length) { loadQuestion(); } else { showResults(); }
}

function showResults() {
    quizContent.classList.add('hidden');
    resultsEl.classList.remove('hidden');
    var pct = Math.round(score / quizQuestions.length * 100);
    var grade = 'F', emoji = 'Keep studying!';
    if (pct >= 90) { grade = 'A'; emoji = 'Excellent!'; }
    else if (pct >= 80) { grade = 'B'; emoji = 'Great job!'; }
    else if (pct >= 70) { grade = 'C'; emoji = 'Good effort!'; }
    else if (pct >= 60) { grade = 'D'; emoji = 'Almost there!'; }
    resultsEl.innerHTML = '<div class="text-center animate-fade-in">' +
        '<div class="text-6xl mb-4">' + (pct >= 70 ? '🎉' : '💪') + '</div>' +
        '<h3 class="text-3xl font-bold text-gray-800 mb-2">Grade: ' + grade + '</h3>' +
        '<p class="text-xl text-gray-600 mb-2">' + score + ' / ' + quizQuestions.length + ' correct</p>' +
        '<p class="text-lg text-gray-500 mb-2">' + pct + '%</p>' +
        '<p class="text-gray-600 mb-6">' + emoji + '</p>' +
        '<button onclick="restartQuiz()" class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition mr-3">Try Again</button>' +
        '<a href="quizzes.html" class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition inline-block">Back to Quizzes</a></div>';
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizContent.classList.remove('hidden');
    resultsEl.classList.add('hidden');
    loadQuestion();
}

if (questionEl) loadQuestion();
