const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "taskchain-demo-tasks";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let currentFilter = "all";

const now = new Date();
$("today").textContent = now.toLocaleDateString("es-MX", { weekday: "long" });
$("date").textContent = now.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}
function render() {
  const completed = tasks.filter(t => t.done).length;
  $("total").textContent = tasks.length;
  $("done").textContent = completed;
  $("pending").textContent = tasks.length - completed;
  $("list-count").textContent = `${tasks.length} ${tasks.length === 1 ? "tarea" : "tareas"}`;

  const visible = tasks.filter(t => currentFilter === "all" ||
    (currentFilter === "pending" && !t.done) ||
    (currentFilter === "done" && t.done));
  const list = $("task-list");
  if (!visible.length) {
    const message = tasks.length === 0
      ? ["Aún no tienes tareas", "Agrega tu primera actividad para comenzar."]
      : ["No hay tareas en esta sección", "Prueba con otro filtro o agrega una tarea nueva."];
    list.innerHTML = `<div class="empty"><span>✦</span><h3>${message[0]}</h3><p>${message[1]}</p></div>`;
    return;
  }
  list.innerHTML = "";
  visible.forEach(task => {
    const article = document.createElement("article");
    article.className = `task ${task.done ? "completed" : ""}`;
    const check = document.createElement("input");
    check.type = "checkbox"; check.className = "check"; check.checked = task.done;
    check.setAttribute("aria-label", `Marcar ${task.title} como completada`);
    check.addEventListener("change", () => { task.done = check.checked; save(); });
    const main = document.createElement("div"); main.className = "task-main";
    const title = document.createElement("p"); title.className = "task-title"; title.textContent = task.title;
    main.appendChild(title);
    if (task.description) { const desc = document.createElement("p"); desc.className = "task-desc"; desc.textContent = task.description; main.appendChild(desc); }
    const meta = document.createElement("div"); meta.className = "meta";
    const priority = document.createElement("span");
    priority.className = `tag ${task.priority === "Alta" ? "high" : task.priority === "Baja" ? "low" : ""}`;
    priority.textContent = `Prioridad: ${task.priority}`; meta.appendChild(priority);
    if (task.due) { const due = document.createElement("span"); due.className = "tag"; due.textContent = `Fecha: ${new Date(task.due + "T12:00:00").toLocaleDateString("es-MX")}`; meta.appendChild(due); }
    if (task.done) { const status = document.createElement("span"); status.className = "tag low"; status.textContent = "Completada"; meta.appendChild(status); }
    main.appendChild(meta);
    const del = document.createElement("button"); del.className = "delete"; del.type = "button"; del.textContent = "×"; del.setAttribute("aria-label", `Eliminar ${task.title}`);
    del.addEventListener("click", () => { if (confirm("¿Quieres eliminar esta tarea?")) { tasks = tasks.filter(t => t.id !== task.id); save(); } });
    article.append(check, main, del); list.appendChild(article);
  });
}
$("task-form").addEventListener("submit", event => {
  event.preventDefault();
  const title = $("task-title").value.trim();
  if (!title) return;
  tasks.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title,
    description: $("task-detail").value.trim(),
    priority: $("task-priority").value,
    due: $("task-date").value,
    done: false
  });
  $("task-form").reset();
  save();
});
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  render();
}));
render();