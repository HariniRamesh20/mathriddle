const riddles = [
    {
        riddle: "Q1: I am an odd number. Take away one letter and I become even. What number am I? (நான் ஒரு ஒற்றை எண். என்னிலிருந்து ஒரு எழுத்தை நீக்கினால், நான் இரட்டை எண்ணாக மாறுவேன். நான் எந்த எண்?)",
        answer: "seven",
        explanation: "The number 'seven' becomes 'even' when you remove the letter 's'."
    },
    {
        riddle: "Q2: What single digit appears most frequently between the numbers 1 and 1000? (1 முதல் 1000 வரை உள்ள எண்களில், எந்த ஒற்றை இலக்கம் அதிக முறை தோன்றுகிறது?)",
        answer: "1",
        explanation: "The digit '1' appears 301 times. All other digits (2-9) appear 300 times each. (The digit 0 appears 192 times)."
    },
    {
        riddle: "Q3: Using only addition, how can you add eight 8s to get the number 1,000? (கூட்டலை மட்டுமே பயன்படுத்தி, எட்டு '8'களை எப்படி 1000 ஆக மாற்றுவீர்கள்?)",
        answer: "888+88+8+8+8",
        explanation: "The only combination is 888 + 88 + 8 + 8 + 8 = 1000."
    },
    {
        riddle: "Q4: A farmer has 19 sheep. All but 7 die. How many are left? (ஒரு விவசாயிக்கு 19 ஆடுகள் உள்ளன. 7 ஆடுகளைத் தவிர மற்ற அனைத்தும் இறந்துவிட்டன. இப்போது எத்தனை ஆடுகள் உயிருடன் உள்ளன?)",
        answer: "7",
        explanation: "'All but 7 die' means that 7 sheep are still alive."
    },
    {
        riddle: "Q5: If 3 cats can catch 3 mice in 3 minutes, how many cats would catch 100 mice in 100 minutes? (3 பூனைகள் 3 நிமிடங்களில் 3 எலிகளைப் பிடிக்குமானால், 100 நிமிடங்களில் 100 எலிகளைப் பிடிக்க எத்தனை பூனைகள் தேவை?)",
        answer: "3",
        explanation: "One cat catches 1 mouse in 3 minutes. Therefore, 3 cats catch 3 mice in 3 minutes. In 100 minutes, 3 cats can catch 100 mice."
    },
    {
        riddle: "Q6: I am a three-digit number. My second digit is four times bigger than the third digit. My first digit is three less than my second digit. What number am I? (நான் ஒரு மூன்று இலக்க எண். எனது இரண்டாவது இலக்கம் எனது மூன்றாவது இலக்கத்தை விட நான்கு மடங்கு பெரியது. எனது முதல் இலக்கம் எனது இரண்டாவது இலக்கத்தை விட மூன்று குறைவாக உள்ளது. நான் எந்த எண்?)",
        answer: "141",
        explanation: "The third digit must be 1 (since 2*4=8 and 8-3=5, but 1*4=4 and 4-3=1). The number is 141."
    },
    {
        riddle: "Q7: What is the largest number you can write using only two digits? (இரண்டு இலக்கங்களை மட்டும் பயன்படுத்தி உங்களால் எழுதக்கூடிய மிகப் பெரிய எண் எது?)",
        answer: "99",
        explanation: "The largest two digit number is 99."
    },
    {
        riddle: "Q8: What can you put between 7 and 8 so that the result is greater than 7 but less than 8? (7 மற்றும் 8 க்கு இடையில் என்ன குறியீட்டைச் சேர்த்தால், வரும் விடை 7-ஐ விட அதிகமாகவும், 8-ஐ விட குறைவாகவும் இருக்கும்?)",
        answer: ".",
        explanation: "Putting a decimal point (.) between 7 and 8 gives you 7.8, which is greater than 7 but less than 8."
    },
    {
        riddle: "Q9: I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I? (எனக்கு நகரங்கள் உள்ளன, வீடுகள் இல்லை. எனக்கு மலைகள் உள்ளன, மரங்கள் இல்லை. எனக்கு நீர் உள்ளது, மீன் இல்லை. நான் என்ன?)",
        answer: "map",
        explanation: "The answer is a map, which displays cities, mountains, and water bodies but none of the actual features."
    },
    {
        riddle: "Q10: Divide 30 by half and add 10. What is the result? 30-ஐ பாதியால் வகுத்து, அதனுடன் 10-ஐக் கூட்டவும். வரும் விடை என்ன?",
        answer: "70",
        explanation: "Dividing by half means multiplying by 2. So, (30 / 0.5) + 10 = (30 * 2) + 10 = 60 + 10 = 70."
    }
];

let currentRiddleIndex = 0;
// Array to store user's answer for each question (initially all null)
let userAnswers = new Array(riddles.length).fill(null); 

