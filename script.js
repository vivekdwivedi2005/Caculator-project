const display = document.getElementById("display");
const history = document.getElementById("history");

let expression = "";
let justCalculated = false;


// -----------------------------
// Display
// -----------------------------

function updateDisplay() {

    display.value = expression || "0";

}


// -----------------------------
// Press Button
// -----------------------------

function press(value) {

    // New calculation after result
    if (
        justCalculated &&
        /[0-9.]/.test(value)
    ) {

        expression = "";

        justCalculated = false;

    }


    // Prevent multiple decimals
    if (value === ".") {

        const parts = expression.split(/[+\-*/]/);

        const currentNumber = parts[parts.length - 1];

        if (currentNumber.includes(".")) {

            return;

        }

    }


    expression += value;

    updateDisplay();

}


// -----------------------------
// Clear
// -----------------------------

function clearDisplay() {

    expression = "";

    history.textContent = "";

    justCalculated = false;

    updateDisplay();

}


// -----------------------------
// Delete
// -----------------------------

function deleteLast() {

    expression = expression.slice(0, -1);

    justCalculated = false;

    updateDisplay();

}


// -----------------------------
// Percentage
// -----------------------------

function percentage() {

    const match = expression.match(
        /(\d+(?:\.\d+)?)$/
    );

    if (!match) {

        return;

    }

    const number = Number(match[1]);

    const percentValue = number / 100;

    expression =
        expression.slice(
            0, -match[1].length
        ) + percentValue;

    updateDisplay();

}


// -----------------------------
// Calculate
// -----------------------------

function calculate() {

    if (!expression) {

        return;

    }


    let safeExpression =
        expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/");


    // Allow only calculator characters

    if (!/^[0-9+\-*/.() ]+$/.test(
            safeExpression
        )) {

        showError();

        return;

    }


    try {

        /*
            Function() is used only after
            validating the expression above.
        */

        const result =
            Function(
                `"use strict"; return (${safeExpression})`
            )();


        if (!Number.isFinite(result)) {

            throw new Error();

        }


        history.textContent =
            expression + " =";


        expression =
            String(
                Number(
                    result.toFixed(10)
                )
            );


        justCalculated = true;

        updateDisplay();

    } catch (error) {

        showError();

    }

}


// -----------------------------
// Error
// -----------------------------

function showError() {

    display.value = "Error";

    expression = "";

    justCalculated = true;

}


// -----------------------------
// Keyboard Support
// -----------------------------

document.addEventListener(
    "keydown",
    function(event) {

        const key = event.key;


        // Numbers

        if (/^[0-9]$/.test(key)) {

            event.preventDefault();

            press(key);

        }


        // Operators
        else if (
            ["+", "-", "*", "/"].includes(key)
        ) {

            event.preventDefault();

            press(key);

        }


        // Decimal
        else if (key === ".") {

            event.preventDefault();

            press(".");

        }


        // Enter
        else if (
            key === "Enter" ||
            key === "="
        ) {

            event.preventDefault();

            calculate();

        }


        // Backspace
        else if (key === "Backspace") {

            event.preventDefault();

            deleteLast();

        }


        // Escape
        else if (key === "Escape") {

            event.preventDefault();

            clearDisplay();

        }


        // Percentage
        else if (key === "%") {

            event.preventDefault();

            percentage();

        }

    }
);


// Initial display

updateDisplay();