let selectedOption = null;
let question_no = null;
let selection = false;
let checker = false;
let correct_answers = 0;
let check_done = false;
let progress_bar_width=0;

window.addEventListener("pageshow", function () {
    if (sessionStorage.getItem("quizFinished") === "true") {
        window.location.replace("score.html");
    }
});

let questions = [
    {
        question: "What is the capital of Nepal?",
        options: ["Kathmandu", "Pokhara", "Butwal", "Sindhuli"],
        answer: "Kathmandu"
    },
z
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },

    {
        question: "What is 5 x 6?",
        options: ["25", "30", "35", "40"],
        answer: "30"
    },
    {
        question: "Which is the largest planet in our Solar System?",
        options: ["Earth", "Jupiter", "Saturn", "Neptune"],
        answer: "Jupiter"
    },

    {
        question: "How many days are there in a leap year?",
        options: ["364", "365", "366", "367"],
        answer: "366"
    },

    {
        question: "Which gas do plants absorb during photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: "Carbon dioxide"
    },

    {
        question: "What is the chemical symbol for gold?",
        options: ["Ag", "Au", "Fe", "Cu"],
        answer: "Au"
    },

    {
        question: "Which is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        answer: "2"
    },

    {
        question: "Who developed the theory of general relativity?",
        options: [
            "Isaac Newton",
            "Albert Einstein",
            "Galileo Galilei",
            "Nikola Tesla"
        ],
        answer: "Albert Einstein"
    },

    {
        question: "What is the approximate speed of light in a vacuum?",
        options: [
            "150,000 km/s",
            "200,000 km/s",
            "300,000 km/s",
            "500,000 km/s"
        ],
        answer: "300,000 km/s"
    },

    {
        question: "Which layer of Earth's atmosphere contains most of the ozone layer?",
        options: [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        answer: "Stratosphere"
    },

    {
        question: "What is the value of √(144) + 2³?",
        options: ["16", "18", "20", "22"],
        answer: "20"
    },

    {
        question: "If a clock shows 3:15, what is the smaller angle between its hour and minute hands?",
        options: ["0°", "7.5°", "15°", "22.5°"],
        answer: "7.5°"
    }
]



let x = 0;  //FIRST QUESTION DISPLAY KO LAGI JS FIRST TIME START HUDA
let counter = 0;  //OBJECT BATA QUESTIONS, RA OPTIONS HARU CHANGE GARNA KO LAGI

create_question(counter);

function next() {
    if (selectedOption == null) {
        alert("Please choose one option.");
        return;
    }
    if (checker === false) {
        alert("Please First Check Your Answer.");
        return;
    }
    else {
        reset();
        counter++;
        console.log("progress",progress_bar_width);
        if (counter === (questions.length - 1)) {  //length=2
            document.getElementById("next").innerText = "See scoreboard";
        }
        if (counter < questions.length) {
            create_question();
        }
        else {
            localStorage.setItem("finalScore", correct_answers);
            localStorage.setItem("totalQuestions", questions.length);
            sessionStorage.setItem("quizFinished", "true");
            window.location.href = "score.html";
        };
    }
}


function create_question(x = counter) {
    //questions[0].question, questions[1].question and so on until length of an objects
    document.getElementById("progress-bar").style.width=progress_bar_width + "%";
    document.getElementById("question").innerText = questions[x].question;
    question_no = x;
    progress_bar_width=((question_no+1)/questions.length)*100;
    document.getElementById("progress-text").innerText=`${question_no+1}/${questions.length}`;
    console.log("Question no:",question_no);
    console.log("Length:",questions.length);
    console.log("Counter:", counter);
    create_options(x);
}



function create_options(x) {
    for (let i = 1; i <= 4; i++) {
        document.getElementById("option" + i).innerText = questions[x].options[i - 1];
    }
}



function select(num) {
    if (selection == true) {
        return;
    }
    for (let i = 1; i <= 4; i++) {
        if (num === i) {
            selectedOption = i;
            document.getElementById("option" + i).style.backgroundColor = "blue";
        }
        else {
            document.getElementById("option" + i).style.backgroundColor = "white";
        }
    }

}


function check() {
    if (selectedOption === null) {
        alert("Please choose one option first.");
        return;
    }
    correct(selectedOption);
    selection = true;
    checker = true;
}



function correct(user_selection) {
    if (questions[question_no].options[user_selection - 1] === questions[question_no].answer) {
        document.getElementById("result").innerText = "✅ Correct Answer";
        if (check_done === false) {
            correct_answers++;
            check_done = true;
        }
        else {
            return;
        }
        console.log(correct_answers);
        console.log("Right answer.");
    }
    else {
        document.getElementById("result").innerText = "❌ Incorrect Answer";
        document.getElementById("result").style.color = "red";
        console.log("Wrong answer");
    }
}


function reset() {
    selectedOption = null;
    console.log(selectedOption);
    console.log("X:", x);
    for (let i = 1; i <= 4; i++) {
        document.getElementById("option" + i).style.backgroundColor = "white";
    }
    document.getElementById("result").innerText = "";
    document.getElementById("result").style.color = "#2E8B57";
    selection = false;
    checker = false;
    check_done = false;
}




