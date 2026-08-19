export class item {
    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }

    static createItem(title, description, dueDate, priority){
        console.log("in note creation");
        let newItem = new item(title, description, dueDate, priority);
        return newItem;
    }

    markAsComplete(){
        console.log("in note completion");
    }
    
}

