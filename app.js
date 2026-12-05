// Livestock Outbreak Radar: static prototype. ALL DATA BELOW IS SAMPLE DATA.

// ---------- Sample data ----------
// d7 / d30 = suspected LSD cases in the last 7 / 30 days. early = weekly cases 5-8 weeks ago (for the trend chart).
const DISTRICTS = [
  { id: "sirajganj", name: "Sirajganj", bn: "সিরাজগঞ্জ", lat: 24.35, lng: 89.63, cp: 6, vacc: 38, early: [1, 2, 2, 4],
    upazilas: [
      { name: "Shahjadpur", bn: "শাহজাদপুর", lat: 24.176, lng: 89.598, d7: 3, d30: 11 },
      { name: "Ullapara", bn: "উল্লাপাড়া", lat: 24.317, lng: 89.567, d7: 2, d30: 8 },
      { name: "Belkuchi", bn: "বেলকুচি", lat: 24.302, lng: 89.700, d7: 1, d30: 5 },
      { name: "Sirajganj Sadar", bn: "সিরাজগঞ্জ সদর", lat: 24.457, lng: 89.708, d7: 0, d30: 1 },
      { name: "Kamarkhanda", bn: "কামারখন্দ", lat: 24.374, lng: 89.663, d7: 0, d30: 0 },
    ] },
  { id: "pabna", name: "Pabna", bn: "পাবনা", lat: 24.05, lng: 89.45, cp: 4, vacc: 46, early: [0, 1, 1, 2],
    upazilas: [
      { name: "Bera", bn: "বেড়া", lat: 24.079, lng: 89.627, d7: 2, d30: 6 },
      { name: "Santhia", bn: "সাঁথিয়া", lat: 24.063, lng: 89.531, d7: 0, d30: 3 },
      { name: "Faridpur", bn: "ফরিদপুর", lat: 24.160, lng: 89.450, d7: 1, d30: 2 },
      { name: "Pabna Sadar", bn: "পাবনা সদর", lat: 24.006, lng: 89.237, d7: 0, d30: 0 },
    ] },
  { id: "manikganj", name: "Manikganj", bn: "মানিকগঞ্জ", lat: 23.86, lng: 89.86, cp: 2, vacc: 52, early: [0, 0, 1, 1],
    upazilas: [
      { name: "Shibalaya", bn: "শিবালয়", lat: 23.830, lng: 89.800, d7: 1, d30: 4 },
      { name: "Ghior", bn: "ঘিওর", lat: 23.880, lng: 89.900, d7: 0, d30: 1 },
    ] },
  { id: "rangpur", name: "Rangpur", bn: "রংপুর", lat: 25.50, lng: 89.30, cp: 2, vacc: 44, early: [0, 0, 0, 1],
    upazilas: [
      { name: "Mithapukur", bn: "মিঠাপুকুর", lat: 25.555, lng: 89.283, d7: 1, d30: 3 },
      { name: "Pirganj", bn: "পীরগঞ্জ", lat: 25.420, lng: 89.330, d7: 0, d30: 1 },
    ] },
  { id: "bogura", name: "Bogura", bn: "বগুড়া", lat: 24.82, lng: 89.38, cp: 3, vacc: 61, early: [0, 1, 0, 0],
    upazilas: [
      { name: "Sherpur", bn: "শেরপুর", lat: 24.667, lng: 89.419, d7: 0, d30: 2 },
      { name: "Shibganj", bn: "শিবগঞ্জ", lat: 24.980, lng: 89.330, d7: 0, d30: 0 },
    ] },
  { id: "chattogram", name: "Chattogram", bn: "চট্টগ্রাম", lat: 22.26, lng: 91.94, cp: 1, vacc: 57, early: [1, 0, 0, 0],
    upazilas: [
      { name: "Patiya", bn: "পটিয়া", lat: 22.296, lng: 91.979, d7: 0, d30: 2 },
      { name: "Anwara", bn: "আনোয়ারা", lat: 22.220, lng: 91.900, d7: 0, d30: 0 },
    ] },
  { id: "gazipur", name: "Gazipur", bn: "গাজীপুর", lat: 24.13, lng: 90.35, cp: 1, vacc: 66, early: [0, 0, 0, 0],
    upazilas: [
      { name: "Sreepur", bn: "শ্রীপুর", lat: 24.200, lng: 90.470, d7: 0, d30: 1 },
      { name: "Kaliakair", bn: "কালিয়াকৈর", lat: 24.070, lng: 90.220, d7: 0, d30: 0 },
    ] },
  { id: "satkhira", name: "Satkhira", bn: "সাতক্ষীরা", lat: 22.87, lng: 89.04, cp: 1, vacc: 49, early: [0, 0, 0, 0],
    upazilas: [
      { name: "Kalaroa", bn: "কলারোয়া", lat: 22.871, lng: 89.044, d7: 0, d30: 1 },
    ] },
  { id: "tangail", name: "Tangail", bn: "টাঙ্গাইল", lat: 24.40, lng: 89.90, cp: 3, vacc: 72, early: [0, 0, 0, 0],
    upazilas: [
      { name: "Bhuapur", bn: "ভূঞাপুর", lat: 24.465, lng: 89.865, d7: 0, d30: 0 },
      { name: "Kalihati", bn: "কালিহাতী", lat: 24.380, lng: 89.990, d7: 0, d30: 0 },
    ] },
];
DISTRICTS.forEach(d => d.upazilas.forEach(u => (u.district = d)));
const ALL_UPZ = DISTRICTS.flatMap(d => d.upazilas);

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const bnDigits = n => String(n).replace(/\d/g, x => "০১২৩৪৫৬৭৮৯"[x]);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const risk = n => (n >= 8 ? "high" : n >= 3 ? "med" : n >= 1 ? "low" : "none");
const RISK_LABEL = { high: "High risk", med: "Medium risk", low: "Low risk", none: "No cases" };
const RISK_COLOR = { high: "#C8432B", med: "#E9973B", low: "#E9CF6B", none: "#A9C47F" };
function km(a, b) {
  const R = 6371, r = Math.PI / 180;
  const x = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// ---------- Router ----------
const SCREENS = ["home", "report", "alerts", "map"];
function show() {
  const id = SCREENS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === "screen-" + id));
  document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("active", a.dataset.tab === id));
  window.scrollTo(0, 0);
  if (id === "map") initMap();
}
window.addEventListener("hashchange", show);

