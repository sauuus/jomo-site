// Romantic Breakout Game

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const winBg = document.getElementById("winBackground");
const loseBg = document.getElementById("loseBackground");
const tryAgainLink = document.getElementById("tryAgainLink");
const gameMessage = document.getElementById("gameMessage");

// Game variables
let ballRadius, x, y, dx, dy;
let paddleHeight, paddleWidth, paddleX;
let brickRowCount, brickColumnCount, brickWidth, brickHeight, brickPadding, brickOffsetTop, brickOffsetLeft;
let bricks, score, gameWon;

function initGame() {
  ballRadius = 8;
  x = canvas.width / 2;
  y = canvas.height - 30;
  dx = 4;
  dy = -4;

  paddleHeight = 10;
  paddleWidth = 70;
  paddleX = (canvas.width - paddleWidth) / 2;

  brickRowCount = 3;
  brickColumnCount = 5;
  brickWidth = 60;
  brickHeight = 15;
  brickPadding = 10;
  brickOffsetTop = 30;
  brickOffsetLeft = 30;

  score = 0;
  gameWon = false;

  bricks = [];
  for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickRowCount; r++) {
      bricks[c][r] = { x: 0, y: 0, status: 1 };
    }
  }

  // Hide win/lose images and message
  winBg.classList.remove("show");
  loseBg.classList.remove("show");
  gameMessage.textContent = "";
  tryAgainLink.style.display = "none";

  draw(); // start the game loop
}

// Event listener for Try Again link
tryAgainLink.addEventListener("click", function (e) {
  e.preventDefault(); // prevent page jump
  initGame();
});

// Mouse movement for paddle
canvas.addEventListener("mousemove", function (e) {
  const rect = canvas.getBoundingClientRect();
  let relativeX = e.clientX - rect.left;
  if (relativeX > 0 && relativeX < canvas.width) {
    paddleX = relativeX - paddleWidth / 2;
  }
});

// Game logic functions (drawBall, drawPaddle, drawBricks, collisionDetection) stay mostly the same
function drawBall() {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y - ballRadius / 2, x - ballRadius, y - ballRadius / 2, x - ballRadius, y);
  ctx.bezierCurveTo(x - ballRadius, y + ballRadius / 2, x, y + ballRadius, x, y + ballRadius * 1.5);
  ctx.bezierCurveTo(x, y + ballRadius, x + ballRadius, y + ballRadius / 2, x + ballRadius, y);
  ctx.bezierCurveTo(x + ballRadius, y - ballRadius / 2, x, y - ballRadius / 2, x, y);
  ctx.fillStyle = "#ff4d6d";
  ctx.fill();
}

function drawPaddle() {
  ctx.beginPath();
  ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight);
  ctx.fillStyle = "#c7773b";
  ctx.fill();
  ctx.closePath();
}

function drawBricks() {
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      let b = bricks[c][r];
      if (b.status === 1) {
        let brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
        let brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
        b.x = brickX;
        b.y = brickY;
        ctx.beginPath();
        ctx.rect(brickX, brickY, brickWidth, brickHeight);
        ctx.fillStyle = "#ffb6c1";
        ctx.fill();
        ctx.closePath();
      }
    }
  }
}

function collisionDetection() {
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      let b = bricks[c][r];
      if (b.status === 1 && x > b.x && x < b.x + brickWidth && y > b.y && y < b.y + brickHeight) {
        dy = -dy;
        b.status = 0;
        score++;

        if (score === brickRowCount * brickColumnCount) {
          gameWon = true;
          gameMessage.textContent = "You broke through all my walls ❤️";

          document.getElementById("winBackground").classList.add("show");
        }
      }
    }
  }
}

function draw() {
  if (gameWon) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBricks();
  drawBall();
  drawPaddle();
  collisionDetection();

  if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) dx = -dx;
  if (y + dy < ballRadius) dy = -dy;
  else if (y + dy > canvas.height - ballRadius) {
    if (x > paddleX && x < paddleX + paddleWidth) {
      dy = -dy;
    } else {
      gameMessage.textContent = "Oops… my heart slipped.";
      loseBg.classList.add("show");
      tryAgainLink.style.display = "inline"; // show Try Again
      return;
    }
  }

  x += dx;
  y += dy;

  requestAnimationFrame(draw);
}

// Initialize game on page load
initGame();


