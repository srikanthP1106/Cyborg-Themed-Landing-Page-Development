// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

// Select all major sections
const sections = document.querySelectorAll(
    ".about, .technology, .projects, .contact, .footer"
);

// Hide them initially
sections.forEach(section => {
    section.classList.add("hidden");
});

// Create observer
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.1
});

// Observe every section
sections.forEach(section=>{
    observer.observe(section);
});

// =========================================
// HERO TYPING ANIMATION
// =========================================

const typingText = document.getElementById("typing-text");

const text = "Hi, I'm Srikanth Paruchuri";

let index = 0;

function typeWriter() {

    if (index < text.length) {

        typingText.textContent += text.charAt(index);

        index++;

        setTimeout(typeWriter, 70);

    }

}

typeWriter();

// =========================================
// ACTIVE NAVIGATION
// =========================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function(){

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
// =========================================
// ACTIVE NAVBAR ON SCROLL
// =========================================

const allSections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    allSections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});