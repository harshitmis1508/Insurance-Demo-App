// Find the elements we need by their id in index.html
const welcome = document.getElementById("welcome");
const greetButton = document.getElementById("greet-button");

// Change the welcome message when the button is clicked
greetButton.addEventListener("click", () => {
  welcome.textContent = "Hello from JavaScript! Thanks for clicking.";
});
