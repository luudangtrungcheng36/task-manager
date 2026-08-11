const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");

let tasks = [];
let nextTaskId = 1;

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task) {
        const taskItem = document.createElement("li");
        taskItem.textContent = task.name;

        taskList.appendChild(taskItem);
    });
}

addButton.addEventListener("click", function () {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Vui lòng nhập công việc");
        return;
    }

    const newTask = {
        id: nextTaskId,
        name: taskName
    };

    nextTaskId += 1;
    tasks.push(newTask);

    renderTasks();
    taskInput.value = "";
});