function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let firstNumber = "";
let operator = "";
let secondNumber = "";
let justCalculated = false;

function operate(operator, firstNum, secondNum) {
    switch (operator) {
        case "+":
            return add(firstNum, secondNum);
        case "-":
            return subtract(firstNum, secondNum);
        case "*":
            return multiply(firstNum, secondNum);
        case "/":
            return divide(firstNum, secondNum);
        default:
            console.log("Wrong operator");
    }
}

const display = document.querySelector("#display");

const numButtons = document.querySelectorAll(".num");
numButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (justCalculated) {
            firstNumber = "";
            operator = "";
            secondNumber = "";
            justCalculated = false;
        }
        if (operator === "") {
            firstNumber += button.textContent;
            display.textContent = firstNumber;
        } else {
            if (secondNumber === "") {
                display.textContent = "";
            }
            secondNumber += button.textContent;
            display.textContent = secondNumber;
        }
    });
});

const clear = document.querySelector("#clear-btn");
clear.addEventListener("click", () => {
    firstNumber = "";
    operator = "";
    secondNumber = "";
    justCalculated = false;
    display.textContent = "";
});

const operatorButtons = document.querySelectorAll(".operator");
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (justCalculated) {
            justCalculated = false;
        }
        
        operator = button.textContent;
    });
});

const equals = document.querySelector("#equals");
equals.addEventListener("click", () => {
    const result = operate(
        operator,
        Number(firstNumber),
        Number(secondNumber)
    );
    display.textContent = result;
    firstNumber = String(result);
    secondNumber = "";
    operator = "";
    justCalculated = true;
});