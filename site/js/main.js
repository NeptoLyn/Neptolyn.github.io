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

document.addEventListener("DOMContentLoaded", () => {
    if (!new URLSearchParams(location.search).has("debug")) return;

    const video = document.getElementById("motion-video");
    if (!video) return;

    const panel = document.createElement("pre");

    panel.style.cssText = `
        position: fixed;
        bottom: 10px;
        left: 10px;
        right: 10px;
        background: #101820;
        color: #00e5cc;
        padding: 15px;
        font-size: 11px;
        white-space: pre-wrap;
        z-index: 99999;
        border: 1px solid #00e5cc;
        border-radius: 8px;
        max-height: 45vh;
        overflow: auto;
    `;

    document.body.appendChild(panel);

    let result = "Testing playback...";

    video.play().then(() => {
        result = "Playback permitted";
    }).catch(error => {
        result = error.name + ": " + error.message;
    });

    function update() {
        panel.textContent = [
            "NEPTOLYN MOBILE DIAGNOSTICS",
            "",
            "Screen: " + window.innerWidth,
            "Reduced motion: " + matchMedia("(prefers-reduced-motion: reduce)").matches,
            "Source: " + video.currentSrc,
            "Paused: " + video.paused,
            "Muted: " + video.muted,
            "Ready state: " + video.readyState,
            "Network state: " + video.networkState,
            "Playback time: " + video.currentTime.toFixed(2),
            "Video error: " + (video.error ? video.error.code : "None"),
            "Result: " + result
        ].join("\n");
    }

    update();
    setInterval(update, 500);
});

