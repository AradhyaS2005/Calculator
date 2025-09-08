const display = document.getElementById("display");
const numbers = document.querySelectorAll(".num");
const operators = document.querySelectorAll(".special")
numbers.forEach(button => {
  button.addEventListener("click", () => {
    display.value += button.textContent; // append number to display
  });
});
operators.forEach(button => {
  button.addEventListener("click", () => {
    // If display is empty, don't allow operator except "-"
    if (display.value === "" && button.textContent !== "-") return;

    display.value += button.textContent;
  });
});

document.getElementById("clear").addEventListener("click", () => {
  display.value = "";
});
document.getElementById("decimal").addEventListener("click", () => {
  if (!display.value.includes(".")) display.value += ".";
});
document.getElementById('equals').addEventListener('click', function() {
  let expression = display.value
    .replace(/x/g, '*')
    .replace(/÷/g, '/');
  try {
    let result = math.evaluate(expression);
    display.value = result;
  } catch (error) {
    display.value = 'Error';
  }
});



