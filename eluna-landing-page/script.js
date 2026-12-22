const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) {
      menuButton.textContent = "☰";
      menuButton.setAttribute("aria-label", "Open navigation");
    }
  });
});

const colourName = document.querySelector(".selected-colour");
document.querySelectorAll(".colour-swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    document.querySelectorAll(".colour-swatch").forEach((item) => item.classList.remove("active"));
    swatch.classList.add("active");
    if (colourName) colourName.textContent = swatch.dataset.colour.toUpperCase();
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
