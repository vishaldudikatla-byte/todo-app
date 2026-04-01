let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// Elements
const input = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", () => {
  const text = input.value.trim();

  if (!text) {
    alert("Enter a task");
    return;
  }

  tasks.push({
    id: Date.now(),
    text,
    date: dateInput.value,
    time: timeInput.value,
    completed: false
  });

  save();
  render();

  input.value = "";
  dateInput.value = "";
  timeInput.value = "";
});

// Save
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render
function render() {
  list.innerHTML = "";

  let filtered = tasks.filter(t => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  filtered.forEach(t => {
    const li = document.createElement("li");
    if (t.completed) li.classList.add("completed");

    const left = document.createElement("div");
    left.innerHTML = `
      <strong>${t.text}</strong><br>
      <small>${t.date || ""} ${t.time || ""}</small>
    `;

    const right = document.createElement("div");
    right.className = "actions";

    // Complete button
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.onclick = () => {
      t.completed = !t.completed;
      save();
      render();
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.className = "edit";
    editBtn.onclick = () => {
      let newText = prompt("Edit task:", t.text);
      if (!newText) return;
      t.text = newText;
      save();
      render();
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.className = "delete";
    delBtn.onclick = () => {
      tasks = tasks.filter(x => x.id !== t.id);
      save();
      render();
    };

    right.append(doneBtn, editBtn, delBtn);
    li.append(left, right);
    list.appendChild(li);
  });
}

// Filters
document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    render();
  });
});

// Load
render();