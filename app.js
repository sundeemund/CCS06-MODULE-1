const nameInput = document.querySelector("#name");
const button = document.querySelector("#greet");
const clearButton = document.querySelector("#clear");
const message = document.querySelector("#message");

message.textContent = "Enter your name to begin.";

button.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") {
    message.textContent = "Please enter your name.";
    return;
  }
  message.textContent = `Hello, ${name}!`;
});

clearButton.addEventListener("click", () => {
  nameInput.value = "";
  message.textContent = "";
});