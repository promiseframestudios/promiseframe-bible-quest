const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const levelButtons = document.querySelectorAll(".level-option");
const levelConfirm = document.getElementById("levelConfirm");

levelButtons.forEach(button => {
  button.addEventListener("click", () => {
    levelButtons.forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    const level = button.dataset.level;
    levelConfirm.innerHTML = `Your selected level: <strong>${level}</strong>`;
    try { localStorage.setItem("promiseFrameQuestLevel", level); } catch (error) {}
  });
});

try {
  const savedLevel = localStorage.getItem("promiseFrameQuestLevel");
  if (savedLevel) {
    const savedButton = [...levelButtons].find(button => button.dataset.level === savedLevel);
    if (savedButton) savedButton.click();
  }
} catch (error) {}

document.getElementById("year").textContent = new Date().getFullYear();
