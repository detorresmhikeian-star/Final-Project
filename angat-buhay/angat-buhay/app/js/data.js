/* data.js – site content kept separate from logic */
window.AB = window.AB || {};

/* ---------- Icon set (inline SVG, takes the colour of the surrounding text) ---------- */
(() => {
  const S = (p) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const F = (p) => `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;
  AB.ico = {
    pin:   S('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    heart: F('<path d="M12 21s-8.5-5.2-8.5-11.2A4.8 4.8 0 0 1 12 7.2a4.8 4.8 0 0 1 8.5 2.6C20.5 15.8 12 21 12 21z"/>'),
    check: S('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>'),
    doc:   S('<rect x="3.5" y="4" width="17" height="12" rx="2"/><path d="M7 8.5h10M7 11.5h6"/><circle cx="16" cy="17" r="2.5"/><path d="m14.8 19.2-.8 2.3 2-1 2 1-.8-2.3"/>'),
    chart: S('<path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="9"/><rect x="10.5" y="6" width="3" height="14"/><rect x="15.5" y="13" width="3" height="7"/>'),
    volOff: S('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5m0-5-5 5"/>'),
    volOn:  S('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
    mail:  S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6.5L20.5 7"/>'),
    facebook:  F('<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>'),
    instagram: S('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".7" fill="currentColor"/>'),
    tiktok:    F('<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>'),
    x:         F('<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>')
  };
})();

/* Photo helper – looks for img/<name>.jpg (then .png, .webp, .jpeg).
   If nothing is found the <img> removes itself and the gradient placeholder stays. */
AB.photo = (slug, label, alt = "") =>
  `<img src="img/${slug}.jpg" alt="${String(alt).replace(/"/g, "&quot;")}" loading="lazy" data-slug="${slug}" data-n="0" onerror="AB.imgNext(this)">${label}`;
AB.imgNext = (el) => {
  const ext = ["png", "webp", "jpeg"], n = +el.dataset.n;
  if (n < ext.length) { el.dataset.n = n + 1; el.src = `img/${el.dataset.slug}.${ext[n]}`; }
  else el.remove();
};

AB.NEWS = [
  { title: "Hapag ng Ani: What Are We Feeding Our Children?", meta: "Zerenea Pollicar | February 2026", img: "hapag-ng-ani" },
  { title: "Angat Buhay Turns Over Two Greenhouse Facilities in Iloilo", meta: "Milliesa Flores | February 2026", img: "greenhouse-iloilo" },
  { title: "Small Spaces, Big Beginnings: Building Strong Foundations for Young Filipino Learners", meta: "Sabina Ma | February 2026", img: "small-spaces" },
  { title: "SustainABLE: Cabatuan Demo Farm cultivates more than just crops", meta: "Stela Militante | February 2026", img: "cabatuan-farm" },
  { title: "Angat Buhay Delivers Nationwide Relief Due To Super Typhoons Tino, Uwan", meta: "Eunicito Barreno | January 2026", img: "typhoon-relief" }
];

AB.FEATURED_EVENT = {
  image: "Angat Bayanihan Run",
  img: "run",
  title: "ARE YOU READY TO RUN FOR BAYANIHAN?",
  meta: "2 weeks ago",
  lines: [
    "General Santos City | November 29, 2026",
    "Quezon City | December 5, 2026"
  ]
};

/* Payment methods – account details are intentionally not shown in this demo */
AB.PAYMENT_METHODS = {
  "GCash": "GCash number: <b>shown in the live version</b>",
  "Bank Transfer": "Bank: <b>shown in the live version</b><br>Account name: <b>Angat Pinas, Inc.</b><br>Account no.: <b>shown in the live version</b>",
  "BPI USD": "BPI USD account no.: <b>shown in the live version</b>",
  "BPI eDonate": "Donate online through <b>BPI eDonate</b> (link shown in the live version)",
  "Myriad Australia": "Myriad Australia details: <b>shown in the live version</b>",
  "Myriad USA": "Myriad USA details: <b>shown in the live version</b>"
};

/* ---------- Logged-in user (demo) ---------- */
AB.USER = { name: "Nejie Leonar" };

