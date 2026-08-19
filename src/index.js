import "./style.css"

import {dommp} from "./dommpModule.js";





let itemButtons = document.querySelectorAll(".itemButton");
itemButtons.forEach(element => {
    element.addEventListener("click", (event)=>{
        console.log(event);
        dommp.showHidden(event);
        
    })
});

let projectButton = document.querySelector(".projectButton");
projectButton.addEventListener("click", event => {
    console.log(event);
    project.createProject();
});

let closeButton = document.querySelector(".closeButton");
closeButton.addEventListener("click", () => {
    console.log(Event);
    dommp.hideInput();
})

