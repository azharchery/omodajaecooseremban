/* ===== OMODA JAECOO · page logic (no need to edit; settings are in data.js) ===== */
const $ = id => document.getElementById(id);
const rm = n => "RM " + Math.round(n).toLocaleString("en-MY");
const rm2 = n => "RM " + n.toLocaleString("en-MY", {minimumFractionDigits:2, maximumFractionDigits:2});
const wa = msg => `https://wa.me/${AGENT.phone}?text=${encodeURIComponent(msg)}`;
const monthly = p => p * (1 - EST.down) * (1 + EST.rate / 100 * EST.years) / (EST.years * 12);
const WA_SVG = '<svg viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.5-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.8-.9-3.2-2.4-3.9-3.4-.2-.3 0-.5.1-.6l.7-1c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>';
const DL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';
const TAG_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>';
const full = m => `${m.brand} ${m.name}`;
/* "JAECOO J5 FWD", or just "JAECOO J5 EV" when the model has one version (variant name "") */
const carName = (m, t = "") => [full(m), t].filter(Boolean).join(" ");
const priceTxt = p => p ? rm(p) : "Ask for price";
let revealTag = null;
/* Google Analytics 4 events (gtag.js is loaded in the page <head>, live site only) */
const track = (name, params = {}) => { try { if (typeof gtag === "function") gtag("event", name, params); } catch (e) {} };                                           /* set by the scroll motion code at the end */

/* launch prices: while running, the variant uses the launch price and remembers the normal one */
const launchOn = l => !!l && Date.now() <= new Date(l.until + "T23:59:59+08:00").getTime();
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayTxt = d => { const [y, mo, da] = d.split("-").map(Number); return `${da} ${MONTHS[mo - 1]} ${y}`; };
MODELS.forEach(m => {
  m.variants = m.variants.map(([t, p, l]) => launchOn(l) ? [t, l.price, {was:p, until:l.until, note:l.note || []}] : [t, p]);
  /* launch notes go first in the key points, only while the launch price runs */
  const notes = [...new Set(m.variants.flatMap(v => v[2] ? v[2].note : []))];
  m.specs = [...notes, ...m.specs];
});

/* WhatsApp messages follow the language chosen in the header (i18n.js sets <html lang>) */
const T = (en, ms) => document.documentElement.lang === "ms" ? ms : en;
/* a link whose WhatsApp text is built at the moment it is tapped */
const waLink = (a, build) => {
  a.href = wa(build());
  a.target = "_blank"; a.rel = "noopener";
  a.addEventListener("click", () => { a.href = wa(build()); });
};
const promoMsg = car => T(`Hi, what is the current promotion (discount/rebate) for the ${car}?`,
                          `Hai, apakah promosi terkini (diskaun/rebat) untuk ${car}?`);

/* WhatsApp icons and links */
document.querySelectorAll(".wa-ic").forEach(e => e.innerHTML = WA_SVG);
document.querySelectorAll(".phl").forEach(e => e.textContent = AGENT.phoneLabel);
const hello = () => T(`Hi ${AGENT.name}, I'm interested in an OMODA JAECOO car. Can you share the latest price list and promotion?`,
                      `Hai ${AGENT.name}, saya berminat dengan kereta OMODA JAECOO. Boleh kongsikan senarai harga dan promosi terkini?`);
["heroWa", "ctWa", "floatWa"].forEach(id => waLink($(id), hello));
waLink($("promoWa"), () => promoMsg("OMODA JAECOO models"));
$("ctTel").href = "tel:+" + AGENT.phone;
$("yr").textContent = new Date().getFullYear();
$("stModels").textContent = MODELS.filter(m => !m.soon).length;   /* models on sale now */

/* car picture with text fallback: 800 px copy in images/sm/ for cards, full 1600 px for sharp screens */
function pic(file, alt, label){
  const i = document.createElement("img");
  i.src = "images/sm/" + file; i.srcset = `images/sm/${file} 800w, images/${file} 1600w`;
  i.sizes = "(max-width:760px) 92vw, (max-width:1000px) 46vw, 380px";
  i.width = 800; i.height = 450; i.alt = alt; i.loading = "lazy"; i.decoding = "async";
  i.onerror = () => i.replaceWith(Object.assign(document.createElement("div"), {className:"ph", textContent:label}));
  return i;
}

