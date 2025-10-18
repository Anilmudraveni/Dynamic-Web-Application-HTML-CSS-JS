let bgColorsArray = ["#e75d7c", "#b16cef", "#53cca4", "#efc84d", "#628ef0", "#184b73", "#883e7f", "#ed048b"];
let bgContainerElement = document.getElementById("bgContainer");

function clickButton() {
    let numberOfBgColors = bgColorsArray.length;
    let randomBgColorIndex = Math.floor(Math.random() * numberOfBgColors);
    let randomColorElement = bgColorsArray[randomBgColorIndex];
    bgContainerElement.style.backgroundColor = randomColorElement;
}