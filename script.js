// Quiz Data
const quizData = {
    science: [
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "What is the speed of light in vacuum?",
            options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
            correct: 0
        },
        {
            question: "Which gas makes up about 78% of Earth's atmosphere?",
            options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
            correct: 2
        },
        {
            question: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            correct: 2
        },
        {
            question: "How many bones are in an adult human body?",
            options: ["206", "208", "210", "204"],
            correct: 0
        },
        {
            question: "What is the largest organ in the human body?",
            options: ["Brain", "Liver", "Lungs", "Skin"],
            correct: 3
        },
        {
            question: "Which blood type is known as the universal donor?",
            options: ["A+", "B+", "AB+", "O-"],
            correct: 3
        },
        {
            question: "What is the chemical formula for water?",
            options: ["H2O", "CO2", "NaCl", "CH4"],
            correct: 0
        },
        {
            question: "Which scientist developed the theory of relativity?",
            options: ["Newton", "Einstein", "Galileo", "Darwin"],
            correct: 1
        }
    ],
    history: [
        {
            question: "In which year did World War II end?",
            options: ["1944", "1945", "1946", "1947"],
            correct: 1
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
            correct: 2
        },
        {
            question: "Which ancient wonder of the world was located in Alexandria?",
            options: ["Hanging Gardens", "Lighthouse", "Colossus", "Mausoleum"],
            correct: 1
        },
        {
            question: "The Berlin Wall fell in which year?",
            options: ["1987", "1988", "1989", "1990"],
            correct: 2
        },
        {
            question: "Which empire was ruled by Julius Caesar?",
            options: ["Greek", "Roman", "Persian", "Egyptian"],
            correct: 1
        },
        {
            question: "In which year did the Titanic sink?",
            options: ["1910", "1911", "1912", "1913"],
            correct: 2
        },
        {
            question: "Who painted the ceiling of the Sistine Chapel?",
            options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
            correct: 1
        },
        {
            question: "Which country gifted the Statue of Liberty to the USA?",
            options: ["Britain", "Spain", "France", "Italy"],
            correct: 2
        },
        {
            question: "The Great Wall of China was built to defend against which group?",
            options: ["Mongols", "Japanese", "Russians", "Indians"],
            correct: 0
        },
        {
            question: "Which revolution began in 1789?",
            options: ["American", "Industrial", "French", "Russian"],
            correct: 2
        }
    ],
    sports: [
        {
            question: "How many players are on a basketball team on the court at one time?",
            options: ["4", "5", "6", "7"],
            correct: 1
        },
        {
            question: "In which sport would you perform a slam dunk?",
            options: ["Volleyball", "Tennis", "Basketball", "Baseball"],
            correct: 2
        },
        {
            question: "How often are the Summer Olympic Games held?",
            options: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
            correct: 2
        },
        {
            question: "Which country has won the most FIFA World Cups?",
            options: ["Germany", "Argentina", "Italy", "Brazil"],
            correct: 3
        },
        {
            question: "In tennis, what is a score of zero called?",
            options: ["Nil", "Love", "Zero", "Nothing"],
            correct: 1
        },
        {
            question: "How many holes are played in a standard round of golf?",
            options: ["16", "17", "18", "19"],
            correct: 2
        },
        {
            question: "Which sport is known as 'The Beautiful Game'?",
            options: ["Basketball", "Tennis", "Football/Soccer", "Cricket"],
            correct: 2
        },
        {
            question: "In which sport do you use a shuttlecock?",
            options: ["Tennis", "Badminton", "Squash", "Table Tennis"],
            correct: 1
        },
        {
            question: "How many rings are on the Olympic flag?",
            options: ["4", "5", "6", "7"],
            correct: 1
        },
        {
            question: "Which swimming stroke is fastest?",
            options: ["Backstroke", "Breaststroke", "Butterfly", "Freestyle"],
            correct: 3
        }
    ],
    technology: [
        {
            question: "What does 'HTML' stand for?",
            options: ["Hypertext Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
            correct: 0
        },
        {
            question: "Who founded Microsoft?",
            options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"],
            correct: 1
        },
        {
            question: "What does 'CPU' stand for?",
            options: ["Computer Processing Unit", "Central Processing Unit", "Core Processing Unit", "Central Program Unit"],
            correct: 1
        },
        {
            question: "Which company developed the iPhone?",
            options: ["Samsung", "Google", "Apple", "Microsoft"],
            correct: 2
        },
        {
            question: "What does 'WWW' stand for?",
            options: ["World Wide Web", "World Wide Website", "World Web Wide", "Wide World Web"],
            correct: 0
        },
        {
            question: "In which year was Facebook founded?",
            options: ["2003", "2004", "2005", "2006"],
            correct: 1
        },
        {
            question: "What is the most popular programming language in 2023?",
            options: ["Java", "Python", "JavaScript", "C++"],
            correct: 2
        },
        {
            question: "Which company owns YouTube?",
            options: ["Facebook", "Microsoft", "Google", "Amazon"],
            correct: 2
        },
        {
            question: "What does 'AI' stand for?",
            options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Intelligence", "Algorithmic Intelligence"],
            correct: 1
        },
        {
            question: "Which protocol is used to transfer web pages?",
            options: ["FTP", "SMTP", "HTTP", "TCP"],
            correct: 2
        }
    ]
};

