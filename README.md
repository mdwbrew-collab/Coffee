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

## Google Doc log (optional, free)

Adds one line to a Google Doc each time a scan produces a brew card.

1. Create a new Google Doc and copy its ID from the address bar (the long text between `/d/` and `/edit`).
2. Go to script.google.com → New project. Replace the code with `apps-script/Code.gs` and paste your Doc ID into `DOC_ID`.
3. Deploy → New deployment → gear icon → Web app. Set "Execute as" to Me and "Who has access" to Anyone. Deploy and approve the permissions Google asks for.
4. Copy the Web app address (it ends in `/exec`).
5. Open the page → Google Doc log → paste the address → Save → Send test line, then check the doc.

Anyone who has the web app address can add lines to that one doc, so keep the address private.
