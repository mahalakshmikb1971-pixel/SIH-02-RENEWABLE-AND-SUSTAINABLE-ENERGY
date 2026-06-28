/* ============================================================
   EcoAI Energy — script.js
   ============================================================ */

"use strict";

/* ── DOM Ready ── */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initParticles();
  initCounters();
  initWeather();
  initSolarCharts();
  initUsageChart();
  initBillCalculator();
  initCarbonChart();
  initCarbonPledge();
  initContact();
  initScrollReveal();
  initChartToggle();
});

/* ============================================================
   NAVIGATION
   ============================================================ */
function initNav() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const links = navLinks.querySelectorAll("a");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
    updateActiveLink();
  });

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  function updateActiveLink() {
    const sections = document.querySelectorAll("section[id]");
    let current = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute("id");
    });
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
}

/* ============================================================
   PARTICLE CANVAS (Hero)
   ============================================================ */
function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.r = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -Math.random() * 0.6 - 0.2;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.life = 0;
      this.maxLife = Math.random() * 200 + 100;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      if (this.life > this.maxLife || this.y < 0) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha * (1 - this.life / this.maxLife);
      ctx.fillStyle = "#aaff00";
      ctx.shadowBlur = 6;
      ctx.shadowColor = "#aaff00";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function drawConnections() {
    ctx.save();
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          ctx.globalAlpha = (1 - dist / 80) * 0.08;
          ctx.strokeStyle = "#aaff00";
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    drawConnections();
    particles.forEach((p) => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ============================================================
   COUNTERS (Hero stats)
   ============================================================ */
function initCounters() {
  const nums = document.querySelectorAll(".stat-num");
  const observed = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !observed.has(e.target)) {
        observed.add(e.target);
        animateCounter(e.target);
      }
    });
  }, { threshold: 0.5 });

  nums.forEach((n) => observer.observe(n));

  // Also trigger section counters
  const counters = document.querySelectorAll(".counter");
  const obs2 = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !observed.has(e.target)) {
        observed.add(e.target);
        animateCounter(e.target);
      }
    });
  }, { threshold: 0.3 });
  counters.forEach((c) => obs2.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function tick(now) {
    const elapsed = Math.min(now - start, duration);
    const progress = elapsed / duration;
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString("en-IN");
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString("en-IN");
  }
  requestAnimationFrame(tick);
}

/* ============================================================
   WEATHER SIMULATION
   ============================================================ */
const weatherProfiles = {
  chennai:     { baseTemp: 34, humidity: 72, wind: 18, uvBase: 8, rainyDays: [2, 5] },
  coimbatore:  { baseTemp: 28, humidity: 60, wind: 22, uvBase: 7, rainyDays: [3] },
  madurai:     { baseTemp: 36, humidity: 55, wind: 15, uvBase: 9, rainyDays: [] },
  trichy:      { baseTemp: 35, humidity: 58, wind: 14, uvBase: 9, rainyDays: [6] },
  tirunelveli: { baseTemp: 33, humidity: 65, wind: 24, uvBase: 8, rainyDays: [1] },
  vellore:     { baseTemp: 32, humidity: 62, wind: 16, uvBase: 8, rainyDays: [4] },
};

const weatherStates = [
  { icon: "☀️",  desc: "Clear Sky",          solar: 92, wind: 55, conf: 96, verdict: "Excellent solar harvesting. All panels at 100%. Expected output: 4,800 kWh. Wind at 55%." },
  { icon: "🌤️", desc: "Mostly Sunny",        solar: 78, wind: 60, conf: 91, verdict: "Good solar conditions. Minor cloud interference. Wind turbines performing well. Output: 3,900 kWh." },
  { icon: "⛅",  desc: "Partly Cloudy",       solar: 55, wind: 65, conf: 83, verdict: "Moderate solar. Compensating with higher wind generation. AI balancing grid load. Output: 2,800 kWh." },
  { icon: "🌦️", desc: "Intermittent Showers", solar: 25, wind: 80, conf: 74, verdict: "Low solar due to clouds. Wind turbines at 80% — compensating. Battery storage engaging. Output: 1,500 kWh." },
  { icon: "🌧️", desc: "Heavy Rain",           solar: 8,  wind: 90, conf: 88, verdict: "Solar near-zero. Full wind generation active. Battery discharge initiated. Grid assist likely. Output: 900 kWh." },
];

