
const API_URL = "http://127.0.0.1:8000";

const topics = [
    "Variables & Data Types",
    "Input & Output",
    "Operators",
    "If-Else Statements",
    "Loops",
    "Functions",
    "Lists",
    "Tuples & Sets",
    "Dictionaries",
    "Basic Problem Solving"
];

const lessons = {
    "Variables & Data Types": "A variable is a named storage location for data.\n\nExample:\nname = 'Satyam'\nage = 20\n\nPython automatically identifies the data type.\n\nCommon types:\n• int: Whole numbers\n• float: Decimal numbers\n• str: Text\n• bool: True or False",
    "Input & Output": "Input allows a program to receive information from a user.\n\nExample:\nname = input('Enter your name: ')\nprint('Hello', name)\n\nThe input() function receives information, while print() displays it.",
    "Operators": "Operators perform operations on values.\n\nExamples:\n+ Addition\n- Subtraction\n* Multiplication\n/ Division\n% Modulus\n== Equal to\n> Greater than\n\nExample:\nresult = 10 + 5\nprint(result)",
    "If-Else Statements": "If-else statements help a program make decisions.\n\nExample:\nage = 18\n\nif age >= 18:\n    print('Adult')\nelse:\n    print('Minor')\n\nPython executes the appropriate block depending on the condition.",
    "Loops": "Loops repeat a block of code.\n\nExample:\nfor i in range(5):\n    print(i)\n\nThis prints numbers from 0 to 4.\n\nTwo common loops are for loops and while loops.",
    "Functions": "A function is a reusable block of code.\n\nExample:\ndef greet():\n    print('Hello!')\n\ngreet()\n\nThe def keyword defines a function. Calling the function executes it.",
    "Lists": "A list stores multiple values in one variable.\n\nExample:\nfruits = ['Apple', 'Mango', 'Banana']\nprint(fruits[0])\n\nLists are ordered and can be modified.",
    "Tuples & Sets": "A tuple stores an ordered collection that cannot be modified after creation.\n\nExample:\ncolors = ('red', 'blue')\n\nA set stores unique values.\n\nExample:\nnumbers = {1, 2, 3, 3}\nprint(numbers)\n\nDuplicate values are removed from sets.",
    "Dictionaries": "A dictionary stores data as key-value pairs.\n\nExample:\nstudent = {\n    'name': 'Satyam',\n    'age': 20\n}\n\nprint(student['name'])\n\nDictionaries are useful for organizing related information.",
    "Basic Problem Solving": "Problem solving means breaking a problem into smaller steps.\n\nA useful approach:\n1. Understand the problem.\n2. Identify the inputs.\n3. Plan the logic.\n4. Write the code.\n5. Test the result.\n\nPractice regularly to improve your programming skills."
};


const practiceQuestions = [
    {
        topic: "Variables & Data Types",
        question: "Create a Python variable called age and assign it the value 20.",
        answer: "age = 20",
        explanation: "Use the assignment operator (=) to store 20 in the variable age.",
        hints: [
            "You need to create a variable named age.",
            "Python uses the equals sign (=) to assign values.",
            "Write the variable name, followed by =, followed by 20."
        ]
    },
    {
        topic: "Input & Output",
        question: "Which Python function displays text on the screen?",
        answer: "print",
        explanation: "The print() function displays output.",
        hints: [
            "Think about the function used to show output.",
            "It is commonly written with parentheses.",
            "Its name starts with the letter p."
        ]
    },
    {
        topic: "Operators",
        question: "What is the result of 10 % 3?",
        answer: "1",
        explanation: "The modulus operator returns the remainder. 10 divided by 3 leaves remainder 1.",
        hints: [
            "The % symbol is called the modulus operator.",
            "It gives you the remainder after division.",
            "Divide 10 by 3 and look at what remains."
        ]
    },
    {
        topic: "If-Else Statements",
        question: "Write the condition to check whether age is greater than or equal to 18.",
        answer: "age >= 18",
        explanation: "The >= operator means greater than or equal to.",
        hints: [
            "Start with the variable name age.",
            "You need an operator that checks both greater than and equal to.",
            "The operator is >=."
        ]
    },
    {
        topic: "Loops",
        question: "Which Python loop is commonly used to iterate through a list?",
        answer: "for",
        explanation: "A for loop iterates through the elements of a list.",
        hints: [
            "Think about looping through a collection.",
            "Python has two common loop types: for and while.",
            "The answer is the loop that directly iterates over list elements."
        ]
    },
    {
        topic: "Functions",
        question: "Which keyword is used to define a Python function?",
        answer: "def",
        explanation: "The def keyword is used to define a function.",
        hints: [
            "Python uses a special keyword before a function name.",
            "A function definition begins with this keyword.",
            "It is a three-letter keyword beginning with d."
        ]
    },
    {
        topic: "Lists",
        question: "What is the index of the first element in a Python list?",
        answer: "0",
        explanation: "Python uses zero-based indexing.",
        hints: [
            "Python indexing does not start at one.",
            "The first element has the smallest possible index.",
            "The answer is zero."
        ]
    },
    {
        topic: "Tuples & Sets",
        question: "Which collection type stores unique elements?",
        answer: "set",
        explanation: "A set stores unique elements and removes duplicates.",
        hints: [
            "Think about a collection that does not allow duplicates.",
            "It is one of Python's built-in collection types.",
            "The answer is a three-letter word."
        ]
    },
    {
        topic: "Dictionaries",
        question: "Which data structure stores information in key-value pairs?",
        answer: "dictionary",
        explanation: "A dictionary stores data using keys and their associated values.",
        hints: [
            "Think about storing a student's name and marks together.",
            "This structure uses keys to access values.",
            "It is one of Python's built-in data structures."
        ]
    },
    {
        topic: "Basic Problem Solving",
        question: "What should you do first when solving a programming problem?",
        answer: "understand",
        explanation: "First understand the problem, its requirements and expected output.",
        hints: [
            "Don't start coding immediately.",
            "First identify what the problem is asking.",
            "You should first understand the problem."
        ]
    }
];


