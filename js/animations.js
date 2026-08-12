// ==========================================
// ANIMATIONS.JS
// Scroll Reveal Animation
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const hiddenElements =
        document.querySelectorAll(".hidden");

    if (!hiddenElements.length) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("show");

                // Stop observing after the animation has triggered
                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.15,

            rootMargin: "0px 0px -50px 0px"
        }
    );

    hiddenElements.forEach((element) => {
        observer.observe(element);
    });

});