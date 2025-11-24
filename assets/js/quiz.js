import { quizData, rankSystem } from './data/quiz_data.js';
import { trainingModules } from './data/training_modules.js';

export function initQuiz(quizContainer, quizResultsElement) {
    
    const scoreDisplay = document.querySelector('.score-display');
    const rankLabel = document.querySelector('.rank-label');
    const rankDesc = document.querySelector('.rank-desc');
    const headerRank = document.querySelector('#user-rank-display span');
    const rankCard = document.getElementById('quiz-results-card');
    
    // New elements for Training vs Exam mode
    const quizContent = document.createElement('div');
    quizContent.className = 'quiz-content-layer';
    
    const trainingContent = document.createElement('div');
    trainingContent.className = 'training-content-layer';

    // Inject structure
    quizContainer.innerHTML = '';
    quizContainer.appendChild(trainingContent);
    quizContainer.appendChild(quizContent);

    // State
    let currentQuestions = [];

    // Render Training Module (Study Mode)
    function renderTraining() {
        quizContent.style.display = 'none';
        trainingContent.style.display = 'block';
        
        const module = trainingModules.module1;
        
        trainingContent.innerHTML = `
            <div class="training-header">
                <div class="training-badge">INTEL DATABASE ACCESS GRANTED</div>
                <h2>${module.title}</h2>
            </div>
            <div class="training-body">
                ${module.content}
            </div>
            <div class="training-footer">
                <button id="start-exam-btn" class="button-cta big">
                    INITIALIZE EXAM SEQUENCE
                </button>
            </div>
        `;

        document.getElementById('start-exam-btn').addEventListener('click', () => {
            startExam();
        });
        
        // Update Sidebar State
        rankLabel.textContent = "STUDYING";
        rankDesc.textContent = "Reviewing material before evaluation.";
        rankLabel.style.color = "#64748b";
        rankCard.style.borderTop = "4px solid #64748b";
    }

    function shuffle(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex != 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    function updateRank(score, total) {
        const percentage = (score / total) * 100;
        let rankKey = 0;
        Object.keys(rankSystem).forEach(threshold => {
            if (percentage >= parseInt(threshold)) {
                rankKey = threshold;
            }
        });
        const currentRank = rankSystem[rankKey];

        scoreDisplay.textContent = `${score} / ${total}`;
        rankLabel.textContent = currentRank.title.toUpperCase();
        rankLabel.style.color = currentRank.color;
        rankDesc.textContent = currentRank.desc;
        headerRank.textContent = currentRank.title.toUpperCase();
        headerRank.style.color = currentRank.color;
        rankCard.style.borderTop = `4px solid ${currentRank.color}`;
    }

    function checkQuizAnswer(e) {
        const input = e.target;
        const questionDiv = input.closest('.quiz-question');
        const questionIndex = parseInt(questionDiv.dataset.questionIndex);
        const selectedValue = parseInt(input.value);
        
        const questionData = currentQuestions[questionIndex];
        const options = questionDiv.querySelectorAll('.quiz-option');

        options.forEach((label, optIndex) => {
            label.classList.remove('correct', 'incorrect', 'selected');
            const radio = label.querySelector('input');
            radio.disabled = true;

            if (optIndex === selectedValue) {
                label.classList.add('selected');
                if(selectedValue === questionData.answer) {
                    label.classList.add('correct');
                    // Play subtle click sound
                } else {
                    label.classList.add('incorrect');
                }
            }
            if (optIndex === questionData.answer) {
                label.classList.add('correct-indicator'); 
            }
        });

        if (questionData.explanation) {
            // Remove existing if any (though inputs disabled prevents re-click)
            const existing = questionDiv.querySelector('.quiz-explanation');
            if (!existing) {
                const explanationDiv = document.createElement('div');
                explanationDiv.className = 'quiz-explanation';
                explanationDiv.innerHTML = `<strong>INTEL BRIEF:</strong> ${questionData.explanation}`;
                questionDiv.appendChild(explanationDiv);
            }
        }

        recalcScore();
    }

    function recalcScore() {
        const correctAnswers = quizContent.querySelectorAll('.quiz-option.correct input:checked').length;
        updateRank(correctAnswers, currentQuestions.length);
    }

    function startExam() {
        trainingContent.style.display = 'none';
        quizContent.style.display = 'block';
        
        // Reset Rank UI
        scoreDisplay.textContent = `0 / ${quizData.length}`;
        rankLabel.textContent = "IN PROGRESS";
        rankDesc.textContent = "Assessment active.";
        rankLabel.style.color = "#f59e0b"; // Warning color
        rankCard.style.borderTop = "4px solid #f59e0b";

        // Build Quiz
        currentQuestions = shuffle([...quizData]);
        quizContent.innerHTML = '';
        
        const fragment = document.createDocumentFragment();

        // Header for Exam Mode
        const examHeader = document.createElement('div');
        examHeader.className = 'exam-header-bar';
        examHeader.innerHTML = `<h4>OFFICER COMPETENCY EXAM</h4><button id="return-study-btn" class="button-outline small">Return to Study</button>`;
        fragment.appendChild(examHeader);

        currentQuestions.forEach((item, index) => {
            const qDiv = document.createElement('div');
            qDiv.className = 'quiz-question';
            qDiv.dataset.questionIndex = index;

            let optionsHtml = item.options.map((option, optIndex) => 
                `<label class="quiz-option">
                    <input type="radio" name="q${index}" value="${optIndex}"> 
                    <span class="opt-text">${option}</span>
                </label>`
            ).join('');
            
            qDiv.innerHTML = `
                <div class="q-header">
                    <span class="q-num">${(index + 1).toString().padStart(2, '0')}</span>
                    <p class="q-text">${item.question}</p>
                </div>
                <div class="quiz-options">${optionsHtml}</div>
            `;
            fragment.appendChild(qDiv);
        });

        quizContent.appendChild(fragment);
        
        quizContent.querySelectorAll('.quiz-option input').forEach(input => {
            input.addEventListener('change', checkQuizAnswer);
        });

        document.getElementById('return-study-btn').addEventListener('click', renderTraining);
        
        // Scroll to top
        document.querySelector('.content-wrapper').scrollTop = 0;
    }

    // Sidebar Reset Button Logic overrides
    const sidebarReset = document.getElementById('reset-quiz-btn');
    if (sidebarReset) {
        sidebarReset.textContent = "Retake Exam";
        sidebarReset.addEventListener('click', () => {
            if (confirm("Reset progress and retake exam?")) {
                startExam();
            }
        });
    }

    // Initial Render
    renderTraining();
}