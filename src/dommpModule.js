import {project} from "./projectModule.js";
import {item} from "./itemModule.js";

let modal =  document.querySelector(".modal");

let project_stack = new Map();
project_stack.set("misc",[])


class dommp{
    static showHidden(event){
        console.log(event.target.nextElementSibling);
        modal.style.display = "flex";
        dommp.acceptInputs();
    }

    static hideInput(){
        modal.style.display = "none";
    }

    static displayAll(){
        project_stack.forEach((array , project)=> {
            let outputDiv = document.querySelector('.output');
            
            
            let projectDiv = document.createElement('div');
            projectDiv.className = project + " projectdiv";

            
            let projectHeader = document.createElement('h3');
            projectHeader.className = 'project-title';
            projectHeader.textContent = project; 
            projectDiv.appendChild(projectHeader);
            outputDiv.insertAdjacentElement("afterbegin", projectDiv);

            let itemsContainer = document.createElement('div');
            itemsContainer.className = 'project-items';

            let newDiv='';
            array.forEach(item => {
                console.log(item);
                newDiv +=  ` <div class="item">   <div> ${item.title} </div>
                    <div> ${item.description}</div>
                    <div> ${item.dueDate}</div>
                    <div> ${item.priority}</div> 
                    Completed: <input id="${item.title}_check" class="check" type="checkbox" value="yes">
                    </div>` ;
            })
            itemsContainer.innerHTML = newDiv;
            
            projectDiv.appendChild(itemsContainer);
            
            outputDiv.innerHTML = '';
            outputDiv.appendChild(projectDiv);
        })
        dommp.checkboxManip();
    }
    
    static checkboxManip(){
        let checkbox_array = document.querySelectorAll(".check");
        console.log(checkbox_array);

        checkbox_array.forEach( (item ) => {
            item.addEventListener("change", (event) => {
                console.log(event.target.parentElement);
                if(event.target.checked) {
                    console.log("hello from event listener");
                    event.target.parentElement.style.backgroundColor = "green";
                }
                else if(!event.target.checked) {
                    console.log("hello from unchecked event listener");
                    event.target.parentElement.style.backgroundColor = "yellow";
                }
            })
    })
    };

    static acceptInputs() {
        let submitButton = document.querySelector(".submitButton");
        submitButton.addEventListener("click", () => {
            let title=document.querySelector(".title").value;
            let description=document.querySelector(".description").value;
            let dueDate=document.querySelector(".dueDate").value;
            let priority=document.querySelector(".priority").value;
            let newItem = item.createItem(title, description, dueDate, priority);
            console.log(event.target.parentElement.id);
            project_stack.get("misc").push(newItem);
            console.log(project_stack);
            dommp.displayAll();
        })
    }


}





export {dommp};