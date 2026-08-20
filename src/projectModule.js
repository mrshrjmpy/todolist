export class project {
    static project_stack;
    constructor(title, description)
    {
        this.title = title;
        this.description = description;

    }

    static createProject(title, description)
    {
        // project details: title, description, duedate, priority
        let newProject =  new project(title, description);
        console.log(newProject)
        return newProject;
    }

    static pushItems(newItem) {
            project.project_stack.get(activeProject).push(newItem);
            dommp.displayAll();
            console.log("ADDING ITEM", item);
    }

    static pushProjects(newProject) {
        project.project_stack.set(newProject.title, []);
        
    }

}