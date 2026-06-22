var firstNumberInput = document.getElementById("first-number");
var secondNumberInput = document.getElementById("second-number");
var resultBox = document.getElementById("calculator-result");
var operationButtons = document.querySelectorAll(".operation");

function showResult(message, isError) {
  resultBox.textContent = message;
  resultBox.className = isError ? "result message error" : "result";
}

function calculate(operation) {
  var firstValue = firstNumberInput.value;
  var secondValue = secondNumberInput.value;

  if (firstValue === "" || secondValue === "") {
    showResult("Introduce los dos numeros.", true);
    return;
  }

  var firstNumber = Number(firstValue);
  var secondNumber = Number(secondValue);
  var result = 0;

  if (operation === "sum") {
    result = firstNumber + secondNumber;
  } else if (operation === "subtract") {
    result = firstNumber - secondNumber;
  } else if (operation === "multiply") {
    result = firstNumber * secondNumber;
  } else if (operation === "divide") {
    if (secondNumber === 0) {
      showResult("No se puede dividir entre cero.", true);
      return;
    }
    result = firstNumber / secondNumber;
  }

  showResult("Resultado: " + result, false);
}

for (var i = 0; i < operationButtons.length; i++) {
  operationButtons[i].addEventListener("click", function () {
    calculate(this.dataset.operation);
  });
}
