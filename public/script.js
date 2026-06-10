function press(value) {
  document.getElementById('result').value += value;
}

function clearDisplay() {
  document.getElementById('result').value = '';
}

function calculate() {
  const input = document.getElementById('result');

  try {
    input.value = Function(`"use strict"; return (${input.value})`)();
  } catch (error) {
    input.value = 'Error';
  }
}