// ---------- Reporter (editable, remembered on this device) ----------
const reporter = Object.assign(
  { name: "Rahim", role: "Para-vet", district: "sirajganj", upazila: "Shahjadpur" },
  store.get("lor-reporter") || {}
);
const distSel = $("rep-district"), upzSel = $("rep-upazila");
distSel.innerHTML = DISTRICTS.map(d => `<option value="${d.id}">${d.name} · ${d.bn}</option>`).join("");

function fillUpazilas() {
  const d = DISTRICTS.find(x => x.id === distSel.value);
  upzSel.innerHTML = d.upazilas.map(u => `<option value="${u.name}">${u.name} · ${u.bn}</option>`).join("");
}
function reporterUpz() {
  const d = DISTRICTS.find(x => x.id === reporter.district) || DISTRICTS[0];
  return d.upazilas.find(u => u.name === reporter.upazila) || d.upazilas[0];
}
function syncReporter() {
  const u = reporterUpz();
  const name = reporter.name.trim() || "Reporter";
  $("rep-line-name").textContent = name;
  $("rep-initial").textContent = name[0].toUpperCase();
  $("rep-line-role").textContent = reporter.role;
  $("rep-line-area").textContent = `${u.name}, ${u.district.name}`;
  store.set("lor-reporter", reporter);
  renderAlerts();
}
$("rep-name").value = reporter.name;
$("rep-role").value = reporter.role;
distSel.value = reporter.district;
fillUpazilas();
upzSel.value = reporter.upazila;

$("rep-name").addEventListener("input", e => { reporter.name = e.target.value; syncReporter(); });
$("rep-role").addEventListener("change", e => { reporter.role = e.target.value; syncReporter(); });
distSel.addEventListener("change", () => {
  fillUpazilas();
  reporter.district = distSel.value; reporter.upazila = upzSel.value; syncReporter();
});
upzSel.addEventListener("change", () => { reporter.upazila = upzSel.value; syncReporter(); });

// ---------- Report flow ----------
const input = $("photo-input"), preview = $("photo-preview"), empty = $("upload-empty");
function setPhoto(src) { preview.src = src; preview.hidden = false; empty.hidden = true; }
input.addEventListener("change", e => { const f = e.target.files[0]; if (f) setPhoto(URL.createObjectURL(f)); });
$("use-sample").addEventListener("click", () => setPhoto("sample-cow.svg"));

