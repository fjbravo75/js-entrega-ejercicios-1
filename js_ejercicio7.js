var passwordLengthInput = document.getElementById("password-length");
var generatePasswordButton = document.getElementById("generate-password");
var passwordResult = document.getElementById("password-result");
var characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

function showPasswordMessage(message, isError) {
  passwordResult.textContent = message;
  passwordResult.className = isError ? "result message error" : "result";
}

generatePasswordButton.addEventListener("click", function () {
  var length = Number(passwordLengthInput.value);

  if (passwordLengthInput.value === "" || length < 4) {
    showPasswordMessage("La longitud debe ser mayor o igual que 4.", true);
    return;
  }

  var password = "";

  for (var i = 0; i < length; i++) {
    var randomPosition = Math.floor(Math.random() * characters.length);
    password = password + characters.charAt(randomPosition);
  }

  showPasswordMessage("Contrasena: " + password, false);
});
