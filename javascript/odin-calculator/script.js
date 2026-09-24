function addNumbers(first, second) {
    let sum = +first + +second;

    if (sum && sum % 1 !== 0) {
        sum = sum.toFixed(4);
    }

    screen.textContent = sum;
    return sum;
}

function subtractNumbers(first, second) {
    let difference = +first - +second;

    if (difference && difference % 1 !== 0) {
        difference = difference.toFixed(4);
    }

    screen.textContent = difference;
    return difference;
}

function multiplyNumbers(first, second) {
    let product = +first * +second;

    if (product && product % 1 !== 0) {
        product = product.toFixed(4);
    }

    screen.textContent = product;
    return product;
}

function divideNumbers(first, second) {
    if (second == 0) {
        screen.textContent = "ERROR";
    } else {
        let quotient = +first / +second;

        if (quotient && quotient % 1 !== 0) {
            quotient = quotient.toFixed(4)
        }

        screen.textContent = quotient;
        return quotient;
    }
}

let previousNumber = 0;
let operator = ""
let nextNumber = 0

let operatorPressed = false;
let equalsPressed = false;

function operate(operator, first, second) {
    switch (operator) {
        case "+":
            return addNumbers(first, second);
        case "-":
            return subtractNumbers(first, second);
        case "*":
            return multiplyNumbers(first, second);
        case "/":
            return divideNumbers(first, second);
    };
}

function getOperationInput(operation) {
    let button = operation
    operatorPressed = true;

    if (!previousNumber) {
        operator = button.value;
        previousNumber = screen.textContent;
    } else if (!nextNumber && screen.textContent == previousNumber) {
        operator = button.value;
    } else {
        if (!equalsPressed) {
            nextNumber = screen.textContent;
            previousNumber = operate(operator, previousNumber, nextNumber);
        }
        operator = button.value;
        equalsPressed = false;
        nextNumber = 0;
    }
}

function calculateInput() {
    equalsPressed = true;

    if (!nextNumber && !operatorPressed && operator) {
        nextNumber = screen.textContent;
        previousNumber = operate(operator, previousNumber, nextNumber);
    } else if (nextNumber) {
        previousNumber = operate(operator, previousNumber, nextNumber);
    }
}

function getNumberInput(number) {
    let button = number;

    if (operatorPressed) {
        clearScreen();
        operatorPressed = false;
    } else if (equalsPressed) {
        allClearNumbers();
        equalsPressed = false;
    }

    if (screen.textContent === "0") {
        screen.textContent = screen.textContent.slice(0, -1);
    }

    screen.textContent += button.textContent;
}

function getDecimalPointInput(input) {
    let button = input;

    if (operatorPressed) {
        clearScreen();
        operatorPressed = false;
    }

    if (!screen.textContent.includes(".")) {
        screen.textContent += button.textContent;
    }
}

function filterInput(event) {
    let button = event.target;
    let key = event.key;
    let operations = "+-*/";

    switch (button.className) {
        case "operation":
            getOperationInput(button);
            break;
        case "equals":
            calculateInput();
            break;
        case "number":
            getNumberInput(button);
            break;
        case "decimal-point":
            getDecimalPointInput(button);
            break;
    }

    if (Number.isInteger(+key)) {
        if (operatorPressed) {
            clearScreen();
            operatorPressed = false;
        }

        if (screen.textContent === "0") {
            screen.textContent = screen.textContent.slice(0, -1);
            screen.textContent += key;
        } else {
            screen.textContent += key;
        }
    } else if (key === "Backspace") {
        clearNumbers();
    } else if (operations.includes(key)) {
        operatorPressed = true;

        if (!previousNumber) {
            operator = key;
            previousNumber = screen.textContent;
        } else {
            nextNumber = screen.textContent;
            previousNumber = operate(operator, previousNumber, nextNumber);
            operator = key;
        }
    }
}

function allClearNumbers() {
    clearScreen();
    previousNumber = 0;
    operator = "";
    nextNumber = 0;
}

function clearNumbers() {
    screen.textContent = screen.textContent.slice(0, -1);
    if (!screen.textContent) {
        allClearNumbers();
    }
}

function clearScreen() {
    screen.textContent = "0"
}

let screen = document.querySelector(".screen");
let buttons = document.querySelectorAll("button");
let clear = document.querySelector("#clear")
let allClear = document.querySelector("#all-clear")

for (const button of buttons) {
    button.addEventListener("click", filterInput);
}

clear.addEventListener("click", clearNumbers);
allClear.addEventListener("click", allClearNumbers);

document.addEventListener("keydown", filterInput);