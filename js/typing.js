// ==========================================
// HERO TYPING EFFECT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const typingElement = document.querySelector(".hero-left h3");

    if (!typingElement) return;

    const roles = [
        "Python Backend Developer",
        "Backend Developer",
        "Python Developer",
        "Java Developer",
        "Future Software Engineer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typingSpeed = 90;
    const deletingSpeed = 50;
    const pauseAfterTyping = 1800;
    const pauseAfterDeleting = 500;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (!isDeleting) {

            typingElement.textContent =
                currentRole.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentRole.length) {

                setTimeout(() => {
                    isDeleting = true;
                    typeEffect();
                }, pauseAfterTyping);

                return;
            }

            setTimeout(typeEffect, typingSpeed);

        } else {

            typingElement.textContent =
                currentRole.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                isDeleting = false;

                roleIndex =
                    (roleIndex + 1) % roles.length;

                setTimeout(typeEffect, pauseAfterDeleting);

                return;
            }

            setTimeout(typeEffect, deletingSpeed);
        }
    }

    typeEffect();

});