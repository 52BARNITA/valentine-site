const questions = [
{
    question: "Who is absolute 'Boss' in this relationship?",
    options: ["Obviously You", "Me", "My Mom"],
    answer: 0
},
{
    question: "Who fights a lot in this relationship?",
    options: ["Always You", "Me", "No One"],
    answer: 0
},
{
    question: "Who is super romantic in this relationship?",
    options: ["Always You", "Me", "Both"],
    answer: 0
},
{
    question: "Where do I plan to spend the rest of my life?",
    options: ["France", "In Your Heart", "On Mars"],
    answer: 0
}];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

// Load Questions
function loadQuestions(){
  optionsEl.innerHTML = "";  // 💥 CLEAR OLD OPTIONS
  resultEl.innerText = "";      // 💥 CLEAR OLD RESULT

const current = questions[currentQuestion];

  questionEl.innerText = current.question;

  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.onclick = () => checkAnswer(index);
    optionsEl.appendChild(btn);
  });
}

let container;

document.addEventListener("DOMContentLoaded", () => {
  container = document.getElementById("heartContainer");
  loadQuestions();
});

let rainInterval = null; // only one interval

function createHeart() {
    if(!container) return; // prevents crash
  const heart = document.createElement("span");

  const emojis = ["❤️","💖","💘","💙","✨"];
  heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];

  heart.classList.add("heart");

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = (Math.random() * 20 + 15) + "px";
  heart.style.top = "-20px"; // start from top
  const duration = Math.random() * 3 + 2;
  heart.style.animationDuration = duration + "s";

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

function startLoveRain() {
  if (!container) return;

  if (rainInterval) clearInterval(rainInterval);

  rainInterval = setInterval(createHeart, 150);
  console.log("rain started");
  setTimeout(() => {
    clearInterval(rainInterval);
    rainInterval = null;
  }, 5000);
}

//check Answer
function checkAnswer(selectedIndex){
  const correct = questions[currentQuestion].answer;
  const buttons = optionsEl.querySelectorAll("button");
  buttons.forEach(btn => btn.disabled = true);
    if(selectedIndex === correct){
        resultEl.innerText = "Correct! You're so smart!😍";
        score++;
        startLoveRain();
    }else{
        resultEl.innerText = "Oohoo! please try again🤪";
    }
//Auto next after 1 sec
setTimeout(() => {
    currentQuestion++;
    if(currentQuestion< questions.length){
        loadQuestions();
    }else{
        showScore();
    }
}, 1000);
} 

//Show final score
function showScore(){
    questionEl.innerText = "Yay! You passed the test! You really love me!🥹❤️";
    optionsEl.innerHTML = ""; 
    resultEl.innerText = "";
    scoreEl.innerText = `Your Score: ${score} / ${questions.length}`;
    startLoveRain();
}

