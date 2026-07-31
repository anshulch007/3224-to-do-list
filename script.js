const input = document.getElementById("taskInput");
const button = document.getElementById("addTaskButton");
const list = document.getElementById("taskList");

let todo = [];

button.addEventListener("click", () => {

    const task = input.value.trim();

    if (task === "") {
        alert("Enter a task");
        return;
    }

    todo.push(task);

    const li = createTodo(task);
    list.appendChild(li);

    input.value = "";
});

function createTodo(task) {

    const li = document.createElement("li");
    li.innerText = task;

    return li;
}