/* ===== documents on the cards (files in docs/, paths in data.js) ===== */
const DOCS = [["price", "📄", "Price List"], ["brochure", "📘", "Brochure"], ["service", "🔧", "Service Schedule"]];
/* a path for the whole model, or {variant name: path} that follows the chosen variant chip */
const docFor = (m, k, variant) => { const d = m.docs && m.docs[k]; return !d ? "" : typeof d === "string" ? d : (d[variant] || ""); };

/* card heading for search engines and screen readers: "JAECOO J7 AWD Price Malaysia" */
const headSuffix = m => `${m.variants.length === 1 && m.variants[0][0] ? " " + m.variants[0][0] : ""} Price Malaysia`;
/* descriptive alt text: "JAECOO J8 SUV in Olive Grey, side view" */
const altFor = (m, colour) => `${full(m)} ${m.type === "EV" ? "electric SUV" : m.type === "PHEV" ? "plug-in hybrid SUV" : "SUV"}${colour ? " in " + colour : ""}, side view`;

/* ===== model tabs and cards ===== */
const FILTERS = [["All", () => true], ["JAECOO", m => m.brand === "JAECOO"], ["OMODA", m => m.brand === "OMODA"], ["EV & PHEV", m => m.type !== "SUV"]];
FILTERS.forEach(([label, fn], i) => {
  const b = document.createElement("button");
  b.className = "tab" + (i ? "" : " on");
  b.innerHTML = `${label}<span>${MODELS.filter(fn).length}</span>`;
  b.onclick = () => { $("tabs").querySelectorAll(".tab").forEach(x => x.classList.remove("on")); b.classList.add("on"); render(fn); };
  $("tabs").append(b);
});

/* "Coming Soon" card: no price, documents, colours or test drive; one Register Interest button */
function soonCard(m){
  const el = document.createElement("article"); el.className = "card soon";
  el.innerHTML = `${m.tag ? `<span class="badge">${m.tag}</span>` : ""}
    <div class="pic"></div>
    <h3><span class="brand">${m.brand}</span> <span class="nm">${m.name}</span><span class="sr-only"> Price Malaysia</span></h3>
    <div class="price tba">Price to be announced</div>
    <ul class="specs">${m.specs.map(s => `<li>${s}</li>`).join("")}</ul>
    <div class="acts"><a class="btn wa full reg"><span class="wa-ic">${WA_SVG}</span><span>Register Interest</span></a></div>`;
  el.querySelector(".pic").append(pic(m.img, `${full(m)} (coming soon), shown with the OMODA C7 photo`, full(m).toUpperCase()));
  waLink(el.querySelector(".reg"), () => T(`Hi, I'm interested in the ${full(m)}. Please update me when it launches.`,
                                           `Hai, saya berminat dengan ${full(m)}. Sila maklumkan kepada saya apabila ia dilancarkan.`));
  return el;
}

