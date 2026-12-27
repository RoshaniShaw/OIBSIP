
document.addEventListener("DOMContentLoaded", () => {

    // Get all navbar links
    const navLinks = document.querySelectorAll(".navbar nav a");

    // Get the sections connected to navbar links
    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(section => section !== null);

    // Update the active navbar link
    function updateActiveLink() {

        const activationPoint = window.innerHeight * 0.35;

        let currentSection = sections[0];

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= activationPoint) {
                currentSection = section;
            }
        });

        // Keep Legacy active while viewing the quote section
        const quoteSection = document.querySelector("#quote");

        if (
            quoteSection &&
            quoteSection.getBoundingClientRect().top <= activationPoint
        ) {
            currentSection = document.querySelector("#legacy");
        }

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (
                link.getAttribute("href") === `#${currentSection.id}`
            ) {
                link.classList.add("active");
            }
        });
    }

    // Update while scrolling
    window.addEventListener("scroll", updateActiveLink);

    // Update when the page loads
    updateActiveLink();

    // Update after clicking a navbar link
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            setTimeout(updateActiveLink, 100);
        });
    });

});
