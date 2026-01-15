// Typed.js for Home Section
const typed = new Typed('.multiple-text', {
    strings: ['Glamorous', 'Beautiful', 'Confident'],
    typeSpeed: 100,
    backSpeed: 50,
    loop: true
});
// Mobile menu
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
    navbar.classList.toggle("active");
};

// Typed animation
new Typed(".multiple-text", {
    strings: ["Beautiful", "Confident", "Stylish"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// Appointment form success message
document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault(); // stop page reload

    let msg = document.getElementById("success-msg");
    msg.style.display = "block";

    // auto hide after 3 seconds
    setTimeout(() => {
        msg.style.display = "none";
    }, 3000);

    this.reset(); // clear form
});
