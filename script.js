
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let date = document.getElementById("taskDate").value;
    let time = document.getElementById("taskTime").value;

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: input.value.trim(),
        date: date,
        time: time,
        completed: false
    });

    input.value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("taskTime").value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let details = document.createElement("div");
        details.className = "task-details";

        let name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.name;

        let schedule = document.createElement("small");
        schedule.textContent =
            (task.date || "No date") + " " +
            (task.time || "");

        details.append(name, schedule);

        let actions = document.createElement("div");
        actions.className = "actions";

        let completeBtn = document.createElement("button");
        completeBtn.className = "complete";
        completeBtn.textContent = task.completed ? "Undo" : "Done";
        completeBtn.onclick = () => toggleTask(index);

        let editBtn = document.createElement("button");
        editBtn.className = "edit";
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(index);

        let deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(index);

        actions.append(completeBtn, editBtn, deleteBtn);
        li.append(details, actions);
        list.appendChild(li);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function editTask(index) {
    let newName = prompt("Edit your task:", tasks[index].name);

    if (newName !== null && newName.trim() !== "") {
        tasks[index].name = newName.trim();
        saveTasks();
        displayTasks();
    }
}

function deleteTask(index) {
    if (confirm("Delete this task?")) {
        tasks.splice(index, 1);
        saveTasks();
        displayTasks();
    }
}

displayTasks();