function render(fn){
  $("grid").innerHTML = "";
  MODELS.filter(fn).forEach(m => {
    if (m.soon) { $("grid").append(soonCard(m)); return; }
    const el = document.createElement("article"); el.className = "card";
    el.innerHTML = `${m.tag ? `<span class="badge">${m.tag}</span>` : ""}
      <div class="pic"></div>
      ${m.colours ? `<div class="sw" role="radiogroup" aria-label="Colour">${m.colours.map(([n, , hex], i) => `<button class="dot${i ? "" : " on"}" style="--c:${hex}" data-i="${i}" role="radio" aria-checked="${!i}" aria-label="${n}" title="${n}"></button>`).join("")}<span class="cname">${m.colours[0][0]}</span></div>` : ""}
      <h3><span class="brand">${m.brand}</span> <span class="nm">${m.name}</span><span class="sr-only">${headSuffix(m)}</span></h3>
      ${m.variants.some(v => v[0]) ? `<div class="chips">${m.variants.map((v, i) => `<button class="chip${i ? "" : " on"}" data-i="${i}">${v[0]}</button>`).join("")}</div>` : ""}
      <div class="price"></div>
      <div class="mo"></div>
      <div class="docs"></div>
      <ul class="specs">${m.specs.map(s => `<li>${s}</li>`).join("")}</ul>
      <div class="acts">
        <a class="btn promo full">${TAG_SVG}<span>Check Current Promotion</span></a>
        <div class="acts-row"><a class="wa-btn" aria-label="WhatsApp about ${full(m)}">${WA_SVG}</a>
        <button class="btn td" data-test-drive>Book a test drive</button></div>
      </div>`;
    const img0 = m.colours ? "colours/" + m.colours[0][1] : m.img;
    el.querySelector(".pic").append(pic(img0, altFor(m, m.colours ? m.colours[0][0] : ""), full(m).toUpperCase()));
    let cur = 0, col = 0;
    const car = () => [carName(m, m.variants[cur][0]), m.colours ? m.colours[col][0] : ""].filter(Boolean).join(" ");
    waLink(el.querySelector(".promo"), () => promoMsg(car()));
    waLink(el.querySelector(".wa-btn"), () => {
      const [t, p] = m.variants[cur], c = m.colours ? m.colours[col][0] : "";
      return T(`Hi ${AGENT.name}, I'm interested in the ${carName(m, t)}${c ? ` in ${c}` : ""}${p ? ` (${rm(p)})` : ""}. Can you share more details and the latest promotion?`,
               `Hai ${AGENT.name}, saya berminat dengan ${carName(m, t)}${c ? ` warna ${c}` : ""}${p ? ` (${rm(p)})` : ""}. Boleh kongsikan maklumat lanjut dan promosi terkini?`);
    });
    const show = (v = cur) => {
      cur = v;
      const [t, p] = m.variants[v];
      const ln = m.variants[v][2];
      el.querySelector(".price").innerHTML = ln
        ? `<s class="was">${rm(ln.was)}</s><span class="now">${rm(p)}</span><span class="lp">Launch Price – until ${dayTxt(ln.until)}</span>`
        : priceTxt(p);
      el.querySelector(".mo").innerHTML = p ? `Est. <b>${rm(monthly(p))}</b> / month*` : "&nbsp;";
      el.querySelector(".td").dataset.car = carName(m, t);
      el.querySelector(".docs").innerHTML = DOCS.map(([k, ic, label]) => {
        const f = docFor(m, k, t);
        return f ? `<a class="doc" data-doc="${k}" data-car="${carName(m, t)}" href="${f}" target="_blank" rel="noopener"><span aria-hidden="true">${ic}</span>${label}</a>` : "";
      }).join("");
    };
    el.querySelectorAll(".chip").forEach(c => c.onclick = () => {
      el.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); c.classList.add("on"); show(+c.dataset.i);
    });
    if (m.colours) {
      /* load the other colour photos only when someone reaches for the dots, so the page stays light */
      let warm = false;
      const preload = () => { if (warm) return; warm = true; m.colours.forEach(([, f]) => { new Image().src = "images/sm/colours/" + f; }); };
      el.querySelector(".sw").addEventListener("pointerenter", preload);
      el.querySelector(".sw").addEventListener("touchstart", preload, {passive: true});
      el.querySelector(".sw").addEventListener("focusin", preload);
      el.querySelectorAll(".dot").forEach(d => d.onclick = () => {
        col = +d.dataset.i;
        el.querySelectorAll(".dot").forEach(x => { x.classList.toggle("on", x === d); x.setAttribute("aria-checked", x === d); });
        el.querySelector(".cname").textContent = m.colours[col][0];
        const im = el.querySelector(".pic img");
        if (im) { const f = "colours/" + m.colours[col][1]; im.srcset = `images/sm/${f} 800w, images/${f} 1600w`; im.src = "images/sm/" + f; im.alt = altFor(m, m.colours[col][0]); }
      });
    }
    show(0);
    $("grid").append(el);
  });
  if (revealTag) revealTag($("grid"));
}
render(() => true);

