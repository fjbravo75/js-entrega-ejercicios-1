var itemInput = document.getElementById("new-item");
var addItemButton = document.getElementById("add-item");
var dynamicList = document.getElementById("dynamic-list");
var listMessage = document.getElementById("list-message");

function updateListMessage() {
  if (dynamicList.children.length === 0) {
    listMessage.textContent = "La lista esta vacia.";
  } else {
    listMessage.textContent = "Elementos en la lista: " + dynamicList.children.length;
  }
}

function addItem() {
  var text = itemInput.value.trim();

  if (text === "") {
    listMessage.textContent = "Escribe un texto antes de agregar.";
    listMessage.className = "message error";
    return;
  }

  listMessage.className = "message";

  var listItem = document.createElement("li");
  var itemText = document.createElement("span");
  var deleteButton = document.createElement("button");

  itemText.textContent = text;
  deleteButton.type = "button";
  deleteButton.textContent = "Eliminar";

  deleteButton.addEventListener("click", function () {
    dynamicList.removeChild(listItem);
    updateListMessage();
  });

  listItem.appendChild(itemText);
  listItem.appendChild(deleteButton);
  dynamicList.appendChild(listItem);

  itemInput.value = "";
  itemInput.focus();
  updateListMessage();
}

addItemButton.addEventListener("click", addItem);
