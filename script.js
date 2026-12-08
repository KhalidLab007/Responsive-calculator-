// Global Variables

const display = document.querySelector('.display');

const buttonsContainer = document.querySelector('.buttons');

let currentNum = '';

let previousNum = '';

let operator = '';

// Functions

// Event Listeners

buttonsContainer.addEventListener('click', (event) => {
  event.stopPropagation();

  const buttonValue = event.target.textContent;

  if (
    buttonValue !== '0' &&
    buttonValue !== '1' &&
    buttonValue !== '2' &&
    buttonValue !== '3' &&
    buttonValue !== '4' &&
    buttonValue !== '5' &&
    buttonValue !== '6' &&
    buttonValue !== '7' &&
    buttonValue !== '8' &&
    buttonValue !== '9' &&
    buttonValue !== '.' &&
    buttonValue !== '+' &&
    buttonValue !== '-' &&
    buttonValue !== 'DEL' &&
    buttonValue !== '*' &&
    buttonValue !== '/' &&
    buttonValue !== 'c' &&
    buttonValue !== '='
  ) {
    // if it's not a real button!
  } else {
    // if a real button was clicked,

    // Number Input Functionality
    if (
      buttonValue === '0' ||
      buttonValue === '1' ||
      buttonValue === '2' ||
      buttonValue === '3' ||
      buttonValue === '4' ||
      buttonValue === '5' ||
      buttonValue === '1' ||
      buttonValue === '1' ||
      buttonValue === '6' ||
      buttonValue === '7' ||
      buttonValue === '8' ||
      buttonValue === '9' ||
      buttonValue === '.'
    ) {
      currentNum += buttonValue;

      display.value = currentNum;
    }

    // Edge Case
    if (currentNum === '0' && buttonValue !== '.') {
      if (
        currentNum.charAt(1) === '.' ||
        buttonValue === '.'
      ) {
        currentNum + buttonValue;
        display.value = currentNum;
      } else if (
        buttonValue === '0' ||
        buttonValue === '1' ||
        buttonValue === '2' ||
        buttonValue === '3' ||
        buttonValue === '4' ||
        buttonValue === '5' ||
        buttonValue === '1' ||
        buttonValue === '1' ||
        buttonValue === '6' ||
        buttonValue === '7' ||
        buttonValue === '8' ||
        buttonValue === '9'
      ) {
        currentNum = buttonValue;
        display.value = currentNum;
      }
    }

    // Operators & State Saving
    if (
      buttonValue === '+' ||
      buttonValue === '-' ||
      buttonValue === '*' ||
      buttonValue === '/'
    ) {
      if (currentNum === '') {
      } else {
        previousNum = currentNum;
        operator = buttonValue;
        currentNum = '';
        display.value = `${previousNum} ${operator}`;
      }
    }

    // The Equals Logic

    const currentDisplay = `${previousNum} ${operator} ${currentNum}`;

    display.value = currentDisplay;

    if (
      previousNum &&
      operator &&
      currentNum &&
      buttonValue === '='
    ) {
      const num1 = parseFloat(previousNum);
      const num2 = parseFloat(currentNum);

      let result;

      if (operator === '+') {
        result = num1 + num2;
      } else if (operator === '-') {
        result = num1 - num2;
      } else if (operator === '*') {
        result = num1 * num2;
      } else if (operator === '/') {
        result = num1 / num2;
      }

      if (num1 === 0 && num2 !== 0) {
        result = 'Cannot divide by zero';
      }

      currentNum = result.toString();
      display.value = result;
    }
  }
  // Delete functionality
  if (buttonValue === 'c') {
    currentNum = '';
    previousNum = '';
    operator = '';
    display.value = '0';
  } else if (buttonValue === 'DEL') {
    currentNum = currentNum.slice(0, -1);
    display.value = currentNum;
  }

  console.log(
    `${previousNum} : ${operator} : ${currentNum}`
  );
  console.log(display.value);
});

// Initial Load

if (currentNum.length === 0) {
  display.value = '0';
}
