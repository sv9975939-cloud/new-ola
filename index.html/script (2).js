// Function to append clicked key to display
function pressKey(value) {
    const display = document.getElementById('calc-display');
    if (display.value === '0') {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Function to clear the display screen
function clearCalc() {
    document.getElementById('calc-display').value = '';
}

// Function to calculate final value safely using JavaScript parsing
function calculateResult() {
    const display = document.getElementById('calc-display');
    try {
        // eval executes the string mathematical expression directly
        if(display.value) {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = "Error";
    }
}