const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function initWeather() {
  document.getElementById("refreshWeather").addEventListener("click", refreshWeatherData);
  document.getElementById("citySelect").addEventListener("change", refreshWeatherData);
  refreshWeatherData();
}

function refreshWeatherData() {
  const city = document.getElementById("citySelect").value;
  const profile = weatherProfiles[city];
  const stateIdx = Math.floor(Math.random() * weatherStates.length);
  const state = weatherStates[stateIdx];

  const temp = profile.baseTemp + Math.floor(Math.random() * 4 - 2);
  const humidity = profile.humidity + Math.floor(Math.random() * 10 - 5);
  const wind = profile.wind + Math.floor(Math.random() * 6 - 3);
  const uv = profile.uvBase + Math.floor(Math.random() * 2 - 1);

  document.getElementById("weatherIcon").textContent = state.icon;
  document.getElementById("weatherTemp").textContent = `${temp}°C`;
  document.getElementById("weatherDesc").textContent = `${state.desc} — ${state.solar >= 70 ? "High" : state.solar >= 40 ? "Moderate" : "Low"} Solar Potential`;
  document.getElementById("wHumidity").textContent = `💧 Humidity: ${humidity}%`;
  document.getElementById("wWind").textContent = `💨 Wind: ${wind} km/h`;
  document.getElementById("wUV").textContent = `☀️ UV Index: ${uv}`;
  document.getElementById("aiText").textContent = state.verdict;

  // Animate meters
  animateMeter("solarMeter", "solarVal", state.solar);
  animateMeter("windMeter", "windVal", state.wind);
  animateMeter("confMeter", "confVal", state.conf);

  // Build forecast
  const grid = document.getElementById("forecastGrid");
  const today = new Date().getDay();
  grid.innerHTML = "";
  for (let i = 0; i < 7; i++) {
    const dayIdx = (today + i) % 7;
    const isRainy = profile.rainyDays.includes(i);
    const icons = isRainy ? ["🌧️", "🌦️"] : ["☀️", "🌤️", "⛅"];
    const icon = icons[Math.floor(Math.random() * icons.length)];
    const t = temp + Math.floor(Math.random() * 4 - 2);
    const d = document.createElement("div");
    d.className = "forecast-day";
    d.innerHTML = `<div class="fd-day">${i === 0 ? "Today" : days[dayIdx]}</div><div class="fd-icon">${icon}</div><div class="fd-temp">${t}°</div>`;
    grid.appendChild(d);
  }
}

function animateMeter(barId, valId, target) {
  const bar = document.getElementById(barId);
  const val = document.getElementById(valId);
  bar.style.width = "0%";
  val.textContent = "0%";
  setTimeout(() => {
    bar.style.width = target + "%";
    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(current + 2, target);
      val.textContent = current + "%";
      if (current >= target) clearInterval(interval);
    }, 20);
  }, 100);
}

/* ============================================================
   SOLAR CHARTS
   ============================================================ */
let solarChart, sourceChart;

const chartData = {
  daily: {
    labels: ["6am","7am","8am","9am","10am","11am","12pm","1pm","2pm","3pm","4pm","5pm","6pm","7pm"],
    actual: [0.1, 0.4, 1.2, 2.8, 4.1, 5.6, 6.2, 6.0, 5.4, 4.2, 2.9, 1.5, 0.5, 0.1],
    predicted: [0.1, 0.5, 1.3, 2.7, 4.0, 5.5, 6.1, 5.9, 5.5, 4.3, 3.0, 1.6, 0.6, 0.1],
  },
  weekly: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    actual: [42, 38, 35, 47, 51, 44, 49],
    predicted: [41, 39, 36, 46, 52, 45, 48],
  },
  monthly: {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    actual: [980, 1050, 1180, 1320, 1280, 1100, 1040, 1090, 1160, 1050, 920, 860],
    predicted: [970, 1060, 1190, 1300, 1290, 1090, 1060, 1080, 1150, 1060, 930, 870],
  },
};

