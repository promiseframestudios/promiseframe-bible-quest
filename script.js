// PromiseFrame Bible Quest — homepage interactions

const levelButtons = document.querySelectorAll(".level-button");
const levelConfirm = document.getElementById("levelConfirm");
const startSelectedQuest = document.getElementById("startSelectedQuest");
const whoAmICard = document.getElementById("whoAmICard");

function selectLevel(level) {
  levelButtons.forEach((button) => {
    const isSelected = button.dataset.level === level;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  if (levelConfirm) {
    levelConfirm.textContent = `Your selected level: ${level}`;
  }

  const gameUrl = `who-am-i.html?level=${encodeURIComponent(level)}`;

  if (startSelectedQuest) startSelectedQuest.href = gameUrl;
  if (whoAmICard) whoAmICard.href = gameUrl;

  localStorage.setItem("promiseFrameQuestLevel", level);
}

levelButtons.forEach((button) => {
  button.addEventListener("click", () => selectLevel(button.dataset.level));
});

const savedLevel = localStorage.getItem("promiseFrameQuestLevel");
const validLevels = Array.from(levelButtons).map((button) => button.dataset.level);
const initialLevel = validLevels.includes(savedLevel) ? savedLevel : "Young Explorers";
selectLevel(initialLevel);

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Keep the footer year current.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
