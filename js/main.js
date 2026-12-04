
import { getTasks } from "./api.js";

import {
    renderTasks,
    showMessage
} from "./ui.js";

let tasks = [];

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// Display tasks
function updateUI() {
    renderTasks(tasks);
}

// Load API data
async function loadTasks() {
    showMessage("Loading tasks...");

    try {
        tasks = await getTasks();

        showMessage("");
        updateUI();

    } catch (error) {
        showMessage(
            "Sorry, tasks could not be loaded. Please try again."
        );
        console.error(error);
    }
}

// Add task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = input.value.trim();

    if (title === "") {
        showMessage("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.unshift(newTask);

    input.value = "";
    showMessage("");

    updateUI();
});

// Complete or delete task
taskList.addEventListener("click", function(event) {
    const id = Number(event.target.dataset.id);

    if (!id) return;

    if (event.target.classList.contains("complete-btn")) {
        tasks = tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        );
    }

    if (event.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(task => task.id !== id);
    }

    updateUI();
});

// Start application
loadTasks();
