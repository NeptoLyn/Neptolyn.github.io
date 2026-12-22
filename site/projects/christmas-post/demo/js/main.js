const envelope = document.getElementById("envelope");
const delivery = document.getElementById("delivery");
const letter = document.getElementById("letter");
const closeButton = document.getElementById("close");

let opening = false;

envelope.addEventListener("click", () => {
    if (opening) return;

    opening = true;

    envelope.setAttribute("aria-expanded", "true");
    envelope.disabled = true;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    envelope.classList.add("is-opening");
    delivery.classList.add("is-opening");

    window.setTimeout(() => {
        delivery.hidden = true;
        letter.hidden = false;
        letter.focus();
    }, reducedMotion ? 0 : 2900);
});

closeButton.addEventListener("click", () => {
    letter.hidden = true;

    envelope.classList.remove("is-opening");
    delivery.classList.remove("is-opening");

    envelope.disabled = false;
    envelope.setAttribute("aria-expanded", "false");

    delivery.hidden = false;
    opening = false;

    envelope.focus({ preventScroll: true });
});

/* Gentle Christmas snowfall */

const snowfall = document.getElementById("snowfall");

if (snowfall) {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 75; i++) {
        const flake = document.createElement("span");
        const crystal = i % 3 !== 0;

        const size = crystal
            ? 9 + Math.random() * 15
            : 2 + Math.random() * 3;

        const duration = 14 + Math.random() * 20;

        flake.className = crystal
            ? "snowflake crystal"
            : "snowflake particle";

        flake.style.setProperty("--left", `${Math.random() * 100}%`);
        flake.style.setProperty("--size", `${size}px`);
        flake.style.setProperty("--duration", `${duration}s`);
        flake.style.setProperty("--delay", `-${Math.random() * duration}s`);
        flake.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
        flake.style.setProperty("--opacity", crystal ? 0.3 + Math.random() * 0.45 : 0.4);
        flake.style.setProperty("--rotation", `${Math.random() * 360}deg`);
        flake.style.setProperty("--spin", `${Math.random() > 0.5 ? 180 : -180}deg`);

        if (crystal) {
            const design = 1 + Math.floor(Math.random() * 3);

            flake.style.setProperty(
                "--flake-image",
                `url("assets/illustrations/snowflake-0${design}.svg")`
            );
        }

        fragment.appendChild(flake);
    }

    snowfall.appendChild(fragment);
}
/* Interactive Christmas gift */

const showGift = document.getElementById("showGift");
const giftStage = document.getElementById("giftStage");
const giftBox = document.getElementById("giftBox");
const wrappedGift = document.getElementById("wrappedGift");
const giftResult = document.getElementById("giftResult");
const backToLetter = document.getElementById("backToLetter");

let giftOpening = false;
let giftTimer;
let sparkTimer;

showGift.addEventListener("click", () => {
    letter.hidden = true;
    giftStage.hidden = false;
    giftBox.focus({ preventScroll: true });
});

giftBox.addEventListener("click", () => {
    if (giftOpening) return;

    giftOpening = true;
    giftBox.disabled = true;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    giftBox.classList.add("unwrapping");

    if (!reducedMotion) {
        sparkTimer = window.setTimeout(() => {
            for (let i = 0; i < 24; i++) {
                const spark = document.createElement("span");
                const angle = Math.random() * Math.PI * 2;
                const distance = 80 + Math.random() * 150;

                spark.className = "gift-spark";
                spark.textContent = "\u2726";
                spark.setAttribute("aria-hidden", "true");

                spark.style.setProperty(
                    "--x",
                    `${Math.cos(angle) * distance}px`
                );

                spark.style.setProperty(
                    "--y",
                    `${Math.sin(angle) * distance}px`
                );

                spark.style.setProperty(
                    "--spark-size",
                    `${10 + Math.random() * 14}px`
                );

                giftBox.appendChild(spark);

                window.setTimeout(() => spark.remove(), 1900);
            }
        }, 1200);
    }

    giftTimer = window.setTimeout(() => {
        wrappedGift.hidden = true;
        giftResult.hidden = false;
        giftResult.focus({ preventScroll: true });
    }, reducedMotion ? 0 : 3000);
});

backToLetter.addEventListener("click", () => {
    window.clearTimeout(giftTimer);
    window.clearTimeout(sparkTimer);

    giftBox.querySelectorAll(".gift-spark")
        .forEach(spark => spark.remove());

    giftStage.hidden = true;
    giftResult.hidden = true;
    wrappedGift.hidden = false;

    giftBox.classList.remove("unwrapping");
    giftBox.disabled = false;
    giftOpening = false;

    letter.hidden = false;
    showGift.focus({ preventScroll: true });
});