$("analyze").addEventListener("click", () => {
  if (preview.hidden) setPhoto("sample-cow.svg");
  $("reporter-box").open = false;
  $("report-form").hidden = true;
  $("analyzing").hidden = false;
  setTimeout(() => {
    $("analyzing").hidden = true;
    $("result").hidden = false;
    const ticked = [...document.querySelectorAll(".checks input:checked")].map(i => i.value);
    const hasNodules = ticked.includes("nodules");
    let conf = hasNodules ? 87 : 54;
    conf = Math.min(96, conf + Math.max(0, ticked.length - 2) * 2);
    $("result").querySelector(".result-card").classList.toggle("mild", !hasNodules);
    $("res-title").textContent = hasNodules ? "Likely lumpy skin disease" : "Possible lumpy skin disease";
    $("res-bn").textContent = hasNodules ? "সম্ভাব্য লাম্পি স্কিন রোগ" : "লাম্পি স্কিন রোগ হতে পারে";
    $("conf-num").textContent = conf + "%";
    requestAnimationFrame(() => ($("conf-fill").style.width = conf + "%"));
    const u = reporterUpz();
    const n = +$("count").value || 1;
    $("res-office").textContent = u.name;
    $("res-sent").textContent =
      `Report sent by ${reporter.name.trim() || "you"} (${reporter.role.toLowerCase()}) for ${plural(n, "animal")} in ${u.name}. ` +
      `214 farmers and 2 collection points within 10 km will be alerted.`;
  }, 1600);
});

$("again").addEventListener("click", () => {
  $("result").hidden = true;
  $("report-form").hidden = false;
  $("conf-fill").style.width = "0";
  preview.hidden = true; empty.hidden = false; input.value = "";
  window.scrollTo(0, 0);
});

// ---------- Alerts (built from the reporter's area) ----------
let focusDistrict = null;
function renderAlerts() {
  const home = reporterUpz();
  const near = ALL_UPZ.map(u => ({ u, d: km(home, u) }));
  const within10 = near.filter(x => x.d <= 10).reduce((s, x) => s + x.u.d7, 0);
  const nearestHit = near.filter(x => x.u.d7 > 0).sort((a, b) => a.d - b.d)[0];

  $("alert-area").textContent = `${home.name}, ${home.district.name} · 10 km radius`;
  const hot = document.querySelector(".alert.hot");
  if (within10 > 0) {
    hot.style.display = "";
    $("hot-title").textContent = `${plural(within10, "LSD case")} within 10 km this week`;
    $("hot-bn").textContent = `এই সপ্তাহে ১০ কিমির মধ্যে ${bnDigits(within10)}টি লাম্পি স্কিন রোগ`;
    $("hot-meta").textContent = nearestHit.d < 1 ? "Reported in your upazila · 2 hours ago"
      : `Nearest report ${nearestHit.d.toFixed(1)} km away, in ${nearestHit.u.name} · 2 hours ago`;
  } else {
    hot.style.display = "none";
  }

  const items = [];
  if (within10 === 0) items.push({ dot: "ok", t: "No LSD cases within 10 km this week", bn: "এই সপ্তাহে ১০ কিমির মধ্যে কোনো রোগ নেই", m: "Keep watching for skin lumps and fever" });
  near.filter(x => x.d > 10 && x.d <= 45 && x.u.d7 > 0).sort((a, b) => a.d - b.d).slice(0, 2).forEach(x =>
    items.push({ dot: "med", t: `${x.u.name}: ${plural(x.u.d7, "new suspected case")}`, bn: `${x.u.bn}-এ ${bnDigits(x.u.d7)}টি নতুন সন্দেহজনক রোগ`, m: `${x.d.toFixed(0)} km away · this week` }));
  items.push({ dot: "info", t: `Vaccination camp: ${home.name} Livestock Office, Saturday 10 AM`, bn: "টিকা ক্যাম্প: শনিবার সকাল ১০টা", m: "Sample notice" });
  const calm = near.filter(x => x.d <= 45 && x.u.d30 > 0 && x.u.d7 === 0 && x.u !== home).sort((a, b) => a.d - b.d)[0];
  if (calm) items.push({ dot: "ok", t: `${calm.u.name}: no new cases for 7 days`, bn: `${calm.u.bn}-এ ৭ দিনে নতুন রোগ নেই`, m: "Area improving" });

  $("alert-list").innerHTML = items.map(a => `
    <div class="alert"><div class="alert-dot ${a.dot}"></div>
      <div><strong>${a.t}</strong><p class="bn">${a.bn}</p><p class="tiny">${a.m}</p></div></div>`).join("");
  $("alert-badge").textContent = items.length + (within10 > 0 ? 1 : 0);
  $("sms-text").textContent = within10 > 0
    ? `LOR সতর্কতা: ${home.bn} এলাকায় ১০ কিমির মধ্যে ${bnDigits(within10)}টি লাম্পি স্কিন রোগ। গরু আলাদা রাখুন, মশা-মাছি দমন করুন। উপজেলা প্রাণিসম্পদ অফিসে জানান।`
    : `LOR: ${home.bn} এলাকায় এই সপ্তাহে লাম্পি স্কিন রোগ নেই। গুটি বা জ্বর দেখলে রিপোর্ট করুন।`;
  focusDistrict = home.district.id;
}
$("hot-map").addEventListener("click", () => { pendingFocus = focusDistrict; });

