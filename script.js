const numberEl = document.querySelectorAll(".number");
const pEl = document.querySelector(".input");
const clearEl = document.querySelector(".clearBtnCe");
const clearCeEl = document.querySelector(".clearBtn");
const operEl = document.querySelectorAll(".operBtn");
const resultEl = document.querySelector(".resultBtn");
const exponentiation = document.querySelector(".exponentiation_btn");
const dropBtnEl = document.querySelector(".drop_btn");
const korenBtnEl = document.querySelector(".koren_btn");
const eraseBtnEl = document.querySelector(".del_btn");
const percentBtnEl = document.querySelector(".percent_btn");
const plusMinusBtnEl = document.querySelector(".plusminus");
const dotBtnEl = document.querySelector(".dot_btn");

const calcData = {
  currentOper: null,
  firstnumber: null,
  secondnumber: null,
  result: null,
  justCalculated: false,
};

function renderOutput(value) {
  pEl.textContent = value;
}

function calc(a, b, o) {
  if (o == "-") {
    return a - b;
  } else if (o == "+") {
    return a + b;
  } else if (o == "*") {
    return a * b;
  } else if (o == "/") {
    return a / b;
  }
}

function reset() {
  renderOutput("0");
  calcData.firstnumber = null;
  calcData.secondnumber = null;
  calcData.currentOper = null;
}

function handleNumberBtn(e) {
  if (calcData.justCalculated) {
    reset();
  }
  if (e.target.textContent == 0 && pEl.textContent == 0) {
    return;
  }
  if (e.target.textContent != "," && pEl.textContent == 0) {
    renderOutput("");
  }
  renderOutput(pEl.textContent + e.target.textContent);

  if (calcData.currentOper) {
    calcData.secondnumber = +pEl.textContent;
  } else {
    calcData.firstnumber = +pEl.textContent;
  }

  calcData.justCalculated = false;
  console.log(
    "firstnumber: " + calcData.firstnumber,
    "secondnumber:" + calcData.secondnumber
  );
}
function handelPercentBtn() {
  if (!calcData.firstnumber) {
    return;
  }

  let percentValue;

  if (calcData.currentOper && calcData.secondnumber) {
    switch (calcData.currentOper) {
      case "+":
      case "-":
        percentValue = (calcData.firstnumber * calcData.secondnumber) / 100;
        break;
      case "*":
      case "/":
        percentValue = calcData.secondnumber / 100;
        break;
      default:
        percentValue = calcData.secondnumber / 100;
    }

    calcData.secondnumber = percentValue;
    renderOutput(percentValue);
  } else {
    percentValue = calcData.firstnumber / 100;
    calcData.firstnumber = percentValue;
    renderOutput(percentValue);
  }

  calcData.justCalculated = true;
}

function handelDropBtn() {
  calcData.result = 1 / pEl.textContent;
  renderOutput(calcData.result);
  calcData.justCalculated = true;
}

function handelKorenBtn() {
  calcData.result = Math.sqrt(pEl.textContent);
  renderOutput(calcData.result);
  calcData.justCalculated = true;
}

function handleExponentionBtn() {
  if (!pEl.textContent) {
    return;
  }
  calcData.result = pEl.textContent ** 2;
  renderOutput(calcData.result);
  calcData.justCalculated = true;
}

function handleOperBtn(e) {
  if (!calcData.firstnumber) {
    return;
  }
  calcData.currentOper = e.target.textContent;

  if (calcData.firstnumber) {
    renderOutput("0");
  }
  calcData.justCalculated = false;
}

function handleResultBtn() {
  if (calcData.currentOper && calcData.firstnumber && calcData.secondnumber) {
    calcData.result = calc(
      calcData.firstnumber,
      calcData.secondnumber,
      calcData.currentOper
    );
  }
  pEl.textContent = calcData.result;
  calcData.firstnumber = calcData.result;

  calcData.justCalculated = true;
  renderOutput(calcData.result);
}

function handelEraseBtn() {
  if (calcData.firstnumber && !calcData.secondnumber) {
    let totalErase = calcData.firstnumber
      .toString()
      .slice(0, calcData.firstnumber.toString().length - 1);

    calcData.firstnumber = totalErase;
    renderOutput(totalErase);
    if (calcData.firstnumber.length < 1) {
      renderOutput(0);
    }
  }
  if (calcData.secondnumber && calcData.firstnumber) {
    let totalErase = calcData.secondnumber
      .toString()
      .slice(0, calcData.secondnumber.toString().length - 1);
    calcData.secondnumber = totalErase;
    renderOutput(totalErase);
    if (calcData.secondnumber.length < 1) {
      renderOutput(0);
    }
  }
}

function handelPlusMinusBtn() {
  if (calcData.firstnumber && !calcData.secondnumber) {
    calcData.firstnumber = -calcData.firstnumber;
    renderOutput(-pEl.textContent);
  }
  if (calcData.firstnumber && calcData.secondnumber) {
    calcData.secondnumber = -calcData.secondnumber;
    renderOutput(-pEl.textContent);
  }
}
function handeldotBtn() {
  if (pEl.textContent.includes(",")) {
  } else {
    pEl.textContent += ".";

    const parse = parseFloat(pEl.textConten);
    console.log(parse);
  }
}
numberEl.forEach((numberbtn) => {
  numberbtn.addEventListener("click", handleNumberBtn);
});

clearEl.addEventListener("click", reset);
clearCeEl.addEventListener("click", () => {
  renderOutput("0");
});
exponentiation.addEventListener("click", handleExponentionBtn);
operEl.forEach((operEl) => {
  operEl.addEventListener("click", handleOperBtn);
});

resultEl.addEventListener("click", handleResultBtn);
dropBtnEl.addEventListener("click", handelDropBtn);
korenBtnEl.addEventListener("click", handelKorenBtn);
eraseBtnEl.addEventListener("click", handelEraseBtn);
plusMinusBtnEl.addEventListener("click", handelPlusMinusBtn);
percentBtnEl.addEventListener("click", handelPercentBtn);
dotBtnEl.addEventListener("click", handeldotBtn);
