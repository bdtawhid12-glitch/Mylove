alert("Proposal website JavaScript loaded! ❤️");

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("unlockForm");
  const password = document.getElementById("birthdayCode");
  const lock = document.getElementById("lockScreen");
  const error = document.getElementById("lockError");

  if (!form || !password || !lock || !error) {
    alert("Error: HTML elements not found!");
    return;
  }

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (password.value.trim() === "20040207") {
      lock.style.display = "none";
      alert("Welcome, Anika! ❤️");
    } else {
      error.textContent = "Wrong password! Try again ❤️";
    }
  });

  const yes = document.getElementById("yesBtn");
  const no = document.getElementById("noBtn");

  yes.addEventListener("click", function() {
    window.location.href = "married.html";
  });

  no.addEventListener("click", function(event) {
    event.preventDefault();

    no.style.position = "fixed";
    no.style.left = Math.random() * (window.innerWidth - no.offsetWidth) + "px";
    no.style.top = Math.random() * (window.innerHeight - no.offsetHeight) + "px";
  });

});
