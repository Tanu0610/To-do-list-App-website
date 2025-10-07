let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

// Load tasks from localStorage
window.onload = function () {
  if (localStorage.getItem("tasks")) {
    taskList.innerHTML = localStorage.getItem("tasks");
    addTaskListeners(); // reattach listeners after loading
  }
};

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button onclick="toggleComplete(this)">✔</button>
      <button onclick="deleteTask(this)">✖</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = "";

  saveTasks();
}

function deleteTask(button) {
  const li = button.closest("li");
  li.remove();
  saveTasks();
}

function toggleComplete(button) {
  const li = button.closest("li");
  li.classList.toggle("completed");
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

function addTaskListeners() {
  document.querySelectorAll("li button:nth-child(1)").forEach((btn) => {
    btn.onclick = function () {
      toggleComplete(btn);
    };
  });

  document.querySelectorAll("li button:nth-child(2)").forEach((btn) => {
    btn.onclick = function () {
      deleteTask(btn);
    };
  });
}
