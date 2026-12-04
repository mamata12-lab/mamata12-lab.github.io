const dropdownButton = document.querySelector(".dropdown-button");
const dropdown = document.querySelector(".dropdown");

dropdownButton.addEventListener("click", function () {
    const isOpen = dropdown.classList.toggle("open");
    dropdownButton.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll("details").forEach((details) => {
    const summary = details.querySelector("summary");
    const content = details.querySelector(".details-content");

    summary.addEventListener("click", (event) => {
        event.preventDefault();

        if (details.open) {
            content.animate(
                {
                    height: [`${content.offsetHeight}px`, "0px"],
                    opacity: [1, 0]
                },
                {
                    duration: 300,
                    easing: "ease"
                }
            ).onfinish = () => {
                details.open = false;
                content.style.height = "";
                content.style.opacity = "";
            };
        } else {
            details.open = true;

            const height = content.offsetHeight;

            content.animate(
                {
                    height: ["0px", `${height}px`],
                    opacity: [0, 1]
                },
                {
                    duration: 300,
                    easing: "ease"
                }
            );
        }
    });
});

window.addEventListener("pageshow", function () {
    const feedbackForm = document.querySelector(".feedback-form");

    if (feedbackForm) {
        feedbackForm.reset();
    }
});

const videoHero = document.querySelector(".video-hero");
const homeHeader = document.querySelector(".home-header");

if (videoHero && homeHeader) {
    const heroObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    homeHeader.classList.remove("visible");
                } else {
                    homeHeader.classList.add("visible");
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    heroObserver.observe(videoHero);
}