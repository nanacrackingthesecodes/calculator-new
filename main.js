const input = document.getElementById('input');
const numButtons = document.querySelectorAll('.num');
const opButtons = document.querySelectorAll('.op');
const equals = document.getElementById('equals');
const clear = document.getElementById('clear');

let currentInput = '';
let lastOperator = '';
let firstNumber = null;

numButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentInput += btn.textContent;
        input.value = currentInput;
    });
});

opButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (firstNumber === null) {
            firstNumber = parseFloat(currentInput);
        } else if (lastOperator) {
            firstNumber = calculate(firstNumber, parseFloat(currentInput), lastOperator);
        }
        lastOperator = btn.textContent;
        currentInput = '';
        input.value = firstNumber;
    });
});

equals.addEventListener('click', () => {
    if (firstNumber !== null && lastOperator && currentInput) {
        const result = calculate(firstNumber, parseFloat(currentInput), lastOperator);
        input.value = result;
        firstNumber = result;
        currentInput = '';
        lastOperator = '';
    }
});

clear.addEventListener('click', () => {
    currentInput = '';
    lastOperator = '';
    firstNumber = null;
    input.value = '';
});

function calculate(a, b, op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b !== 0 ? a / b : 'mistake';
        default: return b;
    }
}
