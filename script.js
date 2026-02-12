// Love counter
let love = 0;
const loveBtn = document.getElementById("loveBtn");
const loveNumber = document.getElementById("loveNumber");

loveBtn.onclick = () => {
  love++;
  loveNumber.textContent = love;

  if (love > 20) {
    loveNumber.textContent = "Infinite ♾️";
  }
};

// Reasons generator
const reasons = [
  "You make me laugh",
  "You support my dreams",
  "You look cute when you’re sleepy",
  "You always listen to my rants",
  "You make normal days special",
  "You’re my safe place",
  "You give the best hugs",
  "You exist"
];

const reasonBtn = document.getElementById("reasonBtn");
const reasonText = document.getElementById("reasonText");

reasonBtn.onclick = () => {
  const random = reasons[Math.floor(Math.random() * reasons.length)];
  reasonText.textContent = random;
};
