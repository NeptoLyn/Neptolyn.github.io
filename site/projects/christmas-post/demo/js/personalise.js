(() => {
    "use strict";
    const config = CARD_CONFIG;
    const clean = (value, limit) => String(value ?? "").trim().slice(0, limit);
    const recipient = clean(new URLSearchParams(location.search).get("to"), 36) ||
        clean(config.recipient, 36);
    const sender = clean(config.sender, 48) || "A friend";
    const year = /^\d{4}$/.test(String(config.year)) ? String(config.year) : String(new Date().getFullYear());

    const fields = {
        sender, year,
        date: `December ${year}`,
        initial: Array.from(sender)[0].toLocaleUpperCase(),
        recipient: recipient || "For you.",
        intro: recipient ? `A personal delivery, just for ${recipient}.` : "A personal delivery, just for you.",
        greeting: recipient ? `Merry Christmas, ${recipient}!` : "Merry Christmas.",
        giftHeading: recipient ? `Something extra, just for you, ${recipient}.` : "Something extra, just for you.",
        edition: recipient ? `A Christmas keepsake for ${recipient}` : "A Christmas keepsake",
        ...Object.fromEntries(["letterFirst", "letterSecond", "keepsakeHeading", "keepsakeFirst", "keepsakeSecond", "closing", "giftFooter", "footer"].map(key => [key, clean(config[key], 700)]))
    };
    for (const [key, value] of Object.entries(fields)) {
        document.querySelectorAll(`[data-card="${key}"]`).forEach(node => {
            node.textContent = value;
        });
    }
    if (recipient) document.title = `A Christmas delivery for ${recipient}`;
})();
