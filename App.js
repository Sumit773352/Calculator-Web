const input = document.getElementById("input");
const output = document.getElementById("output");
let expression = "";
let lastAnswer = "";

document.querySelectorAll(".buttons button").forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "clear") {
      expression = "";
      input.textContent = "";
      output.textContent = "0";
    } else if (value === "del") {
      expression = expression.slice(0, -1);
      input.textContent = expression;
    } else if (value === "ans") {
      expression += lastAnswer;
      input.textContent = expression;
    } else if (value === "±") {
      if (expression) {
        expression = `-1*(${expression})`;
        input.textContent = expression;
      }
    } else if (value === "√") {
      expression += "Math.sqrt(";
      input.textContent = expression;
    } else if (value === "ENTER") {
      try {
        let result = eval(expression.replace(/√/g, "Math.sqrt"));
        output.textContent = result;
        lastAnswer = result;
      } catch {
        output.textContent = "Error";
      }
    } else {
      expression += value;
      input.textContent = expression;
    }
  });
});
