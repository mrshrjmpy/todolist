import {project} from "./projectModule.js";
import {item} from "./itemModule.js";

let modal =  document.querySelector(".modal");
let project_modal = document.querySelector(".project_modal");


let activeProject = "misc";
project.project_stack = new Map();
project.project_stack.set("misc",[])


class dommp{
    static showHiddenTaskForm(event){
        modal.style.display = "flex";
        dommp.changeActivePlayer(event);
        dommp.displayAll();
        console.log(project.project_stack);
    
    }

    static showHiddenProjectForm(event){
        project_modal.style.display = "flex";
        dommp.displayAll();
       

    }
    static hideInput(){
        modal.style.display = "none";
        project_modal.style.display = "none";
    }

    static displayAll(){
        let outputDiv = document.querySelector('.output');
        outputDiv.innerHTML = '';
        project.project_stack.forEach((array , project)=> {
            
            
            let projectDiv = document.createElement('div');
            projectDiv.className = project + " projectdiv";
            projectDiv.id = project;
            projectDiv.innerHTML = `<button class="itemButton">add item</button>`;
            
            let projectHeader = document.createElement('h3');
            projectHeader.className = 'project-title';
            projectHeader.textContent = project; 
            
            projectDiv.appendChild(projectHeader);

            let itemsContainer = document.createElement('div');
            itemsContainer.className = 'project-items';

            let newDiv='';
            array.forEach(item => {
                newDiv +=  ` <div class="item">   <div> ${item.title} </div>
                    <div> ${item.description}</div>
                    <div> ${item.dueDate}</div>
                    <div> ${item.priority}</div> 
                    Completed: <input id="${item.title}_check" class="check" type="checkbox" value="yes">
                    
                    </div>` ;
                    console.log(item + "this is the element that is being printed");
            })

            itemsContainer.innerHTML = newDiv;
            
            projectDiv.appendChild(itemsContainer);

            outputDiv.appendChild(projectDiv);
        })
    }
    
    static checkboxManip(){
        let checkbox_array = document.querySelectorAll(".check");
        checkbox_array.forEach( (item ) => {
            item.addEventListener("change", (event) => {
                if(event.target.checked) {
                    event.target.parentElement.style.backgroundColor = "green";
                }
                else if(!event.target.checked) {
                    event.target.parentElement.style.backgroundColor = "yellow";
                }
            })
    })
    };

    static changeActivePlayer(){
        if(event.target.parentElement.id !== activeProject){
            activeProject = event.target.parentElement.id;
        }
        console.log(event.target.parentElement);
    }

    static acceptInputs() {
        let submitButton = document.querySelectorAll(".submitButton")
        submitButton.forEach(i => i.addEventListener("click", () => {
            if (i.dataset.listenerAdded) return;
            if(! i.parentElement.id.toString().includes("proj")){
                let title=document.querySelector(".title").value;
                let description=document.querySelector(".description").value;
                let dueDate=document.querySelector(".dueDate").value;
                let priority=document.querySelector(".priority").value;
                let newItem = item.createItem(title, description, dueDate, priority);
                dommp.pushItems(newItem);}
            else{
                let title=document.querySelector(".title_proj").value;
                let description=document.querySelector(".description_proj").value;

                let newProject = project.createProject(title, description);
                dommp.pushProjects(newProject);
            }
        }))
    }
    





}




export {dommp};