// ---------- Map dashboard ----------
let map, distLayer, upzLayer, range = "d30", selected = null, pendingFocus = null;
const total = (d, k = range) => d.upazilas.reduce((s, u) => s + u[k], 0);
const rangeText = () => (range === "d7" ? "last 7 days" : "last 30 days");

function renderKpis() {
  const hit = DISTRICTS.filter(d => total(d) > 0);
  $("k-cases").textContent = hit.reduce((s, d) => s + total(d), 0);
  $("k-dist").textContent = hit.length;
  $("k-hot").textContent = hit.filter(d => risk(total(d)) === "high").length;
  $("k-cp").textContent = hit.reduce((s, d) => s + d.cp, 0);
}

function drawDistricts() {
  distLayer.clearLayers();
  DISTRICTS.forEach(d => {
    const n = total(d), r = risk(n);
    const m = L.circleMarker([d.lat, d.lng], {
      radius: n ? 10 + Math.sqrt(n) * 5 : 8, color: "#fff", weight: 2,
      fillColor: RISK_COLOR[r], fillOpacity: n ? 0.85 : 0.7,
    }).addTo(distLayer);
    m.bindTooltip(`${d.name}${n ? " · " + n : ""}`, { permanent: true, direction: "bottom", className: "dist-label", offset: [0, 6] });
    m.on("click", () => selectDistrict(d.id));
  });
}

function drawUpazilas(d) {
  upzLayer.clearLayers();
  d.upazilas.forEach(u => {
    const n = u[range], r = risk(n);
    u.marker = L.circleMarker([u.lat, u.lng], {
      radius: n ? 8 + n * 1.6 : 7, color: "#fff", weight: 2, fillColor: RISK_COLOR[r], fillOpacity: 0.9,
    }).bindPopup(`<strong>${u.name}</strong> · ${u.bn}<br>${n ? plural(n, "suspected case") : "No cases"} (${rangeText()})<br><em>Sample data</em>`)
      .addTo(upzLayer);
  });
}

function overviewPanel() {
  const list = [...DISTRICTS].sort((a, b) => total(b) - total(a));
  $("panel").innerHTML = `
    <p class="eyebrow">All districts · ${rangeText()}</p>
    <h3>Where LSD is spreading</h3>
    <p class="tiny">Tap a district on the map or in this list to zoom in.</p>
    <h4>Districts</h4>
    <ul class="rows">${list.map(d => {
      const n = total(d), r = risk(n);
      return `<li><button data-d="${d.id}"><i class="dot ${r}"></i><strong>${d.name}</strong><span class="bn">${d.bn}</span></button>
        <span class="n">${n}</span><span class="arrow">›</span></li>`;
    }).join("")}</ul>`;
  $("panel").querySelectorAll("[data-d]").forEach(b => b.addEventListener("click", () => selectDistrict(b.dataset.d)));
}

