const tasks = [];

function Task(title, date, completed) {
  this.title = title;
  this.date = date;
  this.completed = completed;
  this.id = crypto.randomUUID();
}

Task.prototype.toggleCompletion = function () {
  this.completed = !this.completed;
};

function addTaskToList(event) {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const date = document.getElementById("date").value;
  const completed = document.getElementById("completion").checked;

  if (title && date) {
    const newTask = new Task(title, date, completed);
    tasks.push(newTask);
    displayTasks();
    taskForm.reset();
    taskFormDialog.close();
  } else {
    alert("Please fill in all fields.");
  }
}

function displayTasks() {
  const container = document.getElementById("taskContainer");
  container.innerHTML = ""; // Clear the current tasks

  tasks.forEach(task => {
    const card = document.createElement("div");
    card.classList.add("task-card");
    card.dataset.id = task.id;

    card.innerHTML = `
      <h3>${task.title}</h3>
      <p><strong>Date:</strong> ${task.date}</p>
      <p><strong>Completed:</strong> ${task.completed ? "Yes" : "No"}</p>
      <button class="toggle-completed">Toggle Completed</button>
      <button class="edit-task">Edit</button>
      <button class="remove-task">Remove</button>
    `;

    // Toggle completed status
    card.querySelector(".toggle-completed").addEventListener("click", () => {
      task.toggleCompletion();
      displayTasks();
    });

    // Edit task
    card.querySelector(".edit-task").addEventListener("click", () => {
      editTask(task);
    });

    // Remove task
    card.querySelector(".remove-task").addEventListener("click", () => {
      const index = tasks.findIndex(t => t.id === task.id);
      if (index !== -1) {
        tasks.splice(index, 1);
        displayTasks();
      }
    });

    container.appendChild(card);
  });
}

function editTask(task) {
  // Prefill the form with current task details
  document.getElementById("title").value = task.title;
  document.getElementById("date").value = task.date;
  document.getElementById("completion").checked = task.completed;

  // Change form title and set mode to "edit"
  document.getElementById("taskFormDialog").showModal();
  taskForm.removeEventListener("submit", addTaskToList); // Remove previous listener
  taskForm.addEventListener("submit", (event) => updateTask(event, task)); // Add new listener for editing
}

function updateTask(event, task) {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const date = document.getElementById("date").value;
  const completed = document.getElementById("completion").checked;

  if (title && date) {
    task.title = title;
    task.date = date;
    task.completed = completed;
    displayTasks();
    taskForm.reset();
    taskFormDialog.close();

    // Reset the form submission listener to add a new task
    taskForm.removeEventListener("submit", updateTask);
    taskForm.addEventListener("submit", addTaskToList);
  } else {
    alert("Please fill in all fields.");
  }
}

// DOM elements
const taskFormDialog = document.getElementById("taskFormDialog");
const taskForm = document.getElementById("taskForm");
const newTaskBtn = document.getElementById("newTaskBtn");
const cancelDialog = document.getElementById("cancelDialog");

// Event Listeners
newTaskBtn.addEventListener("click", () => taskFormDialog.showModal());
cancelDialog.addEventListener("click", () => taskFormDialog.close());
taskForm.addEventListener("submit", addTaskToList);

// Example Tasks (optional for testing)
tasks.push(
  new Task("Finish homework", "2025-10-07", false),
  new Task("Grocery shopping", "2025-10-08", true)
);

displayTasks();