const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let current = "";
let previous = "";
let operator = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    // numbers + decimal
    if (!isNaN(value) || value === ".") {
      if (value === "." && current.includes(".")) return;
      current += value;
      updateDisplay();
      return;
    }

    if (value === "AC") {
      current = "";
      previous = "";
      operator = "";
      updateDisplay();
      return;
    }

    if (value === "±") {
      current = (parseFloat(current) * -1).toString();
      updateDisplay();
      return;
    }

    if (value === "%") {
      current = (parseFloat(current) / 100).toString();
      updateDisplay();
      return;
    }

    // operators
    if (["+", "−", "×", "÷"].includes(value)) {
      if (current === "") return;
      if (previous !== "") calculate();

      operator = value;
      previous = current;
      current = "";  // ready for next number

      updateDisplay();
      return;
    }

    if (value === "=") {
      calculate();
      updateDisplay();
    }
  });
});

function calculate() {
  let a = parseFloat(previous);
  let b = parseFloat(current);
  if (isNaN(a) || isNaN(b)) return;

  switch (operator) {
    case "+": current = (a + b).toString(); break;
    case "−": current = (a - b).toString(); break;
    case "×": current = (a * b).toString(); break;
    case "÷": current = (a / b).toString(); break;
  }

  previous = "";
  operator = "";
}

function updateDisplay() {
  if (previous && operator) {
    result.textContent = previous + operator + current;   // 88+ or 88+4
  } else {
    result.textContent = current || "0";
  }
}
