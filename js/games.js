var matchTerms = [
    { id: 1, term: "Internet", def: "Global network connecting millions of computers" },
    { id: 2, term: "World Wide Web", def: "Information model using HTTP on top of the Internet" },
    { id: 3, term: "HTTP", def: "Protocol defining how messages are formatted on the Web" },
    { id: 4, term: "API", def: "Software intermediary allowing apps to communicate" },
    { id: 5, term: "SQL", def: "Language for managing relational databases" },
    { id: 6, term: "Front-end", def: "Client-side development (HTML, CSS, JS)" },
    { id: 7, term: "Back-end", def: "Server-side logic and database management" },
    { id: 8, term: "CMS", def: "Build websites without coding knowledge" },
    { id: 9, term: "REST", def: "Architecture requiring stateless cacheable responses" },
    { id: 10, term: "DBMS", def: "Software to securely manage databases" }
];

var selectedTerm = null;
var selectedDef = null;
var matchCount = 0;
var attemptCount = 0;
var timerSeconds = 0;
var timerInterval = null;
var gameStarted = false;

function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
}

function initMatchingGame() {
    var termsEl = document.getElementById('terms-container');
    var defsEl = document.getElementById('definitions-container');
    if (!termsEl || !defsEl) return;
    var st = shuffle(matchTerms);
    var sd = shuffle(matchTerms);
    termsEl.innerHTML = '';
    defsEl.innerHTML = '';
    st.forEach(function (item) {
        var div = document.createElement('div');
        div.className = 'term-card p-3 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all text-center font-medium';
        div.textContent = item.term;
        div.dataset.id = item.id;
        div.onclick = function () { selectTerm(div, item.id); };
        termsEl.appendChild(div);
    });
    sd.forEach(function (item) {
        var div = document.createElement('div');
        div.className = 'def-card p-3 bg-white border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all text-center text-sm';
        div.textContent = item.def;
        div.dataset.id = item.id;
        div.onclick = function () { selectDef(div, item.id); };
        defsEl.appendChild(div);
    });
    matchCount = 0;
    attemptCount = 0;
    selectedTerm = null;
    selectedDef = null;
    document.getElementById('attempts').textContent = '0';
    document.getElementById('matches').textContent = '0 / 10';
    document.getElementById('game-status').innerHTML = '';
    timerSeconds = 0;
    gameStarted = true;
    if (timerInterval) clearInterval(timerInterval);
    document.getElementById('timer').textContent = '00:00';
    timerInterval = setInterval(function () {
        timerSeconds++;
        var m = Math.floor(timerSeconds / 60);
        var s = timerSeconds % 60;
        document.getElementById('timer').textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }, 1000);
}

function selectTerm(el, id) {
    if (el.classList.contains('bg-emerald-100') || !gameStarted) return;
    document.querySelectorAll('.term-card').forEach(function (c) {
        if (!c.classList.contains('bg-emerald-100')) c.classList.remove('border-blue-600', 'bg-blue-100');
    });
    el.classList.add('border-blue-600', 'bg-blue-100');
    selectedTerm = id;
    if (selectedDef !== null) checkMatch();
}

function selectDef(el, id) {
    if (el.classList.contains('bg-emerald-100') || !gameStarted) return;
    document.querySelectorAll('.def-card').forEach(function (c) {
        if (!c.classList.contains('bg-emerald-100')) c.classList.remove('border-blue-600', 'bg-blue-100');
    });
    el.classList.add('border-blue-600', 'bg-blue-100');
    selectedDef = id;
    if (selectedTerm !== null) checkMatch();
}

