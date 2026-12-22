
/* Mobile Menu */

function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("show");
}

/* Typing Animation */

const words = [
    "Web Developer",
    "Designer",
    "Programmer"
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {
    const currentWord = words[wordIndex];

    document.getElementById("typing").textContent =
        currentWord.substring(0, charIndex);

    charIndex++;

    if (charIndex > currentWord.length) {
        setTimeout(() => {
            charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
        }, 1200);
    }

    setTimeout(typeEffect, 150);
}

typeEffect();

/* Contact Form */

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formMessage")
        .textContent =
        "Thank you, " + name + "! Your message is ready.";

    this.reset();
});
