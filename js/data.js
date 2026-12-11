/* =====================================================================
   OMODA JAECOO SEREMBAN · SETTINGS AND CAR DATA  (edit here)
   Change your number, name or prices here. Nothing else needs touching.
   ===================================================================== */
const AGENT = {
  name: "OMODA JAECOO",            // used in WhatsApp messages: "Hi OMODA JAECOO, ..."
  phone: "60132220399",            // WhatsApp number: 60 + number, no + or spaces
  phoneLabel: "013-222 0399",
  area: "Seremban & Negeri Sembilan",
};

/* Monthly estimate on the model cards: 10% down payment, 9 years, 3.0% flat */
const EST = { down: 0.10, years: 9, rate: 3.0 };

/* ---------------------------------------------------------------------
   MODELS
   brand:    "JAECOO" or "OMODA"
   type:     "SUV", "EV" or "PHEV"   (used by the filter tabs)
   img:      picture in images/ (put your own photo there with this exact name)
   docs:     PDFs in docs/ shown as buttons on the card: price (price list,
             Peninsular Malaysia), brochure, service (service schedule).
             A path for the whole model, or {"2WD": path, "AWD": path} per
             variant name (follows the chosen variant chip). Leave one out to
             hide that button.
   colours:  optional [colour name, file in images/colours/, swatch hex]
             the first colour is the one shown when the page opens
   variants: [variant name, price in RM]   (price 0 = "Ask for price")
             optional launch price: [name, normal price, {price, until:"YYYY-MM-DD", note:[...]}]
             shows the normal price crossed out + a badge until the end of that
             day (Malaysia time), then switches back to the normal price by itself
             names as on the official price lists; never repeat the model name
   specs:    short key points shown on the card
   Prices: on-the-road without insurance, Peninsular Malaysia, as listed by
   OMODA JAECOO Malaysia (Dec 2026). Check the official price list PDFs
   and update here whenever prices change.
   --------------------------------------------------------------------- */
