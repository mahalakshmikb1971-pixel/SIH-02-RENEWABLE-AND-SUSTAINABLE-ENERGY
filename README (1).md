# AI-Based Renewable & Sustainable Energy Management System

> A fully client-side, GitHub Pages–compatible web application simulating an AI-driven renewable energy management platform for Tamil Nadu, India.

![Green Energy Banner](https://img.shields.io/badge/Energy-AI%20Powered-aaff00?style=for-the-badge&labelColor=0a3d2e)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)

---

## 🌱 Project Overview

This project demonstrates how Artificial Intelligence can be applied to optimise the management of renewable energy sources — solar, wind, and hydro — for improved efficiency, reduced carbon emissions, and lower electricity bills. It was built as a college academic project for the EEE / CSE department.

**Live Demo:** [https://your-username.github.io/energy-ai](https://your-username.github.io/energy-ai)

---

## ✨ Features

| Section | Description |
|---|---|
| 🏠 Hero | Animated particle network, live-counting statistics |
| 🌿 About | Cards explaining solar, wind, hydro, AI, storage, thermal |
| 🌤️ AI Weather Detection | City-based weather simulation with 7-day AI forecast & energy meters |
| ☀️ AI Solar Prediction | Chart.js line graph (daily/weekly/monthly), energy source doughnut |
| 💡 Smart Recommendations | Horizontal bar chart, clickable AI energy-saving tips |
| 🧾 Bill Calculator | TANGEDCO slab-based calculator (domestic & commercial), PDF-ready output |
| ♻️ Carbon Reduction | CO₂ bar chart, counters, personal carbon footprint pledge tool |
| 📬 Contact | Validated contact form with simulated submission |

---

## 🚀 Getting Started

### Option 1 — Open locally
```bash
# No build step needed. Just open in your browser:
open index.html
# or double-click index.html in File Explorer
```

### Option 2 — Deploy to GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit: EcoAI Energy project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/energy-ai.git
git push -u origin main
```
Then go to **Settings → Pages → Source: Deploy from branch → main → / (root)** and click Save.

Your site will be live at: `https://YOUR_USERNAME.github.io/energy-ai/`

---

## 🗂️ File Structure

```
energy-ai/
├── index.html       # Main HTML (all sections)
├── style.css        # Theme, layout, responsive styles
├── script.js        # All interactivity, charts, simulations
├── README.md        # This file
└── LICENSE          # MIT License
```

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure, accessibility
- **CSS3** — custom properties, CSS Grid, Flexbox, animations
- **Vanilla JavaScript** — no frameworks, no build tools
- **[Chart.js 4.4](https://www.chartjs.org/)** — solar, usage, and carbon charts (loaded from CDN)
- **[Google Fonts](https://fonts.google.com/)** — Space Grotesk + Inter
- **GitHub Pages** — static hosting

---

## 📊 Bill Calculator Logic (TANGEDCO Domestic LT-1)

| Slab | Rate |
|---|---|
| 0 – 100 units | **Free** |
| 101 – 200 units | ₹1.50 / unit |
| 201 – 500 units | ₹3.00 / unit |
| 501 – 1000 units | ₹5.00 / unit |
| Above 1000 units | ₹7.00 / unit |

Additional charges: Fixed charge + 16% Electricity Duty + Meter Rent.  
*Rates based on TANGEDCO 2024 tariff order.*

---

## 🌍 Carbon Emission Calculation

The carbon pledge tool uses the Indian grid emission factor of **0.82 kg CO₂/kWh** (CEA 2023) vs the AI-managed renewable factor of **0.05 kg CO₂/kWh** to compute yearly savings and tree equivalents.

---

## 📐 Customisation

1. **Update college name** — Edit `index.html`, search for `Anna University / Your College Name`.
2. **Update GitHub link** — Edit the contact section in `index.html`.
3. **Adjust TANGEDCO slabs** — Edit the `calculateBill()` function in `script.js`.
4. **Change colours** — Edit CSS custom properties in `:root {}` inside `style.css`.

---

## 🤝 Contributing

Pull requests are welcome for improvements to the simulation accuracy, additional chart types, or UI enhancements.

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

*Built with ♻️ and ☀️ for a sustainable Tamil Nadu.*
