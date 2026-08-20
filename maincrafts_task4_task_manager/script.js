const STORAGE_KEY = "maincrafts_task4_tasks";

let tasks = loadTasks();

const taskForm = document.getElementById("taskForm");
const editingId = document.getElementById("editingId");
const taskInput = document.getElementById("taskInput");
const taskDetails = document.getElementById("taskDetails");
const saveBtn = document.getElementById("saveBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyText = document.getElementById("emptyText");
const searchBox = document.getElementById("searchBox");
const filterSelect = document.getElementById("filterSelect");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const focusAddBtn = document.getElementById("focusAddBtn");
const emptyAddBtn = document.getElementById("emptyAddBtn");
const toast = document.getElementById("toast");

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function addTask(name, details) {
  tasks.unshift({
    id: createId(),
    name: name.trim(),
    details: details.trim(),
    completed: false,
    createdAt: Date.now()
  });
  saveTasks();
  render();
}

function updateTask(id, name, details) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;
  task.name = name.trim();
  task.details = details.trim();
  saveTasks();
  render();
}

function deleteTask(id) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;

  tasks = tasks.filter(item => item.id !== id);
  saveTasks();
  render();
  showToast(`Deleted "${task.name}"`);
}

function toggleTask(id) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;

  task.completed = !task.completed;
  saveTasks();
  render();
  showToast(task.completed ? "Task marked as completed" : "Task moved to pending");
}

function startEdit(id) {
  const task = tasks.find(item => item.id === id);
  if (!task) return;

  editingId.value = task.id;
  taskInput.value = task.name;
  taskDetails.value = task.details || "";
  saveBtn.textContent = "Update Task";
  cancelEditBtn.classList.remove("hidden");
  document.getElementById("formTitle").textContent = "Edit Task";
  taskInput.focus();
  document.getElementById("addPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelEdit() {
  editingId.value = "";
  taskForm.reset();
  saveBtn.textContent = "Add Task";
  cancelEditBtn.classList.add("hidden");
  document.getElementById("formTitle").textContent = "Add New Task";
}

function getVisibleTasks() {
  const query = searchBox.value.trim().toLowerCase();
  const filter = filterSelect.value;

  return tasks.filter(task => {
    const matchesSearch =
      task.name.toLowerCase().includes(query) ||
      (task.details || "").toLowerCase().includes(query);

    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "pending" && !task.completed);

    return matchesSearch && matchesFilter;
  });
}

function render() {
  const visibleTasks = getVisibleTasks();

  taskList.innerHTML = visibleTasks.map(task => `
    <article class="task-item ${task.completed ? "completed" : ""}">
      <button class="check-btn" data-action="toggle" data-id="${task.id}" aria-label="${task.completed ? "Mark as pending" : "Mark as completed"}">
        ${task.completed ? "✓" : ""}
      </button>
      <div>
        <div class="task-name">${escapeHTML(task.name)}</div>
        ${task.details ? `<div class="task-details">${escapeHTML(task.details)}</div>` : ""}
        <div class="task-meta">Created ${formatDate(task.createdAt)}</div>
      </div>
      <div class="task-actions">
        <button class="icon-btn" data-action="edit" data-id="${task.id}" title="Edit task" aria-label="Edit task">✎</button>
        <button class="icon-btn delete" data-action="delete" data-id="${task.id}" title="Delete task" aria-label="Delete task">×</button>
      </div>
    </article>
  `).join("");

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("totalCount").textContent = total;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("pendingCount").textContent = pending;
  document.getElementById("progressCount").textContent = `${progress}%`;
  document.getElementById("taskSummary").textContent =
    `${visibleTasks.length} shown • ${total} total`;

  const noVisibleTasks = visibleTasks.length === 0;
  emptyState.classList.toggle("hidden", !noVisibleTasks);

  if (total === 0) {
    emptyTitle.textContent = "No tasks yet";
    emptyText.textContent = "Add your first task to get started.";
  } else {
    emptyTitle.textContent = "No matching tasks";
    emptyText.textContent = "Try another search term or filter.";
  }
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = taskInput.value.trim();
  const details = taskDetails.value.trim();

  if (!name) {
    showToast("Task name cannot be empty");
    taskInput.focus();
    return;
  }

  if (editingId.value) {
    updateTask(editingId.value, name, details);
    showToast("Task updated successfully");
  } else {
    addTask(name, details);
    showToast("Task added successfully");
  }

  cancelEdit();
  render();
});

taskList.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "toggle") toggleTask(id);
  if (action === "edit") startEdit(id);
  if (action === "delete") deleteTask(id);
});

searchBox.addEventListener("input", render);
filterSelect.addEventListener("change", render);
cancelEditBtn.addEventListener("click", cancelEdit);

clearCompletedBtn.addEventListener("click", () => {
  const completedCount = tasks.filter(task => task.completed).length;
  if (!completedCount) {
    showToast("There are no completed tasks to clear");
    return;
  }

  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  render();
  showToast(`${completedCount} completed task(s) cleared`);
});

function focusAdd() {
  document.getElementById("addPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => taskInput.focus(), 350);
}

focusAddBtn.addEventListener("click", focusAdd);
emptyAddBtn.addEventListener("click", focusAdd);

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

render();
