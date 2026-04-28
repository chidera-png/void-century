const revealBtn = document.getElementById("revealBtn");
const status = document.getElementById("status");
const board = document.querySelector(".board");
const redactions = document.querySelectorAll(".redacted");

const truths = [
  "Nika connection",
  "Somewhere under the sea",
  "Classified 😶",
  "She can read the actual history"
];

let revealed = false;

revealBtn.addEventListener("click", () => {
  revealed = !revealed;
  board.classList.toggle("revealed", revealed);

  redactions.forEach((item, i) => {
    item.textContent = revealed ? truths[i] : "██████████";
  });

  status.textContent = revealed
    ? "Status: files unsealed. The Gorosei are typing..."
    : "Status: heavily redacted.";

  revealBtn.textContent = revealed ? "REDACT AGAIN" : "UNSEAL FILES";
});