const MODELS = [
  {name:"J5", brand:"JAECOO", type:"SUV", img:"jaecoo-j5.png", tag:"Best value",
   docs:{price:"docs/jaecoo-j5-price-list.pdf", brochure:"docs/jaecoo-j5-brochure.pdf", service:"docs/jaecoo-j5-service-schedule.pdf"},
   variants:[["FWD", 108000]],
   specs:["1.5L turbo, 147 PS", "B-segment SUV, locally assembled", "18\" alloy wheels"]},

  {name:"J5 EV", brand:"JAECOO", type:"EV", img:"jaecoo-j5-ev.png", tag:"Electric",
   docs:{price:"docs/jaecoo-j5-ev-price-list.pdf", brochure:"docs/jaecoo-j5-ev-brochure.pdf", service:"docs/jaecoo-j5-ev-service-schedule.pdf"},
   variants:[["", 118800]],
   specs:["100% electric, 211 PS", "Up to 461 km range (NEDC)", "Colours: Alpine Green, Fjord Grey, Carbon Crystal Black"],
   colours:[["Fjord Grey", "jaecoo-j5-ev-fjord-grey.png", "#9b9792"], ["Alpine Green", "jaecoo-j5-ev-alpine-green.png", "#3f7d78"], ["Carbon Crystal Black", "jaecoo-j5-ev-carbon-crystal-black.png", "#1d1e21"]]},

  {name:"C7", brand:"OMODA", type:"SUV", img:"omoda-c7.png", tag:"New",
   docs:{price:"docs/omoda-c7-price-list.pdf", brochure:"docs/omoda-c7-brochure.pdf", service:"docs/omoda-c7-service-schedule.pdf"},
   variants:[["", 140000, {price:129000, until:"2026-12-31",
              note:["Launch price for the first 1,000 deliveries by 31 Dec 2026", "Terms and conditions apply"]}]],
   specs:["1.6L turbo, 136.5 kW, 275 Nm", "Front-wheel drive, locally assembled (CKD)"],
   colours:[["Khaki White", "omoda-c7-khaki-white.png", "#ecebe6"], ["Carbon Crystal Black", "omoda-c7-carbon-crystal-black.png", "#1d1e21"], ["Moonlight Silver", "omoda-c7-moonlight-silver.png", "#a8b3bd"]]},

  {name:"C7 PHEV", brand:"OMODA", type:"PHEV", img:"omoda-c7.png", tag:"Coming Soon", soon:true,
   variants:[["", 0]],
   specs:["Plug-in hybrid SUV"]},

  {name:"J7 PHEV", brand:"JAECOO", type:"PHEV", img:"jaecoo-j7-phev.png", tag:"Plug-in hybrid",
   docs:{price:"docs/jaecoo-j7-phev-price-list.pdf", brochure:"docs/jaecoo-j7-phev-brochure.pdf", service:"docs/jaecoo-j7-phev-service-schedule.pdf"},
   variants:[["", 158800]],
   specs:["Plug-in hybrid SUV", "Drive on electric for daily trips", "Petrol engine for long journeys"]},

  {name:"J7", brand:"JAECOO", type:"SUV", img:"jaecoo-j7.png",
   docs:{price:"docs/jaecoo-j7-awd-price-list.pdf", brochure:"docs/jaecoo-j7-brochure.pdf", service:"docs/jaecoo-j7-awd-service-schedule.pdf"},
   variants:[["AWD", 148800]],
   specs:["14.8\" infotainment, Apple CarPlay & Android Auto", "Ventilated seats", "19\" alloy wheels"]},

  {name:"C9", brand:"OMODA", type:"SUV", img:"omoda-c9.png",
   docs:{price:{"FWD":"docs/omoda-c9-2wd-price-list.pdf", "AWD":"docs/omoda-c9-awd-price-list.pdf"}, brochure:"docs/omoda-c9-brochure.pdf",
        service:{"FWD":"docs/omoda-c9-2wd-service-schedule.pdf", "AWD":"docs/omoda-c9-awd-service-schedule.pdf"}},
   variants:[["FWD", 168800], ["AWD", 188800]],
   specs:["Premium flagship SUV", "2.0L turbo, 257 hp, 400 Nm", "Matte colours are an extra RM 3,000"],
   colours:[["Matte Grey", "omoda-c9-matte-grey.png", "#77797c"], ["Carbon Crystal Black", "omoda-c9-carbon-crystal-black.png", "#1d1e21"], ["Khaki White", "omoda-c9-khaki-white.png", "#ecebe6"]]},

  {name:"C9 PHEV", brand:"OMODA", type:"PHEV", img:"omoda-c9-phev.png", tag:"Plug-in hybrid",
   docs:{price:"docs/omoda-c9-phev-price-list.pdf", brochure:"docs/omoda-c9-phev-brochure.pdf", service:"docs/omoda-c9-phev-service-schedule.pdf"},
   variants:[["", 208800]],
   specs:["395 kW / 650 Nm system output", "Up to 169 km electric range (NEDC)", "0–100 km/h in 4.9s"],
   colours:[["Matte Grey", "omoda-c9-phev-matte-grey.png", "#77797c"], ["Carbon Crystal Black", "omoda-c9-phev-carbon-crystal-black.png", "#1d1e21"], ["Khaki White", "omoda-c9-phev-khaki-white.png", "#ecebe6"]]},

  {name:"J8", brand:"JAECOO", type:"SUV", img:"jaecoo-j8.png", tag:"Flagship",
   docs:{price:{"FWD":"docs/jaecoo-j8-2wd-price-list.pdf", "AWD":"docs/jaecoo-j8-awd-price-list.pdf"}, brochure:"docs/jaecoo-j8-brochure.pdf",
        service:{"FWD":"docs/jaecoo-j8-2wd-service-schedule.pdf", "AWD":"docs/jaecoo-j8-awd-service-schedule.pdf"}},
   variants:[["FWD", 178800], ["AWD", 198800]],
   specs:["Intelligent AWD with torque vectoring (AWD)", "CDC adaptive suspension", "20\" alloy wheels · dual 12.3\" displays"],
   colours:[["Olive Grey", "jaecoo-j8-olive-grey.png", "#456a6b"], ["Carbon Crystal Black", "jaecoo-j8-carbon-crystal-black.png", "#1d1e21"], ["Khaki White", "jaecoo-j8-khaki-white.png", "#ecebe6"]]},
];

/* Frequently asked questions: [question, answer] */
const FAQ = [
  ["How often does my car need a service?", "Most models every 10,000 km or 6 months, whichever comes first. J5 EV every 20,000 km or 12 months; J7 PHEV every 10,000 km or 12 months. The first service is at 1,000 km or 1 month. Tap \"Service Schedule\" on any model card for the full schedule."],
  ["Can I book a test drive?", "Yes. Tap \"Book a test drive\", choose your model and a time that suits you, and we confirm on WhatsApp."],
  ["What documents do I need for a car loan?", "IC and your latest 3 months' payslips. If you own a business: SSM and 3 months' bank statements."],
  ["Is the monthly instalment on this page final?", "No, it is an estimate. Your final rate and instalment depend on bank approval. WhatsApp us and we check the best rate for you."],
  ["Do you help buyers across Malaysia?", "Yes. We also help buyers in Selangor, Pahang and Melaka, and anywhere else in Malaysia. Prices, loan checks and bookings are handled on WhatsApp, and your purchase is completed with an authorised OMODA JAECOO dealership."],
  ["Can I buy if I live in Melaka, Pahang or Selangor?", "Yes. Send us your chosen model on WhatsApp and we arrange the price, loan application and test drive with an authorised OMODA JAECOO dealership. Prices on this page are for Peninsular Malaysia."],
  ["Can I trade in my current car?", "Yes. Send us your car model, year and mileage on WhatsApp for a trade-in quote."],
];
