/* =====================================================================
   SEO BUILD · run after changing prices or models in js/data.js:
       node tools/seo-build.js
   Writes into index.html, between the marker comments:
   - JSON-LD structured data (Organization, WebSite, one Car per model, FAQPage)
   - a <noscript> model list (name, price, key points) that search engines
     can read without running JavaScript
   No other part of index.html is touched.
   ===================================================================== */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const SITE = "https://omodajaecooseremban.com.my/";
const VALID_UNTIL = "2026-12-31";               // priceValidUntil for every offer

const code = fs.readFileSync(path.join(ROOT, "js/data.js"), "utf8");
const { AGENT, MODELS, FAQ } = vm.runInNewContext(code + "\n;({AGENT, MODELS, FAQ})");

/* towns from the footer, by state */
const AREAS = {
  "Negeri Sembilan": ["Seremban", "Port Dickson", "Rembau", "Kuala Pilah", "Tampin", "Jelebu", "Jempol", "Nilai", "Senawang", "Bandar Sri Sendayan", "Seremban 2", "Mantin", "Labu", "Bandar Enstek", "Lukut", "Rantau", "Pedas", "Bahau", "Kuala Klawang", "Gemencheh", "Gemas"],
  "Selangor": ["Sepang", "Hulu Langat", "Kajang", "Semenyih", "Beranang", "Bangi", "Dengkil", "Salak Tinggi", "Cyberjaya"],
  "Pahang": ["Bentong", "Bera", "Karak", "Telemong", "Pelangai", "Triang", "Bandar Bera"],
  "Melaka": ["Alor Gajah", "Jasin", "Masjid Tanah", "Pulau Sebang", "Simpang Ampat", "Durian Tunggal", "Selandar", "Merlimau"],
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rm = n => "RM " + Math.round(n).toLocaleString("en-MY");
const full = m => `${m.brand} ${m.name}`;
const carName = (m, t) => [full(m), t].filter(Boolean).join(" ");
const today = Date.now();
/* the price a buyer pays today: launch price while it runs */
const priceOf = ([, p, l]) => l && today <= new Date(l.until + "T23:59:59+08:00").getTime() ? l.price : p;
const imageOf = m => SITE + "images/" + (m.colours ? "colours/" + m.colours[0][1] : m.img);

const org = {
  "@type": "Organization", "@id": SITE + "#org",
  name: "OMODA JAECOO – Independent Automotive Sales Assistance",
  url: SITE, logo: SITE + "images/icon-512.png", image: SITE + "images/hero.jpg",
  telephone: "+" + AGENT.phone,
  contactPoint: { "@type": "ContactPoint", telephone: "+" + AGENT.phone, contactType: "sales", availableLanguage: ["English", "Malay"] },
  areaServed: Object.entries(AREAS).flatMap(([state, towns]) => towns.map(t => ({
    "@type": "City", name: t, containedInPlace: { "@type": "State", name: state, containedInPlace: { "@type": "Country", name: "Malaysia" } },
  }))),
};
const site = { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: "OMODA JAECOO Malaysia", inLanguage: ["en-MY", "ms-MY"], publisher: { "@id": SITE + "#org" } };
const cars = MODELS.map(m => {
  const car = {
    "@type": "Car", name: full(m), brand: { "@type": "Brand", name: m.brand }, image: imageOf(m),
    description: `${full(m)}${m.soon ? " (coming soon)" : ""}: ${m.specs.join("; ")}.`, url: SITE + "#models",
  };
  if (!m.soon) car.offers = m.variants.map(v => ({
    "@type": "Offer", name: carName(m, v[0]), price: String(priceOf(v)), priceCurrency: "MYR",
    availability: "https://schema.org/InStock", priceValidUntil: VALID_UNTIL, url: SITE + "#models",
    eligibleRegion: { "@type": "Place", name: "Peninsular Malaysia" }, seller: { "@id": SITE + "#org" },
  }));
  return car;
});
const faq = { "@type": "FAQPage", "@id": SITE + "#faq", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": [org, site, ...cars, faq] }, null, 1).replace(/</g, "\\u003c");

const noscript = `<noscript><div class="nos-list">
${MODELS.map(m => {
  const one = m.variants.length === 1;
  const head = `${carName(m, one ? m.variants[0][0] : "")} Price Malaysia`;
  const prices = m.soon ? "Price to be announced (coming soon)"
    : m.variants.map(v => `${carName(m, v[0])}: ${rm(priceOf(v))}${v[2] && priceOf(v) !== v[1] ? ` (launch price, normal price ${rm(v[1])})` : ""}`).join(" · ");
  return `<article class="nos-card"><h3>${esc(head)}</h3><p>${esc(prices)}</p><ul>${m.specs.map(s => `<li>${esc(s)}</li>`).join("")}</ul></article>`;
}).join("\n")}
</div></noscript>`;

const file = path.join(ROOT, "index.html");
let html = fs.readFileSync(file, "utf8");
const put = (name, body) => {
  const re = new RegExp(`(<!-- ${name}:START -->)[\\s\\S]*?(<!-- ${name}:END -->)`);
  if (!re.test(html)) throw new Error("marker missing: " + name);
  html = html.replace(re, `$1\n${body}\n$2`);
};
put("JSON-LD", `<script type="application/ld+json">\n${ld}\n</script>`);
put("NOSCRIPT-MODELS", noscript);
fs.writeFileSync(file, html);
console.log(`index.html updated: ${cars.length} cars, ${FAQ.length} FAQs, ${org.areaServed.length} towns`);
