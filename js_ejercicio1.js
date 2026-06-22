var colorButton = document.getElementById("change-color");
var colorValue = document.getElementById("color-value");

function getRandomColor() {
  var red = Math.floor(Math.random() * 256);
  var green = Math.floor(Math.random() * 256);
  var blue = Math.floor(Math.random() * 256);

  return "rgb(" + red + ", " + green + ", " + blue + ")";
}

colorButton.addEventListener("click", function () {
  var newColor = getRandomColor();
  document.body.style.backgroundColor = newColor;
  colorValue.textContent = newColor;
});