// Reasons generator
const reasons = [
  "You make me laugh",
  "You support my dreams",
  "You look cute when you’re sleepy",
  "You always listen to my rants",
  "You make normal days special",
  "You’re my safe place",
  "You’re my ATM",
  "You give the best hugs",
  "You have big d",
  "You exist"
];

const reasonBtn = document.getElementById("reasonBtn");
const reasonText = document.getElementById("reasonText");

reasonBtn.onclick = () => {
  const random = reasons[Math.floor(Math.random() * reasons.length)];
  reasonText.textContent = random;
};


// Compatibility Test
const loveFill = document.getElementById("loveFill");
const lovePercent = document.getElementById("lovePercent");
const loveImage = document.getElementById("loveImage");

const quizData = [
  {
    question: "Who said 'I love you' first?",
    answers: ["Joyu", "Sau"],
    correct: 1
  },
  {
    question: "What is your idea of an ideal date?",
    answers: ["Dinner Date", "Gym + Burger Lunch", "Night Stay", "Movie"],
    correct: 2
  },
  {
    question: "Who is more dramatic?",
    answers: ["JO", "Sau", "Both equally chaotic"],
    correct: 2
  },
  {
    question: "Burger or MOMO?",
    answers: ["Burger", "MOMO"],
    correct: 0
  },
  {
    question: "Trying out a new restaurant or cooking a meal together at home?",
    answers: ["New Restaurant", "Cooking"],
    correct: 1
  },
  {
    question: "Do you believe in love at first sight",
    answers: ["Yes", "NO"],
    correct: 1
  },
  {
    question: "If you have to choose, would you rather go to past or to the future?",
    answers: ["Past", "Future"],
    correct: 1
  },
  {
    question: "What’s the sexiest outfit I’ve ever worn",
    answers: ["Naked always", "Black Dress Gifted", "Any other outfit"],
    correct: 0
  },
  {
    question: "Do you see yourself more as a “stay rooted” or “keep moving” kind of person??",
    answers: ["Stay", "Moving"],
    correct: 1
  },
  {
    question: "If you have to choose between listening to Taylor Swift whole day or watching rom -com only for 1 year?",
    answers: ["Taylor Swift", "Rom-com"],
    correct: 0
  }
];

let currentQuestion = 0;
let quizScore = 0;

const questionBox = document.getElementById("questionBox");
const answersBox = document.getElementById("answersBox");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionBox.textContent = q.question;
  answersBox.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.onclick = () => selectAnswer(index);
    answersBox.appendChild(btn);
  });
}

function selectAnswer(index) {
  if (index === quizData[currentQuestion].correct) {
    quizScore++;
  }
  nextBtn.style.display = "inline-block";
}

nextBtn.onclick = () => {
  currentQuestion++;
  nextBtn.style.display = "none";

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
};

function showResults() {
  document.getElementById("quizContainer").style.display = "none";
  resultBox.style.display = "block";

  const percentage = Math.round((quizScore / quizData.length) * 100);

  resultText.textContent =
    "You got " + quizScore + " out of " + quizData.length + " correct 😌";

  lovePercent.textContent = percentage + "% Love Match 💕";
  loveFill.style.width = percentage + "%";
// IMAGE CONDITIONS

  if (quizScore === 0) {
    loveImage.src = "images/zero.jpg";
  }
  else if (quizScore > 0 && quizScore < 5) {
    loveImage.src = "images/k.jpg";
  }
  else if (quizScore === 5) {
    loveImage.src = "images/fifty.jpg";
  }
  else if (quizScore > 5 && quizScore < quizData.length) {
    loveImage.src = "images/seventy.jpg";
  }
  else if (quizScore === quizData.length) {
    loveImage.src = "images/hundred.jpg";
    resultText.textContent = "100% Compatible 💕 You know us perfectly!";
  }
  else {
    // fallback (like 80%, 90%, etc)
    loveImage.src = "images/k.jpg";
  }
}


const restartBtn = document.getElementById("restartBtn");

restartBtn.onclick = function () {
  // Reset values
  currentQuestion = 0;
  quizScore = 0;

  // Hide result
  resultBox.style.display = "none";

  // Show quiz again
  document.getElementById("quizContainer").style.display = "block";

  // Load first question again
  loadQuestion();
};


loadQuestion();



let slideIndex = 0;
const slides = document.querySelectorAll("#slideshow .slide");

function showSlides() {
  slides.forEach((slide) => (slide.style.display = "none")); // hide all
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].style.display = "block"; // show current slide
  setTimeout(showSlides, 3000); // change every 3 seconds
}

// Start slideshow
showSlides();

