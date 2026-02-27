const taskInput = document.getElementById("task");
const List = document.getElementById("itemList");
const addButton = document.getElementById("addTask");

let tasks = [];
let idCounter = 0;



addButton.addEventListener("click", newTask);

function newTask(){
    const text = taskInput.value;
    if (text === "") {
        alert("Please enter a valid task");
        return;
    }

    //adds to tasks array
    idCounter++;
    const itemId = idCounter;
    tasks.push({id: itemId,text: text});
    console.log(tasks);

    //create element
    const newItem = document.createElement('li');
    newItem.textContent = text + " "; //Space after text,

    //append element
    List.appendChild(newItem);


    //clear input field
    taskInput.value = "";

    const delButton = document.createElement("button");
    delButton.textContent = "Delete";
    delButton.addEventListener("click",() => {
        tasks = tasks.filter(task => task.id !== itemId)
        List.removeChild(newItem);
        console.log(tasks);
    })

    //append delete button
    newItem.appendChild(delButton);

}
