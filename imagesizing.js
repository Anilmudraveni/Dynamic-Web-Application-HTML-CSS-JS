let imageElement = document.getElementById("image");
let warningMessageElement = document.getElementById("warningMessage");
let imageWidthValue = document.getElementById("imageWidth");

let defaultImageWidth = 200;
imageElement.style.width = defaultImageWidth + "px";
imageWidthValue.textContent = defaultImageWidth + "px";

function decrement() {
    let newValue = parseInt(imageElement.style.width) - 5;
    if (newValue < 100) {
        warningMessageElement.textContent = "Can't Visible. Increase the size of Image.";
    } else {
        warningMessageElement.textContent = "";
        imageElement.style.width = newValue + "px";
        imageWidthValue.textContent = newValue + "px";
    }
}

function increment() {
    let newValue = parseInt(imageElement.style.width) + 5;
    if (newValue > 300) {
        warningMessageElement.textContent = "Too big. Decrease the size of Image.";
    } else {
        warningMessageElement.textContent = "";
        imageElement.style.width = newValue + "px";
        imageWidthValue.textContent = newValue + "px";
    }
}