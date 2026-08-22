import {project} from "./projectModule.js";
import {item} from "./itemModule.js";

let modal =  document.querySelector(".modal");
let project_modal = document.querySelector(".project_modal");


const misc = new project("misc", "misc project");


class dommp{
    static showHiddenTaskForm(event){
        modal.style.display = "flex";
        project.changeActiveProject(event);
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
       /*  project.project_stack((array , project)=> {
            
            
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


        })*/

        Object.keys(project.project_stack).forEach(i => {
            let projectDiv = document.createElement('div');
            projectDiv.className = i + " projectdiv";
            projectDiv.id = i;
            projectDiv.innerHTML = `<button class="itemButton">add item</button>`;
            
            let projectHeader = document.createElement('h3');
            projectHeader.className = 'project-title';
            projectHeader.textContent = i; 
            
            projectDiv.appendChild(projectHeader);

            let itemsContainer = document.createElement('div');
            itemsContainer.className = 'project-items';

            let newDiv='';
            project.project_stack[i].forEach(item => {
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



    static acceptInputs() {
        let submitButton = document.querySelectorAll(".submitButton")
        submitButton.forEach(i => i.addEventListener("click", () => {
            if (i.dataset.listenerAdded) return;
            if(! i.parentElement.id.toString().includes("proj")){
                console.log(i.parentElement.id.toString(), 'title')
                let title=document.querySelector(".title").value;
                let description=document.querySelector(".description").value;
                let dueDate=document.querySelector(".dueDate").value;
                let priority=document.querySelector(".priority").value;
                let newItem = item.createItem(title, description, dueDate, priority);
                project.pushItems(newItem);}
            else{
                let title=document.querySelector(".title_proj").value;
                let description=document.querySelector(".description_proj").value;

                let newProject = project.createProject(title, description);
                //project.pushProjects(newProject);
            }
        }))
    }
    
    static projectClick(event) {
        const projectDiv = event.target.closest(".projectdiv");

        if (!projectDiv) return;

        if (event.target.closest(".itemButton")) return;

        const projectName = projectDiv.id;

        console.log("Clicked project:", projectName);

        const popup = document.querySelector(".project-popup");
        popup.style.display = "flex";

        popup.querySelector(".popup-title").textContent = projectName;
    }

    


}




export {dommp};