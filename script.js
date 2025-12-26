let myContainer = document.getElementById("myContainer");
let createBtn = document.getElementById("createBtn");




createBtn.onclick = function(){
   let mainHeading = document.createElement("h1");
   mainHeading.textContent = "Main Heading element";
   mainHeading.style.color = "#0000ff";
   myContainer.appendChild(mainHeading);
};