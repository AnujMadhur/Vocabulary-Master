
        // App state
        const state = {
            vocabulary: [],
            currentQuestion: 0,
            score: 0,
            results: [],
            timer: null,
            autoNextTimeout: null,
            timeLeft: 30,
            totalTime: 30,
            inputMethod: 'manual',
            quizType: 'text',
            selectedLanguage: 'japanese',
            isSubmitting: false,
            theme: localStorage.getItem('theme') || 'light',
        };

        // Multi-language vocabulary samples
        const languageVocabulary = {
            japanese: [
                { word: "こんにちは", meaning: "hello" },
                { word: "ありがとう", meaning: "thank you" },
                { word: "さようなら", meaning: "goodbye" },
                { word: "はい", meaning: "yes" },
                { word: "いいえ", meaning: "no" },
                { word: "お願いします", meaning: "please" },
                { word: "すみません", meaning: "excuse me" },
                { word: "名前", meaning: "name" },
                { word: "元気", meaning: "healthy" },
                { word: "食べ物", meaning: "food" },
                { word: "水", meaning: "water" },
                { word: "本", meaning: "book" },
                { word: "学校", meaning: "school" },
                { word: "先生", meaning: "teacher" },
                { word: "学生", meaning: "student" },
                { word: "家", meaning: "house" },
                { word: "車", meaning: "car" },
                { word: "犬", meaning: "dog" },
                { word: "猫", meaning: "cat" },
                { word: "友達", meaning: "friend" },
                { word: "時間", meaning: "time" },
                { word: "お金", meaning: "money" },
                { word: "音楽", meaning: "music" },
                { word: "映画", meaning: "movie" },
                { word: "コーヒー", meaning: "coffee" }
            ],
            spanish: [
                { word: "hola", meaning: "hello" },
                { word: "gracias", meaning: "thank you" },
                { word: "adiós", meaning: "goodbye" },
                { word: "sí", meaning: "yes" },
                { word: "no", meaning: "no" },
                { word: "por favor", meaning: "please" },
                { word: "disculpe", meaning: "excuse me" },
                { word: "nombre", meaning: "name" },
                { word: "agua", meaning: "water" },
                { word: "comida", meaning: "food" },
                { word: "libro", meaning: "book" },
                { word: "casa", meaning: "house" },
                { word: "coche", meaning: "car" },
                { word: "perro", meaning: "dog" },
                { word: "gato", meaning: "cat" },
                { word: "amigo", meaning: "friend" },
                { word: "tiempo", meaning: "time" },
                { word: "dinero", meaning: "money" },
                { word: "música", meaning: "music" },
                { word: "película", meaning: "movie" },
                { word: "café", meaning: "coffee" },
                { word: "escuela", meaning: "school" },
                { word: "profesor", meaning: "teacher" },
                { word: "estudiante", meaning: "student" },
                { word: "familia", meaning: "family" }
            ],
            french: [
                { word: "bonjour", meaning: "hello" },
                { word: "merci", meaning: "thank you" },
                { word: "au revoir", meaning: "goodbye" },
                { word: "oui", meaning: "yes" },
                { word: "non", meaning: "no" },
                { word: "s'il vous plaît", meaning: "please" },
                { word: "excusez-moi", meaning: "excuse me" },
                { word: "nom", meaning: "name" },
                { word: "eau", meaning: "water" },
                { word: "nourriture", meaning: "food" },
                { word: "livre", meaning: "book" },
                { word: "maison", meaning: "house" },
                { word: "voiture", meaning: "car" },
                { word: "chien", meaning: "dog" },
                { word: "chat", meaning: "cat" },
                { word: "ami", meaning: "friend" },
                { word: "temps", meaning: "time" },
                { word: "argent", meaning: "money" },
                { word: "musique", meaning: "music" },
                { word: "film", meaning: "movie" },
                { word: "café", meaning: "coffee" },
                { word: "école", meaning: "school" },
                { word: "professeur", meaning: "teacher" },
                { word: "étudiant", meaning: "student" },
                { word: "famille", meaning: "family" }
            ],
            german: [
                { word: "hallo", meaning: "hello" },
                { word: "danke", meaning: "thank you" },
                { word: "auf wiedersehen", meaning: "goodbye" },
                { word: "ja", meaning: "yes" },
                { word: "nein", meaning: "no" },
                { word: "bitte", meaning: "please" },
                { word: "entschuldigung", meaning: "excuse me" },
                { word: "name", meaning: "name" },
                { word: "wasser", meaning: "water" },
                { word: "essen", meaning: "food" },
                { word: "buch", meaning: "book" },
                { word: "haus", meaning: "house" },
                { word: "auto", meaning: "car" },
                { word: "hund", meaning: "dog" },
                { word: "katze", meaning: "cat" },
                { word: "freund", meaning: "friend" },
                { word: "zeit", meaning: "time" },
                { word: "geld", meaning: "money" },
                { word: "musik", meaning: "music" },
                { word: "film", meaning: "movie" },
                { word: "kaffee", meaning: "coffee" },
                { word: "schule", meaning: "school" },
                { word: "lehrer", meaning: "teacher" },
                { word: "student", meaning: "student" },
                { word: "familie", meaning: "family" }
            ],
            chinese: [
                { word: "你好", meaning: "hello" },
                { word: "谢谢", meaning: "thank you" },
                { word: "再见", meaning: "goodbye" },
                { word: "是", meaning: "yes" },
                { word: "不", meaning: "no" },
                { word: "请", meaning: "please" },
                { word: "对不起", meaning: "excuse me" },
                { word: "名字", meaning: "name" },
                { word: "水", meaning: "water" },
                { word: "食物", meaning: "food" },
                { word: "书", meaning: "book" },
                { word: "家", meaning: "house" },
                { word: "车", meaning: "car" },
                { word: "狗", meaning: "dog" },
                { word: "猫", meaning: "cat" },
                { word: "朋友", meaning: "friend" },
                { word: "时间", meaning: "time" },
                { word: "钱", meaning: "money" },
                { word: "音乐", meaning: "music" },
                { word: "电影", meaning: "movie" },
                { word: "咖啡", meaning: "coffee" },
                { word: "学校", meaning: "school" },
                { word: "老师", meaning: "teacher" },
                { word: "学生", meaning: "student" },
                { word: "家庭", meaning: "family" }
            ]
        };

        // DOM Elements
        const setupSection = document.getElementById('setup-section');
        const quizSection = document.getElementById('quiz-section');
        const resultsSection = document.getElementById('results-section');
        const welcomeSection = document.getElementById('welcome-section');
        const benefitsSection = document.getElementById('benefits-section');
        const instructionsSection = document.getElementById('instructions-section');
        const wordCountInput = document.getElementById('word-count');
        const vocabList = document.getElementById('vocab-list');
        const generateBtn = document.getElementById('generate-btn');
        const startQuizBtn = document.getElementById('start-quiz-btn');
        const currentWordEl = document.getElementById('current-word');
        const userAnswerInput = document.getElementById('user-answer');
        const submitBtn = document.getElementById('submit-btn');
        const nextBtn = document.getElementById('next-btn');
        const feedbackEl = document.getElementById('feedback');
        const timerProgress = document.getElementById('timer-progress');
        const timerText = document.getElementById('timer-text');
        const progressText = document.getElementById('progress-text');
        const quizProgressBar = document.getElementById('quiz-progress-bar');
        const totalQuestionsEl = document.getElementById('total-questions');
        const correctAnswersEl = document.getElementById('correct-answers');
        const incorrectAnswersEl = document.getElementById('incorrect-answers');
        const accuracyEl = document.getElementById('accuracy');
        const resultsTableBody = document.getElementById('results-table-body');
        const restartBtn = document.getElementById('restart-btn');
        const reviewSetupBtn = document.getElementById('review-setup-btn');
        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');
        const dropArea = document.getElementById('drop-area');
        const fileInput = document.getElementById('file-input');
        const browseBtn = document.getElementById('browse-btn');
        const fileInfo = document.getElementById('file-info');
        const fileName = document.getElementById('file-name');
        const fileStatus = document.getElementById('file-status');
        const previewContainer = document.getElementById('preview-container');
        const previewBody = document.getElementById('preview-body');
        const textInputContainer = document.getElementById('text-input-container');
        const multipleChoiceContainer = document.getElementById('multiple-choice-container');
        const optionsGrid = document.getElementById('options-grid');
        const mcFeedback = document.getElementById('mc-feedback');
        const quizTypeOptions = document.querySelectorAll('.quiz-type-option');
        const languageOptions = document.querySelectorAll('.language-option');
        const themeToggle = document.getElementById('theme-toggle');
        const visitorCounter = document.getElementById('visitor-count');

        // Initialize the app
        function initApp() {
    initializeTheme();
    // initializeVisitorCounter();
    generateVocabularyFields(2);
    setupEventListeners();
    updateLanguageDisplay();

    // ensure initial view is scrolled to top (avoids opening mid-page)
    window.scrollTo(0, 0);
}


        // Initialize theme
        function initializeTheme() {
            document.body.setAttribute('data-theme', state.theme);
            updateThemeToggle();
        }

        // Update theme toggle icon
        function updateThemeToggle() {
            const icon = themeToggle.querySelector('i');
            if (state.theme === 'dark') {
                icon.className = 'fas fa-sun';
                themeToggle.title = 'Switch to light mode';
            } else {
                icon.className = 'fas fa-moon';
                themeToggle.title = 'Switch to dark mode';
            }
        }

        // Toggle theme
        function toggleTheme() {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            document.body.setAttribute('data-theme', state.theme);
            localStorage.setItem('theme', state.theme);
            updateThemeToggle();
        }


        // Generate vocabulary input fields
        function generateVocabularyFields() {
            const count = Math.min(Math.max(parseInt(wordCountInput.value) || 2, 1), 100);

            vocabList.innerHTML = '';
            
            generateBtn.innerHTML = '<span class="loading"></span> Generating...';
            generateBtn.disabled = true;
            
            setTimeout(() => {
                const sampleVocab = languageVocabulary[state.selectedLanguage] || languageVocabulary.japanese;
                
                for (let i = 0; i < count; i++) {
                    const sample = sampleVocab[i % sampleVocab.length];
                    const vocabItem = document.createElement('div');
                    vocabItem.className = 'vocab-item';
                    vocabItem.style.opacity = '0';
                    vocabItem.style.transform = 'translateY(20px)';
                    vocabItem.innerHTML = `
                        <div class="vocab-input">
                            <label><i class="fas fa-language"></i> Target Language Word ${i + 1}</label>
                            <input type="text" class="target-word" placeholder="Word in target language" value="${sample.word}">
                        </div>
                        <div class="vocab-input">
                            <label><i class="fas fa-spell-check"></i> Meaning ${i + 1}</label>
                            <input type="text" class="meaning" placeholder="Meaning in your language" value="${sample.meaning}">
                        </div>
                    `;
                    vocabList.appendChild(vocabItem);
                    
                    // Animate in
                    setTimeout(() => {
                        vocabItem.style.opacity = '1';
                        vocabItem.style.transform = 'translateY(0)';
                        vocabItem.style.transition = 'all 0.3s ease';
                    }, i * 50);
                }
                
                generateBtn.innerHTML = '<i class="fas fa-plus-circle"></i> Generate Input Fields';
                generateBtn.disabled = false;
                startQuizBtn.disabled = false;
            }, 300);
        }

        // Update language display
        function updateLanguageDisplay() {
            // Update sample vocabulary when language changes
            if (state.inputMethod === 'manual') {
                generateVocabularyFields();
            }
        }

        // Collect vocabulary
        function collectVocabulary() {
            state.vocabulary = [];
            
            if (state.inputMethod === 'manual') {
                const wordInputs = document.querySelectorAll('.target-word');
                const meaningInputs = document.querySelectorAll('.meaning');
                
                for (let i = 0; i < wordInputs.length; i++) {
                    const word = wordInputs[i].value.trim();
                    const meaning = meaningInputs[i].value.trim().toLowerCase();
                    
                    if (word && meaning) {
                        const exists = state.vocabulary.some(v => 
                            v.word === word || v.meaning === meaning
                        );
                        
                        if (!exists) {
                            state.vocabulary.push({ word, meaning });
                        }
                    }
                }
            }
            
            return state.vocabulary.length > 0;
        }

        // Start quiz
        function startQuiz() {
            if (state.inputMethod === 'manual' && !collectVocabulary()) {
                showNotification('Please enter at least one vocabulary item with both word and meaning.', 'error');
                return;
            }
            
            if (state.vocabulary.length === 0) {
                showNotification('No vocabulary items to quiz. Please add words and meanings.', 'error');
                return;
            }
            
            if (state.quizType === 'multiple' && state.vocabulary.length < 4) {
                showNotification('Multiple choice requires at least 4 vocabulary items.', 'warning');
                return;
            }
            
            // Reset quiz state
            state.currentQuestion = 0;
            state.score = 0;
            state.results = [];
            
            // Shuffle vocabulary for random order
            shuffleArray(state.vocabulary);
            
            switchSection('quiz');
            displayQuestion();
            startTimer();
        }

        // Display question
        function displayQuestion() {
            if (state.currentQuestion >= state.vocabulary.length) {
                endQuiz();
                return;
            }
            
            const currentItem = state.vocabulary[state.currentQuestion];
            
            // Update progress
            const progress = ((state.currentQuestion + 1) / state.vocabulary.length) * 100;
            progressText.textContent = `Question ${state.currentQuestion + 1} of ${state.vocabulary.length}`;
            quizProgressBar.style.width = `${progress}%`;
            
            // Animate word change
            currentWordEl.style.opacity = '0';
            currentWordEl.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                currentWordEl.textContent = currentItem.word;
                currentWordEl.style.opacity = '1';
                currentWordEl.style.transform = 'scale(1)';
                currentWordEl.style.transition = 'all 0.3s ease';
            }, 150);
            
            setupQuizInterface();
            resetTimer();
        }

        // Setup quiz interface
        function setupQuizInterface() {
            textInputContainer.classList.add('hidden');
            multipleChoiceContainer.classList.add('hidden');
            
            // Reset feedback
            feedbackEl.textContent = '';
            feedbackEl.className = 'feedback';
            mcFeedback.textContent = '';
            mcFeedback.className = 'feedback';
            
            switch (state.quizType) {
                case 'text':
                    setupTextInput();
                    break;
                case 'multiple':
                    setupMultipleChoice();
                    break;
            }
            
            submitBtn.classList.remove('hidden');
            nextBtn.classList.add('hidden');
        }

        // Setup text input
        function setupTextInput() {
            textInputContainer.classList.remove('hidden');
            userAnswerInput.value = '';
            userAnswerInput.focus();
            submitBtn.disabled = false;
        }

        // Setup multiple choice
        function setupMultipleChoice() {
            multipleChoiceContainer.classList.remove('hidden');
            const currentItem = state.vocabulary[state.currentQuestion];
            
            const options = generateMultipleChoiceOptions(currentItem);
            optionsGrid.innerHTML = '';
            
            options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                button.textContent = option;
                button.onclick = () => selectMultipleChoiceOption(button, option);
                optionsGrid.appendChild(button);
            });
            
            submitBtn.disabled = true;
        }

        // Generate multiple choice options
        function generateMultipleChoiceOptions(currentItem) {
            const options = [currentItem.meaning];
            const otherItems = state.vocabulary.filter(item => item.meaning !== currentItem.meaning);
            
            while (options.length < 4 && otherItems.length > 0) {
                const randomIndex = Math.floor(Math.random() * otherItems.length);
                const randomOption = otherItems[randomIndex].meaning;
                
                if (!options.includes(randomOption)) {
                    options.push(randomOption);
                }
                
                otherItems.splice(randomIndex, 1);
            }
            
            shuffleArray(options);
            return options;
        }

        // Select multiple choice option
        function selectMultipleChoiceOption(button, option) {
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.classList.remove('selected');
                btn.style.background = '';
                btn.style.borderColor = '';
            });
            
            button.classList.add('selected');
            button.style.background = 'linear-gradient(135deg, var(--gray-50), var(--card-bg))';
            button.style.borderColor = 'var(--primary)';
            
            submitBtn.disabled = false;
            state.selectedOption = option;
        }

        // Submit answer
        function submitAnswer() {
            if (state.isSubmitting) return;
            state.isSubmitting = true;
            
            const currentItem = state.vocabulary[state.currentQuestion];
            let userAnswer = '';
            
            switch (state.quizType) {
                case 'text':
                    userAnswer = userAnswerInput.value.trim().toLowerCase();
                    break;
                case 'multiple':
                    userAnswer = state.selectedOption || '';
                    break;
            }
            
            if (!userAnswer) {
                showNotification('Please provide an answer before submitting.', 'warning');
                state.isSubmitting = false;
                return;
            }
            
            const isCorrect = checkAnswer(userAnswer, currentItem.meaning);
            
            state.results.push({
                word: currentItem.word,
                userAnswer: userAnswer,
                correctAnswer: currentItem.meaning,
                isCorrect: isCorrect,
                timeSpent: state.totalTime - state.timeLeft
            });
            
            if (isCorrect) {
                state.score++;
            }
            
            showAnswerFeedback(isCorrect, currentItem.meaning, userAnswer);
            clearInterval(state.timer);
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
            disableInputs();
            
            state.autoNextTimeout = setTimeout(() => {
                nextQuestion();
            }, 3000);
            
            state.isSubmitting = false;
        }

        // Check answer
        function checkAnswer(userAnswer, correctAnswer) {
            const user = userAnswer.toLowerCase().trim();
            const correct = correctAnswer.toLowerCase().trim();
            
            if (user === correct) return true;
            
            const userWords = user.split(/\s+/);
            const correctWords = correct.split(/\s+/);
            
            for (const userWord of userWords) {
                for (const correctWord of correctWords) {
                    if (userWord === correctWord) return true;
                    
                    if (userWord.length > 2 && correctWord.length > 2) {
                        if (levenshteinDistance(userWord, correctWord) <= 1) {
                            return true;
                        }
                    }
                }
            }
            
            if (user.includes(correct) || correct.includes(user)) {
                return true;
            }
            
            return false;
        }

        // Levenshtein distance calculation
        function levenshteinDistance(a, b) {
            const matrix = [];
            
            for (let i = 0; i <= b.length; i++) {
                matrix[i] = [i];
            }
            
            for (let j = 0; j <= a.length; j++) {
                matrix[0][j] = j;
            }
            
            for (let i = 1; i <= b.length; i++) {
                for (let j = 1; j <= a.length; j++) {
                    if (b.charAt(i - 1) === a.charAt(j - 1)) {
                        matrix[i][j] = matrix[i - 1][j - 1];
                    } else {
                        matrix[i][j] = Math.min(
                            matrix[i - 1][j - 1] + 1,
                            matrix[i][j - 1] + 1,
                            matrix[i - 1][j] + 1
                        );
                    }
                }
            }
            
            return matrix[b.length][a.length];
        }

        // Show answer feedback
        function showAnswerFeedback(isCorrect, correctAnswer, userAnswer) {
            let feedbackElement;
            
            switch (state.quizType) {
                case 'text':
                    feedbackElement = feedbackEl;
                    break;
                case 'multiple':
                    feedbackElement = mcFeedback;
                    highlightMultipleChoiceAnswers(correctAnswer);
                    break;
            }
            
            if (isCorrect) {
                feedbackElement.className = 'feedback correct';
                feedbackElement.innerHTML = `
                    <i class="fas fa-check-circle"></i> 
                    Correct! Great job!
                `;
            } else {
                feedbackElement.className = 'feedback wrong';
                feedbackElement.innerHTML = `
                    <i class="fas fa-times-circle"></i> 
                    Incorrect. The correct answer is: <strong>"${correctAnswer}"</strong><br>
                    Your answer: "${userAnswer}"
                `;
            }
        }

        // Highlight multiple choice answers
        function highlightMultipleChoiceAnswers(correctAnswer) {
            const options = document.querySelectorAll('.option-btn');
            options.forEach(option => {
                if (option.textContent === correctAnswer) {
                    option.classList.add('correct');
                } else if (option.classList.contains('selected')) {
                    option.classList.add('incorrect');
                }
                option.disabled = true;
            });
        }

        // Disable inputs after submission
        function disableInputs() {
            userAnswerInput.disabled = true;
            
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.disabled = true;
            });
        }

        // Move to next question
        function nextQuestion() {
            clearTimeout(state.autoNextTimeout);
            state.currentQuestion++;
            
            // Re-enable inputs
            userAnswerInput.disabled = false;
            
            displayQuestion();
        }

        // Timer functionality
        function startTimer() {
            state.timeLeft = state.totalTime;
            updateTimerDisplay();
            
            state.timer = setInterval(() => {
                state.timeLeft--;
                updateTimerDisplay();
                
                if (state.timeLeft <= 0) {
                    clearInterval(state.timer);
                    timeUp();
                }
            }, 1000);
        }

        function resetTimer() {
            clearInterval(state.timer);
            startTimer();
        }

        function updateTimerDisplay() {
            const percentage = (state.timeLeft / state.totalTime) * 100;
            timerProgress.style.width = `${percentage}%`;
            timerText.textContent = `${state.timeLeft} seconds remaining`;
            
            // Change color based on time remaining
            if (percentage <= 25) {
                timerProgress.style.background = 'linear-gradient(90deg, var(--accent), var(--accent-light))';
            } else if (percentage <= 50) {
                timerProgress.style.background = 'linear-gradient(90deg, var(--warning), var(--warning-light))';
            } else {
                timerProgress.style.background = 'linear-gradient(90deg, var(--secondary), var(--secondary-light))';
            }
        }

        function timeUp() {
            showNotification('Time\'s up! Moving to next question.', 'warning');
            
            // Record as incorrect with no answer
            const currentItem = state.vocabulary[state.currentQuestion];
            state.results.push({
                word: currentItem.word,
                userAnswer: '(No answer - Time up)',
                correctAnswer: currentItem.meaning,
                isCorrect: false,
                confidence: 0,
                timeSpent: state.totalTime
            });
            
            // Show correct answer
            let feedbackElement;
            switch (state.quizType) {
                case 'text': feedbackElement = feedbackEl; break;
                case 'multiple': feedbackElement = mcFeedback; break;
            }
            
            feedbackElement.className = 'feedback wrong';
            feedbackElement.innerHTML = `
                <i class="fas fa-clock"></i> 
                Time's up! The correct answer was: <strong>"${currentItem.meaning}"</strong>
            `;
            
            if (state.quizType === 'multiple') {
                highlightMultipleChoiceAnswers(currentItem.meaning);
            }
            
            disableInputs();
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
            
            // Auto-advance after 2 seconds
            state.autoNextTimeout = setTimeout(() => {
                nextQuestion();
            }, 2000);
        }

        // End quiz and show results
        function endQuiz() {
            clearInterval(state.timer);
            clearTimeout(state.autoNextTimeout);
            
            calculateResults();
            switchSection('results');
            displayResults();
        }

        // Calculate and display results
        function calculateResults() {
            const total = state.results.length;
            const correct = state.results.filter(r => r.isCorrect).length;
            const incorrect = total - correct;
            const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
            
            totalQuestionsEl.textContent = total;
            correctAnswersEl.textContent = correct;
            incorrectAnswersEl.textContent = incorrect;
            accuracyEl.textContent = `${accuracy}%`;
        }

        // Display detailed results table
        function displayResults() {
            resultsTableBody.innerHTML = '';
            
            state.results.forEach((result, index) => {
                const row = document.createElement('tr');
                row.className = result.isCorrect ? 'correct-row' : 'incorrect-row';
                
                const resultDisplay = result.isCorrect 
                    ? '<i class="fas fa-check" style="color: var(--secondary);"></i> Correct'
                    : '<i class="fas fa-times" style="color: var(--accent);"></i> Incorrect';
                
                row.innerHTML = `
                    <td>${result.word}</td>
                    <td>${result.userAnswer}</td>
                    <td>${result.correctAnswer}</td>
                    <td>${resultDisplay}</td>
                `;
                
                resultsTableBody.appendChild(row);
            });
        }

        // // Switch between sections
        // function switchSection(sectionName) {
        //     document.querySelectorAll('.section').forEach(section => {
        //         section.classList.remove('active');
        //     });
            
        //     document.getElementById(`${sectionName}-section`).classList.add('active');
        // }
        // Switch between sections
