let redlightbutton = document.getElementById("stopButton");
let yellowlightbutton = document.getElementById("readyButton");
let greenlightbutton = document.getElementById("goButton");
let redlightElement = document.getElementById("stopLight");
let yellowlightElement = document.getElementById("readyLight");
let greenlightElement = document.getElementById("goLight");

function onRedLight() {
    redlightbutton.style.backgroundColor = "#cf1124";
    redlightElement.style.backgroundColor = "#cf1124";
    yellowlightbutton.style.backgroundColor = "#1f1d41";
    yellowlightElement.style.backgroundColor = "#4b5069";
    greenlightbutton.style.backgroundColor = "#1f1d41";
    greenlightElement.style.backgroundColor = "#4b5069";
}

function onYellowLight() {
    yellowlightbutton.style.backgroundColor = "#f7c948";
    yellowlightElement.style.backgroundColor = "#f7c948";
    redlightbutton.style.backgroundColor = "#1f1d41";
    redlightElement.style.backgroundColor = "#4b5069";
    greenlightbutton.style.backgroundColor = "#1f1d41";
    greenlightElement.style.backgroundColor = "#4b5069";
}

function onGreenLight() {
    greenlightbutton.style.backgroundColor = "#199473";
    greenlightElement.style.backgroundColor = "#199473";
    redlightbutton.style.backgroundColor = "#1f1d41";
    redlightElement.style.backgroundColor = "#4b5069";
    yellowlightbutton.style.backgroundColor = "#1f1d41";
    yellowlightElement.style.backgroundColor = "#4b5069";
}