// ## Calling elements from the DOM
let inputElements = document.querySelectorAll("input");
let billingElement = document.getElementById("bill");
let tipAmount = document.querySelectorAll(".tip-button");
let customElement = document.getElementById("custom");
let TotalTipping = document.getElementById("showTotalTipping");
let personsElement = document.getElementById("people");
let tippingPerPerson = document.getElementById("showPersonTipping");
let billErrorMessages = document.getElementById("bill-errors");
let personsErrorMessages = document.getElementById("persons-errors");
let resetButton = document.getElementById("reset-btn");
//Only numbers and decimals are allowed on billing
function blockingLetters() {
  inputElements.forEach((e) => {
    e.addEventListener("input", () => {
      e.value = e.value.replace(/[^0-9.]/g, "");
    });
  });
}
function activeResetBtn() {
  inputElements.forEach((input) => {
    input.addEventListener("focus", () => {
      resetButton.classList.add("active-btn");
    });
  });
}
function calculating(bill, people, percent) {
  percent = tipAmount.forEach((btn) => {
    btn.addEventListener("click", () => {
      const btnPercentage = btn.id / 100;
      bill = billingElement.value;
      people = personsElement.value;
      const firstStep = bill / people;
      const secondStep = firstStep * btnPercentage;
      tippingPerPerson.textContent = `$${secondStep.toFixed(2)}`;
      const thirdStep = firstStep + secondStep;
      TotalTipping.textContent = `$${thirdStep.toFixed(2)}`;
      // resetButton.classList.add("active-btn");
      // Only 0 display on Tip Amount errors
      if (isNaN(secondStep) || secondStep === Infinity || people === 0) {
        tippingPerPerson.textContent = "0";
      }
      // only 0 display on total Amount errors
      if (isNaN(thirdStep) || thirdStep === Infinity || bill === 0) {
        TotalTipping.textContent = "0";
      }
      // Style person error (add border and message)
      if (personsElement.value === "") {
        personsElement.parentElement.classList.add("border");
        personsErrorMessages.textContent = "can't be empty or zero";
      }
      // Style billing error (add border and message)
      if (billingElement.value === "") {
        billingElement.parentElement.classList.add("border");
        billErrorMessages.textContent = "can't be empty or zero.";
      }
      // Clear custom value
      customElement.value = "";
      // Styling buttons
      tipAmount.forEach((button) => button.classList.remove("active"));
      btn.classList.add("active");
      // Calling error functions
      removeBillErrors();
      removePersonErrors();
    });
  });
}
function customCalculating(bill, people) {
  percent = customElement.addEventListener("input", () => {
    const customPercentage = customElement.value / 100;
    console.log(customPercentage);
    bill = billingElement.value;
    people = personsElement.value;
    const firstStep = bill / people;
    console.log(firstStep);
    const secondStep = firstStep * customPercentage;
    console.log(secondStep);
    tippingPerPerson.textContent = `$${secondStep.toFixed(2)}`;
    const thirdStep = firstStep + secondStep;
    console.log(thirdStep);
    TotalTipping.textContent = `$${thirdStep.toFixed(2)}`;
    resetButton.classList.add("active-btn");
    // Only 0 display on Tip Amount errors
    if (isNaN(secondStep) || secondStep === Infinity || people === 0) {
      tippingPerPerson.textContent = "0";
    }
    // only 0 display on total Amount errors
    if (isNaN(thirdStep) || thirdStep === Infinity || bill === 0) {
      TotalTipping.textContent = "0";
    }
    // Style person error (add border and message)
    if (personsElement.value === "") {
      personsElement.parentElement.classList.add("border");
      personsErrorMessages.textContent = "can't be empty or zero";
    }
    // Style billing error (add border and message)
    if (billingElement.value === "") {
      billingElement.parentElement.classList.add("border");
      billErrorMessages.textContent = "can't be empty or zero.";
    }
    // Calling error functions
    removeBillErrors();
    removePersonErrors();
  });
}
function removeBillErrors() {
  billingElement.addEventListener("input", () => {
    billingElement.parentElement.classList.remove("border");
    tipAmount.forEach((button) => button.classList.remove("active"));
    billErrorMessages.textContent = "";
    customElement.value = "";
  });
}
function removePersonErrors() {
  personsElement.addEventListener("focus", () => {
    personsElement.parentElement.classList.remove("border");
    tipAmount.forEach((button) => button.classList.remove("active"));
    personsErrorMessages.textContent = "";
    customElement.value = "";
  });
}
function resetTipCalculator() {
  resetButton.addEventListener("click", () => {
    // Remove content
    billingElement.value = "";
    personsElement.value = "";
    TotalTipping.textContent = "$0.00";
    tippingPerPerson.textContent = "$0.00";
    billErrorMessages.textContent = "";
    personsErrorMessages.textContent = "";
    customElement.value = "";
    // Remove styling
    billingElement.parentElement.classList.remove("border");
    personsElement.parentElement.classList.remove("border");
    resetButton.classList.remove("active-btn");
    tipAmount.forEach((button) => button.classList.remove("active"));
  });
}
function tipCalculator() {
  blockingLetters();
  calculating();
  customCalculating();
  activeResetBtn();
  resetTipCalculator();
}
tipCalculator();

function calculateOnPerson(bill, person, percent) {
  personsElement.addEventListener("input", () => {
    bill = billingElement.value;
    person = personsElement.value;
    percent = tipAmount.forEach((btn) => btn.id / 100);
    console.log(percent);
    bill = billingElement.value;
    people = personsElement.value;
    const firstStep = bill / people;
    console.log(firstStep);
    const secondStep = firstStep * percent;
    console.log(secondStep);
    tippingPerPerson.textContent = `$${secondStep.toFixed(2)}`;
    const thirdStep = firstStep + secondStep;
    console.log(thirdStep);
    TotalTipping.textContent = `$${thirdStep.toFixed(2)}`;
    resetButton.classList.add("active-btn");
    // Only 0 display on Tip Amount per person errors
    if (isNaN(secondStep) || secondStep === Infinity || people === 0) {
      tippingPerPerson.textContent = "0";
    }
    // only 0 display on total Amount errors
    if (isNaN(thirdStep) || thirdStep === Infinity || bill === 0) {
      TotalTipping.textContent = "0";
    }
    // Style person error (add border and message)
    if (personsElement.value === "") {
      personsElement.parentElement.classList.add("border");
      personsErrorMessages.textContent = "can't be empty or zero";
    }
    // Style billing error (add border and message)
    if (billingElement.value === "") {
      billingElement.parentElement.classList.add("border");
      billErrorMessages.textContent = "can't be empty or zero.";
    }
    // Calling error functions
    removeBillErrors();
    removePersonErrors();
  });
}
calculateOnPerson();
