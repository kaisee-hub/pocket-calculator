"use strict";
let left = null,
  operator = null,
  fresh = true;
const display = document.querySelector("#display");
function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  return b === 0 ? NaN : a / b;
}
function press(key) {
  if (key === "C") {
    display.textContent = "0";
    left = operator = null;
    fresh = true;
    return;
  }
  if (key === "Backspace") {
    display.textContent = display.textContent.slice(0, -1) || "0";
    return;
  }
  if (/^[0-9.]$/.test(key)) {
    if (fresh || display.textContent === "Error") {
      display.textContent = key === "." ? "0." : key;
      fresh = false;
    } else if (!(key === "." && display.textContent.includes(".")))
      display.textContent += key;
    return;
  }
  const value = Number(display.textContent);
  if (!Number.isFinite(value)) return;
  if (operator && !fresh) {
    const result = calculate(left, value, operator);
    display.textContent = Number.isFinite(result)
      ? String(Number(result.toPrecision(12)))
      : "Error";
  }
  left = Number(display.textContent);
  operator = key === "=" ? null : key;
  fresh = true;
}
for (const key of [
  "7",
  "8",
  "9",
  "4",
  "5",
  "6",
  "1",
  "2",
  "3",
  "0",
  ".",
  "=",
  "+",
  "-",
  "*",
  "/",
  "C",
  "Backspace",
]) {
  const button = document.createElement("button");
  button.textContent = key;
  button.addEventListener("click", () => press(key));
  document.querySelector("#keys").append(button);
}
document.addEventListener("keydown", (event) => {
  const key =
    event.key === "Enter" ? "=" : event.key === "Escape" ? "C" : event.key;
  if (/^[0-9.+*/=-]$/.test(key) || ["C", "Backspace"].includes(key)) {
    event.preventDefault();
    press(key);
  }
});
