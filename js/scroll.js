// ==========================================
// SCROLL.JS
// Scroll Progress Bar
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const progressBar = document.getElementById("progress-bar");

    if (!progressBar) {
        console.warn("Scroll progress bar not found.");
        return;
    }

    let ticking = false;

    const updateProgress = () => {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (scrollableHeight <= 0) {
            progressBar.style.width = "0%";
            ticking = false;
            return;
        }

        const progress =
            (window.scrollY / scrollableHeight) * 100;

        progressBar.style.width =
            `${Math.min(Math.max(progress, 0), 100)}%`;

        ticking = false;
    };

    // ==========================================
    // SCROLL EVENT
    // ==========================================

    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }

        },
        { passive: true }
    );

    // ==========================================
    // INITIAL STATE
    // ==========================================

    updateProgress();

});