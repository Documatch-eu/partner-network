const https = require('https');

function get(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      let body = "";
      res.on("data", d => body += d);
      res.on("end", () => resolve(body));
    });
  });
}

async function main() {
  const html = await get("https://documatch.eu/");
  console.log("HTML length:", html.length);
  const jsMatch = html.match(/\/static\/js\/main\.[a-z0-9]+\.js/);
  if (jsMatch) {
    const js = await get("https://documatch.eu" + jsMatch[0]);
    console.log("JS length:", js.length);
    const matches = js.match(/https:\/\/[^"'\s\)]+/g) || [];
    const logos = matches.filter(m => m.toLowerCase().includes("logo") || m.includes("artifacts"));
    console.log("Logos found:", Array.from(new Set(logos)));
  }
}

main();
