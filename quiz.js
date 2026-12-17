let questions = [
    {
        question: "What is the capital of Nepal?",
        options: ["Kathmandu","Pokhara","Butwal","Sindhuli"],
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

let x=0;  //FIRST QUESTION DISPLAY KO LAGI JS FIRST TIME START HUDA
let counter=0;  //OBJECT BATA QUESTIONS, RA OPTIONS HARU CHANGE GARNA KO LAGI
if(x===0){
    count(counter);
}
function count(x=counter){  
    console.log(x);
    if(x===(questions.length)){
        document.getElementById("next-button").innerText="Finish and See Score";
    }
    else{       //questions[0].question, questions[1].question and so on until length of an objects
        document.getElementById("question").innerText=questions[x].question;
        options(x);
        counter++;
    }
    console.log(counter);
}

function options(x){
    document.getElementById("option1").innerText=questions[x].options[0];
    document.getElementById("option2").innerText=questions[x].options[1];
    document.getElementById("option3").innerText=questions[x].options[2];
    document.getElementById("option4").innerText=questions[x].options[3];
}