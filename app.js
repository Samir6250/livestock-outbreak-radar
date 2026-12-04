// Livestock Outbreak Radar: static prototype. All data below is SAMPLE data.

// ---------- Sample data ----------
const CASES = [
  // upazila, district, lat, lng, cases last 7 days, cases last 30 days
  { upz: "Shahjadpur", dist: "Sirajganj", lat: 24.176, lng: 89.598, d7: 3, d30: 11 },
  { upz: "Ullapara", dist: "Sirajganj", lat: 24.317, lng: 89.567, d7: 2, d30: 8 },
  { upz: "Belkuchi", dist: "Sirajganj", lat: 24.302, lng: 89.700, d7: 1, d30: 5 },
  { upz: "Bera", dist: "Pabna", lat: 24.079, lng: 89.627, d7: 2, d30: 6 },
  { upz: "Santhia", dist: "Pabna", lat: 24.063, lng: 89.531, d7: 0, d30: 3 },
  { upz: "Faridpur", dist: "Pabna", lat: 24.160, lng: 89.450, d7: 1, d30: 2 },
  { upz: "Sherpur", dist: "Bogura", lat: 24.667, lng: 89.419, d7: 0, d30: 2 },
  { upz: "Shibalaya", dist: "Manikganj", lat: 23.830, lng: 89.800, d7: 1, d30: 4 },
  { upz: "Sreepur", dist: "Gazipur", lat: 24.200, lng: 90.470, d7: 0, d30: 1 },
  { upz: "Mithapukur", dist: "Rangpur", lat: 25.555, lng: 89.283, d7: 1, d30: 3 },
  { upz: "Patiya", dist: "Chattogram", lat: 22.296, lng: 91.979, d7: 0, d30: 2 },
  { upz: "Kalaroa", dist: "Satkhira", lat: 22.871, lng: 89.044, d7: 0, d30: 1 },
];

const ALERTS = [
  { icon: "🟠", title: "Ullapara: 2 new suspected cases", bn: "উল্লাপাড়ায় ২টি নতুন সন্দেহজনক রোগ", meta: "11 km away · yesterday" },
  { icon: "💉", title: "Vaccination camp: Shahjadpur Livestock Office, Sat 10 AM", bn: "টিকা ক্যাম্প: শনিবার সকাল ১০টা", meta: "Sample notice" },
  { icon: "🟡", title: "Bera: 1 case confirmed by vet", bn: "বেড়ায় ১টি রোগ ভেটেরিনারি নিশ্চিত করেছে", meta: "14 km away · 3 days ago" },
  { icon: "🟢", title: "Belkuchi: no new cases for 7 days", bn: "বেলকুচিতে ৭ দিনে নতুন রোগ নেই", meta: "Area improving" },
];

// ---------- Simple hash router ----------
const screens = ["home", "report", "alerts", "map"];
let map, layer;

function show() {
  const id = screens.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("active", a.dataset.tab === id));
  window.scrollTo(0, 0);
  if (id === "map") initMap();
}
window.addEventListener("hashchange", show);

// ---------- Report flow ----------
const input = document.getElementById("photo-input");
const preview = document.getElementById("photo-preview");
const empty = document.getElementById("upload-empty");

function setPhoto(src) {
  preview.src = src; preview.hidden = false; empty.hidden = true;
}
input.addEventListener("change", e => {
  const f = e.target.files[0];
  if (f) setPhoto(URL.createObjectURL(f));
});
document.getElementById("use-sample").addEventListener("click", () => setPhoto("sample-cow.svg"));

document.getElementById("analyze").addEventListener("click", () => {
  if (preview.hidden) setPhoto("sample-cow.svg");
  document.getElementById("report-form").hidden = true;
  document.getElementById("analyzing").hidden = false;
  setTimeout(() => {
    document.getElementById("analyzing").hidden = true;
    document.getElementById("result").hidden = false;
    // Simulated confidence: more LSD-typical symptoms ticked -> higher score
    const ticked = [...document.querySelectorAll(".checks input:checked")].map(i => i.value);
    let conf = 87;
    if (!ticked.includes("nodules")) conf = 54;
    conf = Math.min(96, conf + Math.max(0, ticked.length - 2) * 2);
    document.getElementById("conf-num").textContent = conf + "%";
    requestAnimationFrame(() => (document.getElementById("conf-fill").style.width = conf + "%"));
  }, 1600);
});

document.getElementById("again").addEventListener("click", () => {
  document.getElementById("result").hidden = true;
  document.getElementById("report-form").hidden = false;
  document.getElementById("conf-fill").style.width = "0";
  preview.hidden = true; empty.hidden = false; input.value = "";
});

// ---------- Alerts ----------
document.getElementById("alert-list").innerHTML = ALERTS.map(a => `
  <div class="alert">
    <div class="alert-icon">${a.icon}</div>
    <div><strong>${a.title}</strong><p class="bn">${a.bn}</p><p class="tiny">${a.meta}</p></div>
  </div>`).join("");

// ---------- Map dashboard ----------
const risk = n => (n >= 8 ? "high" : n >= 3 ? "med" : "low");
const color = { high: "#c0392b", med: "#e08e0b", low: "#f1c40f" };
const riskLabel = { high: "High", med: "Medium", low: "Low" };

function render() {
  const key = document.getElementById("range").value === "7" ? "d7" : "d30";
  const rows = CASES.filter(c => c[key] > 0).sort((a, b) => b[key] - a[key]);
  document.getElementById("k-cases").textContent = rows.reduce((s, c) => s + c[key], 0);
  document.getElementById("k-upz").textContent = rows.length;
  document.getElementById("k-hot").textContent = rows.filter(c => risk(c[key]) === "high").length;
  document.getElementById("upz-table").innerHTML = rows.map(c =>
    `<tr><td>${c.upz}</td><td>${c.dist}</td><td><strong>${c[key]}</strong></td><td><i class="dot ${risk(c[key])}"></i>${riskLabel[risk(c[key])]}</td></tr>`
  ).join("");
  if (!map) return;
  layer.clearLayers();
  rows.forEach(c => {
    const r = risk(c[key]);
    L.circleMarker([c.lat, c.lng], {
      radius: 6 + c[key] * 1.6, color: color[r], fillColor: color[r], fillOpacity: 0.45, weight: 2,
    }).bindPopup(`<strong>${c.upz}, ${c.dist}</strong><br>${c[key]} suspected LSD cases<br><em>Sample data</em>`).addTo(layer);
  });
}

function initMap() {
  if (map) { setTimeout(() => map.invalidateSize(), 50); return; }
  if (typeof L === "undefined") { document.getElementById("leaflet-map").textContent = "Map could not load (offline?)."; return; }
  map = L.map("leaflet-map", { scrollWheelZoom: false }).setView([24.2, 89.9], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);
  layer = L.layerGroup().addTo(map);
  render();
  setTimeout(() => { map.invalidateSize(); map.fitBounds(CASES.map(c => [c.lat, c.lng]), { padding: [20, 20] }); }, 50);
}
document.getElementById("range").addEventListener("change", render);

render();
show();