/* ---------- Angat Rewards: prizes (cost in coins) ---------- */
AB.PRIZES = [
  { id: "bundle", image: "img/prizes/bundle.jpg",    name: "Bundle",     cost: 10000, icon: "🎁" },
  { id: "damit", image: "img/prizes/damit.jpg",     name: "Damit",      cost: 5000,  icon: "👕" },
  { id: "cap", image: "img/prizes/cap.jpg",       name: "Cap",        cost: 3000,  icon: "🧢" },
  { id: "apron", image: "img/prizes/apron.jpg",     name: "Apron",      cost: 1500,  icon: "🍳" },
  { id: "sticker", image: "img/prizes/sticker.jpg",   name: "Sticker",    cost: 1000,  icon: "⭐" },
  { id: "wristband", image: "img/prizes/wristband.jpg", name: "Wristband",  cost: 300,   icon: "📿" },
  { id: "ballpen", image: "img/prizes/ballpen.jpg",   name: "Ballpen",    cost: 100,   icon: "🖊️" }
];

/* ---------- Projects people can donate to (all figures are example data) ---------- */
AB.PROJECTS = [
  {
    id: "hapag-ng-ani", image: "img/hapag-ng-ani.jpg", icon: "🥬", c1: "#54bec3", c2: "#7ccf7c",
    title: "Hapag ng Ani: What Are We Feeding Our Children?",
    author: "Zerenea Pollicar", date: "February 3, 2026",
    excerpt: "When the discussion of malnutrition comes to mind, our thoughts instinctively focus on the quality and sufficiency of what our",
    status: "On going",
    milestones: [
      ["Community garden beds prepared", "Example milestone: Raised beds built and soil tested with partner families."],
      ["Seeds and farming tools distributed", "Example milestone: Households received vegetable seeds and starter tools."],
      ["Nutrition workshops for parents started", "Example milestone: First cohort of parents joined feeding and meal-planning sessions."]
    ],
    details: [["Location", "Example barangay"], ["Target Beneficiaries", "200 children (example)"], ["Budget", "PHP 300,000 (example)"], ["Timeline", "Q1–Q4 2026 (example)"]],
    tags: ["Nutrition", "Community-led", "Sustainable"],
    allocation: [["Seeds & tools", 40], ["Training", 30], ["Feeding supplies", 20], ["Admin", 10]]
  },
  {
    id: "greenhouse-iloilo", image: "img/greenhouse-iloilo.jpg", icon: "🏡", c1: "#3aa6d8", c2: "#7ccf7c",
    title: "Angat Buhay Turns Over Two Greenhouse Facilities in Iloilo",
    author: "Milliesa Flores", date: "February 3, 2026",
    excerpt: "Angat Buhay turned over two newly built greenhouses in Ajuy and Concepcion, Iloilo. Earlier in 2024, greenhouses were also turned",
    status: "Completed",
    milestones: [
      ["Site selection in Ajuy and Concepcion", "Example milestone: Verified sites with local government and farmer groups."],
      ["Greenhouse construction finished", "Example milestone: Two facilities built and inspected."],
      ["Turnover to farmer associations", "Example milestone: Management handed over with a maintenance guide."]
    ],
    details: [["Location", "Ajuy & Concepcion, Iloilo"], ["Facilities", "2 greenhouses (example)"], ["Budget", "PHP 800,000 (example)"], ["Timeline", "Completed Feb 2026 (example)"]],
    tags: ["Livelihood", "Agriculture", "Sustainable"],
    allocation: [["Construction", 60], ["Equipment", 20], ["Training", 15], ["Admin", 5]]
  },
  {
    id: "small-spaces", image: "img/small-spaces.jpg", icon: "🧒", c1: "#fa3b99", c2: "#ffb347",
    title: "Small Spaces, Big Beginnings: Building Strong Foundations for Young Filipino Learners",
    author: "Sabina Ma", date: "February 3, 2026",
    excerpt: "Resourcefulness has long been inherent to Filipino communities — where systems fall short, our ingenuity often steps in. In Naga",
    status: "On going",
    milestones: [
      ["Site assessment & community consultation completed", "Example milestone: Verified site readiness and gathered feedback from local stakeholders."],
      ["Learning materials & furniture procurement finalized", "Example milestone: Secured essential classroom supplies and furniture for the new space."],
      ["Volunteer orientation completed", "Example milestone: Trained facilitators and prepared the soft-launch schedule for the community."]
    ],
    details: [["Location", "Naga (example location)"], ["Target Learners", "150 young learners (example)"], ["Budget", "PHP 250,000 (example)"], ["Timeline", "Q1–Q3 2026 (example)"]],
    tags: ["Community-led", "Inclusive", "Sustainable"],
    allocation: [["Learning materials", 40], ["Furniture & space", 30], ["Volunteer training", 20], ["Admin", 10]]
  },
  {
    id: "cabatuan-farm", image: "img/cabatuan-farm.jpg", icon: "🌱", c1: "#14aebb", c2: "#9ad36a",
    title: "SustainABLE: Cabatuan Demo Farm cultivates more than just crops",
    author: "Stela Militante", date: "February 2026",
    excerpt: "At the Cabatuan Demo Farm, farmers learn new techniques side by side, turning a small plot into a place where skills and livelihoods grow.",
    status: "On going",
    milestones: [
      ["Demo plots planted", "Example milestone: First crop cycle started with partner farmers."],
      ["Farmer field school launched", "Example milestone: Weekly hands-on sessions began."],
      ["Harvest-to-market link set up", "Example milestone: Buyers identified for the first harvest."]
    ],
    details: [["Location", "Cabatuan (example location)"], ["Farmers Reached", "80 farmers (example)"], ["Budget", "PHP 400,000 (example)"], ["Timeline", "Q1–Q4 2026 (example)"]],
    tags: ["Livelihood", "Inclusive", "Sustainable"],
    allocation: [["Farm inputs", 35], ["Training", 35], ["Market linkage", 20], ["Admin", 10]]
  },
  {
    id: "typhoon-relief", image: "img/typhoon-relief.jpg", icon: "🌀", c1: "#5a7bd8", c2: "#fa3b99",
    title: "Angat Buhay Delivers Nationwide Relief Due To Super Typhoons Tino, Uwan",
    author: "Eunicito Barreno", date: "January 2026",
    excerpt: "Families in affected provinces needed food, water and temporary shelter fast. Volunteers and partners moved relief goods to the hardest-hit areas.",
    status: "On going",
    milestones: [
      ["Relief goods packed and dispatched", "Example milestone: Food and hygiene packs sent to affected provinces."],
      ["Temporary shelter materials delivered", "Example milestone: Tarpaulins and tools distributed to families."],
      ["Recovery assessment under way", "Example milestone: Teams are mapping what each community needs next."]
    ],
    details: [["Location", "Affected provinces (example)"], ["Families Helped", "1,000 families (example)"], ["Budget", "PHP 1,200,000 (example)"], ["Timeline", "Nov 2025 – Mar 2026 (example)"]],
    tags: ["Disaster Relief", "Community-led", "Urgent"],
    allocation: [["Relief goods", 55], ["Logistics", 25], ["Shelter materials", 15], ["Admin", 5]]
  }
];

/* Where nonspecific donations go */
AB.GENERAL_FUND = {
  id: "general", image: "img/run.jpg", icon: "💗", c1: "#fa3b99", c2: "#54bec3",
  title: "Angat Buhay General Fund (Nonspecific)",
  author: "Angat Pinas, Inc.", date: "All programs",
  excerpt: "Nonspecific donations are pooled and directed to the programs that need help the most.",
  status: "On going",
  milestones: [
    ["Funds pooled for priority programs", "Example milestone: Contributions grouped by program need."],
    ["Allocation reviewed by the program team", "Example milestone: Monthly review of where help is needed most."],
    ["Updates published for donors", "Example milestone: Reports shared with donors every quarter."]
  ],
  details: [["Coverage", "All programs (example)"], ["Focus Areas", "Education, Food & Nutrition, Disaster Relief"], ["Review", "Monthly (example)"], ["Reports", "Quarterly (example)"]],
  tags: ["Flexible", "Transparent", "Community-led"],
  allocation: [["Education", 35], ["Food & Nutrition", 30], ["Disaster Relief", 25], ["Admin", 10]]
};
