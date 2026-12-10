// Constants
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

// Let values
let currentInput = "0";
let previousInput = "";
let operator = "";
let shouldResetDisplay = false;

// Update the calculator display
function updateDisplay() {
    display.value = currentInput;
}

// Clear the calculator
function clearCalculator() {
    currentInput = "0";
    previousInput = "";
    operator = "";
    shouldResetDisplay = false;
    updateDisplay();
}

// Add a number or decimal point
function enterNumber(value) {

    // Error checking
    if (currentInput === "Error") {
        currentInput = "0";
    }

    // Reset display
    if (shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    }

    // If there is a decimal
    if (value === ".") {
        if (!currentInput.includes(".")) {
            currentInput += ".";
        }
    } else {
        if (currentInput === "0") {
            currentInput = value;
        } else if (currentInput.length < 12) {
            currentInput += value;
        }
    }

    updateDisplay();
}

// Perform the selected mathematical operation
function calculate() {

    // Grabs numbers
    const firstNumber = parseFloat(previousInput);
    const secondNumber = parseFloat(currentInput);

    // Result of the equation
    let result;

    // Switch for operators
    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentInput = "Error";
                updateDisplay();
                operator = "";
                previousInput = "";
                shouldResetDisplay = true;
                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            if (secondNumber === 0) {
                currentInput = "Error";
                updateDisplay();
                operator = "";
                previousInput = "";
                shouldResetDisplay = true;
                return;
            }

            result = firstNumber % secondNumber;
            break;

        default:
            return;
    }

    // Limit floating-point decimal errors
    result = Number(result.toPrecision(10));

    currentInput = String(result);
    previousInput = "";
    operator = "";
    shouldResetDisplay = true;

    updateDisplay();
}

// Select an operator
function selectOperator(value) {

    if (currentInput === "Error") {
        return;
    }

    if (operator !== "" && !shouldResetDisplay) {
        calculate();

        if (currentInput === "Error") {
            return;
        }
    }

    previousInput = currentInput;
    operator = value;
    shouldResetDisplay = true;
}

// Handle calculator button clicks
function handleButtonClick() {

    const value = this.value;

    if (value === "C") {
        clearCalculator();
    } else if (value === "=") {
        if (operator !== "" && !shouldResetDisplay) {
            calculate();
        }
    } else if (["+", "-", "*", "/", "%"].includes(value)) {
        selectOperator(value);
    } else {
        enterNumber(value);
    }
}

// Add a click event to every button
buttons.forEach(function(button) {
    button.addEventListener("click", handleButtonClick);
});

// Show the starting value
updateDisplay();
