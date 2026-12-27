// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the mobile menu after selecting a section
document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation link for the section currently in view
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {
  let currentSection = "home";

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
  });
});

// Reveal sections gently as they enter the screen
const revealItems = document.querySelectorAll(
  ".section-heading, .about-grid, .timeline-item, .skill-card, .project-card, .interests-row, .contact-card"
);

revealItems.forEach(function (item) {
  item.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(function (item) {
  observer.observe(item);
});
