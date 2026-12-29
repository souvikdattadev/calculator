const displayResult = document.querySelector("#display-result");
const displayHistory = document.querySelector("#display-history");
const keys = document.querySelectorAll("button");
const decimalBtn = document.getElementById("decimal-btn");
let start = true;
let firstInput = "";
let operatorInput = "";
let secondInput = "";
let result = "";
let isBeforeDecimal = false;

for (const key of keys) {
  key.addEventListener("click", (btn) => {
    let value = btn.target.textContent;
    let btnClass = btn.target.className;

    if (value === "CA") {
      clearAll();
    } else if (value === "C") {
      backSpace();
    } else if (value === ".") {
      decimal(value, btnClass);
    } else {
      checkFirstInput(value, btnClass);
      isBeforeDecimal = false;
    }
  });
}

function decimal(value, type) {
  if (!firstInput && !operatorInput && !secondInput) {
    firstInput = "0" + value;
    start = false;
    isBeforeDecimal = true;
  } else if (
    !result &&
    firstInput &&
    !firstInput.includes(".") &&
    !operatorInput &&
    !secondInput
  ) {
    firstInput += value;
    isBeforeDecimal = true;
  } else if (result && firstInput && !operatorInput && !secondInput) {
    firstInput = "0" + value;
    start = false;
    isBeforeDecimal = true;
  } else if (firstInput && operatorInput && !secondInput) {
    secondInput = "0" + value;
    isBeforeDecimal = true;
  } else if (
    firstInput &&
    operatorInput &&
    secondInput &&
    !secondInput.includes(".")
  ) {
    secondInput += value;
    isBeforeDecimal = true;
  }
  displayResult.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
}

function backSpace() {
  if (result) {
    if (firstInput && !operatorInput && !secondInput) {
      clearAll();
    } else if (firstInput && operatorInput && !secondInput) {
      operatorInput = "";
      displayResult.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
    } else if (firstInput && operatorInput && secondInput) {
      secondInput = secondInput.slice(0, -1);
      displayResult.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
    }
  } else if (!result) {
    if (firstInput && !operatorInput && !secondInput) {
      if (firstInput.length > 1) {
        firstInput = firstInput.slice(0, -1);
        displayResult.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
      } else {
        clearAll();
      }
    } else if (firstInput && operatorInput && !secondInput) {
      operatorInput = "";
      displayResult.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
    } else if (firstInput && operatorInput && secondInput) {
      secondInput = secondInput.slice(0, -1);
      displayResult.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
    }
  }
}

function clearAll() {
  start = true;
  firstInput = "";
  operatorInput = "";
  secondInput = "";
  result = "";
  displayResult.textContent = "0";
  displayHistory.textContent = "0";
  isBeforeDecimal = false;
}

function checkFirstInput(value, type) {
  if (!firstInput && type === "sym") {
    return;
  } else {
    updateFirstInput(value, type);
    displayResult.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
  }
}

function updateFirstInput(value, type) {
  if (type !== "sym" && !operatorInput) {
    if (start) {
      firstInput = value;
      start = false;
    } else {
      firstInput += value;
    }
  } else {
    updateOperator(value, type);
  }
}

function updateOperator(value, type) {
  if (type === "sym" && !secondInput && value !== "=") {
    if (firstInput.includes(".") && isBeforeDecimal) {
      firstInput += "0";
    }
    operatorInput = value;
  } else {
    updateSecondInput(value, type);
  }
}

function updateSecondInput(value, type) {
  if (type !== "sym") {
    secondInput += value;
  } else {
    if (secondInput.includes(".") && isBeforeDecimal) {
      secondInput += "0";
    }
    operate(value, type);
  }
}

function operate(value, type) {
  if (value === "=" && secondInput) {
    calculate(value, type);
    operatorInput = "";
    start = true;
  } else if (type === "sym" && secondInput && value !== "=") {
    calculate(value, type);
    operatorInput = value;
  }
}

function calculate(value, type) {
  let convertFirst = Number(firstInput);
  let convertSecond = Number(secondInput);

  if (operatorInput === "+") {
    result = Number((convertFirst + convertSecond).toFixed(2));
  } else if (operatorInput === "-") {
    result = Number((convertFirst - convertSecond).toFixed(2));
  } else if (operatorInput === "*") {
    result = Number((convertFirst * convertSecond).toFixed(2));
    displayResult.textContent = result;
  } else if (operatorInput === "/") {
    result = Number((convertFirst / convertSecond).toFixed(2));
  }
  displayHistory.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
  displayResult.textContent = result;
  firstInput = String(result);
  secondInput = "";
  isBeforeDecimal = true;
}
