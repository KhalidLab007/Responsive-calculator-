// Global Variables

const display = document.querySelector('.display');

const buttonsContainer =
  document.querySelectorAll('.buttons');

let currentNum = '';

let previousNum = '';

let operator = '';

// Functions

// Event Listeners

buttonsContainer.forEach((button) => {
  button.addEventListener('click', (event) => {
    event.stopPropagation();

    if (
      event.target.textContent !== '0' &&
      event.target.textContent !== '1' &&
      event.target.textContent !== '2' &&
      event.target.textContent !== '3' &&
      event.target.textContent !== '4' &&
      event.target.textContent !== '5' &&
      event.target.textContent !== '6' &&
      event.target.textContent !== '7' &&
      event.target.textContent !== '8' &&
      event.target.textContent !== '9' &&
      event.target.textContent !== '.' &&
      event.target.textContent !== '+' &&
      event.target.textContent !== '-' &&
      event.target.textContent !== 'DEL' &&
      event.target.textContent !== '*' &&
      event.target.textContent !== '/' &&
      event.target.textContent !== 'c' &&
      event.target.textContent !== '='
    ) {
      // if it's not a real button!
    } else {
      // if a real button was clicked,

      // Number Input Functionality
      if (
        event.target.textContent === '0' ||
        event.target.textContent === '1' ||
        event.target.textContent === '2' ||
        event.target.textContent === '3' ||
        event.target.textContent === '4' ||
        event.target.textContent === '5' ||
        event.target.textContent === '1' ||
        event.target.textContent === '1' ||
        event.target.textContent === '6' ||
        event.target.textContent === '7' ||
        event.target.textContent === '8' ||
        event.target.textContent === '9' ||
        event.target.textContent === '.'
      ) {
        currentNum += event.target.textContent;

        display.value = currentNum;
      }

      // Edge Case
      if (
        currentNum.charAt(0) === '0' &&
        event.target.textContent !== '.'
      ) {
        if (
          currentNum.charAt(1) === '.' ||
          event.target.textContent === '.'
        ) {
          currentNum + event.target.textContent;
          display.value = currentNum;
        } else if (
          event.target.textContent === '0' ||
          event.target.textContent === '1' ||
          event.target.textContent === '2' ||
          event.target.textContent === '3' ||
          event.target.textContent === '4' ||
          event.target.textContent === '5' ||
          event.target.textContent === '1' ||
          event.target.textContent === '1' ||
          event.target.textContent === '6' ||
          event.target.textContent === '7' ||
          event.target.textContent === '8' ||
          event.target.textContent === '9'
        ) {
          currentNum = event.target.textContent;
          display.value = currentNum;
        }
      }

      // Operators & State Saving
      if (
        event.target.textContent === '+' ||
        event.target.textContent === '-' ||
        event.target.textContent === '*' ||
        event.target.textContent === '/'
      ) {
        previousNum = currentNum;
        currentNum = '';

        if (
          event.target.textContent === '0' ||
          event.target.textContent === '1' ||
          event.target.textContent === '2' ||
          event.target.textContent === '3' ||
          event.target.textContent === '4' ||
          event.target.textContent === '5' ||
          event.target.textContent === '1' ||
          event.target.textContent === '1' ||
          event.target.textContent === '6' ||
          event.target.textContent === '7' ||
          event.target.textContent === '8' ||
          event.target.textContent === '9' ||
          event.target.textContent === '.'
        ) {
          currentNum = event.target.textContent;
        } else {
          operator = event.target.textContent;
        }
      }

      // Delete functionality
      if (event.target.textContent === 'c') {
        currentNum = '';
        previousNum = '';
        operator = '';
        display.value = currentNum;
      } else if (event.target.textContent === 'DEL') {
        currentNum = currentNum.slice(0, -1);
        display.value = currentNum;

        if (currentNum === '') {
          operator = operator.slice(0, -1);
        }
        if (operator === '' && currentNum === '') {
          previousNum = previousNum.slice(0, -1);
        }
      }
    }
    const currentDisplay = `${previousNum} ${operator} ${currentNum}`;
    display.value = currentDisplay;

    console.log(
      `${previousNum} : ${operator} : ${currentNum}`
    );
    console.log(display.value);
  });
});

// Initial Load

if (currentNum.length === 0) {
  display.value = currentNum;
}
