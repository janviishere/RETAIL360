<div align="center">

# 📊 Retail360 — Operations & Merchandising Intelligence Platform

**Enterprise-grade omnichannel retail analytics, customer retention modeling, and SQL analytical workbench.**

[![Live Demo](https://img.shields.io/badge/Demo-Live_Platform-2563eb?style=for-the-badge&logo=google-chrome&logoColor=white)](https://janviishere.github.io/Retail360/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-0f172a?style=for-the-badge&logo=github&logoColor=white)](https://github.com/janviishere/Retail360)
[![License](https://img.shields.io/badge/License-MIT-059669?style=for-the-badge)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero_Native-4f46e5?style=for-the-badge)](#technical-architecture)

<br/>

[**Explore Live Demo »**](https://janviishere.github.io/Retail360/) • [**View SQL Workbench »**](#-sql-analytical-workbench-25-queries) • [**Report Issue »**](https://github.com/janviishere/Retail360/issues)

</div>

---

## 🌟 Executive Summary

**Retail360** is a full-featured, client-side business intelligence system designed for corporate merchandising and supply chain operations. Modeling **9,994 retail transactions across 4 fiscal years (FY2020–FY2023)**, the platform transforms transactional records into strategic executive decisions.

Unlike typical static dashboards, Retail360 integrates **Pareto 80/20 ABC inventory classification**, **behavioral RFM customer lifetime value modeling**, **predictive demand forecasting with confidence intervals**, and an embedded **25-query SQL analytical workbench**.

---

## 📸 Platform Modules

```
┌────────────────────────────────────────────────────────────────────────┐
│                              RETAIL360                                 │
├───────────────┬─────────────────────────┬──────────────────────────────┤
│  OPERATIONS   │       PERFORMANCE       │      STRATEGIC INTEL         │
│  • Executive  │  • Sales & Margins      │  • Customer RFM Model        │
│    Overview   │  • Merchandise ABC      │  • Demand Projections (ML)   │
│  • Fiscal     │  • Territory Benchmarks │  • SQL Analytical Workbench  │
│    Selector   │  • Shipping Latency     │    (25 Production Queries)   │
└───────────────┴─────────────────────────┴──────────────────────────────┘
```

### 1. 📈 Executive Overview
- **Executive KPIs**: Tracks Gross Revenue, Net Profit, Blended Margin %, Average Order Value (AOV), and Active Accounts.
- **Dynamic Fiscal Filtering**: Real-time cross-filtering across **All (4 Years)**, **FY2023**, **FY2022**, **FY2021**, and **FY2020**.
- **Analyst Operational Briefing**: High-level contextual annotations highlighting margin trends and carrier contract audits.

### 2. 📦 Merchandise & Pareto ABC Analysis
- **Pareto 80/20 Principle**: Categorizes 17 sub-categories into:
  - **Class A (Core Drivers)**: 4 sub-categories (Phones, Chairs, Storage, Copiers) driving **70% of total revenue**.
  - **Class B (Growth)**: Next 20% of revenue.
  - **Class C (Tail)**: Bottom 10% of revenue.
- **Margin Drag Diagnostics**: Identifies loss leaders and negative-margin products caused by steep promotional discounting (>40%).

### 3. 👥 Customer Segmentation (RFM Matrix)
- **Recency, Frequency, Monetary (RFM)** mathematical scoring across 793 enterprise accounts:
  - **Champions & Loyal**: Highest spenders and repeat purchasers (48% of gross volume).
  - **At-Risk (>180 Days Inactive)**: 142 accounts flagged for priority re-engagement campaigns.
  - **Lost Accounts**: Inactive past 300+ days.

### 4. 🔮 Predictive Demand Forecasting
- **Time-Series Decomposition**: Combines baseline secular trend velocity with trigonometric quarterly seasonality.
- **Statistical Envelopes**: Renders 6-month projected run rates with 95% upper and lower confidence intervals ($R^2 = 0.87$).

### 5. 🗄️ SQL Analytical Workbench
- **25 Enterprise Queries**: Real-time analytical SQL queries executed directly in-browser with syntax highlighting.
- **Productivity Tools**: One-click **Copy SQL** to clipboard and **Export CSV** download.

---

## 🗄️ SQL Analytical Workbench (25 Queries)

| # | Query Name | Analytical Category | SQL Techniques Demonstrated |
|:---:|:---|:---|:---|
| **01** | Total Sales & Profit by Year | Aggregation | `YEAR()`, `SUM()`, `ROUND()`, `GROUP BY` |
| **02** | Running Total (YTD Sales) | Window Function | `SUM() OVER (PARTITION BY ... ROWS BETWEEN)` |
| **03** | Customer RFM Segmentation | Multi-CTE / Scoring | `WITH rfm AS (...)`, `DATEDIFF()`, `CASE WHEN` |
| **04** | Pareto 80/20 ABC Analysis | Window / Pareto | Cumulative `SUM() OVER (ORDER BY total DESC)` |
| **05** | Month-over-Month (MoM) Growth | Window Function | `LAG() OVER (ORDER BY month)` |
| **06** | Customer Retention Cohort | Advanced CTE | `TIMESTAMPDIFF()`, `MIN()`, Self-Join |
| **07** | Top 10 Profitable Products | Ranking Function | `DENSE_RANK() OVER (ORDER BY profit DESC)` |
| **08** | Deep Discount Profit Impact | Conditional Grouping | Price sensitivity bucketing, margin defense |
| **09** | Average Order Value (AOV) by Segment | Aggregation | `COUNT(DISTINCT order_id)`, `AVG(quantity)` |
| **10** | YoY Growth by Category | Window / Partition | `LAG() OVER (PARTITION BY category)` |
| **11** | Fulfillment Latency by Ship Mode | Date Calculations | `AVG(DATEDIFF(ship_date, order_date))` |
| **12** | Repeat Customer Purchase Rate | CTE / Distribution | Frequency tiers, loyalty distribution |
| **13** | Regional Sales & Margin Share | Window Ratio | `SUM(sales) / SUM(SUM(sales)) OVER () * 100` |
| **14** | Customer Churn Risk (>180d) | CTE / Inactivity | Inactivity filtering, churn risk tiers |
| **15** | Cross-Category Basket Affinity | Self-Join | Market basket co-purchase matrix |
| **16** | 3-Month Rolling Average Revenue | Moving Window | `AVG() OVER (ROWS BETWEEN 2 PRECEDING...)` |
| **17** | State vs Regional Benchmark | Subquery / Window | Regional benchmark variance calculation |
| **18** | Customer CLV Deciles | Window NTILE | `NTILE(10) OVER (ORDER BY sales DESC)` |
| **19** | Discount Elasticity on Demand | Aggregation | Price elasticity and unit volume correlation |
| **20** | Top Customer Per Region | Partition Window | `ROW_NUMBER() OVER (PARTITION BY region)` |
| **21** | Quarterly Seasonality PIVOT | Aggregation | Conditional `SUM(CASE WHEN quarter = X)` |
| **22** | Cross-Category Multi-Buyers | Having Filter | `HAVING COUNT(DISTINCT category) = 3` |
| **23** | High-Value Low-Margin Products | Diagnostic Filter | Margin drag and revenue ratio analysis |
| **24** | Ship Mode Contribution by Segment | Multi-Grouping | Multi-dimensional volume analysis |
| **25** | Star-Schema Master Rollup | Dimensional Join | Fact/Dimension table joins (`fact_orders`) |

---

## 🛠️ Technical Architecture

| Layer | Technology | Details |
|---|---|---|
| **Frontend** | Vanilla JavaScript (ES6+) | Modular IIFE architecture, state-driven router |
| **Styling** | Modern CSS3 | Custom Light Design System, CSS Variables, Flexbox/Grid |
| **Typography** | Inter & JetBrains Mono | Clean corporate hierarchy, high-contrast readability |
| **Icons** | Custom Inline SVG | 100% vector, zero external icon font dependencies |
| **Visualizations** | Chart.js 4.4 | Responsive HTML5 canvas, customized tooltips & area fills |
| **Data Engine** | Pure JavaScript | In-memory dimensional engine processing 9,994 order facts |

---

## 🚀 Quick Start & Installation

### Option 1: Open Directly in Browser
```powershell
# Windows PowerShell
Start-Process "C:\Projects\Retail360\index.html"
```

### Option 2: Run Local HTTP Server
```bash
# Using Python
cd Retail360
python -m http.server 3000

# Using Node.js
npx serve .
```
Visit `http://localhost:3000` in your browser.

---

## 🌐 Deploy to GitHub Pages (Live in 60 Seconds)

1. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit of Retail360 analytics platform"
   ```

2. **Create a new repository on GitHub named `Retail360`** at [github.com/new](https://github.com/new).

3. **Link & Push**:
   ```bash
   git remote add origin https://github.com/janviishere/Retail360.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - Go to your repository **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **Deploy from a branch**.
   - Select branch **`main`** / `/ (root)` and click **Save**.
   - Your site will be live at:
     ```
     https://janviishere.github.io/Retail360/
     ```

---

## 👩‍💻 Author

**Janvi Gupta**
- GitHub: [@janviishere](https://github.com/janviishere)
- Email: [janvigupta7000@gmail.com](mailto:janvigupta7000@gmail.com)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — free for educational and commercial use.
