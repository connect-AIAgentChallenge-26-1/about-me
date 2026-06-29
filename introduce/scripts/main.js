lucide.createIcons();

const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveNav(id) {
  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href").slice(1);
    link.classList.toggle("active", targetId === id);
  });
}

function updateActiveNav() {
  let currentId = sections[sections.length - 1].id;
  let closestTop = Infinity;

  sections.forEach((section) => {
    const title = section.querySelector(".section-title");
    const top = title.getBoundingClientRect().top;

    if (top >= 0 && top < closestTop) {
      closestTop = top;
      currentId = section.id;
    }
  });

  setActiveNav(currentId);
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);