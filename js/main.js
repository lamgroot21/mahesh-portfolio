// ==========================================
// MAIN.JS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Portfolio Loaded Successfully");

    // ==========================================
    // BACK TO TOP
    // ==========================================

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) {
        console.warn("Back-to-top button not found.");
        return;
    }

    let ticking = false;

    const updateBackToTop = () => {

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

        ticking = false;
    };

    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {
                window.requestAnimationFrame(updateBackToTop);
                ticking = true;
            }

        },
        { passive: true }
    );

    // ==========================================
    // BACK TO TOP CLICK
    // ==========================================

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});