function districtPanel(d) {
  const n = total(d), r = risk(n), week = total(d, "d7"), affected = d.upazilas.filter(u => u[range] > 0).length;
  // 8-week trend: 4 earlier weeks + last 4 weeks built from the d30 / d7 sample numbers
  const prior = total(d, "d30") - week;
  const recent = [Math.round(prior * 0.25), Math.round(prior * 0.33), prior - Math.round(prior * 0.25) - Math.round(prior * 0.33), week];
  const weeks = [...d.early, ...recent], max = Math.max(1, ...weeks);
  const advice = {
    high: "Run a ring vaccination camp within 10 km of the worst upazilas and test milk from affected collection points separately.",
    med: "Send para-vets to affected unions this week and step up fly and mosquito control at sheds.",
    low: "Watch closely. Ask collection staff to check herds for skin lumps on every pickup.",
    none: "No cases in this period. Keep routine reporting going.",
  }[r];
  const ups = [...d.upazilas].sort((a, b) => b[range] - a[range]);
  $("panel").innerHTML = `
    <button class="back" id="back">← All districts</button>
    <h3>${d.name}</h3><p class="bn">${d.bn} জেলা</p>
    <span class="status ${r}"><i class="dot ${r}"></i>${RISK_LABEL[r]}</span>
    <div class="mini">
      <div><strong>${n}</strong><span>Cases, ${rangeText()}</span></div>
      <div><strong>${week}</strong><span>New this week</span></div>
      <div><strong>${d.vacc}%</strong><span>Cattle vaccinated</span></div>
      <div><strong>${n ? d.cp : 0}</strong><span>Collection points at risk</span></div>
    </div>
    <h4>Weekly cases, last 8 weeks</h4>
    <div class="trend">${weeks.map((w, i) => `<i style="height:${(w / max) * 100}%" class="${i === 7 ? "last" : ""}" title="${w} cases"></i>`).join("")}</div>
    <div class="trend-x"><span>8 wks ago</span><span>this week</span></div>
    <h4>Upazilas · ${affected} of ${d.upazilas.length} affected</h4>
    <ul class="rows">${ups.map((u, i) => `<li><button data-u="${i}"><i class="dot ${risk(u[range])}"></i><strong>${u.name}</strong><span class="bn">${u.bn}</span></button><span class="n">${u[range]}</span></li>`).join("")}</ul>
    <div class="advice"><strong>Suggested action:</strong> ${advice}</div>`;
  $("back").addEventListener("click", resetMap);
  $("panel").querySelectorAll("[data-u]").forEach(b => b.addEventListener("click", () => {
    const u = ups[+b.dataset.u];
    map.flyTo([u.lat, u.lng], 11, { duration: 0.6 });
    setTimeout(() => u.marker.openPopup(), 650);
  }));
}

function selectDistrict(id) {
  const d = DISTRICTS.find(x => x.id === id);
  selected = d;
  map.removeLayer(distLayer);
  drawUpazilas(d);
  upzLayer.addTo(map);
  const pts = d.upazilas.map(u => [u.lat, u.lng]);
  map.flyToBounds(L.latLngBounds(pts).pad(0.6), { maxZoom: 10, duration: 0.7 });
  $("map-hint").textContent = "Tap a circle to see an upazila";
  districtPanel(d);
  if (window.innerWidth < 900) $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetMap() {
  selected = null;
  map.removeLayer(upzLayer);
  distLayer.addTo(map);
  map.flyToBounds(L.latLngBounds(DISTRICTS.map(d => [d.lat, d.lng])).pad(0.12), { duration: 0.7 });
  $("map-hint").textContent = "Tap a district to see its situation";
  overviewPanel();
}

function rerender() {
  renderKpis();
  if (!map) return;
  drawDistricts();
  if (selected) { drawUpazilas(selected); districtPanel(selected); } else overviewPanel();
}

document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".seg button").forEach(x => x.classList.toggle("on", x === b));
  range = b.dataset.range === "7" ? "d7" : "d30";
  rerender();
}));

function initMap() {
  if (map) {
    setTimeout(() => { map.invalidateSize(); if (pendingFocus) { selectDistrict(pendingFocus); pendingFocus = null; } }, 60);
    return;
  }
  if (typeof L === "undefined") { $("leaflet-map").textContent = "Map could not load."; return; }
  map = L.map("leaflet-map", { scrollWheelZoom: false, minZoom: 6, maxBounds: [[20, 87.5], [27, 93]] });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 13, attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);
  distLayer = L.layerGroup().addTo(map);
  upzLayer = L.layerGroup();
  map.fitBounds(L.latLngBounds(DISTRICTS.map(d => [d.lat, d.lng])).pad(0.12));
  map.on("movestart", () => $("map-hint").classList.add("hide"));
  map.on("moveend", () => setTimeout(() => $("map-hint").classList.remove("hide"), 400));
  rerender();
  setTimeout(() => {
    map.invalidateSize();
    if (pendingFocus) { selectDistrict(pendingFocus); pendingFocus = null; }
  }, 60);
}

syncReporter();
renderKpis();
show();
