if (window.AOS) AOS.init();
function mobileMenu() {
    var x = document.getElementById("header");

    x.classList.toggle("mobile")
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("Mesajul a fost transmis. Îți vom răspunde în curând!");
        contactForm.reset();
    });
}

