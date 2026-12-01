
document.addEventListener("DOMContentLoaded", () => {
  const CORRECT_PASSWORD = "20040207";

  const unlockForm = document.getElementById("unlockForm");
  const birthdayCode = document.getElementById("birthdayCode");
  const lockScreen = document.getElementById("lockScreen");
  const lockError = document.getElementById("lockError");

  // Unlock the proposal
  unlockForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (birthdayCode.value.trim() === CORRECT_PASSWORD) {
      lockScreen.style.display = "none";
      lockError.textContent = "";
    } else {
      lockError.textContent = "Wrong birthday! Try again, my love ❤️";
    }
  });

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const response = document.getElementById("response");

  // NO button runs away
  function moveNoButton(event) {
    event.preventDefault();

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    noBtn.style.position = "fixed";
    noBtn.style.left =
      Math.max(10, Math.random() * maxX) + "px";
    noBtn.style.top =
      Math.max(10, Math.random() * maxY) + "px";
  }

  noBtn.addEventListener("click", moveNoButton);
  noBtn.addEventListener("touchstart", moveNoButton, {
    passive: false
  });

  // YES button
  yesBtn.addEventListener("click", () => {
    window.location.href = "married.html";
  });
});

