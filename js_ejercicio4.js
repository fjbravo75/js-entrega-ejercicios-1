var searchInput = document.getElementById("search");
var searchItems = document.querySelectorAll("#search-list li");

searchInput.addEventListener("input", function () {
  var searchText = searchInput.value.toLowerCase();

  for (var i = 0; i < searchItems.length; i++) {
    var itemText = searchItems[i].textContent.toLowerCase();

    if (itemText.indexOf(searchText) !== -1) {
      searchItems[i].style.display = "flex";
    } else {
      searchItems[i].style.display = "none";
    }
  }
});