// Quiz State
let currentQuiz = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;
let quizStartTime;
let selectedAnswer = null;

// Navigation Functions
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function showHomepage() {
    showPage('homepage');
    resetQuiz();
}

function showCategories() {
    showPage('categories');
}

// Quiz Functions
function startQuiz(category) {
    currentQuiz = [...quizData[category]];
    currentQuestion = 0;
    score = 0;
    quizStartTime = Date.now();
    
    showPage('quiz');
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    if (currentQuestion >= currentQuiz.length) {
        endQuiz();
        return;
    }

    const question = currentQuiz[currentQuestion];
    selectedAnswer = null;
    
    // Update progress
    const progress = ((currentQuestion + 1) / currentQuiz.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
    document.getElementById('question-counter').textContent = `${currentQuestion + 1} / ${currentQuiz.length}`;
    
    // Load question
    document.getElementById('question-text').textContent = question.question;
    
    // Load options
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset timer
    timeLeft = 30;
    document.getElementById('timer').textContent = timeLeft;
    document.getElementById('next-btn').disabled = true;
}

function selectAnswer(answerIndex) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = answerIndex;
    const options = document.querySelectorAll('.option');
    const correctAnswer = currentQuiz[currentQuestion].correct;
    
    // Show correct/incorrect answers
    options.forEach((option, index) => {
        if (index === correctAnswer) {
            option.classList.add('correct');
        } else if (index === selectedAnswer && index !== correctAnswer) {
            option.classList.add('wrong');
        }
        option.style.pointerEvents = 'none';
    });
    
    // Update score
    if (selectedAnswer === correctAnswer) {
        score++;
    }
    
    // Enable next button
    document.getElementById('next-btn').disabled = false;
    
    // Stop timer
    clearInterval(timer);
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
    if (currentQuestion < currentQuiz.length) {
        startTimer();
    }
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            // Auto-select wrong answer if time runs out
            if (selectedAnswer === null) {
                selectAnswer(-1); // Invalid answer
                setTimeout(() => {
                    if (currentQuestion < currentQuiz.length - 1) {
                        nextQuestion();
                    } else {
                        endQuiz();
                    }
                }, 1500);
            }
        }
    }, 1000);
}

function endQuiz() {
    clearInterval(timer);
    const totalTime = Math.floor((Date.now() - quizStartTime) / 1000);
    const accuracy = Math.round((score / currentQuiz.length) * 100);
    
    // Update results with animation
    const finalScoreEl = document.getElementById('final-score');
    animateScore(finalScoreEl, score);
    
    document.getElementById('correct-count').textContent = score;
    document.getElementById('wrong-count').textContent = currentQuiz.length - score;
    document.getElementById('accuracy').textContent = accuracy + '%';
    document.getElementById('time-taken').textContent = totalTime;
    
    showPage('results');
}

function quitQuiz() {
    if (confirm('Are you sure you want to quit the quiz?')) {
        showCategories();
        resetQuiz();
    }
}

function resetQuiz() {
    clearInterval(timer);
    currentQuiz = [];
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
}

// Animated Score Counter
function animateScore(element, target) {
    let current = 0;
    const increment = target / 30;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after 2.5s
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 2500);
    
    showHomepage();
});