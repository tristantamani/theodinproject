function addNumbers(first, second) {
    let sum = +first + +second;
    return sum;
}

function subtractNumbers(first, second) {
    let difference = +first - +second;
    return difference;
}

function multiplyNumbers(first, second) {
    let product = +first * +second;
    return product;
}

function divideNumbers(first, second) {
    let quotient = +first / +second;
    return quotient;
}

let previousNumber = 0;
let operator = ""
let nextNumber = 0

let operatorPressed = false;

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
    }
    return console.log(`first: ${first}, second: ${second}, operator: ${operator}`);
}

function filterInput(event) {
    let button = event.target;

    if (button.className === "number") {
        if (operatorPressed) {
            screen.textContent = ""
            operatorPressed = false;
        }
        screen.textContent += button.textContent;
    }
}

let screen = document.querySelector(".screen");
let buttons = document.querySelectorAll("button");
let clear = document.querySelector("#clear")

for (const button of buttons) {
    button.addEventListener("click", filterInput);
}