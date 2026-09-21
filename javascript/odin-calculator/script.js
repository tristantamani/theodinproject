function addNumbers(first, second) {
    return first + second;
}

function subtractNumbers(first, second) {
    return first - second;
}

function multiplyNumbers(first, second) {
    return first * second;
}

function divideNumbers(first, second) {
    return first / second;
}

let firstNumber = 0;
let operator = "";
let secondNumber = 0;

function operate(operator, first, second) {
    switch(operator) {
        case "+":
            return addNumbers(first, second);
        case "-":
            return subtractNumbers(first, second);
        case "*":
            return multiplyNumbers(first, second);
        case "/":
            return divideNumbers(first, second);
    }
}