function checkMatch() {
    attemptCount++;
    document.getElementById('attempts').textContent = attemptCount;
    var tEl = document.querySelector('.term-card[data-id="' + selectedTerm + '"]');
    var dEl = document.querySelector('.def-card[data-id="' + selectedDef + '"]');
    if (selectedTerm === selectedDef) {
        tEl.className = 'term-card p-3 bg-emerald-100 border-2 border-emerald-500 rounded-lg text-center font-medium';
        dEl.className = 'def-card p-3 bg-emerald-100 border-2 border-emerald-500 rounded-lg text-center text-sm';
        matchCount++;
        document.getElementById('matches').textContent = matchCount + ' / 10';
        selectedTerm = null; selectedDef = null;
        if (matchCount === 10) {
            clearInterval(timerInterval);
            document.getElementById('game-status').innerHTML = '<div class="text-center p-6 bg-emerald-50 border-2 border-emerald-500 rounded-xl animate-fade-in">' +
                '<div class="text-5xl mb-4">🎉</div><h3 class="text-2xl font-bold text-gray-800">You Win!</h3>' +
                '<p class="text-gray-600 mt-2">Matched all terms in ' + attemptCount + ' attempts!</p>' +
                '<p class="text-gray-500">Time: ' + document.getElementById('timer').textContent + '</p>' +
                '<button onclick="initMatchingGame()" class="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Play Again</button></div>';
            gameStarted = false;
        }
    } else {
        tEl.classList.add('border-red-500', 'bg-red-50');
        dEl.classList.add('border-red-500', 'bg-red-50');
        setTimeout(function () {
            tEl.classList.remove('border-red-500', 'bg-red-50', 'border-blue-600', 'bg-blue-100');
            dEl.classList.remove('border-red-500', 'bg-red-50', 'border-blue-600', 'bg-blue-100');
        }, 800);
        selectedTerm = null; selectedDef = null;
    }
}

/* Flashcards */
var flashcardData = [
    { term: "Internet", def: "Global network infrastructure connecting millions of computers worldwide" },
    { term: "World Wide Web", def: "Information system on the Internet that uses HTTP to transmit web pages" },
    { term: "HTTP", def: "HyperText Transfer Protocol — the foundation of data communication on the Web" },
    { term: "HTTPS", def: "Secure version of HTTP using encryption (SSL/TLS)" },
    { term: "API", def: "Application Programming Interface — allows two apps to communicate" },
    { term: "REST API", def: "API architecture using stateless, cacheable HTTP requests" },
    { term: "SQL", def: "Structured Query Language for relational databases" },
    { term: "NoSQL", def: "Non-relational databases with flexible schemas (document, key-value)" },
    { term: "Front-end", def: "Client side — what users see and interact with (HTML, CSS, JS)" },
    { term: "Back-end", def: "Server side — logic, databases, authentication" },
    { term: "Full Stack", def: "Developer skilled in both front-end and back-end" },
    { term: "CMS", def: "Content Management System — build websites without coding" },
    { term: "DNS", def: "Domain Name System — translates domain names to IP addresses" },
    { term: "ISP", def: "Internet Service Provider — connects users to the Internet" },
    { term: "Git", def: "Version control system for tracking code changes" }
];

var fcIndex = 0;

function updateFlashcard(dir) {
    var item = flashcardData[fcIndex];
    var card = document.querySelector('.flashcard');
    if (card) card.classList.remove('flipped');
    var ft = document.getElementById('fc-term');
    var fd = document.getElementById('fc-def');
    var fi = document.getElementById('fc-index');
    if (ft) ft.textContent = item.term;
    if (fd) fd.textContent = item.def;
    if (fi) fi.textContent = (fcIndex + 1) + ' / ' + flashcardData.length;
}

function nextFlashcard() {
    if (fcIndex < flashcardData.length - 1) { fcIndex++; updateFlashcard(1); }
}
function prevFlashcard() {
    if (fcIndex > 0) { fcIndex--; updateFlashcard(-1); }
}
function flipFlashcard() {
    document.querySelector('.flashcard').classList.toggle('flipped');
}

document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('terms-container')) initMatchingGame();
    if (document.getElementById('fc-term')) updateFlashcard(0);
});