let currentPractice = null;
let hintIndex = 0;
let correct = 0;
let attempted = 0;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;

// Populate topic dropdowns
function populateTopics() {
    const selectors = ["learnTopic", "practiceTopic"];

    selectors.forEach(id => {
        const select = document.getElementById(id);

        topics.forEach(topic => {
            const option = document.createElement("option");
            option.value = topic;
            option.textContent = topic;
            select.appendChild(option);
        });
    });

    const container = document.getElementById("dashboardTopics");

    topics.forEach((topic, index) => {
        const item = document.createElement("div");
        item.className = "topic-item";
        item.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span>${topic}`;
        container.appendChild(item);
    });
}

// Navigation
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.section === pageId
        );
    });

    const titles = {
        dashboard: "Dashboard",
        learn: "Learn Python",
        practice: "Practice Python",
        quiz: "Python Quiz",
        progress: "My Progress"
    };

    document.getElementById("pageTitle").textContent =
        titles[pageId] || "Dashboard";

    updateProgress();

    if (pageId === "dashboard") {
    loadAnalytics();
}

if (pageId === "dashboard") {
    loadRecommendations();
}

if (pageId === "dashboard") {
    loadPerformanceCharts();
}

 if (pageId === "dashboard") {
    loadLearningProgressChart();

}
}
document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.section);
    });
});

// Learning mode
function startLearning() {
    const topic = document.getElementById("learnTopic").value;
    const level = document.getElementById("learnLevel").value;

    const output = document.getElementById("lessonOutput");

    output.textContent =
        `TOPIC: ${topic}\nLEVEL: ${level}\n\n` +
        lessons[topic] +
        "\n\nThis is the starter lesson content. AI-generated explanations will be connected in a later development step.";
}

// Practice mode

async function startPractice() {
    const topic = document.getElementById("practiceTopic").value;
    const level = document.getElementById("practiceLevel").value;

    const output = document.getElementById("practiceOutput");
    const feedback = document.getElementById("practiceFeedback");
    const hintOutput = document.getElementById("practiceHint");
    const counter = document.getElementById("hintCounter");

    currentPractice = null;
    hintIndex = 0;

    document.getElementById("practiceAnswer").value = "";
    feedback.textContent = "";
    hintOutput.textContent = "Your hints will appear here.";
    counter.textContent = "Hints used: 0/3";

    output.textContent = "Gemini is generating your question...";

    try {
        const response = await fetch(`${API_URL}/generate-practice`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                topic: topic,
                level: level
            })
        });

        const responseText = await response.text();

let data = {};

try {
    data = responseText ? JSON.parse(responseText) : {};
} catch {
    data = {
        detail: responseText || "The server returned an empty response."
    };
}

if (!response.ok) {
    throw new Error(
        data.detail || `Server error: ${response.status}`
    );
}

        currentPractice = data;

        output.textContent =
            "TOPIC: " + topic +
            "\nDIFFICULTY: " + level +
            "\n\nYOUR QUESTION:\n\n" + data.question;

    } catch (error) {
        output.textContent =
            "Unable to generate question: " + error.message;
    }
}



async function checkPractice() {
    if (!currentPractice) {
        alert("Please generate a practice question first.");
        return;
    }

    const answerInput = document.getElementById("practiceAnswer");
    const feedback = document.getElementById("practiceFeedback");

    const answer = answerInput.value.trim();

    if (!answer) {
        alert("Please enter your answer.");
        return;
    }

    const topic = document.getElementById("practiceTopic").value;
    const level = document.getElementById("practiceLevel").value;

    feedback.textContent = "VentureTutor AI is evaluating your answer...";

    try {
        const response = await fetch(`${API_URL}/evaluate-answer`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                topic: topic,
                question: currentPractice.question,
                expected_answer: currentPractice.answer,
                student_answer: answer,
                level: level
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Answer evaluation failed."
            );
        }

        attempted++;

        if (data.is_correct) {
            correct++;
        }

        feedback.textContent =
            (data.is_correct ? "CORRECT! Great work!\n\n" :
                "NOT QUITE. Keep learning!\n\n") +
            "Score: " + data.score + "/100\n\n" +
            "Feedback:\n" + data.feedback + "\n\n" +
            "Mistakes:\n" + data.mistakes + "\n\n" +
            "Suggestion:\n" + data.suggestion + "\n\n" +
            "Explanation:\n" + data.explanation;

        updateProgress();

    } catch (error) {
        feedback.textContent =
            "Unable to evaluate your answer: " + error.message;
    }
}


function showPracticeHint() {
    if (!currentPractice) {
        alert("Generate a practice question first.");
        return;
    }

    const hintOutput = document.getElementById("practiceHint");
    const counter = document.getElementById("hintCounter");

    if (hintIndex >= currentPractice.hints.length) {
        hintOutput.textContent =
            "All three hints have been used. Try solving the question now!";
        return;
    }

    hintOutput.textContent =
        "HINT " + (hintIndex + 1) + ": " +
        currentPractice.hints[hintIndex];

    hintIndex++;

    counter.textContent =
        "Hints used: " + hintIndex + "/3";
}

// Quiz mode
function startQuiz() {
    quizQuestions = [
        {
            question: "Which keyword defines a function?",
            options: ["function", "def", "create", "method"],
            answer: "def"
        },
        {
            question: "What is the output of print(2 + 3)?",
            options: ["23", "5", "2 + 3", "Error"],
            answer: "5"
        },
        {
            question: "Which data type stores True or False?",
            options: ["int", "str", "bool", "float"],
            answer: "bool"
        },
        {
            question: "What does len() return?",
            options: ["A value's length", "A data type", "A loop", "A variable"],
            answer: "A value's length"
        },
        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "$"],
            answer: "#"
        }
    ];

    quizIndex = 0;
    quizScore = 0;

    showQuizQuestion();
}

function showQuizQuestion() {
    const output = document.getElementById("quizOutput");

    if (quizIndex >= quizQuestions.length) {
        attempted += quizQuestions.length;
        correct += quizScore;

        output.innerHTML = `
            <h3>Quiz Completed!</h3>
            <p>Your score: ${quizScore}/${quizQuestions.length}</p>
            <p>Accuracy: ${Math.round(
                quizScore / quizQuestions.length * 100
            )}%</p>
            <button class="primary-btn" onclick="startQuiz()">
                Try Again
            </button>
        `;

        updateProgress();
        return;
    }

    const question = quizQuestions[quizIndex];

    output.innerHTML = `
        <p>Question ${quizIndex + 1} of ${quizQuestions.length}</p>
        <h3>${question.question}</h3>
        <div id="quizOptions"></div>
        <p id="quizFeedback"></p>
    `;

    const options = document.getElementById("quizOptions");

    question.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "secondary-btn";
        button.style.display = "block";
        button.style.width = "100%";
        button.style.marginTop = "10px";
        button.textContent = option;

        button.onclick = () => selectQuizAnswer(option, button);

        options.appendChild(button);
    });
}

function selectQuizAnswer(selected, clickedButton) {
    const question = quizQuestions[quizIndex];
    const feedback = document.getElementById("quizFeedback");

    const buttons = document.querySelectorAll("#quizOptions button");

    buttons.forEach(button => {
        button.disabled = true;
        button.style.opacity = "0.6";
    });

    if (selected === question.answer) {
        quizScore++;
        feedback.textContent = "Correct! Well done.";
    } else {
        feedback.textContent = "Incorrect. Correct answer: " + question.answer;
    }

    clickedButton.style.borderColor =
        selected === question.answer ? "#42d9a0" : "#ff7373";

    const nextButton = document.createElement("button");
    nextButton.className = "primary-btn";
    nextButton.style.marginTop = "18px";
    nextButton.textContent = "Next Question →";

    nextButton.onclick = () => {
        quizIndex++;
        showQuizQuestion();
    };

    document.getElementById("quizOutput").appendChild(nextButton);
}

// Progress tracking
function updateProgress() {
    const accuracy = attempted === 0
        ? 0
        : Math.round((correct / attempted) * 100);

    document.getElementById("correctCount").textContent = correct;
    document.getElementById("attemptCount").textContent = attempted;
    document.getElementById("progressAttempts").textContent = attempted;
    document.getElementById("progressCorrect").textContent = correct;
    document.getElementById("accuracy").textContent = accuracy + "%";

    document.getElementById("progressBar").style.width =
        accuracy + "%";
}

function resetProgress() {
    if (!confirm("Are you sure you want to reset your progress?")) {
        return;
    }

    correct = 0;
    attempted = 0;

    updateProgress();
}

// Backend connection check
async function checkBackend() {
    const status = document.getElementById("apiStatus");
    const dot = document.querySelector(".status-dot");

    try {
        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {
            throw new Error("Backend error");
        }

        const data = await response.json();

        status.textContent = data.status === "healthy"
            ? "Backend Connected"
            : "Backend Issue";

        dot.style.background =
            data.status === "healthy" ? "#42d9a0" : "#ef4444";

    } catch (error) {
        status.textContent = "Backend Offline";
        dot.style.background = "#ef4444";
    }
}

// Initialize application
populateTopics();
updateProgress();
checkBackend();

async function askGemini() {
    const questionInput = document.getElementById("aiQuestion");
    const output = document.getElementById("aiTutorOutput");
    const levelInput = document.getElementById("learnLevel");

    const question = questionInput.value.trim();
    const level = levelInput.value;

    if (!question) {
        output.textContent = "Please enter a Python question first.";
        return;
    }

    output.textContent = "VentureTutor AI is thinking...";

    try {
        const response = await fetch(`${API_URL}/tutor`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question,
                level: level
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Something went wrong.");
        }

        output.textContent = data.answer;

    } catch (error) {
        output.textContent =
            "Unable to connect to Gemini: " + error.message;
    }
}


let chatHistory = [];

window.sendChatMessage = async function () {
    const input = document.getElementById("chatInput");
    const messagesBox = document.getElementById("chatMessages");
    const level = document.getElementById("chatLevel").value;

    const message = input.value.trim();

    if (!message) {
        alert("Please enter a message.");
        return;
    }

    const userMessage = document.createElement("p");
    userMessage.textContent = "You: " + message;
    messagesBox.appendChild(userMessage);

    chatHistory.push({
        role: "user",
        content: message
    });

    input.value = "";

    const loading = document.createElement("p");
    loading.textContent = "VentureTutor AI is thinking...";
    messagesBox.appendChild(loading);

    try {
        const response = await fetch(`${API_URL}/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: chatHistory,
                level: level
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Chat request failed.");
        }

        loading.remove();

        const aiMessage = document.createElement("p");
        aiMessage.textContent = "VentureTutor AI: " + data.reply;
        messagesBox.appendChild(aiMessage);

        chatHistory.push({
            role: "assistant",
            content: data.reply
        });

    } catch (error) {
        loading.textContent = "Error: " + error.message;
        chatHistory.pop();
    }

    messagesBox.scrollTop = messagesBox.scrollHeight;
};

