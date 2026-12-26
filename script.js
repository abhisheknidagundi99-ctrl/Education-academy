
// =========================
// MOBILE NAVIGATION
// =========================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

  menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    menuBtn.textContent = navbar.classList.contains("active")
      ? "✕"
      : "☰";

  });

  // Close menu after clicking a link

  document.querySelectorAll("#navbar a").forEach(function (link) {

    link.addEventListener("click", function () {

      navbar.classList.remove("active");
      menuBtn.textContent = "☰";

    });

  });

}


// =========================
// COPYRIGHT YEAR
// =========================

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

      formMessage.textContent = "Please fill in all required fields.";
      return;

    }

    formMessage.textContent =
      "Thank you, " + name +
      "! Your message was entered successfully.";

    contactForm.reset();

  });

}
