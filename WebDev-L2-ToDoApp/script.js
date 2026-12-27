
// ========================================
// 1. SELECT HTML ELEMENTS
// ========================================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

const pendingBadge = document.getElementById("pendingBadge");
const completedBadge = document.getElementById("completedBadge");

const inputError = document.getElementById("inputError");


// ========================================
// 2. STORE TASKS
// ========================================

let tasks = JSON.parse(localStorage.getItem("taskFlowTasks")) || [];


// ========================================
// 3. SAVE TASKS IN LOCAL STORAGE
// ========================================

function saveTasks() {
    localStorage.setItem("taskFlowTasks", JSON.stringify(tasks));
}


// ========================================
// 4. ADD A NEW TASK
// ========================================

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        inputError.textContent = "Please enter a task first!";
        taskInput.focus();
        return;
    }

    if (taskText.length > 150) {
        inputError.textContent = "Task cannot exceed 150 characters.";
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toLocaleString(),
        completedAt: null
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    inputError.textContent = "";
    taskInput.focus();
}


// ========================================
// 5. DISPLAY TASKS
// ========================================

function displayTasks() {

    pendingTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    const pending = tasks.filter(task => !task.completed);
    const completed = tasks.filter(task => task.completed);

    // Update task counts

    pendingCount.textContent = pending.length;
    completedCount.textContent = completed.length;

    pendingBadge.textContent = pending.length;
    completedBadge.textContent = completed.length;


    // Display pending tasks

    if (pending.length === 0) {

        pendingTasks.innerHTML = `
            <p class="empty-message">
                No pending tasks. Add one to get started!
            </p>
        `;

    } else {

        pending.forEach(task => {
            createTaskCard(task, pendingTasks);
        });

    }


    // Display completed tasks

    if (completed.length === 0) {

        completedTasks.innerHTML = `
            <p class="empty-message">
                Your completed tasks will appear here.
            </p>
        `;

    } else {

        completed.forEach(task => {
            createTaskCard(task, completedTasks);
        });

    }

}


// ========================================
// 6. CREATE TASK CARD
// ========================================

function createTaskCard(task, container) {

    const taskCard = document.createElement("div");

    taskCard.className = task.completed
        ? "task-item completed-task"
        : "task-item";

    // Task information

    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    const taskText = document.createElement("p");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const taskTime = document.createElement("span");
    taskTime.className = "task-time";

    taskTime.textContent = task.completed
        ? `Completed: ${task.completedAt}`
        : `Added: ${task.createdAt}`;

    taskContent.appendChild(taskText);
    taskContent.appendChild(taskTime);


    // Action buttons

    const taskActions = document.createElement("div");
    taskActions.className = "task-actions";


    // Complete / Undo button

    const completeBtn = document.createElement("button");

    completeBtn.className = "complete-btn";

    completeBtn.textContent = task.completed
        ? "Undo"
        : "Complete";

    completeBtn.dataset.action = "toggle";
    completeBtn.dataset.id = task.id;


    // Edit button

    const editBtn = document.createElement("button");

    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";

    editBtn.dataset.action = "edit";
    editBtn.dataset.id = task.id;


    // Delete button

    const deleteBtn = document.createElement("button");

    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = task.id;


    // Add buttons to card

    taskActions.appendChild(completeBtn);
    taskActions.appendChild(editBtn);
    taskActions.appendChild(deleteBtn);

    taskCard.appendChild(taskContent);
    taskCard.appendChild(taskActions);

    container.appendChild(taskCard);

}


// ========================================
// 7. COMPLETE OR UNDO TASK
// ========================================

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.completed = !task.completed;

    if (task.completed) {
        task.completedAt = new Date().toLocaleString();
    } else {
        task.completedAt = null;
    }

    saveTasks();
    displayTasks();

}


// ========================================
// 8. EDIT TASK
// ========================================

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const newText = prompt("Edit your task:", task.text);

    if (newText === null) return;

    const updatedText = newText.trim();

    if (updatedText === "") {
        alert("Task cannot be empty!");
        return;
    }

    if (updatedText.length > 150) {
        alert("Task cannot exceed 150 characters!");
        return;
    }

    task.text = updatedText;

    saveTasks();
    displayTasks();

}


// ========================================
// 9. DELETE TASK
// ========================================

function deleteTask(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();

}


// ========================================
// 10. HANDLE TASK BUTTON CLICKS
// ========================================

function handleTaskClick(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "toggle") {
        toggleTask(id);
    }

    if (action === "edit") {
        editTask(id);
    }

    if (action === "delete") {
        deleteTask(id);
    }

}


// ========================================
// 11. EVENT LISTENERS
// ========================================

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

taskInput.addEventListener("input", function() {
    inputError.textContent = "";
});

pendingTasks.addEventListener("click", handleTaskClick);

completedTasks.addEventListener("click", handleTaskClick);


// ========================================
// 12. LOAD SAVED TASKS
// ========================================

displayTasks();