function switchSection(sectionName) {
    // hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // show target section
    const target = document.getElementById(`${sectionName}-section`);
    target.classList.add('active');

    // scroll page so the top of the section appears below the fixed nav
    // (accounts for variable nav height)
    const nav = document.querySelector('.fixed-nav');
    const navHeight = nav ? nav.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 12;
    window.scrollTo({ top, behavior: 'smooth' });
}


        // Restart quiz
        function restartQuiz() {
            state.currentQuestion = 0;
            state.score = 0;
            state.results = [];
            clearInterval(state.timer);
            clearTimeout(state.autoNextTimeout);
            
            if (state.vocabulary.length > 0) {
                shuffleArray(state.vocabulary);
                switchSection('quiz');
                displayQuestion();
                startTimer();
            } else {
                switchSection('setup');
            }
        }

        // Utility function to shuffle array
        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        }

        // Show notification
        function showNotification(message, type = 'success') {
            // Remove existing notifications
            document.querySelectorAll('.notification').forEach(notification => {
                notification.remove();
            });
            
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'exclamation-triangle'}"></i>
                ${message}
            `;
            
            document.body.appendChild(notification);
            
            // Auto-remove after 5 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 5000);
        }

        // Handle file selection
        function handleFileSelect(event) {
            const file = event.target.files[0];
            if (file) {
                processFile(file);
            }
        }

        // Process uploaded file
        function processFile(file) {
            fileName.textContent = file.name;
            fileStatus.textContent = 'Processing...';
            fileInfo.style.display = 'block';
            
            const extension = file.name.split('.').pop().toLowerCase();
            
            if (extension === 'csv') {
                processCSV(file);
            } else if (extension === 'xlsx' || extension === 'xls') {
                processExcel(file);
            } else {
                showNotification('Unsupported file format. Please use CSV, XLS, or XLSX files.', 'error');
                fileInfo.style.display = 'none';
            }
        }

        // Process CSV file
        function processCSV(file) {
            Papa.parse(file, {
                complete: function(results) {
                    processFileData(results.data);
                },
                header: false,
                skipEmptyLines: true,
                error: function(error) {
                    showNotification('Error reading CSV file: ' + error.message, 'error');
                    fileInfo.style.display = 'none';
                }
            });
        }

        // Process Excel file
        function processExcel(file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                    const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
                    processFileData(jsonData);
                } catch (error) {
                    showNotification('Error reading Excel file: ' + error.message, 'error');
                    fileInfo.style.display = 'none';
                }
            };
            reader.readAsArrayBuffer(file);
        }

        // Process file data
        function processFileData(data) {
            if (!data || data.length === 0) {
                showNotification('File appears to be empty.', 'error');
                fileInfo.style.display = 'none';
                return;
            }
            
            state.vocabulary = [];
            let validRows = 0;
            
            // Skip header row if it looks like headers
            let startRow = 0;
            if (data[0] && data[0][0] && data[0][1]) {
                const firstRow = data[0];
                if (firstRow[0].toLowerCase().includes('japanese') || 
                    firstRow[0].toLowerCase().includes('word') ||
                    firstRow[1].toLowerCase().includes('meaning') ||
                    firstRow[1].toLowerCase().includes('english')) {
                    startRow = 1;
                }
            }
            
            // Process data rows
            for (let i = startRow; i < data.length; i++) {
                const row = data[i];
                if (row && row.length >= 2 && row[0] && row[1]) {
                    const word = row[0].toString().trim();
                    const meaning = row[1].toString().trim().toLowerCase();
                    
                    if (word && meaning) {
                        // Check for duplicates
                        const exists = state.vocabulary.some(v => 
                            v.word === word || v.meaning === meaning
                        );
                        
                        if (!exists) {
                            state.vocabulary.push({ word, meaning });
                            validRows++;
                        }
                    }
                }
            }
            
            if (validRows === 0) {
                showNotification('No valid vocabulary pairs found in file.', 'error');
                fileInfo.style.display = 'none';
                return;
            }
            
            fileStatus.textContent = `Successfully loaded ${validRows} vocabulary items`;
            showPreview();
            startQuizBtn.disabled = false;
            showNotification(`Successfully imported ${validRows} vocabulary items!`, 'success');
        }

        // Show file preview
        function showPreview() {
            previewContainer.classList.remove('hidden');
            previewBody.innerHTML = '';
            
            // Show first 5 items
            const itemsToShow = Math.min(5, state.vocabulary.length);
            for (let i = 0; i < itemsToShow; i++) {
                const item = state.vocabulary[i];
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.word}</td>
                    <td>${item.meaning}</td>
                `;
                previewBody.appendChild(row);
            }
        }

        // Handle drag over
        function handleDragOver(event) {
            event.preventDefault();
            dropArea.style.borderColor = 'var(--primary)';
            dropArea.style.background = '#f0f8ff';
        }

        // Handle file drop
        function handleFileDrop(event) {
            event.preventDefault();
            dropArea.style.borderColor = 'var(--border)';
            dropArea.style.background = 'var(--gray-50)';
            
            const file = event.dataTransfer.files[0];
            if (file) {
                processFile(file);
            }
        }

        // Switch between tabs
        function switchTab(tabName) {
            tabs.forEach(tab => tab.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
            
            state.inputMethod = tabName;
            startQuizBtn.disabled = true;
            
            if (tabName === 'file') {
                // Reset file input state
                fileInfo.style.display = 'none';
                previewContainer.classList.add('hidden');
            }
        }

        // Select quiz type
        function selectQuizType(type) {
            quizTypeOptions.forEach(option => option.classList.remove('active'));
            document.querySelector(`[data-type="${type}"]`).classList.add('active');
            state.quizType = type;
        }

        // Select language
        function selectLanguage(lang) {
            languageOptions.forEach(option => option.classList.remove('active'));
            document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
            state.selectedLanguage = lang;
            updateLanguageDisplay();
        }

        // Setup event listeners
        function setupEventListeners() {
            // Theme toggle
            themeToggle.addEventListener('click', toggleTheme);
            
            // Generate vocabulary fields
            generateBtn.addEventListener('click', generateVocabularyFields);
            wordCountInput.addEventListener('change', () => {
                startQuizBtn.disabled = true;
            });
            
            // File upload
            browseBtn.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', handleFileSelect);
            
            // Drag and drop
            dropArea.addEventListener('dragover', handleDragOver);
            dropArea.addEventListener('drop', handleFileDrop);
            
            // Quiz controls
            startQuizBtn.addEventListener('click', startQuiz);
            submitBtn.addEventListener('click', submitAnswer);
            nextBtn.addEventListener('click', nextQuestion);
            
            // Text input
            userAnswerInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !submitBtn.disabled) {
                    submitAnswer();
                }
            });
            
            // Results controls
            restartBtn.addEventListener('click', restartQuiz);
            reviewSetupBtn.addEventListener('click', () => switchSection('setup'));
            
            // Navigation buttons
            document.querySelectorAll('[onclick^="switchSection"]').forEach(btn => {
                btn.addEventListener('click', function() {
                    const section = this.getAttribute('onclick').match(/switchSection\('(.*)'\)/)[1];
                    switchSection(section);
                });
            });
            
            // Tab switching
            tabs.forEach(tab => {
                tab.addEventListener('click', () => switchTab(tab.dataset.tab));
            });
            
            // Quiz type selection
            quizTypeOptions.forEach(option => {
                option.addEventListener('click', () => selectQuizType(option.dataset.type));
            });
            
            // Language selection
            languageOptions.forEach(option => {
                option.addEventListener('click', () => selectLanguage(option.dataset.lang));
            });
        }

        // Initialize app when DOM is loaded
        document.addEventListener('DOMContentLoaded', initApp);
    