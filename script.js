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

const MAX_INPUT_LENGTH = 15;

const display = document.querySelector("#display");

function canAppend(number) {
    return number.length < MAX_INPUT_LENGTH;
}

function clearCalculator() {
    firstNumber = "";
    operator = "";
    secondNumber = "";
    justCalculated = false;
    display.textContent = "";
}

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
            return NaN;
    }
}

// Number buttons
const numButtons = document.querySelectorAll(".num");

numButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (justCalculated) {
            clearCalculator();
        }

        const digit = button.textContent;

        if (operator === "") {
            if (!canAppend(firstNumber)) return;

            if (firstNumber === "0") {
                if (digit === "0") return;
                firstNumber = digit;
            } else {
                firstNumber += digit;
            }

            display.textContent = firstNumber;
        } else {
            if (!canAppend(secondNumber)) return;

            if (secondNumber === "0") {
                if (digit === "0") return;
                secondNumber = digit;
            } else {
                secondNumber += digit;
            }

            display.textContent = secondNumber;
        }
    });
});

// Clear button
const clear = document.querySelector("#clear-btn");
clear.addEventListener("click", clearCalculator);

// Calculate function
function calculate() {
    if (firstNumber === "" || secondNumber === "" || operator === "") {
        return false;
    }

    const result = operate(
        operator,
        Number(firstNumber),
        Number(secondNumber)
    );

    if (operator === "/" && Number(secondNumber) === 0) {
        display.textContent = "Nice try! Can't divide by zero.";
        firstNumber = "";
        operator = "";
        secondNumber = "";
        justCalculated = true;
        return false;
    }

    if (!Number.isFinite(result)) {
        display.textContent = "Result too large";
        firstNumber = "";
        operator = "";
        secondNumber = "";
        justCalculated = true;
        return false;
    }

    const roundedResult = Number(result.toPrecision(10));

    display.textContent = String(roundedResult);
    firstNumber = String(roundedResult);
    secondNumber = "";

    return true;
}

// Operator buttons
const operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (firstNumber === "") return;

        if (justCalculated) {
            justCalculated = false;
        }

        // Evaluate only if both operands are present.
        // Otherwise, replace the previous operator.
        if (operator !== "" && secondNumber !== "") {
            if (!calculate()) return;
        }

        operator = button.textContent;
    });
});

// Equals button
const equals = document.querySelector("#equals");

equals.addEventListener("click", () => {
    if (!calculate()) return;

    operator = "";
    justCalculated = true;
});

// Decimal button
const point = document.querySelector("#point");

point.addEventListener("click", () => {
    if (justCalculated) {
        clearCalculator();
    }

    if (operator === "") {
        if (firstNumber.includes(".")) return;
        if (!canAppend(firstNumber)) return;

        firstNumber = firstNumber === ""
            ? "0."
            : firstNumber + ".";

        display.textContent = firstNumber;
    } else {
        if (secondNumber.includes(".")) return;
        if (!canAppend(secondNumber)) return;

        secondNumber = secondNumber === ""
            ? "0."
            : secondNumber + ".";

        display.textContent = secondNumber;
    }
});

// Backspace button
const backspace = document.querySelector("#backspace");

backspace.addEventListener("click", () => {
    if (justCalculated) return;

    if (operator === "") {
        firstNumber = firstNumber.slice(0, -1);
        display.textContent = firstNumber;
    } else {
        secondNumber = secondNumber.slice(0, -1);
        display.textContent = secondNumber;
    }
});



document.addEventListener("keydown", (event) => {
    const key = event.key;

    // Prevent default browser behavior for calculator keys
    if (
        /^[0-9]$/.test(key) ||
        ["+", "-", "*", "/", "=", "Enter", "Backspace", "Escape", "."].includes(key)
    ) {
        event.preventDefault();
    }

    // Number keys
    if (/^[0-9]$/.test(key)) {
        const button = [...numButtons].find(
            button => button.textContent === key
        );

        button?.click();
    }

    // Operator keys
    if (["+", "-", "*", "/"].includes(key)) {
        const button = [...operatorButtons].find(
            button => button.textContent === key
        );

        button?.click();
    }

    // Equals: Enter or =
    if (key === "Enter" || key === "=") {
        equals.click();
    }

    // Clear: Escape
    if (key === "Escape") {
        clear.click();
    }

    // Backspace
    if (key === "Backspace") {
        backspace.click();
    }

    // Decimal point
    if (key === ".") {
        point.click();
    }
});
