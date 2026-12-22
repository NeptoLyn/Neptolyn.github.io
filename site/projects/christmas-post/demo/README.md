# The Christmas Post — Neptolyn
Public template 1.0.0

A reusable interactive Christmas greeting built with plain HTML, CSS and JavaScript.
The original Neptolyn artwork, letter animation and gift reveal have been preserved.
This copy contains generic placeholder messages and no private recipient list.

## 1. Open the card
Extract the ZIP. Keep index.html, css/, js/ and assets/ together in the same folder.
Double-click index.html to open it in a browser.

## 2. Make it yours
Edit js/card-config.js in Notepad, VS Code or any text editor.
Change the quoted values for sender, recipient, letterFirst, letterSecond,
keepsakeHeading, keepsakeFirst, keepsakeSecond, closing, giftFooter and footer.
Leave recipient blank for a generic "For you." greeting.
The year is automatic; replace new Date().getFullYear() with a number like 2027
if you want a fixed year. Keep commas and quotes in place.

Example:
```js
sender: "Your name",
recipient: "Alex",
letterFirst: "Wishing you a lovely Christmas!",
letterSecond: "Here's to a wonderful year ahead.",
```

Open or refresh index.html to see your changes. Test the envelope, letter,
gift, return button and envelope reset.

## 3. Optional visual adjustments
Read css/base.css for the initial palette, and the other CSS files for specific
stationery and gift colours. Keep file paths intact. All illustrations are
supplied locally, so the card does not need external fonts, music or services.

## 4. Deploy your card
With a Cloudflare account, create a Pages project in Workers & Pages using the
direct upload option. Select the folder containing index.html or a ZIP of its
contents. Ensure index.html is at the root of the upload. Name the project and
deploy. Open the resulting pages.dev URL and test the card on a phone.
For updates, redeploy the edited folder to the same project.
Official instructions: https://developers.cloudflare.com/pages/get-started/direct-upload/

## 5. Share
Use your published URL, optionally with ?to=Alex to personalise the name.
This overrides the recipient setting but doesn't change the message.
A published static card is accessible to anyone with its link. Its source is
also accessible, and URL parameters can appear in history or logs. Do not include
private or sensitive content. No account system or encryption of the messages
is supplied; noindex is not a privacy control.

## Credit
The Christmas Post was made by Neptolyn (https://neptolyn.com).
The project is provided as a free starter for making and sharing your own greeting.
For broader redistribution or commercial use, contact Neptolyn.
