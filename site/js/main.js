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