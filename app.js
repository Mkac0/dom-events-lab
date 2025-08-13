/*-------------------------------- Constants --------------------------------*/



/*-------------------------------- Variables --------------------------------*/

let num1 = null;
let current = '';
let operator = null;

/*------------------------ Cached Element References ------------------------*/

const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');
const clear = document.querySelector('.clear');

/*----------------------------- Event Listeners -----------------------------*/

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.textContent;
    if (button.classList.contains('number')) {
    handleNumber(value);
  } else if (button.classList.contains('operator') && value !== 'C') {
    handleOperator(value);
  }else if (button.classList.contains('equals')) {
    handleEquals();
  }else if (value === 'C') {
    handleClear();
  }
  updateDisplay();
  });
});


/*-------------------------------- Functions --------------------------------*/

function updateDisplay() {
    display.textContent = current;
}

function handleNumber(num) {
    current += num;
    updateDisplay();
}

function handleOperator(op) {
    if (num1 === null) {
        num1 = parseFloat(current);
    } else {
        num1 = calculate(num1, parseFloat(current), operator);
    }
    operator = op;
    current = '';
    updateDisplay();
}

function resetAll() {
    operator = null;
    current = '0';
    previous = null;
    compute = false;
    updateDisplay();
}

function calculate(a, b, op) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return a / b;
}

function handleEquals() {
    if (operator && current !== '') {
        current = calculate(num1, parseFloat(current), operator).toString();
        num1 = null;
        operator = null;
        updateDisplay();
    }
}

function handleClear() {
    current = '';
    num1 = null;
    operator = null;
    updateDisplay();
}

// User Stories
// As a user, I want to be able to select numbers so that I can perform operations with them.
// As a user, I want to be able to add two numbers together.
// As a user, I want to be able to subtract one number from another.
// As a user, I want to be able to multiply two numbers together.
// As a user, I want to be able to divide one number by another.
// As a user, I want to be able to see the output of the mathematical operation.
// As a user, I want to be able to clear all operations and start from 0.

// SudoCode
// cache the operators, using queryselectorall and the .operator class
// Then loop through those buttons with a .forEach
// for each of the operator buttons, addEventlistener, that listens for a click and is given the event object
// then you can access the event.target.innerText to save in the result.textContent