document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("motion-video");
    if (!video) return;

    const mobile = window.matchMedia("(max-width: 700px)");
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function updateMotion() {
        if (mobile.matches || reducedMotion.matches) {
            video.autoplay = false;
            video.pause();
        } else {
            video.muted = true;
            video.autoplay = true;
            video.play().catch(() => {});
        }
    }

    mobile.addEventListener("change", updateMotion);
    reducedMotion.addEventListener("change", updateMotion);

    updateMotion();
});
