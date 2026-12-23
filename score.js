let score = localStorage.getItem("finalScore");
let totalQuestion = localStorage.getItem("totalQuestions");
let percentage=Math.round(((score)/totalQuestion)*100);
let degree=((percentage)/100)*360;
let initial_degree=0;
let animation = setInterval(function () {
    initial_degree++;
    document.querySelector(".progress-circle").style.background=`conic-gradient(blueviolet 0deg ${initial_degree}deg, gray ${initial_degree}deg 360deg)`;
    if (initial_degree >= degree) {
    clearInterval(animation);
}
}, 5);

document.getElementById("score").innerText = ` ${score} / ${totalQuestion}`;
if(percentage>=0 && percentage<=33.33){
    document.getElementById("performance").innerHTML="Keep Practicing";
    document.getElementById("message").innerHTML="Every attempt is a step towards improvement. Keep going!";
}
else if(percentage>=33.33 && percentage<=66.66){
    document.getElementById("performance").innerHTML="Good Work";
    document.getElementById("message").innerHTML="You're making great progress. Keep it up!";
}
else{
    document.getElementById("performance").innerHTML="Excellent";
    document.getElementById("message").innerHTML="Outstanding performance! You've got a strong understanding!";
}


//FOR CIRCLE
document.querySelector(".progress-value").innerText=percentage + "%";
function reset(){
    window.location.href="index.html";
    localStorage.removeItem("subject");
    sessionStorage.removeItem("quizFinished");
}