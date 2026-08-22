export class project {
    
    static project_stack = {
        misc : []
    }
    static active_project = "misc";
    constructor(title, description)
    {
        this.title = title;
        this.description = description;
        this.itemList = [];
        project.project_stack[this.title] = this.itemList; 
    }

    static createProject(title, description)
    {   
        // project details: title, description, duedate, priority
        let newProject =  new project(title, description);
        console.log(newProject)
        return newProject;
    }

    static pushItems(newItem, event) {

        console.log("project_stack:", project.project_stack);
        console.log("active_project:", project.active_project);
        
        (project.project_stack[project.active_project] ??= []).push(newItem);    
    }

    static pushProjects(newProject) {
        project.project_stack[newProject.title] = [];
        
    }

static changeActiveProject(event) {
    const projectElement =  event.target.closest(".projectdiv");

    if (!projectElement) {
        console.log("No project element found");
        return;
    }

    project.active_project = projectElement.id;

    console.log("active_project:", project.active_project);
}

}

