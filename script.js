
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("unlockForm");
  const password = document.getElementById("birthdayCode");
  const lockScreen = document.getElementById("lockScreen");
  const error = document.getElementById("lockError");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Unlock button is working!");

    if (password.value.trim() === "20040207") {
      lockScreen.hidden = true;
      lockScreen.style.display = "none";
      alert("Password correct! ❤️");
    } else {
      error.textContent = "Wrong password! Try again ❤️";
    }
  });

});