function initSolarCharts() {
  // Solar line chart
  const sctx = document.getElementById("solarChart").getContext("2d");
  solarChart = new Chart(sctx, {
    type: "line",
    data: buildSolarData("daily"),
    options: {
      responsive: true,
      interaction: { mode: "index", intersect: false },
      plugins: { legend: { labels: { color: "#2d5a3e", font: { family: "Inter" } } } },
      scales: {
        x: { ticks: { color: "#8eb89d" }, grid: { color: "rgba(0,0,0,0.05)" } },
        y: { ticks: { color: "#8eb89d" }, grid: { color: "rgba(0,0,0,0.05)" }, beginAtZero: true },
      },
    },
  });

  // Source doughnut
  const pctx = document.getElementById("sourceChart").getContext("2d");
  sourceChart = new Chart(pctx, {
    type: "doughnut",
    data: {
      labels: ["Solar", "Wind", "Hydro", "Grid Backup"],
      datasets: [{
        data: [58, 28, 9, 5],
        backgroundColor: ["#aaff00", "#00d4ff", "#3a86ff", "#ff6b6b"],
        borderWidth: 0,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      cutout: "68%",
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: "#2d5a3e", font: { family: "Inter", size: 11 }, padding: 12 },
        },
      },
    },
  });
}

function buildSolarData(period) {
  const d = chartData[period];
  return {
    labels: d.labels,
    datasets: [
      {
        label: "Actual Output (kWh)",
        data: d.actual,
        borderColor: "#7dcc00",
        backgroundColor: "rgba(170,255,0,0.08)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#7dcc00",
        borderWidth: 2,
      },
      {
        label: "AI Predicted (kWh)",
        data: d.predicted,
        borderColor: "#00d4ff",
        backgroundColor: "rgba(0,212,255,0.05)",
        fill: false,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#00d4ff",
        borderWidth: 2,
        borderDash: [6, 3],
      },
    ],
  };
}

function initChartToggle() {
  const btns = document.querySelectorAll(".chart-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const period = btn.dataset.period;
      solarChart.data = buildSolarData(period);
      solarChart.update("active");

      const predictions = { daily: "4,320 kWh", weekly: "308 kWh avg", monthly: "1,086 kWh avg" };
      document.getElementById("todayPred").textContent = predictions[period];
    });
  });
}

/* ============================================================
   USAGE CHART (Recommendations)
   ============================================================ */
function initUsageChart() {
  const ctx = document.getElementById("usageChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["AC & Cooling", "Lighting", "Water Heater", "Refrigerator", "Washing Machine", "TV & Electronics", "Others"],
      datasets: [{
        label: "Monthly Usage (kWh)",
        data: [180, 45, 60, 75, 38, 30, 22],
        backgroundColor: [
          "rgba(255,80,60,0.7)", "rgba(170,255,0,0.7)", "rgba(0,212,255,0.7)",
          "rgba(255,149,0,0.7)", "rgba(120,80,255,0.7)", "rgba(60,200,120,0.7)", "rgba(180,180,180,0.5)"
        ],
        borderWidth: 0,
        borderRadius: 6,
      }],
    },
    options: {
      responsive: true,
      indexAxis: "y",
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          ticks: { color: "#8eb89d" },
          grid: { color: "rgba(255,255,255,0.06)" },
          beginAtZero: true,
        },
        y: { ticks: { color: "#aaff00", font: { size: 11 } }, grid: { display: false } },
      },
    },
  });
}

/* ============================================================
   BILL CALCULATOR
   ============================================================ */
function initBillCalculator() {
  document.getElementById("calcBtn").addEventListener("click", calculateBill);
  document.getElementById("unitsInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") calculateBill();
  });
}

