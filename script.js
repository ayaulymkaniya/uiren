// global variables
let myIndex = 0
let currentDiscount = 0
const monthlyPrice = 4990

// start carousel
carousel()

function carousel() {
  let i
  const x = document.getElementsByClassName("mySlides")

  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none"
  }

  myIndex++
  if (myIndex > x.length) { myIndex = 1 }

  x[myIndex - 1].style.display = "block"

  setTimeout(carousel, 4000)
}

// mobile menu toggle
function myFunction() {
  const x = document.getElementById("navDemo")

  if (x.className.indexOf("w3-show") == -1) {
    x.className += " w3-show"
  } else {
    x.className = x.className.replace(" w3-show", "")
  }
}

// modal close
const modal = document.getElementById("ticketModal")

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none"
  }
}

// get selected answer
function getCheckedAnswer(questionName) {
  const answers = document.getElementsByName(questionName)
  let i = 0

  while (i < answers.length) {
    if (answers[i].checked) {
      return answers[i].value
    }
    i++
  }

  return ""
}

// calculate discount
function getDiscountByScore(score) {
  switch (score) {
    case 1:
      return 5
    case 2:
      return 10
    case 3:
      return 15
    default:
      return 0
  }
}

// check quiz
function checkQuiz() {
  const questions = ["q1", "q2", "q3"]
  let score = 0
  let i

  for (i = 0; i < questions.length; i++) {
    const answer = getCheckedAnswer(questions[i])

    if (answer === "") {
      continue
    }

    if (answer === "correct") {
      score++
    }
  }

  currentDiscount = getDiscountByScore(score)

  const quizResult = document.getElementById("quizResult")
  const discountMessage = document.getElementById("discountMessage")

  quizResult.textContent = "You answered " + score + " out of 3 questions correctly."
  discountMessage.textContent = "Your discount is " + currentDiscount + "%."

  if (score === 3) {
    discountMessage.textContent += " Excellent work!"
  } else if (score === 0) {
    discountMessage.textContent += " Try again to unlock a better deal."
  }
}

// calculate price
function calculateFinalPrice() {
  const monthsValue = document.getElementById("monthsInput").value
  const months = Number(monthsValue)
  const result = document.getElementById("priceResult")

  if (monthsValue === "" || months <= 0) {
    result.textContent = "Please enter a valid number of months."
    return
  }

  const fullPrice = months * monthlyPrice
  const finalPrice = fullPrice - (fullPrice * currentDiscount / 100)

  result.textContent =
    "Full price: ₸" + fullPrice +
    ". Final price with " + currentDiscount + "% discount: ₸" + finalPrice + "."
}

// reset quiz
function clearQuiz() {
  const allAnswers = document.querySelectorAll('input[name="q1"], input[name="q2"], input[name="q3"]')
  let i = 0

  while (i < allAnswers.length) {
    allAnswers[i].checked = false
    i++
  }

  currentDiscount = 0

  document.getElementById("quizResult").textContent = "Your result will appear here."
  document.getElementById("discountMessage").textContent = "Discount information will appear here."
  document.getElementById("priceResult").textContent = "Final price will appear here."
  document.getElementById("monthsInput").value = ""
}

// theme toggle
function toggleTheme() {
  const body = document.getElementById("pageBody")
  const button = document.getElementById("themeToggle")

  body.classList.toggle("dark-theme")

  if (body.classList.contains("dark-theme")) {
    button.textContent = "LIGHT MODE"
  } else {
    button.textContent = "DARK MODE"
  }
}

// wait for page to load before adding events
window.onload = function() {
  document.getElementById("checkQuizBtn").addEventListener("click", checkQuiz)
  document.getElementById("calculateBtn").addEventListener("click", calculateFinalPrice)
  document.getElementById("clearQuizBtn").addEventListener("click", clearQuiz)
  document.getElementById("themeToggle").addEventListener("click", toggleTheme)
}

// create element
function addResultMessage() {
  const resultBox = document.getElementById("quizResult")

  const newMsg = document.createElement("p")

  newMsg.textContent = "The more questions you answer correctly, the bigger discount you get."
  newMsg.style.color = "green"

  resultBox.appendChild(newMsg)
}

// remove elements
function removeMessages() {
  const resultBox = document.getElementById("quizResult")

  while (resultBox.lastChild) {
    resultBox.removeChild(resultBox.lastChild)
  }
}
const appInfo = {
  name: "Uiren",
  city: "Astana",
  type: "language platform"
}

function showAppInfo() {
  document.getElementById("additional").textContent =
    appInfo.name + " is a " + appInfo.type + " from " + appInfo.city + "."
}

function colorAllParagraphs() {
  const paragraphs = document.getElementsByTagName("p")

  let i = 0
  while (i < paragraphs.length) {
    if (i === 3) {
      break
    }
    paragraphs[i].style.backgroundColor = "#d9f2d9"
    paragraphs[i].style.padding = "8px"
    i++
  }
}