/* ===== loan calculator (flat rate, like a normal car loan app) ===== */
const OPTS = MODELS.flatMap(m => m.variants.filter(v => v[1]).map(([t, p, ln]) => ({label:`${carName(m, t)}${ln ? " (launch price)" : ""}`, price:p})));
OPTS.forEach((o, i) => $("cModel").add(new Option(`${o.label} · ${rm(o.price)}`, i)));
let dpUnit = "pct";                                     /* down payment typed as % or RM */
const num = id => Math.max(0, parseFloat($(id).value) || 0);
const model = () => OPTS[$("cModel").value];
const dpRM = () => { const price = num("cPrice"), v = num("cDp"); return dpUnit === "pct" ? price * Math.min(v, 100) / 100 : Math.min(v, price); };
const showUnit = () => {
  $("dpSeg").querySelectorAll("button").forEach(b => { b.classList.toggle("on", b.dataset.u === dpUnit); b.setAttribute("aria-pressed", b.dataset.u === dpUnit); });
  $("dpPre").hidden = dpUnit !== "rm"; $("dpSuf").hidden = dpUnit !== "pct";
  $("cDp").step = dpUnit === "pct" ? 0.5 : 100;
};
$("dpSeg").querySelectorAll("button").forEach(b => b.onclick = () => {
  if (b.dataset.u === dpUnit) return;
  const price = num("cPrice"), r = dpRM();
  dpUnit = b.dataset.u;
  $("cDp").value = dpUnit === "rm" ? Math.round(r) : (price ? +(r / price * 100).toFixed(1) : 10);
  showUnit(); calc();
});
$("cModel").onchange = () => { const o = model(); if (o) $("cPrice").value = o.price; calc(); };
/* typing a different price means it is no longer the chosen model's price */
$("cPrice").oninput = () => { const o = model(); if (o && num("cPrice") !== o.price) $("cModel").value = ""; };
let last = null;
function calc(){
  const price = num("cPrice"), dp = dpRM(), loan = Math.max(0, price - dp);
  const r = num("cRate"), y = Math.min(9, Math.max(1, +$("cYrs").value || 9));
  const int = loan * r / 100 * y, tot = loan + int, mo = y ? tot / (y * 12) : 0;
  const pct = price ? dp / price * 100 : 0;
  last = {price, dp, pct, loan, r, y, int, tot, mo};
  $("cOut").textContent = mo.toLocaleString("en-MY", {minimumFractionDigits:2, maximumFractionDigits:2});
  $("rDp").textContent = price ? `${rm2(dp)} (${+pct.toFixed(1)}%)` : "-";
  $("rLoan").textContent = rm2(loan);
  $("rRate").textContent = `${r.toFixed(2)}%`;
  $("rYrs").textContent = `${y} ${y > 1 ? "years" : "year"}`;   /* i18n.js translates */
  $("rTot").textContent = rm2(tot);
  $("rInt").textContent = rm2(int);
  const share = tot ? loan / tot * 100 : 0;
  $("dPri").setAttribute("stroke-dasharray", `${share.toFixed(2)} ${(100 - share).toFixed(2)}`);
  $("dPct").textContent = tot ? Math.round(share) + "%" : "0%";
}
$("cForm").onsubmit = e => { e.preventDefault(); calc(); $("cOut").closest(".res").classList.remove("pop"); void $("cOut").offsetWidth; $("cOut").closest(".res").classList.add("pop"); };
$("cWa").onclick = () => {
  calc();
  const o = model(), c = last, dp = c.price ? `${rm(c.dp)} (${+c.pct.toFixed(1)}%)` : "-";
  open(wa(T(`Hi ${AGENT.name}, I used the loan calculator.\nCar: ${o ? o.label : "Not selected"}\nCar price: ${c.price ? rm(c.price) : "-"}\nDown payment: ${dp}\nLoan amount: ${rm2(c.loan)}\nInterest: ${c.r.toFixed(2)}% for ${c.y} years\nEstimated monthly: RM ${$("cOut").textContent}\nCan you check my eligibility?`,
            `Hai ${AGENT.name}, saya telah guna kalkulator pinjaman.\nKereta: ${o ? o.label : "Belum dipilih"}\nHarga kereta: ${c.price ? rm(c.price) : "-"}\nBayaran pendahuluan: ${dp}\nJumlah pinjaman: ${rm2(c.loan)}\nFaedah: ${c.r.toFixed(2)}% selama ${c.y} tahun\nAnggaran bulanan: RM ${$("cOut").textContent}\nBoleh semak kelayakan saya?`)), "_blank");
};
/* start with the first model filled in so the result card is never empty */
$("cModel").value = "0"; $("cPrice").value = OPTS[0].price;
showUnit(); calc();

/* ===== FAQ ===== */
FAQ.forEach(([q, a]) => $("faqList").insertAdjacentHTML("beforeend", `<details class="qa"><summary>${q}</summary><p>${a}</p></details>`));

