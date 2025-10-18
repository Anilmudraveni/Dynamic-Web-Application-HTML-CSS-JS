let seasonSmallImageElement = document.getElementById("seasonSmallImage");
let seasonMediumImageElement = document.getElementById("seasonMediumImage");
//let springbuttonelement=document.getElementById("springBtn");
//let summerbuttonelement=document.getElementById("summerBtn");
//let autumnbuttonelement=document.getElementById("autumnBtn");
//let winterelement=document.getElementById("winterBtn");

let springsmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-spring-xs-img.png";
let springmediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-spring-md-img.png";
let summersmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-summer-xs-img.png";
let summermediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-summer-md-img.png";
let autumnsmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-autumn-xs-img.png";
let autumnmediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-autumn-md-img.png";
let wintersmallimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-winter-xs-img.png";
let wintermediumimage = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-winter-md-img.png";

function springButton() {
    seasonSmallImageElement.src = springsmallimage;
    seasonMediumImageElement.src = springmediumimage;
}

function summerButton() {
    seasonSmallImageElement.src = summersmallimage;
    seasonMediumImageElement.src = summermediumimage;
}

function autumnButton() {
    seasonSmallImageElement.src = autumnsmallimage;
    seasonMediumImageElement.src = autumnmediumimage;
}

function winterButton() {
    seasonSmallImageElement.src = wintersmallimage;
    seasonMediumImageElement.src = wintermediumimage;
}