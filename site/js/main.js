document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("motion-video");
    if (!video) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function updateMotion() {
        if (reducedMotion.matches) {
            video.autoplay = false;
            video.pause();
        } else {
            video.muted = true;
            video.autoplay = true;
            video.play().catch(() => {});
        }
    }

    reducedMotion.addEventListener("change", updateMotion);
    updateMotion();
});
// NEPTOLYN — N-LABS CINEMATIC ENGINE

(() => {

    const video = document.getElementById("labs-cinematic");

    if (!video) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const mobile = window.matchMedia(
        "(max-width: 768px)"
    ).matches;

    const source = mobile
        ? "assets/motion/nms-003/the-next-frontier-mobile.mp4"
        : "assets/motion/nms-003/the-next-frontier.mp4";

    video.muted = true;

    video.addEventListener("playing", () => {
        video.classList.add("is-playing");
    });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                if (!video.getAttribute("src")) {
                    video.src = source;
                }

                video.play().catch(() => {
                    video.classList.remove("is-playing");
                });

            } else {

                video.pause();

            }

        });

    }, {
        threshold: 0.15
    });

    observer.observe(video);

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            video.pause();
        } else {

            const rect = video.getBoundingClientRect();

            if (rect.bottom > 0 &&
                rect.top < window.innerHeight &&
                video.getAttribute("src")) {

                video.play().catch(() => {});

            }

        }

    });

})();


// NEPTOLYN — CINEMATIC DEPTH ENGINE

(() => {

    const section = document.querySelector(".labs-experience");

    if (!section) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    if ("IntersectionObserver" in window) {

        section.classList.add("labs-reveal-ready");

        const reveal = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    section.classList.add("labs-visible");
                    reveal.disconnect();
                }

            });

        }, { threshold: 0.15 });

        reveal.observe(section);

    }

    const desktop = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (min-width: 769px)"
    );

    section.addEventListener("pointermove", event => {

        if (!desktop.matches || reducedMotion.matches) return;

        const bounds = section.getBoundingClientRect();

        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        section.style.setProperty("--labs-x", `${x * 18}px`);
        section.style.setProperty("--labs-y", `${y * 14}px`);

    });

    section.addEventListener("pointerleave", () => {

        section.style.setProperty("--labs-x", "0px");
        section.style.setProperty("--labs-y", "0px");

    });

})();