function calculateBill() {
  const units = parseFloat(document.getElementById("unitsInput").value);
  const type = document.getElementById("consumerType").value;
  const prevUnits = document.getElementById("prevUnits").value || "N/A";
  const meterNum = document.getElementById("meterNum").value || "—";

  if (isNaN(units) || units < 0) {
    showBillError("Please enter a valid number of units.");
    return;
  }

  let energyCharge = 0;
  let breakdown = [];

  if (type === "domestic") {
    if (units <= 100) {
      energyCharge = 0;
      breakdown = [{ range: "0–100 units (Free)", units: units, rate: "₹0.00", charge: "₹0.00", isFree: true }];
    } else if (units <= 200) {
      const slab2 = units - 100;
      energyCharge = slab2 * 1.5;
      breakdown = [
        { range: "0–100 units (Free)", units: 100, rate: "₹0.00", charge: "₹0.00", isFree: true },
        { range: "101–200 units", units: slab2, rate: "₹1.50", charge: `₹${(slab2 * 1.5).toFixed(2)}` },
      ];
    } else if (units <= 500) {
      const slab2 = 100;
      const slab3 = units - 200;
      energyCharge = slab2 * 1.5 + slab3 * 3.0;
      breakdown = [
        { range: "0–100 units (Free)", units: 100, rate: "₹0.00", charge: "₹0.00", isFree: true },
        { range: "101–200 units", units: 100, rate: "₹1.50", charge: "₹150.00" },
        { range: "201–500 units", units: slab3, rate: "₹3.00", charge: `₹${(slab3 * 3).toFixed(2)}` },
      ];
    } else if (units <= 1000) {
      const slab3 = 300;
      const slab4 = units - 500;
      energyCharge = 150 + slab3 * 3 + slab4 * 5;
      breakdown = [
        { range: "0–100 units (Free)", units: 100, rate: "₹0.00", charge: "₹0.00", isFree: true },
        { range: "101–200 units", units: 100, rate: "₹1.50", charge: "₹150.00" },
        { range: "201–500 units", units: 300, rate: "₹3.00", charge: "₹900.00" },
        { range: "501–1000 units", units: slab4, rate: "₹5.00", charge: `₹${(slab4 * 5).toFixed(2)}` },
      ];
    } else {
      const slab5 = units - 1000;
      energyCharge = 150 + 900 + 2500 + slab5 * 7;
      breakdown = [
        { range: "0–100 units (Free)", units: 100, rate: "₹0.00", charge: "₹0.00", isFree: true },
        { range: "101–200 units", units: 100, rate: "₹1.50", charge: "₹150.00" },
        { range: "201–500 units", units: 300, rate: "₹3.00", charge: "₹900.00" },
        { range: "501–1000 units", units: 500, rate: "₹5.00", charge: "₹2,500.00" },
        { range: "Above 1000 units", units: slab5, rate: "₹7.00", charge: `₹${(slab5 * 7).toFixed(2)}` },
      ];
    }
  } else {
    // Commercial flat slabs
    if (units <= 200) { energyCharge = units * 4.5; }
    else if (units <= 500) { energyCharge = 200 * 4.5 + (units - 200) * 5.5; }
    else { energyCharge = 200 * 4.5 + 300 * 5.5 + (units - 500) * 7.5; }
    breakdown = [{ range: "Commercial rate applied", units: units, rate: "Variable", charge: `₹${energyCharge.toFixed(2)}` }];
  }

  const fixedCharge = type === "domestic" ? (units > 500 ? 100 : 50) : 150;
  const dutyRate = 0.16;
  const duty = energyCharge * dutyRate;
  const meterRent = 20;
  const total = energyCharge + fixedCharge + duty + meterRent;

  const container = document.getElementById("calcResult");
  container.innerHTML = `
    <div class="bill-result">
      <div class="bill-header">
        <h3>🧾 TANGEDCO Bill Statement</h3>
        <p>Meter: ${meterNum} &nbsp;|&nbsp; Prev: ${prevUnits} units &nbsp;|&nbsp; Type: ${type === "domestic" ? "Domestic (LT-1)" : "Commercial (LT-2)"}</p>
      </div>
      <div class="bill-rows">
        ${breakdown.map(b => `
          <div class="bill-row ${b.isFree ? "free-row" : ""}">
            <span class="bill-label">${b.range} (${b.units} units × ${b.rate})</span>
            <span class="bill-value ${b.isFree ? "accent-val" : ""}">${b.charge}</span>
          </div>
        `).join("")}
        <div class="bill-row">
          <span class="bill-label">Energy Charge Subtotal</span>
          <span class="bill-value">₹${energyCharge.toFixed(2)}</span>
        </div>
        <div class="bill-row">
          <span class="bill-label">Fixed Charge</span>
          <span class="bill-value">₹${fixedCharge.toFixed(2)}</span>
        </div>
        <div class="bill-row">
          <span class="bill-label">Electricity Duty (16%)</span>
          <span class="bill-value">₹${duty.toFixed(2)}</span>
        </div>
        <div class="bill-row">
          <span class="bill-label">Meter Rent</span>
          <span class="bill-value">₹${meterRent.toFixed(2)}</span>
        </div>
        <div class="bill-row total-row">
          <span>Total Amount Payable</span>
          <span class="bill-value total-val">₹${total.toFixed(2)}</span>
        </div>
        <div class="bill-row" style="background:#f0faf4;">
          <span class="bill-label" style="color:#22aa55;">💡 AI Tip: Could save ~${Math.round(total * 0.22)} with solar + smart scheduling</span>
          <span class="bill-value" style="color:#22aa55;">Save ₹${Math.round(total * 0.22)}</span>
        </div>
      </div>
    </div>
  `;
}

