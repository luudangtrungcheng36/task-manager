const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");

addButton.addEventListener("click", function () {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Vui lòng nhập công việc");
        return;
    }

    const taskItem = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = taskName;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Xóa";

    deleteButton.addEventListener("click", function () {
        taskItem.remove();
    });

    taskItem.appendChild(taskText);
    taskItem.appendChild(deleteButton);
    taskList.appendChild(taskItem);

    taskInput.value = "";
});