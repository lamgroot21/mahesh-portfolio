// ==========================================
// COUNTER ANIMATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const target = Number(counter.dataset.target);

                if (Number.isNaN(target)) return;

                let current = 0;

                const duration = 1200;
                const startTime = performance.now();

                function updateCounter(currentTime) {

                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Smooth easing
                    const easedProgress =
                        1 - Math.pow(1 - progress, 3);

                    current = Math.floor(
                        easedProgress * target
                    );

                    counter.textContent = current;

                    if (progress < 1) {

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.textContent = `${target}+`;

                    }
                }

                requestAnimationFrame(updateCounter);

                observer.unobserve(counter);
            });
        },
        {
            threshold: 0.5
        }
    );

    counters.forEach((counter) => {
        observer.observe(counter);
    });

});