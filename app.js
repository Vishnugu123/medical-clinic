const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const appointmentForm = document.querySelector("#appointment");
const formStatus = document.querySelector("#formStatus");

function setHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

function closeMenu() {
  navMenu.classList.remove("active");
  document.body.classList.remove("menu-open");
  header.classList.remove("menu-visible");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.querySelector("i").className = "fa-solid fa-bars";
}

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  document.body.classList.toggle("menu-open", isOpen);
  header.classList.toggle("menu-visible", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.querySelector("i").className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(appointmentForm);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  const department = data.get("department");
  const date = data.get("date");

  if (!name || !phone || !department || !date) {
    formStatus.textContent = "Please complete all appointment details.";
    return;
  }

  const message = encodeURIComponent(
    `Hello MediCare Clinic, my name is ${name}. My phone number is ${phone}. I would like an appointment for ${department} on ${date}.`
  );

  formStatus.textContent = "Opening WhatsApp with your appointment request...";
  window.open(`https://wa.me/919876543210?text=${message}`, "_blank", "noopener");
  appointmentForm.reset();
});

window.addEventListener("scroll", setHeaderState);
window.addEventListener("resize", () => {
  if (window.innerWidth > 960) {
    closeMenu();
  }
});

setHeaderState();
