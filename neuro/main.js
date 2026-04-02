
let theme = "dark";  // global variable

// -------------------
// Function Declaration
// -------------------
function greetUser(name) {
  console.log(`Welcome to NeuroFocus, ${name}!`);
}

// -------------------
// Arrow Function
// -------------------
const showFeature = (feature) => {
  console.log(`Feature clicked: ${feature}`);
}

// -------------------
// Local State Example
// -------------------
function toggleTheme() {
  let message = "Switching theme"; // local variable
  console.log(message);
  theme = theme === "dark" ? "light" : "dark";
  document.body.style.background = theme === "dark" ? "#0d0d0d" : "#f0f0f0";
  document.body.style.color = theme === "dark" ? "#fff" : "#000";
}

// -------------------
// Function State Example
// -------------------
function counter() {
  let count = 0; // function state
  return function() {
    count++;
    console.log(`Button clicked ${count} times`);
  }
}
const clickCounter = counter();

// -------------------
// Event Listeners
// -------------------

// Hero section button
document.querySelector("#start-btn").addEventListener("click", () => {
  greetUser("Student");   // Function Declaration
  toggleTheme();          // Local & Global State
  clickCounter();         // Function State
  showFeature("Hero");    // Arrow Function
  alert("Welcome to NeuroFocus!");
});

// Features cards
document.querySelectorAll(".feature-card").forEach(card => {
  card.addEventListener("click", () => {
    showFeature(card.textContent);
  });
});