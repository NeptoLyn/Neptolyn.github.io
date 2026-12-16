document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("motion-video");
    if (!video) return;

    const preference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function updateMotion() {
        if (preference.matches) {
            video.autoplay = false;
            video.pause();
        } else {
            video.autoplay = true;
            video.play().catch(() => {});
        }
    }

    preference.addEventListener("change", updateMotion);
    updateMotion();
});
