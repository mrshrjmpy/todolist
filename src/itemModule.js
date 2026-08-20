export class item {
    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }

    static createItem(title, description, dueDate, priority){
        let newItem = new item(title, description, dueDate, priority);
        return newItem;
    }

    editStatus(){

    }

    editDifficulty(){
        
    }
}

