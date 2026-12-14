"use strict";
const input = document.querySelector("#name");
const btn = document.querySelector("#greet");
const msg = document.querySelector("#message");
if (input && btn && msg) {
    btn.addEventListener("click", () => {
        const name = input.value.trim();
        msg.textContent = name ? `Hello, ${name}!` : "Please enter your name.";
    });
}
