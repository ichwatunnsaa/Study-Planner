// Elemen
const taskInput = document.getElementById("taskInput");
const deadlineInput = document.getElementById("deadlineInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load
window.addEventListener("DOMContentLoaded", loadTasks);

// Add Task
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(event) {
    if(event.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const task = taskInput.value.trim();
    const deadline = deadlineInput.value;

    if(task === "") {
        alert("Button Works!");
        return;
    }

    createTask(task, deadline);

    updateProgress();
    saveTasks();

    taskInput.value = "";
    deadlineInput.value = "";
}

// Create Task
function createTask(name, deadline, completed = false){
    const li = document.createElement("li");
    li.innerHTML = `
    <div class="task-left">
        <input
            type="checkbox"
            class="checkTask"
            ${completed ? "checked" : ""}>
        <div>
            <strong>${name}</strong>
            <p>
                <i class="fa-solid fa-calendar-days"></i>
                ${deadline}
            </p>
        </div>
    </div>

    <button class="delete-btn">
        <i class="fa-solid fa-trash"></i>
    </button>
    `;

    const checkbox = li.querySelector(".checkTask");
    const deleteBtn = li.querySelector(".delete-btn");

    checkbox.addEventListener("change", function(){
        updateProgress();
        saveTasks();
    });
    deleteBtn.addEventListener("click", function(){
        li.remove();
        updateProgress();
        saveTasks();
    });
    taskList.appendChild(li);
}

// Update Progress
function updateProgress() {
    const tasks = document.querySelectorAll("#taskList li");
    const completed = document.querySelectorAll(".checkTask:checked");
    const progressFill = document.querySelector(".progress-fill");
    const progressText = document.getElementById("progressText");
    const total = tasks.length;
    const done = completed.length;
    progressText.textContent = `${done} of ${total} completed`;

    if(total === 0) {
        progressFill.style.width = "0%";
        return;
    }
    const percentage = (done / total) * 100;
    progressFill.style.width = percentage + "%";
}

// Save Task


// Local Storage
function saveTasks(){
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(function(li){
        tasks.push({
            name: li.querySelector("strong").textContent,
            deadline: li.querySelector("p").textContent.trim(),
            completed: li.querySelector(".checkTask").checked
        });
    });
    localStorage.setItem(
        "studyPlannerTasks",
        JSON.stringify(tasks)
    );
}

function loadTasks() {
    const savedTasks = JSON.parse(
        localStorage.getItem("studyPlannerTasks")
    );

    if(savedTasks === null){
        return;
    }

    savedTasks.forEach(function(task){
        createTask(
            task.name,
            task.deadline,
            task.completed
        );
    });

    updateProgress();
}