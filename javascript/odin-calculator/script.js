function addNumbers(first, second) {
    let sum = +first + +second;
    let decimalPlaceLength = sum.toString().includes(".") ?
        sum.toString().split(".")[1].length : 0;

    if (sum % 1 !== 0 && decimalPlaceLength > 4) {
        sum = sum.toFixed(4);
    }

    screen.textContent = sum;
    return sum;
}

function subtractNumbers(first, second) {
    let difference = +first - +second;
    let decimalPlaceLength = difference.toString().includes(".") ?
        difference.toString().split(".")[1].length : 0;

    if (difference % 1 !== 0 && decimalPlaceLength > 4) {
        difference = difference.toFixed(4);
    }

    screen.textContent = difference;
    return difference;
}

function multiplyNumbers(first, second) {
    let product = +first * +second;
    let decimalPlaceLength = product.toString().includes(".") ?
        product.toString().split(".")[1].length : 0;

    if (product % 1 !== 0 && decimalPlaceLength > 4) {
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
        let decimalPlaceLength = quotient.toString().includes(".") ?
            quotient.toString().split(".")[1].length : 0;

        if (quotient % 1 !== 0 && decimalPlaceLength > 4) {
            quotient = quotient.toFixed(4);
        }

        screen.textContent = quotient;
        return quotient;
    }
}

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

function getOperationInput(input) {
    if (input === "-" && operatorPressed) {
        screen.textContent += input;
        previousNumber += input;
    } else {
        if (!previousNumber) {
            operatorPressed = true;
            operator = keyPressed ? input : input.value;
            previousNumber = screen.textContent.includes("%") ?
                parseInt(screen.textContent) / 100 :
                screen.textContent;
        } else if (operatorPressed) {
            operator = keyPressed ? input : input.value;
        } else {
            operatorPressed = true;
            if (!equalsPressed) {
                nextNumber = screen.textContent.includes("%") ?
                    parseInt(screen.textContent) / 100 :
                    screen.textContent;
                previousNumber = operate(operator, previousNumber, nextNumber);
            }
            operator = keyPressed ? input : input.value;
            equalsPressed = false;
            nextNumber = 0;
        }
    }
}

function calculateInput() {
    equalsPressed = true;

    if (!nextNumber && !operatorPressed && operator) {
        nextNumber = screen.textContent.includes("%") ?
            parseInt(screen.textContent) / 100 :
            screen.textContent;
        previousNumber = operate(operator, previousNumber, nextNumber);
    } else if (nextNumber) {
        previousNumber = operate(operator, previousNumber, nextNumber);
    }
}

function getNumberInput(input) {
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

    if (screen.textContent.includes("%") && !screen.textContent.includes("0")) {
        clearNumbers();
        screen.textContent += (keyPressed ? input : input.textContent) + "%";
    } else if (screen.textContent.includes("0") && screen.textContent.includes("%")) {
        screen.textContent = "";
        screen.textContent += (keyPressed ? input : input.textContent) + "%";
    } else {
        screen.textContent += (keyPressed ? input : input.textContent);
    }

    operatorPressed = false;
}

function getDecimalPointInput(input) {
    if (operatorPressed) {
        clearScreen();
        operatorPressed = false;
    }

    if (!screen.textContent.includes(".")) {
        screen.textContent += keyPressed ? input : input.textContent;
    }
}

function toggleSign() {
    if (screen.textContent.includes("-")) {
        screen.textContent = screen.textContent.slice(1);
    } else {
        screen.textContent = "-" + screen.textContent.slice(0);
    }
}

function getPercentageInput() {
    if (!screen.textContent.includes("%")) {
        screen.textContent = screen.textContent.slice(0) + "%";
    }

    if (operatorPressed) {
        clearScreen();
        screen.textContent += "%"
        operatorPressed = false;
    }
}

function filterInput(e) {
    let button = e.target;
    let key = e.key;

    if (key) {
        keyPressed = true;

        switch (key) {
            case "+": case "-": case "*": case "/":
                getOperationInput(key);
                break;
            case "=": case "Enter":
                calculateInput();
                break;
            case ".":
                getDecimalPointInput(key);
                break;
            case "Backspace":
                clearNumbers();
                break;
            default:
                if (Number.isInteger(+key)) getNumberInput(key);
                break;
        }

        keyPressed = false;
    } else {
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
            case "plusmn":
                toggleSign();
                break;
            case "special percent":
                getPercentageInput();
                break;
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

let previousNumber = 0;
let operator = "";
let nextNumber = 0;
let operatorPressed = false;
let equalsPressed = false;
let keyPressed = false;

let screen = document.querySelector(".screen");
let buttons = document.querySelectorAll("button");
let clear = document.querySelector("#clear")
let allClear = document.querySelector("#all-clear")

for (const button of buttons) {
    button.addEventListener("click", filterInput);
}

clear.addEventListener("click", clearNumbers);
allClear.addEventListener("click", allClearNumbers);
document.addEventListener("keydown", (e) => {
    document.activeElement.blur();
    filterInput(e);
});