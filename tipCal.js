let billAmountElement = document.getElementById("billAmount");
let percentageTipElement = document.getElementById("percentageTip");
let tipAmountElement = document.getElementById("tipAmount");
let totalAmountElement = document.getElementById("totalAmount");
let errorMessageValue = document.getElementById("errorMessage");

function calculateValue() {
    let billAmountValue = billAmountElement.value;
    let percentageTipValue = percentageTipElement.value;

    if (billAmountValue === "") {
        errorMessageValue.textContent = "Please Enter a Valid input";
    } else if (percentageTipValue === "") {
        errorMessageValue.textContent = "Please Enter a Valid input";
    } else {
        errorMessageValue.textContent = "";
        let billAmount = parseInt(billAmountValue);
        let percentageTip = parseInt(percentageTipValue);
        let calculatedTip = (percentageTip / 100) * billAmount;
        let calculatedTotal = billAmount + calculatedTip;

        tipAmountElement.value = calculatedTip.toFixed(2); // Displaying with two decimal places
        totalAmountElement.value = calculatedTotal.toFixed(2); // Displaying with two decimal places
    }
}