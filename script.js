// Navbar toggle for mobile
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});

// EmailJS integration
(function() {
  emailjs.init("xK6uCOGqseA4eBr4R"); // Replace with your EmailJS public key
})();

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm("service_ovuhslt", "template_dpvr4ti", this)
    .then(function () {
      document.getElementById("status").textContent = "✅ Message sent successfully!";
    }, function (error) {
      document.getElementById("status").textContent = "❌ Failed to send. Try again.";
    });
});
