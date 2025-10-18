let buttonBgColor = document.getElementById("bgColorInput");
let buttonFontColor = document.getElementById("fontColorInput");
let buttonFontSize = document.getElementById("fontSizeInput");
let buttonFontWeight = document.getElementById("fontWeightInput");
let buttonPadding = document.getElementById("paddingInput");
let buttonBorderRadius = document.getElementById("borderRadiusInput");
let customButtonElement = document.getElementById("customButton");

function onApplyProperties() {
    let buttonBgColorElement = buttonBgColor.value;
    let buttonFontColorElement = buttonFontColor.value;
    let buttonFontSizeElement = buttonFontSize.value;
    let buttonFontWeightElement = buttonFontWeight.value;
    let buttonPaddingElement = buttonPadding.value;
    let buttonBorderRadiusElement = buttonBorderRadius.value;

    customButtonElement.style.backgroundColor = buttonBgColorElement;
    customButtonElement.style.color = buttonFontColorElement;
    customButtonElement.style.fontSize = buttonFontSizeElement;
    customButtonElement.style.fontWeight = buttonFontWeightElement;
    customButtonElement.style.padding = buttonPaddingElement;
    customButtonElement.style.borderRadius = buttonBorderRadiusElement;
}