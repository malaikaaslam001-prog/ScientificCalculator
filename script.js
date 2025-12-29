const display = document.getElementById("display");

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}


function calculateSci(func) {
    
    let value = parseFloat(display.value);
    
    if (isNaN(value)) return;

    if (func === 'sin') {
        display.value = Math.sin(value);
    } else if (func === 'cos') {
        display.value = Math.cos(value);
    } else if (func === 'tan') {
        display.value = Math.tan(value);
    } else if (func === 'sqrt') {
        display.value = Math.sqrt(value);
    } else if (func === 'log') {
        display.value = Math.log10(value);
    }
}