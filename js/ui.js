
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const message = document.getElementById("message");

export function showMessage(text) {
    message.textContent = text;
}

export function renderTasks(tasks) {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.textContent = "No tasks available.";
    }

    tasks.forEach(task => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const title = document.createElement("span");
        title.textContent = task.title;

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";
        completeBtn.className = "complete-btn";
        completeBtn.dataset.id = task.id;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.dataset.id = task.id;

        li.append(title, completeBtn, deleteBtn);
        taskList.appendChild(li);
    });

    const completed = tasks.filter(
        task => task.completed
    ).length;

    taskCount.textContent =
        `${completed} of ${tasks.length} completed`;
}
