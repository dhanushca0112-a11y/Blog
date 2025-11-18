let count = 0;

// Counter functions
function increase() {
  count++;
  document.getElementById("count").textContent = count;
}

function decrease() {
  count--;
  document.getElementById("count").textContent = count;
}

// Random color generator
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Change background color
function change_bg() {
  const newColor = getRandomColor();
  document.body.style.backgroundColor = newColor;
}

// Alert button
document.getElementById("btn").addEventListener("click", function() {
  alert("You clicked the button!");
});

// Subscribe/Unsubscribe
const subscribeBtn = document.getElementById("subscribeBtn");
let isSubscribed = false;

subscribeBtn.addEventListener("click", () => {
  if (!isSubscribed) {
    alert("You are successfully subscribed!");
    subscribeBtn.textContent = "Unsubscribe";
    isSubscribed = true;
  } else {
    alert("You are successfully unsubscribed!");
    subscribeBtn.textContent = "Subscribe";
    isSubscribed = false;
  }
});

// Theme Toggle
const themeBtn = document.getElementById("themeBtn");
const body = document.body;

themeBtn.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.replace("light", "dark");
    themeBtn.textContent = "Switch to Light Mode";
  } else {
    body.classList.replace("dark", "light");
    themeBtn.textContent = "Switch to Dark Mode";
  }
});
