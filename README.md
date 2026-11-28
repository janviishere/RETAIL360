<div align="center">

<img src="https://img.shields.io/badge/Retail360-Operations%20Intelligence-2563eb?style=for-the-badge&logoColor=white" alt="Retail360"/>

# 📊 Retail360
### Operations & Merchandising Intelligence Platform

**Enterprise-grade omnichannel retail analytics with dynamic fiscal filtering, customer lifecycle modeling, and a 25-query SQL analytical workbench — all running client-side with zero dependencies.**

<br/>

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-GitHub%20Pages-2563eb?style=for-the-badge)](https://janviishere.github.io/RETAIL360/)
[![GitHub Repo](https://img.shields.io/badge/📂%20Repository-janviishere%2FRETAIL360-0f172a?style=for-the-badge&logo=github)](https://github.com/janviishere/RETAIL360)
[![License](https://img.shields.io/badge/License-MIT-059669?style=for-the-badge)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero%20Server-4f46e5?style=for-the-badge)](#-technical-architecture)

<br/>

**[Explore Live Demo »](https://janviishere.github.io/RETAIL360/)** &nbsp;|&nbsp; **[SQL Workbench »](#-sql-analytical-workbench--25-queries)** &nbsp;|&nbsp; **[Report Issue »](https://github.com/janviishere/RETAIL360/issues)**

</div>

---

## 🌟 Executive Summary

**Retail360** is a full-featured, client-side Business Intelligence system designed for corporate merchandising, supply chain operations, and retail analytics. Built entirely in **Vanilla JavaScript**, it models **9,994 retail transactions across 4 fiscal years (FY2020–FY2023)** and transforms raw transactional data into strategic insights.

> **What makes Retail360 different?**
> Unlike static dashboards, Retail360 combines **live fiscal scope filtering** (cross-filters all KPIs, charts, and tables in real time), **Pareto 80/20 ABC inventory classification**, **behavioral RFM customer lifetime value modeling**, **predictive demand forecasting with confidence intervals**, and an embedded **25-query SQL analytical workbench** — all with zero backend infrastructure.

---

## 🖥️ Platform Modules Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                           RETAIL360                              │
├─────────────────┬───────────────────────┬────────────────────────┤
│   OPERATIONS    │      PERFORMANCE      │    STRATEGIC INTEL     │
│                 │                       │                        │
│  • Executive    │  • Revenue & Margins  │  • Customer RFM Model  │
│    Overview     │  • Merchandise ABC    │  • Demand Forecasting  │
│  • Live Fiscal  │  • Territory Maps     │    (ML + CI Bounds)    │
│    Selector     │  • Shipping Analysis  │  • SQL Workbench       │
│  • Sidebar KPIs │  • Quarterly Cadence  │    (25 Pro Queries)    │
└─────────────────┴───────────────────────┴────────────────────────┘
```

---

## ✨ Feature Highlights

### 📅 Dynamic Fiscal Scope Filtering
Switch between **All (4Y)**, **FY2023**, **FY2022**, **FY2021**, and **FY2020** — every KPI card, chart, table, and analytical model updates instantly. No page reload. No server call.

### 📈 Executive Overview Dashboard
- **6 Live KPI Cards**: Gross Revenue, Net Profit, Total Orders, Active Accounts, Avg Order Value, Profit Margin — all scoped to the selected fiscal period.
- **48-Month Revenue Trend**: Monthly revenue vs. profit area chart across the full dataset.
- **YoY Annual Trajectory**: Highlighted bar chart with the selected year emphasized.
- **Sidebar Quick Stats**: Always-visible mini-metric card in the sidebar showing scope-scoped revenue, orders, profit, and margin.

### 📦 Merchandise & Pareto ABC Analysis
- **Pareto 80/20 Principle**: Classifies 17 sub-categories into Class A / B / C by cumulative revenue contribution.
- **Dynamic ABC Table with Live Search**: Filter sub-categories in real time by name or classification tier.
- **Margin Drag Diagnostics**: Identifies discount-induced loss leaders in the product portfolio.

### 🗺️ Territory Performance Benchmarks
- **Regional KPI Cards**: Live revenue, profit margin, and revenue share per region.
- **State-Level Table with Search**: Filter across all 20 operating states instantly.
- **Regional Revenue vs. Profit Charts**: Side-by-side comparative bar charts.

### 👥 Customer Segmentation (RFM Matrix)
- **RFM Scoring Engine**: Segments 793 enterprise accounts across Recency, Frequency, and Monetary dimensions.
- **6 Behavioral Segments**: Champions, Loyal Customers, Potential Loyalists, New Customers, At Risk, Lost.
- **Searchable Customer Matrix**: Live search across customer names and RFM segments.

### 🔮 Predictive Demand Forecasting
- **Time-Series Decomposition**: Baseline secular trend + trigonometric quarterly seasonality.
- **6-Month Forward Projections**: Upper/lower 95% confidence interval bands.
- **Model Accuracy**: R² = 0.87 with ±12% confidence.

### 🗄️ SQL Analytical Workbench (25 Queries)
- **25 Enterprise SQL Queries**: Window functions, CTEs, self-joins, and dimensional star-schema rollups.
- **Syntax Highlighted Editor**: SQL keyword, function, alias, and string highlighting.
- **One-Click Run**: Executes against the in-memory dataset engine with animated feedback.
- **Copy SQL** and **Export CSV** for each query result.

---

## 🗄️ SQL Workbench — 25 Queries

| # | Query Name | Type | Techniques |
|:---:|:---|:---|:---|
| 01 | Total Sales & Profit by Year | Aggregation | `YEAR()`, `SUM()`, `ROUND()`, `GROUP BY` |
| 02 | Running Total (YTD Sales) | Window | `SUM() OVER (PARTITION BY … ROWS BETWEEN)` |
| 03 | Customer RFM Segmentation | Multi-CTE | `DATEDIFF()`, `CASE WHEN`, scoring logic |
| 04 | Pareto 80/20 ABC Analysis | Window/Pareto | Cumulative `SUM() OVER (ORDER BY total DESC)` |
| 05 | Month-over-Month Growth | Window | `LAG() OVER (ORDER BY month)` |
| 06 | Customer Retention Cohort | Advanced CTE | `TIMESTAMPDIFF()`, `MIN()`, Self-Join |
| 07 | Top 10 Profitable Products | Ranking | `DENSE_RANK() OVER (ORDER BY profit DESC)` |
| 08 | Deep Discount Profit Impact | Conditional | Price sensitivity bucketing, margin defense |
| 09 | AOV by Customer Segment | Aggregation | `COUNT(DISTINCT order_id)`, `AVG(quantity)` |
| 10 | YoY Growth by Category | Window | `LAG() OVER (PARTITION BY category)` |
| 11 | Fulfillment Latency by Ship Mode | Date Calc | `AVG(DATEDIFF(ship_date, order_date))` |
| 12 | Repeat Purchase Rate | CTE/Distribution | Frequency tiers, loyalty distribution |
| 13 | Regional Sales & Margin Share | Window Ratio | `SUM()/SUM() OVER () * 100` |
| 14 | Customer Churn Risk (>180d) | CTE/Inactivity | Inactivity filtering, churn tiers |
| 15 | Cross-Category Basket Affinity | Self-Join | Market basket co-purchase matrix |
| 16 | 3-Month Rolling Average Revenue | Moving Window | `AVG() OVER (ROWS BETWEEN 2 PRECEDING)` |
| 17 | State vs Regional Benchmark | Subquery/Window | Benchmark variance calculation |
| 18 | Customer CLV Deciles | NTILE | `NTILE(10) OVER (ORDER BY sales DESC)` |
| 19 | Discount Elasticity on Demand | Aggregation | Price elasticity and unit volume correlation |
| 20 | Top Customer Per Region | Partition Window | `ROW_NUMBER() OVER (PARTITION BY region)` |
| 21 | Quarterly Seasonality PIVOT | Aggregation | `SUM(CASE WHEN quarter = X)` |
| 22 | Cross-Category Multi-Buyers | Having Filter | `HAVING COUNT(DISTINCT category) = 3` |
| 23 | High-Value Low-Margin Products | Diagnostic | Margin drag and revenue ratio analysis |
| 24 | Ship Mode Contribution by Segment | Multi-Group | Multi-dimensional volume analysis |
| 25 | Star-Schema Master Rollup | Dimensional | Fact/Dimension joins (`fact_orders`) |

---

## 🛠️ Technical Architecture

| Layer | Technology | Details |
|:---|:---|:---|
| **Frontend** | Vanilla JavaScript ES6+ | Modular IIFE architecture, state-driven SPA router |
| **Styling** | Modern CSS3 | Custom light design system, CSS variables, Flexbox/Grid |
| **Typography** | Inter + JetBrains Mono | Corporate hierarchy, monospace for SQL and metrics |
| **Icons** | Inline SVG | 100% vector, zero external icon font dependencies |
| **Charts** | Chart.js 4.4 | Responsive HTML5 canvas, custom tooltips and gradients |
| **Data Engine** | Pure JavaScript | In-memory seeded PRNG engine — 9,994 reproducible facts |
| **Filtering** | Client-Side State | Fiscal scope cross-filters all analytics in O(n) time |

### Data Model

```
9,994 Order Facts
├── 793 Unique Customer Accounts (Consumer / Corporate / Home Office)
├── 4 Regions (East, West, South, Central)
├── 20 US States
├── 3 Categories (Technology, Furniture, Office Supplies)
├── 17 Sub-Categories (Phones, Chairs, Storage, Copiers, Machines …)
├── 4 Ship Modes (Standard Class, Second Class, First Class, Same Day)
└── FY2020 (2,194) · FY2021 (2,400) · FY2022 (2,600) · FY2023 (2,800)
```

---

## 🚀 Quick Start

### Option 1 — Open Directly (Instant)

```powershell
# Windows
Start-Process "C:\Projects\Retail360\index.html"
```

### Option 2 — Local HTTP Server

```bash
# Using Python
python -m http.server 3000

# Using Node.js
npx serve .
```

Then visit `http://localhost:3000`

---

## 🌐 Deploy to GitHub Pages

### Automated (Recommended)

This repository includes a pre-configured GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that **auto-deploys on every push to `main`**.

**Steps to deploy:**
1. Create the repository on GitHub: [`github.com/new`](https://github.com/new) → name it `RETAIL360`
2. Enable GitHub Pages in **Settings → Pages → Source: GitHub Actions**
3. Run the included one-click script:

```cmd
push_to_github.bat
```

4. Your site will be live at:

```
https://janviishere.github.io/RETAIL360/
```

### Manual Deploy

```bash
git remote add origin https://github.com/janviishere/RETAIL360.git
git branch -M main
git push -u origin main
```

---

## 📁 Project Structure

```
RETAIL360/
│
├── index.html                  # App shell, sidebar nav, header, fiscal selector
├── index.css                   # Light design system (CSS variables, components, responsive)
├── app.js                      # Main SPA — routing, page renderers, chart builders
│
├── data/
│   └── dataset.js              # Seeded PRNG data engine — 9,994 reproducible facts
│
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions → automatic GitHub Pages deployment
│
├── push_to_github.bat          # One-click push + deploy script (Windows)
├── LICENSE                     # MIT License
└── README.md                   # This file
```

---

## 🎨 Design System

The platform uses a **corporate light design system** built entirely in CSS custom properties:

```css
--brand-blue:    #2563eb   /* Primary interactive color */
--accent-emerald:#059669   /* Profit / positive indicators */
--accent-amber:  #d97706   /* Warnings / moderate signals */
--accent-rose:   #e11d48   /* Loss / negative indicators */
--text-primary:  #0f172a   /* Slate-900 — headings */
--text-muted:    #64748b   /* Slate-500 — subtext */
--bg-app:        #f8fafc   /* Subtle off-white background */
--bg-surface:    #ffffff   /* Cards and panels */
```

---

## 📸 Analytical Modules at a Glance

```
┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│   Executive Overview │  │  Merchandise & ABC   │  │  Customer RFM Model  │
│                      │  │                      │  │                      │
│  Revenue   $8.56M    │  │  Class A — 4 items   │  │  Champions    — 142  │
│  Profit    $1.24M    │  │  Class B — 7 items   │  │  Loyal        —  89  │
│  Orders    9,994     │  │  Class C — 6 items   │  │  At Risk      —  67  │
│  Margin    14.5%     │  │  Top: Phones 22.1%   │  │  Lost         —  31  │
└──────────────────────┘  └──────────────────────┘  └──────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│  Territory Benchmarks│  │  Demand Forecasting  │  │  SQL Workbench       │
│                      │  │                      │  │                      │
│  East   $2.47M  29%  │  │  M+1  $238K          │  │  25 pro queries      │
│  West   $2.31M  27%  │  │  6-Mo $1.38M         │  │  Window functions    │
│  Central$2.01M  23%  │  │  R²   87.4%          │  │  CTEs, self-joins    │
│  South  $1.77M  21%  │  │  CI   ±12%           │  │  Copy SQL / CSV      │
└──────────────────────┘  └──────────────────────┘  └──────────────────────┘
```

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feat/your-feature-name`
5. Open a Pull Request

---

## 👩‍💻 Author

**Janvi Gupta**

- 🐙 GitHub: [@janviishere](https://github.com/janviishere)
- 📧 Email: [janvigupta7000@gmail.com](mailto:janvigupta7000@gmail.com)
- 🌐 Portfolio: [janviishere.github.io](https://janviishere.github.io)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

Free for educational and commercial use. Attribution appreciated! 🙏

---

<div align="center">

**Built with ❤️ using Vanilla JavaScript · Chart.js · Pure CSS**

⭐ Star this repo if you found it useful!

</div>
