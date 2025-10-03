// Boost messages
let boosts = {
  body: [
    "You are beautiful exactly as you are. 💖",
    "Your body is strong and capable. 🌸",
    "Every part of you deserves love. 💕"
  ],
  gym: [
    "Every rep counts! 💪",
    "Your effort is paying off! 🌟",
    "Keep moving, you’ve got this! 🏋️‍♀️"
  ],
  study: [
    "Keep going! Knowledge is power. 📚",
    "You’ve got this, one step at a time. ✨",
    "Every minute you study is progress. 📝"
  ],
  emotional: [
    "You are stronger than you think. 🌼",
    "It’s okay to feel; you are not alone. 💛",
    "Take a deep breath — you are doing your best. 🌸"
  ]
};

// Boost function
function boost(type) {
  let messages = boosts[type];
  let randomIndex = Math.floor(Math.random() * messages.length);
  let box = document.getElementById("boostBox");
  box.innerText = messages[randomIndex];

  box.classList.remove("show");
  void box.offsetWidth;
  box.classList.add("show");
}

// Daily assignments
let assignments = [
  "Write down one thing you like about yourself today. 💖",
  "Compliment a friend or family member. 🌸",
  "Take 10 minutes to stretch or walk outside. 🌞",
  "Write down one thing you accomplished today, no matter how small. ✨"
];

// Calculate today's assignment once
let today = new Date();
let dayIndex = today.getDate() % assignments.length;
let todaysAssignment = assignments[dayIndex];

// Show Daily Assignment on button click
function dailyAssignment() {
  let box = document.getElementById("dailyBox");
  box.innerText = todaysAssignment;

  box.classList.remove("show");
  void box.offsetWidth;
  box.classList.add("show");
}

// Quote of the Day
let quotes = [
  "Believe in yourself and all that you are. 💖",
  "You are stronger than you think. 🌸",
  "Take a deep breath — today is your day. ✨",
  "Small steps every day lead to big changes. 💪",
  "You deserve kindness, especially from yourself. 💕"
];

function getQuoteOfTheDay() {
  let date = new Date();
  let dayIndex = date.getDate() % quotes.length;
  let box = document.getElementById("quoteBox");
  box.innerText = quotes[dayIndex];

  box.classList.remove("show");
  void box.offsetWidth;
  box.classList.add("show");
}

// Run on page load
window.onload = function() {
  getQuoteOfTheDay(); // Quote appears automatically
  // dailyAssignment() NOT called here
};
