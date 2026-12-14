const input = document.querySelector<HTMLInputElement>("#name");
const btn = document.querySelector<HTMLButtonElement>("#greet");
const msg = document.querySelector<HTMLParagraphElement>("#message");

if (input && btn && msg) {
  btn.addEventListener("click", () => {
    const name: string = input.value.trim();
    msg.textContent = name ? `Hello, ${name}!` : "Please enter your name.";
  });
}
