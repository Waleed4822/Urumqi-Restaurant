/*
  Urumqi Restaurant | script.js
  Features:
  - Active navbar highlighting
  - Reservation form handling with WhatsApp integration
  - Smooth animations
*/



// ===============================
// Active Navigation Link Highlighter
// ===============================
(function navHighlight() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const top = window.scrollY;
      if (top >= section.offsetTop - 120) current = section.getAttribute("id");
    });

    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });
})();

// ===============================
// Reservation Form Handler with WhatsApp
// ===============================
(function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email") ? document.getElementById("email").value.trim() : '';
    const guests = document.getElementById("guests") ? document.getElementById("guests").value : '';
    const date = document.getElementById("date") ? document.getElementById("date").value : '';
    const time = document.getElementById("time") ? document.getElementById("time").value : '';
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("form-status");

    // Validation
    if (!name || !phone) {
      if (status) {
        status.textContent = "⚠ Please fill in all required fields.";
        status.style.color = "red";
      }
      return;
    }

    // Build WhatsApp message
    let whatsappMessage = `*New Table Reservation*\n\n`;
    whatsappMessage += `Name: ${name}\n`;
    whatsappMessage += `Phone: ${phone}\n`;
    if (email) whatsappMessage += `Email: ${email}\n`;
    if (guests) whatsappMessage += `Guests: ${guests}\n`;
    if (date) whatsappMessage += `Date: ${date}\n`;
    if (time) whatsappMessage += `Time: ${time}\n`;
    if (message) whatsappMessage += `\nSpecial Requests:\n${message}`;

    // WhatsApp number (replace with restaurant number)
    const whatsappNumber = "923006559715";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Open WhatsApp
    window.open(whatsappURL, '_blank');

    // Show success message
    if (status) {
      status.innerHTML = `<div class="alert alert-success">Thanks ${name}! Your reservation request has been sent via WhatsApp. We'll confirm shortly!</div>`;
    }

    // Reset form
    form.reset();
  });
})();
