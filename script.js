const menuToggle = document.querySelector(".menu__toggle");
const nav = document.querySelector(".nav");

function setMenuOpen(isOpen) {
  nav.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!nav.classList.contains("active"));
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("active")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 700) {
    setMenuOpen(false);
  }
});
