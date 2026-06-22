var todoInput = document.getElementById("todo-text");
var addTodoButton = document.getElementById("add-todo");
var todoList = document.getElementById("todo-list");
var todoMessage = document.getElementById("todo-message");
var clearCompletedButton = document.getElementById("clear-completed");
var storageKey = "js_entrega_1_tareas";
var todos = [];

function saveTodos() {
  localStorage.setItem(storageKey, JSON.stringify(todos));
}

function loadTodos() {
  var savedTodos = localStorage.getItem(storageKey);

  if (savedTodos !== null) {
    todos = JSON.parse(savedTodos);
  }
}

function renderTodos() {
  todoList.innerHTML = "";

  for (var i = 0; i < todos.length; i++) {
    var item = document.createElement("li");
    var label = document.createElement("label");
    var checkbox = document.createElement("input");
    var text = document.createElement("span");

    label.className = "todo-label";

    checkbox.type = "checkbox";
    checkbox.checked = todos[i].completed;
    checkbox.dataset.index = i;

    text.textContent = todos[i].text;
    text.className = todos[i].completed ? "todo-text completed" : "todo-text";

    checkbox.addEventListener("change", function () {
      var index = Number(this.dataset.index);
      todos[index].completed = this.checked;
      saveTodos();
      renderTodos();
    });

    label.appendChild(checkbox);
    label.appendChild(text);
    item.appendChild(label);
    todoList.appendChild(item);
  }

  if (todos.length === 0) {
    todoMessage.textContent = "No hay tareas guardadas.";
  } else {
    todoMessage.textContent = "Tareas guardadas: " + todos.length;
  }
}

addTodoButton.addEventListener("click", function () {
  var text = todoInput.value.trim();

  if (text === "") {
    todoMessage.textContent = "Escribe una tarea antes de agregar.";
    todoMessage.className = "message error";
    return;
  }

  todoMessage.className = "message";
  todos.push({
    text: text,
    completed: false
  });

  todoInput.value = "";
  saveTodos();
  renderTodos();
});

clearCompletedButton.addEventListener("click", function () {
  var pendingTodos = [];

  for (var i = 0; i < todos.length; i++) {
    if (!todos[i].completed) {
      pendingTodos.push(todos[i]);
    }
  }

  todos = pendingTodos;
  saveTodos();
  renderTodos();
});

loadTodos();
renderTodos();
