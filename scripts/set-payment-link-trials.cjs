const fs = require("fs");
const https = require("https");
const path = require("path");

const key = process.env.STRIPE_SECRET_KEY || "";
if (!key.startsWith("sk_")) {
  console.error("Set STRIPE_SECRET_KEY to the live secret key from Netlify, then run this again.");
  process.exit(1);
}

const pricing = fs.readFileSync(path.join(__dirname, "..", "pricing.html"), "utf8");
const wanted = [...pricing.matchAll(/https:\/\/buy\.stripe\.com\/([A-Za-z0-9]+)/g)].map((match) => match[1]);
const uniqueWanted = [...new Set(wanted)];

function stripe(method, requestPath, params) {
  const body = params ? new URLSearchParams(params).toString() : "";
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: "api.stripe.com",
      path: requestPath,
      method,
      headers: {
        Authorization: `Bearer ${key}`,
        "Stripe-Version": "2024-12-18.acacia",
        "Content-Type": "application/x-www-form-urlencoded",
        "Content-Length": Buffer.byteLength(body)
      }
    }, (res) => {
      let raw = "";
      res.on("data", (chunk) => { raw += chunk; });
      res.on("end", () => {
        let json = {};
        try { json = JSON.parse(raw); } catch (error) { json = { raw }; }
        if (res.statusCode >= 400) {
          reject(new Error(json.error?.message || raw));
          return;
        }
        resolve(json);
      });
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

async function listPaymentLinks() {
  const links = [];
  let startingAfter = "";
  do {
    const query = startingAfter
      ? `/v1/payment_links?limit=100&starting_after=${startingAfter}`
      : "/v1/payment_links?limit=100";
    const page = await stripe("GET", query);
    links.push(...(page.data || []));
    startingAfter = page.has_more ? page.data[page.data.length - 1].id : "";
  } while (startingAfter);
  return links;
}

function slug(url) {
  return String(url || "").split("/").pop().split("?")[0];
}

(async () => {
  const links = await listPaymentLinks();
  console.log(`Found ${links.length} payment links. The pricing page uses ${uniqueWanted.length}.`);

  for (const id of uniqueWanted) {
    const link = links.find((item) => slug(item.url) === id);
    if (!link) {
      console.log(`MISSING  ${id}`);
      continue;
    }
    try {
      const updated = await stripe("POST", `/v1/payment_links/${link.id}`, {
        "subscription_data[trial_period_days]": "7"
      });
      const days = updated.subscription_data?.trial_period_days;
      console.log(`${days === 7 ? "SET" : "CHECK"}     ${days ?? "none"} days  ${updated.url}`);
    } catch (error) {
      console.log(`FAILED   ${link.url}  ${error.message}`);
    }
  }

  const extras = links.filter((link) => !uniqueWanted.includes(slug(link.url)) && link.active);
  if (extras.length) {
    console.log("Other active links were left unchanged:");
    extras.forEach((link) => {
      console.log(`  ${link.subscription_data?.trial_period_days ?? "no"} trial  ${link.url}`);
    });
  }
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});