// Predefined student credentials
const students = [
    { rollNumber: "2024001", password: "pass123", name: "John Doe" },
    { rollNumber: "2024002", password: "pass456", name: "Jane Smith" },
    { rollNumber: "2024003", password: "pass789", name: "Mike Johnson" }
];

// Quiz data for different tests
const quizzes = {
    "html-intro": {
        title: "HTML Introduction",
        questions: [
            { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks Text Markup"], correct: 0 },
            { question: "Who is making the Web standards?", options: ["Mozilla", "Microsoft", "The World Wide Web Consortium", "Google"], correct: 2 },
            { question: "What is the correct HTML element for the largest heading?", options: ["<heading>", "<h6>", "<head>", "<h1>"], correct: 3 },
            { question: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<lb>", "<br>", "<newline>"], correct: 2 },
            { question: "What is the correct HTML for adding a background color?", options: ["<body bg='yellow'>", "<background>yellow</background>", "<body style='background-color:yellow;'>", "<body color='yellow'>"], correct: 2 },
            { question: "Choose the correct HTML element to define important text", options: ["<strong>", "<b>", "<important>", "<i>"], correct: 0 },
            { question: "Choose the correct HTML element to define emphasized text", options: ["<italic>", "<i>", "<em>", "<emphasis>"], correct: 2 },
            { question: "What is the correct HTML for creating a hyperlink?", options: ["<a url='http://example.com'>", "<a href='http://example.com'>", "<a>http://example.com</a>", "<link>http://example.com</link>"], correct: 1 },
            { question: "How can you open a link in a new tab/browser window?", options: ["<a href='url' new>", "<a href='url' target='_blank'>", "<a href='url' target='new'>", "<a href='url' open='new'>"], correct: 1 },
            { question: "Which character is used to indicate an end tag?", options: ["/", "<", "^", "*"], correct: 0 }
        ]
    },
    "html-basics": {
        title: "HTML Basics",
        questions: [
            { question: "What is the correct HTML for making a checkbox?", options: ["<input type='check'>", "<input type='checkbox'>", "<checkbox>", "<check>"], correct: 1 },
            { question: "What is the correct HTML for making a text input field?", options: ["<textfield>", "<input type='textfield'>", "<input type='text'>", "<textinput>"], correct: 2 },
            { question: "What is the correct HTML for making a drop-down list?", options: ["<input type='dropdown'>", "<list>", "<select>", "<input type='list'>"], correct: 2 },
            { question: "What is the correct HTML for making a text area?", options: ["<textarea>", "<input type='textarea'>", "<input type='textbox'>", "<textbox>"], correct: 0 },
            { question: "What is the correct HTML for inserting an image?", options: ["<img href='image.gif'>", "<img>image.gif</img>", "<image src='image.gif'>", "<img src='image.gif'>"], correct: 3 },
            { question: "What is the correct HTML for inserting a background image?", options: ["<background img='bg.gif'>", "<body style='background-image:url(bg.gif)'>", "<body bg='bg.gif'>", "<background>bg.gif</background>"], correct: 1 },
            { question: "An <iframe> is used to display a web page within a web page.", options: ["True", "False"], correct: 0 },
            { question: "HTML comments start with <!-- and end with -->", options: ["True", "False"], correct: 0 },
            { question: "Block elements are normally displayed without starting a new line.", options: ["True", "False"], correct: 1 },
            { question: "Which HTML element defines the title of a document?", options: ["<meta>", "<head>", "<title>", "<header>"], correct: 2 }
        ]
    },
    "html-hard": {
        title: "HTML Hard Topics",
        questions: [
            { question: "Which HTML attribute specifies an alternate text for an image?", options: ["title", "src", "alt", "longdesc"], correct: 2 },
            { question: "Which doctype is correct for HTML5?", options: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!DOCTYPE HTML PUBLIC>", "<DOCTYPE>"], correct: 0 },
            { question: "Which HTML element is used to specify a footer for a document?", options: ["<bottom>", "<section>", "<footer>", "<foot>"], correct: 2 },
            { question: "In HTML, you can embed SVG elements directly into an HTML page.", options: ["True", "False"], correct: 0 },
            { question: "What is the correct HTML element for playing video files?", options: ["<movie>", "<video>", "<media>", "<film>"], correct: 1 },
            { question: "What is the correct HTML element for playing audio files?", options: ["<audio>", "<sound>", "<mp3>", "<music>"], correct: 0 },
            { question: "The HTML global attribute, 'contenteditable' is used to:", options: ["Update content from the server", "Specifies a context menu", "Specify if content is editable", "Return the position"], correct: 2 },
            { question: "In HTML, onblur and onfocus are:", options: ["HTML elements", "Style attributes", "Event attributes", "HTML comments"], correct: 2 },
            { question: "Graphics defined by SVG is in which format?", options: ["CSS", "HTML", "XML", "JavaScript"], correct: 2 },
            { question: "The HTML <canvas> element is used to:", options: ["Display database records", "Draw graphics", "Create draggable elements", "Manipulate data"], correct: 1 }
        ]
    }
};

// Session data
let currentStudent = null;
let currentTest = null;
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let isAnswerSubmitted = false;

// DOM elements
const loginCard = document.getElementById('loginCard');
const testSelectionCard = document.getElementById('testSelectionCard');
const quizCard = document.getElementById('quizCard');
const resultCard = document.getElementById('resultCard');
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const studentName = document.getElementById('studentName');
const testCards = document.querySelectorAll('.test-card');
const logoutBtn = document.getElementById('logoutBtn');
const testTitle = document.getElementById('testTitle');
const studentInfo = document.getElementById('studentInfo');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const progressEl = document.getElementById('progress');
const questionCounter = document.getElementById('questionCounter');
const scoreText = document.getElementById('scoreText');
const percentage = document.getElementById('percentage');
const scoreMessage = document.getElementById('scoreMessage');
const resultStudent = document.getElementById('resultStudent');
const resultTest = document.getElementById('resultTest');
const restartBtn = document.getElementById('restartBtn');
const logoutResultBtn = document.getElementById('logoutResultBtn');

// Login functionality
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const rollNumber = document.getElementById('rollNumber').value;
    const password = document.getElementById('password').value;
    
    const student = students.find(s => s.rollNumber === rollNumber && s.password === password);
    
    if (student) {
        currentStudent = student;
        sessionStorage.setItem('currentStudent', JSON.stringify(student));
        errorMessage.classList.add('hidden');
        showTestSelection();
    } else {
        errorMessage.classList.remove('hidden');
    }
});

// Show test selection screen
function showTestSelection() {
    loginCard.classList.add('hidden');
    testSelectionCard.classList.remove('hidden');
    studentName.textContent = currentStudent.name;
}

// Test selection
testCards.forEach(card => {
    card.querySelector('.btn-select').addEventListener('click', () => {
        const testId = card.getAttribute('data-test');
        startTest(testId);
    });
});

// Start test
function startTest(testId) {
    currentTest = quizzes[testId];
    currentQuestion = 0;
    score = 0;
    sessionStorage.setItem('currentTest', testId);
    sessionStorage.setItem('currentQuestion', '0');
    sessionStorage.setItem('score', '0');
    
    testSelectionCard.classList.add('hidden');
    quizCard.classList.remove('hidden');
    
    testTitle.textContent = currentTest.title;
    studentInfo.textContent = `Roll: ${currentStudent.rollNumber}`;
    
    loadQuestion();
}

// Load question
function loadQuestion() {
    selectedAnswer = null;
    isAnswerSubmitted = false;
    submitBtn.disabled = true;
    submitBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    
    const data = currentTest.questions[currentQuestion];
    questionEl.textContent = data.question;
    questionCounter.textContent = `Question ${currentQuestion + 1} of ${currentTest.questions.length}`;
    
    const progressPercent = ((currentQuestion + 1) / currentTest.questions.length) * 100;
    progressEl.style.width = progressPercent + '%';
    
    optionsEl.innerHTML = '';
    data.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.textContent = option;
        optionEl.addEventListener('click', () => selectAnswer(index));
        optionsEl.appendChild(optionEl);
    });
}

