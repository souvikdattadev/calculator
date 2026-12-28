const displayResult = document.querySelector("#display-result");
const displayHistory = document.querySelector("#display-history");
const keys = document.querySelectorAll("button");
let start = true;
let firstInput = "";
let operatorInput = "";
let secondInput = "";
let result = "";

for (const key of keys) {
  key.addEventListener("click", (btn) => {
    let value = btn.target.textContent;
    let btnClass = btn.target.className;

    if (value === "CA") {
      clearAll();
    } else {
      checkFirstInput(value, btnClass);
    }
  });
}

function clearAll() {
  console.log("im ca");
  start = true;
  firstInput = "";
  operatorInput = "";
  secondInput = "";
  result = "";
  displayResult.textContent = "0";
  displayHistory.textContent = "0";
}

function checkFirstInput(value, type) {
  if (!firstInput && type === "sym") {
    return;
  } else {
    updateFirstInput(value, type);
    let showInput = `${firstInput} ${operatorInput} ${secondInput}`;
    displayResult.textContent = showInput;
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
    operatorInput = value;
    //not capturing "=" before taking second input
  } else {
    updateSecondInput(value, type);
  }
}

function updateSecondInput(value, type) {
  if (type !== "sym") {
    // this if statement stop taking symbols in 2nd input
    secondInput += value;
  } else {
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
    result = convertFirst + convertSecond;
  } else if (operatorInput === "-") {
    result = convertFirst - convertSecond;
  } else if (operatorInput === "*") {
    result = convertFirst * convertSecond;
    displayResult.textContent = result;
  } else if (operatorInput === "/") {
    result = convertFirst / convertSecond;
  }
  displayHistory.textContent = `${firstInput} ${operatorInput} ${secondInput}`;
  displayResult.textContent = result;
  firstInput = result;
  secondInput = "";
}