function showBillError(msg) {
  document.getElementById("calcResult").innerHTML = `
    <div class="result-placeholder">
      <div class="result-icon">⚠️</div>
      <p style="color:#ff5040;">${msg}</p>
    </div>
  `;
}

/* ============================================================
   CARBON CHART
   ============================================================ */
function initCarbonChart() {
  const ctx = document.getElementById("carbonChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Coal Power", "Gas Power", "Solar+AI", "Wind+AI", "Hydro", "AI Optimised Mix"],
      datasets: [
        {
          label: "CO₂ Emissions (tonnes/year)",
          data: [92, 48, 5, 3, 4, 8],
          backgroundColor: [
            "rgba(255,80,60,0.75)", "rgba(255,149,0,0.75)",
            "rgba(170,255,0,0.75)", "rgba(0,212,255,0.75)",
            "rgba(60,130,255,0.75)", "rgba(100,230,120,0.75)"
          ],
          borderWidth: 0,
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "#8eb89d" } },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${ctx.raw} tonnes CO₂/year`,
          },
        },
      },
      scales: {
        x: { ticks: { color: "#8eb89d", font: { size: 10 } }, grid: { color: "rgba(255,255,255,0.06)" } },
        y: { ticks: { color: "#8eb89d" }, grid: { color: "rgba(255,255,255,0.06)" }, beginAtZero: true },
      },
    },
  });
}

/* ============================================================
   CARBON PLEDGE
   ============================================================ */
function initCarbonPledge() {
  document.getElementById("pledgeBtn").addEventListener("click", () => {
    const kwh = parseFloat(document.getElementById("pledgeKwh").value);
    const result = document.getElementById("pledgeResult");
    if (isNaN(kwh) || kwh <= 0) {
      result.textContent = "Please enter a valid kWh value.";
      result.style.color = "#ff5040";
      return;
    }
    const co2PerKwh = 0.82; // kg CO₂ per kWh (Indian grid)
    const renewableFactor = 0.05;
    const dailyCO2Grid = kwh * co2PerKwh;
    const dailyCO2Renew = kwh * renewableFactor;
    const dailySaving = dailyCO2Grid - dailyCO2Renew;
    const yearlySaving = (dailySaving * 365 / 1000).toFixed(2);
    const trees = Math.round(yearlySaving * 45);
    result.style.color = "#aaff00";
    result.innerHTML = `
      🌿 Switching ${kwh} kWh/day to AI-managed renewables saves:<br>
      <strong>${yearlySaving} tonnes CO₂/year</strong> ≈ planting ${trees} trees 🌳
    `;
  });
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContact() {
  document.getElementById("sendBtn").addEventListener("click", () => {
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const msg = document.getElementById("contactMsg").value.trim();
    const feedback = document.getElementById("contactFeedback");

    if (!name || !email || !msg) {
      feedback.textContent = "Please fill in all required fields.";
      feedback.className = "contact-feedback error";
      return;
    }
    if (!isValidEmail(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "contact-feedback error";
      return;
    }

    // Simulate send
    const btn = document.getElementById("sendBtn");
    btn.textContent = "Sending…";
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = "Send Message";
      btn.disabled = false;
      feedback.textContent = `✅ Thank you, ${name}! Your message has been received. We'll reply to ${email} shortly.`;
      feedback.className = "contact-feedback success";
      document.getElementById("contactName").value = "";
      document.getElementById("contactEmail").value = "";
      document.getElementById("contactSubject").value = "";
      document.getElementById("contactMsg").value = "";
      setTimeout(() => { feedback.textContent = ""; }, 6000);
    }, 1200);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initScrollReveal() {
  const cards = document.querySelectorAll(".card[data-delay]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.dataset.delay, 10) || 0;
        setTimeout(() => e.target.classList.add("visible"), delay);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  cards.forEach((c) => observer.observe(c));

  // Tip item interactivity
  const tips = document.querySelectorAll(".tip-item");
  tips.forEach((tip) => {
    tip.addEventListener("click", () => {
      tips.forEach((t) => t.classList.remove("active"));
      tip.classList.add("active");
    });
  });
}
