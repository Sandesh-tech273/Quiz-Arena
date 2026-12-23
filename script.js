function selectCategory(category){
    sessionStorage.removeItem("quizFinished");
    localStorage.setItem("subject", category);
    window.location.href = "quiz.html";
};


document.getElementById("start-button").addEventListener("click",function(){
    sessionStorage.removeItem("quizFinished");
    localStorage.removeItem("subject");
    window.location.href = "quiz.html";
});



