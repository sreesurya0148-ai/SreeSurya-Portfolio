/* =================================
   1. PAGE NAVIGATION
================================= */

const navLinks = document.querySelectorAll(
    ".nav-links a[data-page]"
);

const pages = document.querySelectorAll(
    ".page-section"
);

const allPageLinks = document.querySelectorAll(
    "[data-page]"
);

const menuBtn = document.getElementById("menuBtn");

const navLinksContainer = document.getElementById("navLinks");


function showPage(pageId) {

    const targetPage = document.getElementById(pageId);

    if (
        !targetPage ||
        !targetPage.classList.contains("page-section")
    ) {
        return;
    }

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    targetPage.classList.add("active");

    // Update selected navigation link
    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.page === pageId
        );

    });

    // Update URL
    history.replaceState(null, "", `#${pageId}`);

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Close mobile navigation
    navLinksContainer.classList.remove("show");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

}


// Navigation click events
allPageLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(this.dataset.page);

    });

});


/* =================================
   2. MOBILE NAVIGATION
================================= */

menuBtn.addEventListener("click", () => {

    const isOpen = navLinksContainer.classList.toggle("show");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

});


/* =================================
   3. LOAD PAGE FROM URL
================================= */

const initialPage = window.location.hash.replace("#", "");

const validPage = document.getElementById(initialPage);

if (
    validPage &&
    validPage.classList.contains("page-section")
) {

    showPage(initialPage);

}


/* =================================
   4. DARK / LIGHT THEME
================================= */

const themeToggle = document.getElementById("themeToggle");

const body = document.body;


// Restore saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (
    savedTheme === "light" ||
    savedTheme === "dark"
) {

    body.dataset.theme = savedTheme;

}


// Update button text and icon
function updateThemeButton() {

    const isLight = body.dataset.theme === "light";

    themeToggle.innerHTML = isLight
        ? '<i class="fas fa-moon"></i><span>Dark Mode</span>'
        : '<i class="fas fa-sun"></i><span>Light Mode</span>';

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

}


// Set correct button when website opens
updateThemeButton();


// Switch theme
themeToggle.addEventListener("click", () => {

    const newTheme =
        body.dataset.theme === "dark" ? "light" : "dark";

    body.dataset.theme = newTheme;

    // Save selected theme
    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeButton();

});


/* =================================
   5. TYPING ANIMATION
================================= */

const roles = [

    "AI & ML Student",
    "Python Developer",
    "Web Developer",
    "Tech Enthusiast"

];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;

let charIndex = 0;

let deleting = false;


function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1300);

            return;

        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );

}

typeEffect();


/* =================================
   6. CONTACT FORM
================================= */

const contactForm = document.getElementById("contactForm");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document
        .getElementById("visitorName")
        .value.trim();

    const email = document
        .getElementById("visitorEmail")
        .value.trim();

    const message = document
        .getElementById("visitorMessage")
        .value.trim();


    // Validate fields
    if (!name || !email || !message) {

        alert("Please fill in all the fields.");

        return;

    }


    // Your email address
    const recipient = "bandarusreesurya0148@gmail.com";


    // Email subject
    const subject = encodeURIComponent(
        `Portfolio Contact Message from ${name}`
    );


    // Email body
    const bodyText = encodeURIComponent(

        `Hello Sree Surya,\n\n` +

        `Name: ${name}\n` +

        `Email: ${email}\n\n` +

        `Message:\n${message}`

    );


    // Open default email application
    const mailtoLink =
        `mailto:${recipient}?subject=${subject}&body=${bodyText}`;

    window.location.href = mailtoLink;

});