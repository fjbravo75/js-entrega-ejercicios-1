var textCounter = document.getElementById("text-counter");
var characterCount = document.getElementById("character-count");
var wordCount = document.getElementById("word-count");

function countCharacters(text) {
  var total = 0;

  for (var i = 0; i < text.length; i++) {
    if (text[i] !== " " && text[i] !== "\n") {
      total = total + 1;
    }
  }

  return total;
}

function countWords(text) {
  var cleanText = text.trim();

  if (cleanText === "") {
    return 0;
  }

  var words = cleanText.split(" ");
  var total = 0;

  for (var i = 0; i < words.length; i++) {
    if (words[i] !== "") {
      total = total + 1;
    }
  }

  return total;
}

textCounter.addEventListener("input", function () {
  var text = textCounter.value;

  characterCount.textContent = "Caracteres sin espacios: " + countCharacters(text);
  wordCount.textContent = "Palabras: " + countWords(text);
});
