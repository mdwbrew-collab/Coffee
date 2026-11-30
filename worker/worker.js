// Cloudflare Worker: fetches a roaster's product page for Bag Scan Brew Card.
// Only answers requests that come from the GitHub Pages site below, and only
// fetches public https pages. Deploy this in the Cloudflare dashboard.
const ALLOWED_ORIGIN = "https://mdwbrew-collab.github.io";
const MAX_BYTES = 2_000_000;

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "GET",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "GET" || origin !== ALLOWED_ORIGIN) {
      return new Response("Forbidden", { status: 403, headers: cors });
    }

    let target;
    try {
      target = new URL(new URL(request.url).searchParams.get("url"));
    } catch {
      return new Response("Bad url", { status: 400, headers: cors });
    }
    const host = target.hostname;
    const isIp = /^[\d.]+$/.test(host) || host.includes(":");
    if (target.protocol !== "https:" || isIp || host === "localhost" || !host.includes(".")) {
      return new Response("Only public https pages are allowed", { status: 400, headers: cors });
    }

    let upstream;
    try {
      upstream = await fetch(target.toString(), {
        redirect: "follow",
        headers: { "User-Agent": "Mozilla/5.0 (compatible; BagScanBrewCard/1.0)", "Accept": "text/html" },
        cf: { cacheTtl: 300, cacheEverything: true },
      });
    } catch {
      return new Response("Could not reach that site", { status: 502, headers: cors });
    }
    const type = upstream.headers.get("Content-Type") || "";
    if (!upstream.ok || !type.includes("text/html")) {
      return new Response("The page did not return HTML (status " + upstream.status + ")", { status: 502, headers: cors });
    }
    const html = (await upstream.text()).slice(0, MAX_BYTES);
    return new Response(html, { headers: { ...cors, "Content-Type": "text/html; charset=utf-8" } });
  },
};
