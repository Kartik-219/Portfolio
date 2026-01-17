const roles = ["UI/UX Designer", "Developer", "Analyst"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedText = document.querySelector(".typed-text");

function typeEffect() {
  const current = roles[roleIndex];
  if (!isDeleting) {
    typedText.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      setTimeout(() => isDeleting = true, 1000);
    }
  } else {
    typedText.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 60 : 100);
}

typeEffect();
