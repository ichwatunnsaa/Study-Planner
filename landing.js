const container = document.getElementById("previewTaskContainer");
const progressFill = document.getElementById("landingProgressFill");
const progressText = document.getElementById("landingProgressText");
function loadLandingTasks(){
    const tasks = JSON.parse(
        localStorage.getItem("studyPlannerTasks")
    ) || [];
    container.innerHTML = "";

    if(tasks.length === 0){
        container.innerHTML = `
            <p class="empty-text">
                No tasks yet.
            </p>
        `;

        progressFill.style.width = "0%";
        progressText.textContent = "0 of 0 completed";
        return;
    }

    let completed = 0;
    tasks.forEach(task=>{
        if(task.completed){
            completed++;
        }

        container.innerHTML += `
        <div class="task-card">
            <h3>
                ${task.completed ? "✅" : "📚"}
                ${task.name}
            </h3>

            <p>
                📅 ${task.deadline}
            </p>
        </div>

        `;
    });

    const percent = completed/tasks.length*100;
    progressFill.style.width = percent+"%";
    progressText.textContent =
        `${completed} of ${tasks.length} completed`;
}

window.addEventListener(
    "DOMContentLoaded",
    loadLandingTasks
);