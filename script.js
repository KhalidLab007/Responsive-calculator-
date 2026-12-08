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
      currentNum.length = 0;
      display.value.length = 0;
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
      event.target.textContent === '9' ||
      event.target.textContent === '.'
    ) {
      currentNum += event.target.textContent;

      display.value = currentNum;
    }

    // Edge Case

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
      currentNum.length = 0;
      display.value = currentNum;
    } else if (currentNum.charAt(0) === '0') {
      currentNum.length = 0;
      display.value = currentNum;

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
        event.target.textContent === '9'
      ) {
        currentNum = event.target.textContent;
        display.value = currentNum;
      }
    }

    console.log(display.value);
  });
});

// Initial Load

if (currentNum.length === 0) {
  display.value = currentNum;
}