// Select answer
function selectAnswer(index) {
    if (isAnswerSubmitted) return;
    
    selectedAnswer = index;
    submitBtn.disabled = false;
    
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
}

// Submit answer
submitBtn.addEventListener('click', () => {
    if (selectedAnswer === null || isAnswerSubmitted) return;
    
    isAnswerSubmitted = true;
    const options = document.querySelectorAll('.option');
    const correctAnswer = currentTest.questions[currentQuestion].correct;
    
    options.forEach(opt => opt.classList.add('disabled'));
    
    if (selectedAnswer === correctAnswer) {
        options[selectedAnswer].classList.add('correct');
        score++;
        sessionStorage.setItem('score', score.toString());
    } else {
        options[selectedAnswer].classList.add('incorrect');
        options[correctAnswer].classList.add('correct');
    }
    
    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
});

// Next question
nextBtn.addEventListener('click', () => {
    currentQuestion++;
    sessionStorage.setItem('currentQuestion', currentQuestion.toString());
    
    if (currentQuestion < currentTest.questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// Show results
function showResults() {
    quizCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
    
    resultStudent.textContent = currentStudent.name;
    resultTest.textContent = currentTest.title;
    scoreText.textContent = `${score}/${currentTest.questions.length}`;
    
    const percentValue = Math.round((score / currentTest.questions.length) * 100);
    percentage.textContent = `${percentValue}%`;
    
    if (percentValue === 100) {
        scoreMessage.textContent = "Perfect! You're a quiz master! 🏆";
    } else if (percentValue >= 80) {
        scoreMessage.textContent = "Excellent work! Keep it up! 🌟";
    } else if (percentValue >= 60) {
        scoreMessage.textContent = "Good job! You're doing well! 👍";
    } else if (percentValue >= 40) {
        scoreMessage.textContent = "Not bad! Keep practicing! 💪";
    } else {
        scoreMessage.textContent = "Keep learning! You'll do better next time! 📚";
    }
    
    sessionStorage.removeItem('currentTest');
    sessionStorage.removeItem('currentQuestion');
    sessionStorage.removeItem('score');
}

// Restart - go back to test selection
restartBtn.addEventListener('click', () => {
    resultCard.classList.add('hidden');
    testSelectionCard.classList.remove('hidden');
});

// Logout functionality
function logout() {
    currentStudent = null;
    currentTest = null;
    sessionStorage.clear();
    
    testSelectionCard.classList.add('hidden');
    resultCard.classList.add('hidden');
    quizCard.classList.add('hidden');
    loginCard.classList.remove('hidden');
    
    loginForm.reset();
    errorMessage.classList.add('hidden');
}

logoutBtn.addEventListener('click', logout);
logoutResultBtn.addEventListener('click', logout);

// Check for existing session on load
window.addEventListener('load', () => {
    const savedStudent = sessionStorage.getItem('currentStudent');
    if (savedStudent) {
        currentStudent = JSON.parse(savedStudent);
        showTestSelection();
    }
});
