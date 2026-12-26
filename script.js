const displayResult = document.querySelector("#display-result");
const keys = document.querySelectorAll("button");
let start = true;
let firstInput = "";
let operatorInput = "";
let secondInput = "";
let calculation = "";

for (const key of keys) {
  key.addEventListener("click", (btn) => {
    let value = btn.target.textContent;
    let btnClass = btn.target.className;
    checkFirstInput(value, btnClass);
  });
}

function checkFirstInput(value, type) {
  if (!firstInput && type === "sym") {
    return;
  } else {
    updateFirstInput(value, type);
  }
}

function updateFirstInput(value, type) {
  if (type !== "sym") {
    if (start) {
      displayResult.textContent = value;
      firstInput = value;
      start = false;
    } else {
      displayResult.textContent += value;
      firstInput += value;
    }
  } else {
    // displayResult.textContent += value;
    //   firstInput += value;
    updateOperator(value, type);
  }
}

function updateOperator(value, type) {
  operatorInput = value;
  displayResult.textContent += value;
  firstInput += value;
  if (operatorInput) {
    updateSecondInput(value, type)
  }
}

function updateSecondInput(value, type) {
    
}

function operate() {}
