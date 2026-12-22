
let total = 0;
let completed = 0;

function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    // Prevent empty tasks
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";

    // Checkbox event
    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            span.classList.add("completed");
        }
        else {
            span.classList.remove("completed");
        }

        updateStats();
    });

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function() {
        li.remove();
        updateStats();
    };

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add list item to ul
    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateStats();
}

function updateStats() {

    let tasks = document.querySelectorAll("#taskList li");

    total = tasks.length;

    completed = document.querySelectorAll(
        "#taskList input[type='checkbox']:checked"
    ).length;

    document.getElementById("total").innerText = total;

    document.getElementById("completed").innerText = completed;
}
