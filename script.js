
// Wait until the page is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Select all website sections
    const sections = document.querySelectorAll("section");

    // Select navigation links
    const navLinks = document.querySelectorAll("nav ul li a");

    // Highlight the selected navigation link
    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });

    });

    // Welcome message in console
    console.log("Welcome to Prathika's Portfolio!");

    // Reveal sections when scrolling
    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }

        });

    }, { threshold: 0.15 });

    sections.forEach(function (section) {
        section.classList.add("reveal");
        observer.observe(section);
    });

});
