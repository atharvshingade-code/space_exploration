// Scroll to About section
document.getElementById("learnMoreBtn").addEventListener("click", function () {
  document.getElementById("Missions").scrollIntoView({ behavior: "smooth" });
});

// Form submit
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();

  alert("Thank you! Your message has been submitted.");

  this.reset();
});
     