// Helper function to clean and standardize the user's input
function sanitize(input) {
    if (input === null || input === undefined) return '';
    // Allow numbers, letters, and basic math symbols for flexible answers
    return String(input)
        .toLowerCase()
        .replace(/[^A-Za-z0-9\.\+\-\*\^]/g, ''); 
}

function updateQuizDisplay() {
    const riddleData = riddles[currentRiddleIndex];
    
    // 1. Update Question Text
    document.getElementById('riddle-text').textContent = riddleData.riddle;
    
    // 2. Update Question Number
    document.getElementById('current-q-number').textContent = currentRiddleIndex + 1;
    document.getElementById('total-q-number').textContent = riddles.length;

    // 3. Populate Input Field with Saved Answer
    const savedAnswer = userAnswers[currentRiddleIndex] || '';
    document.getElementById('user-answer').value = savedAnswer;
    
    // 4. Update Button Visibility (Prevent going back from Q1)
    document.getElementById('prev-btn').disabled = currentRiddleIndex === 0;

    // 5. Show/Hide Score and Next buttons on the last question
    if (currentRiddleIndex === riddles.length - 1) {
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('score-btn').style.display = 'inline-block';
    } else {
        document.getElementById('next-btn').style.display = 'inline-block';
        document.getElementById('score-btn').style.display = 'none';
    }
    
    // Clear feedback message on navigation
    document.getElementById('feedback-message').textContent = '';
}

function submitAnswer() {
    const userAnswer = document.getElementById('user-answer').value.trim();
    const feedbackElement = document.getElementById('feedback-message');
    
    if (userAnswer === "") {
        feedbackElement.textContent = "Please enter an answer before submitting.";
        feedbackElement.className = 'incorrect';
        return;
    }

    // Save the submitted answer to the array
    userAnswers[currentRiddleIndex] = userAnswer;
    
    // Simple check for instant feedback
    const correctAnswers = riddles[currentRiddleIndex].answer;
    let isCorrect = sanitize(userAnswer) === sanitize(correctAnswers);
    
    // Custom check for Q3 (checking if it can be evaluated to 1000 and uses eight 8s)
    if (riddles[currentRiddleIndex].riddle.includes("Q3") && userAnswer.match(/8/g) && userAnswer.match(/8/g).length === 8) {
        try {
             if (eval(userAnswer.replace(/[^0-9\+\-\*\/]/g, '')) === 1000) {
                isCorrect = true;
            }
        } catch (e) {
            isCorrect = false;
        }
    }
    
    if (isCorrect) {
        feedbackElement.textContent = "✅ Answer Saved! (Looks Correct)";
        feedbackElement.className = 'correct';
    } else {
        feedbackElement.textContent = "❌ Answer Saved! (Needs Review)";
        feedbackElement.className = 'incorrect';
    }
}

function nextRiddle() {
    if (currentRiddleIndex < riddles.length - 1) {
        currentRiddleIndex++;
        updateQuizDisplay();
    }
}

function previousRiddle() {
    if (currentRiddleIndex > 0) {
        currentRiddleIndex--;
        updateQuizDisplay();
    }
}

function showResults() {
    let correctCount = 0;
    let incorrectCount = 0;
    const reviewHTML = [];

    // Calculate Score and Build Review
    riddles.forEach((riddle, index) => {
        const userAnswer = userAnswers[index];
        const correctAnswers = riddle.answer;
        
        let isCorrect = sanitize(userAnswer) === sanitize(correctAnswers);

        // Re-check Q3 logic for final scoring
        if (riddle.riddle.includes("Q3") && userAnswer && userAnswer.match(/8/g) && userAnswer.match(/8/g).length === 8) {
            try {
                 if (eval(userAnswer.replace(/[^0-9\+\-\*\/]/g, '')) === 1000) {
                    isCorrect = true;
                }
            } catch (e) {
                isCorrect = false;
            }
        }

        if (isCorrect) {
            correctCount++;
        } else {
            incorrectCount++;
            
            // Generate Review Item for Incorrect Answers
            reviewHTML.push(`
                <div class="review-item">
                    <h4>${riddle.riddle}</h4>
                    <p><strong>Your Answer:</strong> ${userAnswer || "No Answer Submitted"}</p>
                    <p><strong>Correct Answer:</strong> ${riddle.answer}</p>
                    <p><strong>Explanation:</strong> ${riddle.explanation}</p>
                </div>
            `);
        }
    });

    // Update Results Display
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('incorrect-count').textContent = incorrectCount;
    document.getElementById('final-score').textContent = correctCount;
    document.getElementById('review-area').innerHTML = reviewHTML.join('');

    // Toggle View (Hide quiz, show results)
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('results-container').style.display = 'block';
}

function goBackToQuiz() {
    // Toggle View (Hide results, show quiz)
    document.getElementById('results-container').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    
    // Update display to show the last question attended
    updateQuizDisplay(); 
}


// Initialize the quiz when the page loads
window.onload = function() {
    updateQuizDisplay();
};