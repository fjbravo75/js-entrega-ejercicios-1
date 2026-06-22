var countButton = document.getElementById("count-clicks");
var clickTotal = document.getElementById("click-total");
var clicks = 0;

countButton.addEventListener("click", function () {
  clicks = clicks + 1;
  clickTotal.textContent = "Clics: " + clicks;
});
