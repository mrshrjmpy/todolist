import "./style.css"

import {dommp} from "./dommpModule.js";


console.log("here");
document.body.addEventListener("click", (event) => {
// Check if the clicked element (or its closest parent) is the button
const button = event.target.closest(".itemButton");

if (button) {
        dommp.showHiddenTaskForm(event);
        
    }
});


dommp.acceptInputs();

let projectButton = document.querySelector(".projectButton");
projectButton.addEventListener("click", event => {
    console.log(event);
    dommp.showHiddenProjectForm(event);
});

let closeButton = document.querySelectorAll(".closeButton");
closeButton.forEach(item => item.addEventListener("click", () => {
    console.log(Event);
    dommp.hideInput();
}))

document.querySelector(".close-popup").addEventListener("click", () => {
    document.querySelector(".project-popup").style.display = "none";
});