const readline = require("readline-sync");


function getOperation() {
  while (true) {
    let operation = readline.question("What operation would you like to perform? (+, -, *, /): ");

    if (["+", "-", "*", "/"].includes(operation)) {
      return operation;
    } else {
      console.log("That is not a valid operation. Please try again.");
    }
  }
}


function getNumber(prompt) {
  while (true) {
    let input = readline.question(prompt);
    let number = parseFloat(input);

    if (!isNaN(number)) {
      return number;
    } else {
      console.log("This is not a number. Please try again.");
    }
  }
}

function calculate(operation, num1, num2) {
  switch (operation) {
    case "+": return num1 + num2;
    case "-": return num1 - num2;
    case "*": return num1 * num2;
    case "/": return num1 / num2;
    default: return null; 
  }
}


function main() {
  const operation = getOperation();
  const firstNum = getNumber("Please enter the first number: ");
  const secondNum = getNumber("Please enter the second number: ");

  const result = calculate(operation, firstNum, secondNum);
  console.log(`The result is: ${result}`);
}

main();
