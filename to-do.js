const inputField = document.querySelector("input");
const addButton = document.querySelector("button");
const container = document.querySelector(".container");

const taskList = document.createElement("div");
taskList.classList.add("task-list");
container.appendChild(taskList);

addButton.addEventListener("click", () => {
  const taskText = inputField.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const taskItem = document.createElement("div");
  taskItem.classList.add("task-item");

  const taskContent = document.createElement("span");
  taskContent.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(taskItem);
  });

  taskItem.appendChild(taskContent);
  taskItem.appendChild(deleteBtn);

  taskList.appendChild(taskItem);

  inputField.value = "";
});
