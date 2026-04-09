// select html elements
const firstNumberInput = document.getElementById("firstNumber")
const secondNumberInput = document.getElementById("secondNumber")

const resultsContainer = document.getElementById("resultsDiv")
const resultsOutput = document.getElementById("results")

const calculateButton = document.getElementById("calculate")

const historyLogDiv = document.getElementById("historyLogDiv")
const clearHistory = document.getElementById("clearHistory")


// operator keys
const addKey = document.getElementById("addKey");
const minusKey = document.getElementById("minusKey");
const multiplyKey = document.getElementById("multiplyKey");
const divideKey = document.getElementById("divideKey");

// app variables
let results = 0
let firstNumber = 0
let secondNumber = 0
let operator = ""
const historyLog = []

// main app calculation app
function calculate(){

  // get values from inputs
  firstNumber = firstNumberInput.value
  secondNumber = secondNumberInput.value
  
  // determine which maths function to use, perform math and return results
  if (operator === "+") {
    results = add(firstNumber, secondNumber)
  } else if (operator === "-") {
    results = minus(firstNumber, secondNumber)
  } else if (operator === "*") {
    results = multiply(firstNumber, secondNumber)
  } else if (operator === "÷") {
    results = divide(firstNumber, secondNumber)
  }

  // display results in the DOM
  resultsContainer.style.display = "block"
  resultsOutput.innerText = `${results}`

  // create a log,  update history log and display in DOM
  historyLog.push(`${firstNumber} ${operator} ${secondNumber} = ${results}` )
  appendHistoryLog()

  // enable clear history button
  clearHistory.style.display = "block"
  
}


// maths functions
function add(a,b) {
  return Number(a) + Number(b)
}

function minus(a,b) {
  return a - b
}

function multiply(a,b) {
  return a * b
}

function divide(a,b) {
  return a / b
}


// get operator from user by giving an active class name to the selected operator
function pickOperator(sign) {

  if (sign === "+") {
    addKey.classList.add("active")
    minusKey.classList.remove("active")
    multiplyKey.classList.remove("active")
    divideKey.classList.remove("active")

    return operator = "+"

  } else if(sign === "-") {
    addKey.classList.remove("active")
    minusKey.classList.add("active")
    multiplyKey.classList.remove("active")
    divideKey.classList.remove("active")

    return operator = "-"

  }  else if(sign === "*") {
    addKey.classList.remove("active")
    minusKey.classList.remove("active")
    multiplyKey.classList.add("active")
    divideKey.classList.remove("active")

    return operator = "*"

  }  else if(sign === "/") {
    addKey.classList.remove("active")
    minusKey.classList.remove("active")
    multiplyKey.classList.remove("active")
    divideKey.classList.add("active")

    return operator = "÷"
  }

}

// append history to the DOM  function
function appendHistoryLog(){
  historyLogDiv.innerHTML = ""
  historyLog.forEach((item) => {
    historyLogDiv.insertAdjacentHTML("beforeend", `<p> ${item} </p>`)
  })
}

// clear history from DOM and array
function clearHistoryLog(){
  historyLogDiv.innerHTML = ""
  historyLog.length = 0
  clearHistory.style.display = "none"

  historyLogDiv.insertAdjacentHTML("beforeend", `<p>History Cleared</p>`)
}