/* ===== test drive form ===== */
MODELS.filter(m => !m.soon).forEach(m => m.variants.forEach(([t]) => $("fCar").add(new Option(carName(m, t)))));
$("fCar").add(new Option("Not sure yet"));
const Form = {
  open(car){
    if (car) $("fCar").value = car;
    $("modal").classList.add("open"); $("modal").setAttribute("aria-hidden", "false");
    setTimeout(() => $("fName").focus(), 50);
  },
  close(){ $("modal").classList.remove("open"); $("modal").setAttribute("aria-hidden", "true"); },
};
$("fOk").onchange = () => $("fSend").disabled = !$("fOk").checked;
$("fSend").onclick = () => {
  const sel = $("fCar").selectedOptions[0];
  const lines = [T(`Hi ${AGENT.name}, I'd like to book a test drive.`, `Hai ${AGENT.name}, saya ingin menempah pandu uji.`),
    `${T("Name", "Nama")}: ${$("fName").value.trim() || "-"}`, `Model: ${sel ? sel.textContent : $("fCar").value}`];
  if ($("fWhen").value.trim()) lines.push(`${T("Preferred time", "Masa pilihan")}: ${$("fWhen").value.trim()}`);
  if ($("fMsg").value.trim()) lines.push(`${T("Message", "Mesej")}: ${$("fMsg").value.trim()}`);
  open(wa(lines.join("\n")), "_blank");
  Form.close();
};
$("modal").onclick = e => { if (e.target === $("modal")) Form.close(); };
addEventListener("keydown", e => { if (e.key === "Escape") Form.close(); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-test-drive]");
  if (!b) return;
  e.preventDefault();
  Form.open(b.dataset.car);
});

/* close mobile menu after tapping a link */
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => $("menu").classList.remove("open")));

/* ===== scroll motion: reveal on scroll + thin progress bar (nothing is hidden without JS) ===== */
const Reveal = (() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) return null;
  const RULES = [
    ["main h2, main .kick, main .sub, .fine, .tabs ", "up"],
    [".card, .why > div, .steps > div, .calc, .qa, .promo-card", "up"],
  ];
  const STAGGER = ".grid, .why, .steps";
  document.documentElement.classList.add("rv-on");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add("rv-in");
    setTimeout(() => e.target.style.removeProperty("--rv-d"), 1400);
  }), {threshold: 0.12, rootMargin: "0px 0px -6% 0px"});
  const tag = scope => RULES.forEach(([sel, how]) => scope.querySelectorAll(sel).forEach(el => {
    if (el.dataset.rv || el.closest("header, footer, .modal")) return;
    el.dataset.rv = how;
    const g = el.parentElement && el.parentElement.matches(STAGGER) ? [...el.parentElement.children].indexOf(el) : 0;
    if (g) el.style.setProperty("--rv-d", Math.min(g, 5) * 80 + "ms");
    io.observe(el);
  }));
  tag(document);
  const bar = Object.assign(document.createElement("div"), {className: "rv-progress"});
  document.body.append(bar);
  let tick = false;
  const prog = () => { tick = false; const h = document.documentElement, max = h.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(prog); } }, {passive: true});
  prog();
  return {tag};
})();
if (Reveal) revealTag = Reveal.tag;

/* ===== analytics: what visitors tap ===== */
document.addEventListener("click", e => {
  const a = e.target.closest("a, button");
  if (!a) return;
  const card = a.closest(".card"), car = card ? (a.dataset.car || card.querySelector(".td")?.dataset.car || [card.querySelector("h3 .brand")?.textContent, card.querySelector("h3 .nm")?.textContent].filter(Boolean).join(" ")) : "";
  if (a.classList.contains("doc")) {
    track({price: "price_list_click", brochure: "brochure_click", service: "service_schedule_click"}[a.dataset.doc] || "document_click", {car: a.dataset.car, file: a.getAttribute("href")});
    return;
  }
  if (a.classList.contains("promo")) track("promotion_click", {car: car || "promotion card"});
  if (a.classList.contains("reg")) track("register_interest", {car});
  if (a.matches("[data-test-drive]")) track("test_drive_open", {car: a.dataset.car || "not chosen"});
  if (a.id === "fSend") track("test_drive_request", {car: $("fCar").value});
  const href = a.getAttribute("href") || "";
  if (href.includes("wa.me") || a.id === "cWa" || a.id === "fSend")
    track("whatsapp_click", {link_location: a.id || [...a.classList].join(" ") || "link", car});
}, true);