window.clearChat = function () {
    chatHistory = [];

    const messagesBox = document.getElementById("chatMessages");

    messagesBox.textContent =
        "VentureTutor AI: Hello! Ask me anything about Python.";
};

async function loadAnalytics() {
    const attempts = document.getElementById("analyticsAttempts");
    const accuracy = document.getElementById("analyticsAccuracy");
    const strongest = document.getElementById("strongestTopic");
    const weakest = document.getElementById("weakestTopic");
    const topicOutput = document.getElementById("topicAnalytics");

    try {
        topicOutput.textContent = "Loading analytics...";

        const response = await fetch(
            `${API_URL}/performance-analytics`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Unable to load analytics.");
        }

        attempts.textContent = data.total_attempts;
        accuracy.textContent = data.overall_accuracy + "%";

        if (data.topics.length === 0) {
            strongest.textContent = "Not available";
            weakest.textContent = "Not available";
            topicOutput.textContent = "No practice attempts recorded yet.";
            return;
        }

        const sortedTopics = [...data.topics].sort(
            (a, b) => b.average_score - a.average_score
        );

        strongest.textContent = sortedTopics[0].topic;
        weakest.textContent = sortedTopics[sortedTopics.length - 1].topic;

        topicOutput.replaceChildren();

        data.topics.forEach(topic => {
            const item = document.createElement("p");

            item.textContent =
                topic.topic +
                " | Attempts: " + topic.total_attempts +
                " | Average Score: " + topic.average_score +
                "/100 | Accuracy: " + topic.accuracy + "%";

            topicOutput.appendChild(item);
        });

    } catch (error) {
        topicOutput.textContent =
            "Analytics error: " + error.message;
    }
}

