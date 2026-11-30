# Bag Scan Brew Card

Scan the QR code on a coffee bag with your phone camera and get a brew card (origin, process, roast, recipe).
Static page served from `index.html` via GitHub Pages: https://mdwbrew-collab.github.io/Coffee/

## Fully automatic scanning (optional, free)

Roaster sites block browsers from loading their pages from another site. A tiny Cloudflare Worker fixes that.

1. Sign in at dash.cloudflare.com (a free account is enough).
2. Workers & Pages → Create → Create Worker → name it `bagscan` → Deploy.
3. Click Edit code, replace everything with the contents of `worker/worker.js`, then Deploy.
4. Copy the address it shows (`https://bagscan.<you>.workers.dev`).
5. Open the page → Auto-load helper → paste the address → Save.

The Worker only answers requests from `https://mdwbrew-collab.github.io` and only loads public https pages.
If your Pages address differs, change `ALLOWED_ORIGIN` at the top of `worker/worker.js`.

## Google Sheet log (optional, free)

Adds one row to a Google Sheet each time a scan produces a brew card.

1. Create a new Google Sheet. Leave it empty; the script adds the column headings.
2. In the sheet, choose Extensions → Apps Script. Replace the code with `apps-script/Code.gs`.
3. Deploy → New deployment → gear icon → Web app. Set "Execute as" to Me and "Who has access" to Anyone. Deploy and approve the permissions Google asks for.
4. Copy the Web app address (it ends in `/exec`).
5. Open the page → Google Sheet log → paste the address → Save → Send test row, then check the sheet.

Anyone who has the web app address can add rows to that one sheet, so keep the address private.
