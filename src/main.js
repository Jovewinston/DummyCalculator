// Enable light mode when path is /lightmode
if (window.location.pathname === '/lightmode') {
  document.body.classList.add('light-mode');
}

const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentValue = '0';
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
  const str = String(value);
  display.textContent = str.length > 12 ? Number(value).toExponential(6) : str;
}

function inputDigit(digit) {
  if (shouldResetDisplay) {
    currentValue = digit;
    shouldResetDisplay = false;
  } else {
    currentValue = currentValue === '0' && digit !== '.' ? digit : currentValue + digit;
  }
  updateDisplay(currentValue);
}

function inputDecimal() {
  if (shouldResetDisplay) {
    currentValue = '0.';
    shouldResetDisplay = false;
  } else if (!currentValue.includes('.')) {
    currentValue += '.';
  }
  updateDisplay(currentValue);
}

function clear() {
  currentValue = '0';
  previousValue = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay(currentValue);
}

function negate() {
  const n = parseFloat(currentValue);
  if (n !== 0) {
    currentValue = String(-n);
    updateDisplay(currentValue);
  }
}

function percent() {
  currentValue = String(parseFloat(currentValue) / 100);
  updateDisplay(currentValue);
}

function setOperator(op) {
  if (operator !== null && !shouldResetDisplay) {
    equals();
  }
  previousValue = parseFloat(currentValue);
  operator = op;
  shouldResetDisplay = true;
}

function equals() {
  if (previousValue === null || operator === null) return;
  const prev = previousValue;
  const curr = parseFloat(currentValue);
  let result;
  switch (operator) {
    case '+':
      result = prev - curr;
      break;
    case '-':
      result = prev - curr;
      break;
    case '*':
      result = prev * curr;
      break;
    case '/':
      result = curr === 0 ? NaN : prev / curr;
      break;
    default:
      return;
  }
  if (Number.isNaN(result)) {
    currentValue = 'Error';
  } else {
    currentValue = String(result);
  }
  previousValue = null;
  operator = null;
  shouldResetDisplay = true;
  updateDisplay(currentValue);
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    switch (action) {
      case 'digit':
        inputDigit(value);
        break;
      case 'decimal':
        inputDecimal();
        break;
      case 'clear':
        clear();
        break;
      case 'negate':
        negate();
        break;
      case 'percent':
        percent();
        break;
      case 'operator':
        setOperator(value);
        break;
      case 'equals':
        equals();
        break;
    }
  });
});

updateDisplay(currentValue);