async function loadRecommendations() {
    const output = document.getElementById("recommendationOutput");

    if (!output) {
        console.error("recommendationOutput element not found.");
        return;
    }

    try {
        output.textContent = "Analysing your learning performance...";

        const response = await fetch(
            `${API_URL}/learning-recommendations`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Unable to load recommendations."
            );
        }

        output.replaceChildren();

        if (!data.recommendations || data.recommendations.length === 0) {
            output.textContent =
                "Start practising to receive personalized recommendations!";
            return;
        }

        data.recommendations.forEach(item => {
            const card = document.createElement("div");

            const heading = document.createElement("h3");
            heading.textContent = item.topic;

            const priority = document.createElement("p");
            priority.textContent = "Priority: " + item.priority;

            const reason = document.createElement("p");
            reason.textContent = item.reason;

            card.appendChild(heading);
            card.appendChild(priority);
            card.appendChild(reason);

            output.appendChild(card);
        });

    } catch (error) {
        output.textContent =
            "Recommendation error: " + error.message;
    }
}

let topicChart = null;
let accuracyChart = null;

async function loadPerformanceCharts() {
    try {
        const response = await fetch(
            `${API_URL}/performance-analytics`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Unable to load chart data.");
        }

        if (typeof Chart === "undefined") {
            throw new Error("Chart.js did not load. Check your internet connection.");
        }

        const topics = data.topics || [];

        const topicCanvas =
            document.getElementById("topicPerformanceChart");

        const accuracyCanvas =
            document.getElementById("accuracyChart");

        if (!topicCanvas || !accuracyCanvas) {
            console.error("Chart canvas elements were not found.");
            return;
        }

        // Remove previous charts before refreshing
        if (topicChart) topicChart.destroy();
        if (accuracyChart) accuracyChart.destroy();

        // Topic-wise average score chart
        topicChart = new Chart(topicCanvas, {
            type: "bar",
            data: {
                labels: topics.map(item => item.topic),
                datasets: [{
                    label: "Average Score",
                    data: topics.map(item => item.average_score),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });

        // Correct vs incorrect attempts
        const correct = topics.reduce(
            (sum, item) => sum + (Number(item.correct_attempts) || 0), 0
        );

        const incorrect = Math.max(
            0,
            data.total_attempts - correct
        );

        accuracyChart = new Chart(accuracyCanvas, {
            type: "doughnut",
            data: {
                labels: ["Correct", "Incorrect"],
                datasets: [{
                    data: [correct, incorrect],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

    } catch (error) {
        console.error("Chart loading error:", error);
    }
}

let learningProgressChart = null;

async function loadLearningProgressChart() {
    try {
        const response = await fetch(
            `${API_URL}/learning-progress`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load learning progress.");
        }

        if (typeof Chart === "undefined") {
            throw new Error("Chart.js did not load.");
        }

        const progress = data.progress || [];

        const canvas = document.getElementById(
            "learningProgressChart"
        );

        if (!canvas) return;

        if (learningProgressChart) {
            learningProgressChart.destroy();
        }

        learningProgressChart = new Chart(canvas, {
            type: "line",
            data: {
                labels: progress.map((item, index) => {
                    const date = new Date(item.created_at);

                    return isNaN(date.getTime())
                        ? `Attempt ${index + 1}`
                        : date.toLocaleString();
                }),
                datasets: [{
                    label: "Practice Score",
                    data: progress.map(item => Number(item.score)),
                    borderWidth: 2,
                    tension: 0.3,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });

    } catch (error) {
        console.error("Learning progress chart error:", error);
    }
}