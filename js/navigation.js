// ==========================================
// NAVIGATION.JS
// Active navigation link based on visible section
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelectorAll(".nav-link");

    const sectionIds = [
        "hero",
        "about",
        "experience",
        "projects",
        "skills",
        "education",
        "contact"
    ];

    const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    if (!navLinks.length || !sections.length) {
        console.warn("Navigation sections or links not found.");
        return;
    }

    // ==========================================
    // SET ACTIVE NAVIGATION
    // ==========================================

    const setActiveLink = (id) => {

        navLinks.forEach((link) => {

            const isActive = link.getAttribute("href") === `#${id}`;

            link.classList.toggle("active", isActive);

        });

    };

    // ==========================================
    // OBSERVE SECTIONS
    // ==========================================

    const observer = new IntersectionObserver(
        (entries) => {

            const visibleSections = entries
                .filter((entry) => entry.isIntersecting)
                .sort(
                    (a, b) =>
                        b.intersectionRatio - a.intersectionRatio
                );

            if (visibleSections.length > 0) {

                setActiveLink(
                    visibleSections[0].target.id
                );

            }

        },
        {
            root: null,

            rootMargin: "-20% 0px -60% 0px",

            threshold: [0, 0.25, 0.5, 0.75, 1]
        }
    );

    sections.forEach((section) => {
        observer.observe(section);
    });

    // ==========================================
    // SMOOTH NAVIGATION
    // ==========================================

    navLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link
                .getAttribute("href")
                .substring(1);

            const target = document.getElementById(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            setActiveLink(targetId);

        });

    });

});