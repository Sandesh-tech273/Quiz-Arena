let selectedOption = null;
let question_no=null;
let selection=false;
let checker=false;
let questions = [
    {
        question: "What is the capital of Nepal?",
        options: ["Kathmandu", "Pokhara", "Butwal", "Sindhuli"],
        answer: "Kathmandu"
    },

    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },

    {
        question: "What is 5 x 6?",
        options: ["25", "30", "35", "40"],
        answer: "30"
    }
]

let x = 0;  //FIRST QUESTION DISPLAY KO LAGI JS FIRST TIME START HUDA
let counter = 0;  //OBJECT BATA QUESTIONS, RA OPTIONS HARU CHANGE GARNA KO LAGI

create_question(counter);

function next(){
    if(selectedOption==null){
        alert("Please choose one option.");
        return;
    }
    if(checker===false){
        alert("Please First Check Your Answer.");
        return;
    }
    else{
    reset();
    counter++;
    if(counter===(questions.length)){  //length=2
        document.getElementById("next").innerText="See scoreboard.";
    }
    else{
        create_question();
    }
}
}

function create_question(x = counter) {
        //questions[0].question, questions[1].question and so on until length of an objects
        document.getElementById("question").innerText = questions[x].question;
        question_no=x;
        console.log("Counter:",counter);
        create_options(x);
}



function create_options(x) {
    for (let i = 1; i <= 4; i++) {
        document.getElementById("option" + i).innerText = questions[x].options[i - 1];
    }
}



function select(num) {
    if(selection==true){
        return;
    }
    for (let i = 1; i <= 4; i++) {
        if (num === i) {
            selectedOption=i;
            document.getElementById("option" + i).style.backgroundColor = "blue";
        }
        else {
            document.getElementById("option" + i).style.backgroundColor = "white";
        }
    }

}


function check(){
    if(selectedOption===null){
        alert("Please choose one option first.");
        return;
    }
    correct(selectedOption);
    selection=true;
    checker=true;
}



function correct(user_selection) {
    if (questions[question_no].options[user_selection-1] === questions[question_no].answer) {
        document.getElementById("result").innerText="✅ Correct Answer";
        console.log("Right answer.");
    }
    else{
        document.getElementById("result").innerText="❌ Incorrect Answer";
        document.getElementById("result").style.color="red";
        console.log("Wrong answer");
    }
}


function reset(){
    selectedOption=null;
    console.log(selectedOption);
    console.log("X:",x);
    for (let i = 1; i <= 4; i++) {
            document.getElementById("option" + i).style.backgroundColor = "white";
        }
    document.getElementById("result").innerText="";
    selection=false;
}




