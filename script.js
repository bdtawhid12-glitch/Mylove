
document.addEventListener("DOMContentLoaded", () => {
  const CORRECT_PASSWORD = "20040207";

  const passwordForm = document.getElementById("passwordForm");
  const passwordInput = document.getElementById("passwordInput");
  const passwordError = document.getElementById("passwordError");
  const passwordPage = document.getElementById("passwordPage");
  const proposalPage = document.getElementById("proposalPage");

  // Password protection
  if (passwordForm) {
    passwordForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (passwordInput.value.trim() === CORRECT_PASSWORD) {
        passwordPage.hidden = true;
        proposalPage.hidden = false;
        passwordError.textContent = "";
      } else {
        passwordError.textContent =
          "Wrong password! Try again, babe ❤️";
      }
    });
  }

  const yesButton = document.getElementById("yesButton");
  const noButton = document.getElementById("noButton");

  // Make NO button escape when clicked
  if (noButton) {
    function moveNoButton(event) {
      event.preventDefault();

      const maxX = window.innerWidth - noButton.offsetWidth - 20;
      const maxY = window.innerHeight - noButton.offsetHeight - 20;

      noButton.style.position = "fixed";
      noButton.style.left =
        Math.max(10, Math.random() * maxX) + "px";
      noButton.style.top =
        Math.max(10, Math.random() * maxY) + "px";
    }

    noButton.addEventListener("click", moveNoButton);

    noButton.addEventListener("touchstart", moveNoButton, {
      passive: false
    });
  }

  // YES button opens the marriage page
  if (yesButton) {
    yesButton.addEventListener("click", () => {
      window.location.href = "married.html";
    });
  }
});
