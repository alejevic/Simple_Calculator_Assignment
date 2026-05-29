const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value;
    let result = eval(expression);

    // Add calculation to history
    let listItem = document.createElement("li");
    listItem.textContent = `${expression} = ${result}`;
    historyList.appendChild(listItem);

    display.value = result;

  } catch (error) {
    display.value = "Error";
  }
}
