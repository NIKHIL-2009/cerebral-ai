const questions = [
    {
        id: 1,
        text: "Do you frequently misplace personal items like keys, wallet, or glasses?",
        axis: "Memory"
    },
    {
        id: 2,
        text: "Do you have difficulty remembering conversations or events that occurred a few days ago?",
        axis: "Memory"
    },
    {
        id: 3,
        text: "Do you find yourself struggling to find the right words or frequently losing your train of thought while speaking?",
        axis: "Language"
    },
    {
        id: 4,
        text: "Is it difficult for you to concentrate on a single task for an extended period, such as reading a book or watching a show?",
        axis: "Attention"
    },
    {
        id: 5,
        text: "Do you ever get confused about the current date, including the day of the week, month, or year?",
        axis: "Orientation"
    },
    {
        id: 6,
        text: "Have you recently experienced difficulty planning or organizing tasks, such as managing finances or making a grocery list?",
        axis: "Executive Function"
    },
    {
        id: 7,
        text: "Do you feel excessively overwhelmed when making complex decisions that used to be easy for you?",
        axis: "Executive Function"
    }
];

const answers = [
    { text: "Often", score: 2 },
    { text: "Sometimes", score: 1 },
    { text: "Rarely or Never", score: 0 }
];

let currentQuestionIndex = 0;
let totalScore = 0;

// DOM Elements
const landingScreen = document.getElementById('landing-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const resultSummary = document.getElementById('result-summary');

// Event Listeners
startBtn.addEventListener('click', startAssessment);
restartBtn.addEventListener('click', resetAssessment);

function switchScreen(hideScreen, showScreen) {
    hideScreen.classList.remove('active', 'fade-in');
    hideScreen.classList.add('hidden');
    
    showScreen.classList.remove('hidden');
    showScreen.classList.add('active', 'slide-up');
}

function startAssessment() {
    currentQuestionIndex = 0;
    totalScore = 0;
    switchScreen(landingScreen, quizScreen);
    loadQuestion();
}

function loadQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Update progress
    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    const progressPercentage = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    
    // Animate question entry
    questionText.innerText = question.text;
    questionText.classList.remove('fade-in');
    void questionText.offsetWidth; // trigger reflow
    questionText.classList.add('fade-in');

    optionsContainer.innerHTML = '';
    
    answers.forEach(answer => {
        const btn = document.createElement('button');
        btn.classList.add('btn', 'option-btn', 'fade-in');
        btn.innerText = answer.text;
        btn.addEventListener('click', () => handleAnswer(answer.score));
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(score) {
    totalScore += score;
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        // Finish progress bar
        progressBar.style.width = '100%';
        setTimeout(() => {
            showResults();
        }, 300);
    }
}

function showResults() {
    switchScreen(quizScreen, resultsScreen);
    
    let summaryTitle = "";
    let summaryDescription = "";
    
    if (totalScore >= 9) {
        summaryTitle = "High Indication of Symptoms";
        summaryDescription = "Your responses suggest you are frequently experiencing symptoms that could be related to cognitive decline or impairment. This could also be influenced by severe stress, lack of sleep, or other medical factors.";
    } else if (totalScore >= 4) {
        summaryTitle = "Moderate Indication of Symptoms";
        summaryDescription = "Your responses indicate some moderate symptoms related to memory, focus, or executive function. These might be temporary and related to lifestyle factors, but they warrant attention.";
    } else {
        summaryTitle = "Low Indication of Symptoms";
        summaryDescription = "Based on your answers, there are few immediate indications of significant cognitive concerns. However, if you feel something is wrong or you notice sudden changes, always trust your instincts.";
    }
    
    resultSummary.innerHTML = `
        <h3>${summaryTitle}</h3>
        <p>${summaryDescription}</p>
        <p style="margin-top: 15px; font-size: 0.9em; border-top: 1px solid rgba(0,0,0,0.1); padding-top: 10px;">
            <em>Total Risk Score: ${totalScore} / ${questions.length * 2}</em>
        </p>
    `;
}

function resetAssessment() {
    currentQuestionIndex = 0;
    totalScore = 0;
    progressBar.style.width = '0%';
    switchScreen(resultsScreen, landingScreen);
}
