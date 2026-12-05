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
            if (secondNum === 0) {
                return "can't divide by zero"
            }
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
        if (operator !== "" && secondNumber !== "") {
            if (!calculate()) {
                return;
            }
        }
        operator = button.textContent;
    });
});

const equals = document.querySelector("#equals");
equals.addEventListener("click", () => {
    if (!calculate()) {
        return;
    }
    operator = "";
    justCalculated = true;
});

function calculate() {
    if (firstNumber === "" || secondNumber === "" || operator === "") {
        return false;
    }

    let result = operate(
        operator,
        Number(firstNumber),
        Number(secondNumber)
    );

    if (typeof result === "string") {
        display.textContent = result;
        firstNumber = "";
        operator = "";
        secondNumber = "";
        justCalculated = true;
        return false;
    }

    result = Number(result.toFixed(10));
    display.textContent = result;
    firstNumber = String(result);
    secondNumber = "";
    return true;
}

const point = document.querySelector("#point");

point.addEventListener("click", () => {
    if (justCalculated) {
        firstNumber = "";
        operator = "";
        secondNumber = "";
        justCalculated = false;
    }

    if (operator === "") {
        if (firstNumber.includes(".")) {
            return;
        }

        firstNumber = firstNumber === "" ? "0." : firstNumber + ".";
        display.textContent = firstNumber;
    } else {
        if (secondNumber.includes(".")) {
            return;
        }

        if (secondNumber === "") {
            secondNumber = "0.";
        } else {
            secondNumber += ".";
        }

        display.textContent = secondNumber;
    }
});

const backspace = document.querySelector("#backspace");
backspace.addEventListener("click", () => {
    if (!justCalculated) {
        if (operator === "") {
            firstNumber = firstNumber.slice(0, -1);
            display.textContent = firstNumber;
        } else {
            secondNumber = secondNumber.slice(0, -1);
            display.textContent = secondNumber;
        }
    }
});