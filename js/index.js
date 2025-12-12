// Elements
const nameEl = document.getElementById("name");
const emailEl = document.getElementById("email");
const messageEl = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", () => {
  const name = nameEl.value;
  const email = emailEl.value;
  const message = messageEl.value;

  // Basic validation
  if (!name || name.length < 2 || name > 100) {
    alert("Please enter a valid name");
    nameEl.focus();
    return;
  }
  if (!email || email <= 0) {
    alert("Please enter a valid email");
    email.focus();
    return;
  }
  if (!message || message <= 0) {
    alert("Please enter a valid message (cm).");
    messageEl.focus();
    return;
  }

  alert("Thank you for submitting your details, we will get back to you soon.");
});

function toggleMenu() {
  let menu = document.getElementById("menuLinks");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}
