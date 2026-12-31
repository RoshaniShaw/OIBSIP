
// Get the calculator display
const display = document.getElementById("display");

// Get all calculator buttons
const buttons = document.querySelectorAll(".buttons button");

// Store the current expression
let expression = "";

// Display the expression on the screen
function updateDisplay() {
    display.value = expression;
}

// Add button click events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent.trim();

        // Clear button
        if (value === "C") {
            expression = "";
            updateDisplay();
            return;
        }

        // Backspace button
        if (value === "⌫") {
            expression = expression.slice(0, -1);
            updateDisplay();
            return;
        }

        // Equals button
        if (value === "=") {
            calculateResult();
            return;
        }

        // Convert display symbols into JavaScript operators
// Convert display symbols into JavaScript operators
let input = value;

// Convert calculator symbols into JavaScript operators
if (value === "×") input = "*";
if (value === "÷") input = "/";
if (value === "\u2212" || value === "\u2013" || value === "-") {
    input = String.fromCharCode(45);
}
        // Prevent two decimal points in one number
        if (input === ".") {
            const currentNumber = expression.split(/[+\-*/]/).pop();

            if (currentNumber.includes(".")) return;

            if (currentNumber === "") {
                input = "0.";
            }
        }

        // Do not allow an operator at the beginning
        if ("+-*/".includes(input) && expression === "") {
            if (input !== "-") return;
        }

        // Replace an operator if another is clicked immediately
        if (
            "+-*/".includes(input) &&
            "+-*/".includes(expression.slice(-1))
        ) {
            expression = expression.slice(0, -1);
        }

        // Add the clicked value
        expression += input;

        updateDisplay();

    });

});


// Calculate the final result
function calculateResult() {

    try {

        if (expression === "") return;

        // Do not calculate if expression ends with an operator
        if ("+-*/".includes(expression.slice(-1))) {
            display.value = "Invalid Input";
            expression = "";
            return;
        }

        // Split expression into numbers and operators
        const tokens = expression.match(/(?:\d+\.?\d*|\.\d+)|[+\-*/]/g);

        if (!tokens || tokens.join("") !== expression) {
            throw new Error("Invalid expression");
        }

        // Convert tokens into numbers and operators
        let values = [...tokens];

        // Perform multiplication and division first
        for (let i = 1; i < values.length; i += 2) {

            if (values[i] === "*" || values[i] === "/") {

                const left = Number(values[i - 1]);
                const right = Number(values[i + 1]);

                if (values[i] === "/" && right === 0) {
                    throw new Error("Cannot divide by zero");
                }

                const result = values[i] === "*"
                    ? left * right
                    : left / right;

                values.splice(i - 1, 3, result.toString());

                i -= 2;
            }
        }

        // Perform addition and subtraction
        let result = Number(values[0]);

        for (let i = 1; i < values.length; i += 2) {

            const operator = values[i];
            const number = Number(values[i + 1]);

            if (operator === "+") {
                result += number;
            } else if (operator === "-") {
                result -= number;
            }
        }

        // Display the answer
        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = parseFloat(result.toPrecision(12)).toString();
        updateDisplay();

    } catch (error) {

        display.value = error.message === "Cannot divide by zero"
            ? "Cannot divide by zero"
            : "Error";

        expression = "";
    }
}
