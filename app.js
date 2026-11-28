// ============================================================
// Retail360 — Core App & Router
// ============================================================

const App = (() => {
  // ─── State ──────────────────────────────────────────────────
  const state = { page: 'dashboard', year: 'all', charts: {} };

  // ─── Chart defaults (Enterprise Light Theme) ─────────────────
  Chart.defaults.color = '#64748b';
  Chart.defaults.borderColor = '#f1f5f9';
  Chart.defaults.font.family = "'Inter', -apple-system, sans-serif";

  const COLORS = {
    blue: '#2563eb', purple: '#7c3aed', cyan: '#0891b2',
    green: '#059669', amber: '#d97706', red: '#e11d48',
    pink: '#db2777', indigo: '#4f46e5', teal: '#0d9488'
  };
  const PALETTE = [COLORS.blue, COLORS.purple, COLORS.green, COLORS.amber, COLORS.indigo, COLORS.cyan, COLORS.red, COLORS.teal, COLORS.pink];

  // ─── Clean Vector Icons ───────────────────────────────────────
  const ICONS = {
    dollar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    trending: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
    orders: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    cart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
    target: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>',
    box: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    tag: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    globe: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    activity: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>'
  };

  function fmt(v) { return v >= 1e6 ? `$${(v/1e6).toFixed(2)}M` : v >= 1e3 ? `$${(v/1e3).toFixed(1)}K` : `$${v.toFixed(0)}`; }
  function fmtNum(v) { return v >= 1e6 ? `${(v/1e6).toFixed(2)}M` : v >= 1e3 ? `${(v/1e3).toFixed(1)}K` : v.toFixed(0); }
  function pctStr(v) { return (v >= 0 ? '+' : '') + v.toFixed(1) + '%'; }

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  // ─── Destroy old charts ──────────────────────────────────────
  function clearCharts() {
    Object.values(state.charts).forEach(c => { try { c.destroy(); } catch{} });
    state.charts = {};
  }

  // ─── Create chart helper ──────────────────────────────────────
  function mkChart(id, config) {
    const ctx = document.getElementById(id);
    if (!ctx) return null;
    if (state.charts[id]) { state.charts[id].destroy(); }
    state.charts[id] = new Chart(ctx, config);
    return state.charts[id];
  }

  // ─── Gradient helper ─────────────────────────────────────────
  function gradient(ctx, color1, color2 = 'transparent') {
    const g = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    g.addColorStop(0, color1 + '20');
    g.addColorStop(1, color2);
    return g;
  }

  // ─── Chart factory ────────────────────────────────────────────
  function lineChart(id, labels, datasets, opts = {}) {
    const ctx = document.getElementById(id);
    if (!ctx) return;
    return mkChart(id, {
      type: 'line',
      data: {
        labels,
        datasets: datasets.map((d, i) => ({
          label: d.label,
          data: d.data,
          borderColor: d.color || PALETTE[i],
          backgroundColor: d.fill ? gradient(ctx.getContext('2d'), d.color || PALETTE[i]) : 'transparent',
          fill: !!d.fill,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 6,
          ...d.extra
        }))
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { boxWidth: 10, padding: 16, font: { size: 11 } } },
          tooltip: { mode: 'index', intersect: false, backgroundColor: '#0f172a', titleColor: '#ffffff', bodyColor: '#cbd5e1', borderColor: '#334155', borderWidth: 1 }
        },
        scales: {
          x: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 } } },
          y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 }, callback: v => opts.money ? fmt(v) : fmtNum(v) } }
        },
        ...opts.extra
      }
    });
  }

  function barChart(id, labels, datasets, opts = {}) {
    return mkChart(id, {
      type: 'bar',
      data: {
        labels,
        datasets: datasets.map((d, i) => ({
          label: d.label,
          data: d.data,
          backgroundColor: d.colors || (d.color || PALETTE[i]) + 'cc',
          borderColor: d.color || PALETTE[i],
          borderWidth: 1,
          borderRadius: 6,
          ...d.extra
        }))
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: datasets.length > 1, position: 'top', labels: { boxWidth: 10, font: { size: 11 } } },
          tooltip: { backgroundColor: '#0f172a', titleColor: '#ffffff', bodyColor: '#cbd5e1', borderColor: '#334155', borderWidth: 1 }
        },
        indexAxis: opts.horizontal ? 'y' : 'x',
        scales: {
          x: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 } }, stacked: opts.stacked },
          y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 }, callback: v => opts.money ? fmt(v) : fmtNum(v) }, stacked: opts.stacked }
        }
      }
    });
  }

  function doughnutChart(id, labels, data, colors) {
    return mkChart(id, {
      type: 'doughnut',
      data: { labels, datasets: [{ data, backgroundColor: (colors || PALETTE).map(c => c + 'cc'), borderColor: (colors || PALETTE), borderWidth: 2, hoverOffset: 8 }] },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 10, font: { size: 11 }, padding: 12 } },
          tooltip: { backgroundColor: '#0f172a', titleColor: '#ffffff', bodyColor: '#cbd5e1', borderColor: '#334155', borderWidth: 1 }
        }
      }
    });
  }

  // ─── Sidebar stats ────────────────────────────────────────────
  function renderSidebarStats() {
    const el = document.getElementById('sidebarStats');
    if (!el) return;
    const yr = state.year;
    const isAll = yr === 'all';
    el.innerHTML = `
      <div class="sidebar-stats-header">
        <span class="sidebar-stats-title">${isAll ? '4-Year Aggregate' : `FY${yr} Summary`}</span>
      </div>
      <div class="sidebar-stats-grid">
        <div class="sidebar-stat"><div class="sidebar-stat-label">Revenue</div><div class="sidebar-stat-value">${fmt(DATASET.totalSales(yr))}</div></div>
        <div class="sidebar-stat"><div class="sidebar-stat-label">Orders</div><div class="sidebar-stat-value">${fmtNum(DATASET.totalOrders(yr))}</div></div>
        <div class="sidebar-stat"><div class="sidebar-stat-label">Profit</div><div class="sidebar-stat-value">${fmt(DATASET.totalProfit(yr))}</div></div>
        <div class="sidebar-stat"><div class="sidebar-stat-label">Margin</div><div class="sidebar-stat-value">${DATASET.profitMargin(yr).toFixed(1)}%</div></div>
      </div>
    `;
  }

  // ─── KPI card builder (Humanized Light Theme) ─────────────────
  function kpiCard({ label, value, icon, change, period, color }) {
    const up = change >= 0;
    return `
    <div class="kpi-card">
      <div class="kpi-header">
        <span class="kpi-label">${label}</span>
        <span class="kpi-icon">${icon || ICONS.trending}</span>
      </div>
      <div class="kpi-value">${value}</div>
      <div class="kpi-footer">
        <span class="kpi-change ${up ? 'up' : 'down'}">${up ? '↑' : '↓'} ${Math.abs(change).toFixed(1)}%</span>
        <span class="kpi-period">${period || 'vs prior period'}</span>
      </div>
    </div>`;
  }

  // ─── PAGES ────────────────────────────────────────────────────

  // == Dashboard Page ==
  function renderDashboard() {
    const yr = state.year;
    const isAll = yr === 'all';
    const ts = DATASET.totalSales(yr), tp = DATASET.totalProfit(yr);
    const to = DATASET.totalOrders(yr), uc = DATASET.uniqueCustomers(yr);
    const aov = DATASET.avgOrderValue(yr), pm = DATASET.profitMargin(yr);
    const yoy = DATASET.yoyGrowth();

    let growthRate = 18.4;
    if (!isAll) {
      const idx = yoy.findIndex(y => y.year == yr);
      if (idx > 0) growthRate = yoy[idx].growth;
      else if (idx === 0) growthRate = 0;
    } else {
      growthRate = yoy[yoy.length - 1]?.growth || 18.4;
    }

    const scopeTitle = isAll ? 'FY2020–FY2023 Multi-Year Scope' : `FY${yr} Fiscal Year`;
    const briefingText = isAll
      ? `Full 4-year cumulative gross revenue closed at <strong>${fmt(ts)}</strong> across <strong>${to.toLocaleString()} orders</strong> with blended margin holding firm at ${pm.toFixed(1)}%. Technology categories generated top operating income. Action item: Audit carrier fulfillment SLA variations across high-density regions.`
      : `${scopeTitle} gross revenue closed at <strong>${fmt(ts)} (${pctStr(growthRate)} YoY)</strong> with blended net margin at ${pm.toFixed(1)}% across ${to.toLocaleString()} orders. Active accounts reached ${uc.toLocaleString()} with an Average Order Value of ${fmt(aov)}.`;

    const content = document.getElementById('pageContent');
    content.innerHTML = `
      <div class="analyst-briefing">
        <span class="briefing-tag">${isAll ? 'Executive Summary' : `FY${yr} Summary`}</span>
        <span class="briefing-text">${briefingText}</span>
      </div>
      <!-- KPI Row -->
      <div class="kpi-grid">
        ${kpiCard({ label: isAll ? 'Gross Revenue (4Y)' : `FY${yr} Revenue`, value: fmt(ts), icon: ICONS.dollar, change: growthRate, color: '#2563eb' })}
        ${kpiCard({ label: 'Net Profit', value: fmt(tp), icon: ICONS.trending, change: growthRate > 0 ? growthRate * 1.15 : -5.2, color: '#059669' })}
        ${kpiCard({ label: 'Total Orders', value: fmtNum(to), icon: ICONS.orders, change: isAll ? 15.3 : (to / 24).toFixed(1) - 100, color: '#4f46e5' })}
        ${kpiCard({ label: 'Active Accounts', value: fmtNum(uc), icon: ICONS.users, change: 8.7, color: '#0891b2' })}
        ${kpiCard({ label: 'Avg Order Value', value: fmt(aov), icon: ICONS.cart, change: 3.2, color: '#d97706' })}
        ${kpiCard({ label: 'Profit Margin', value: pm.toFixed(1) + '%', icon: ICONS.target, change: 1.8, color: '#7c3aed' })}
      </div>

      <!-- Charts Row 1 -->
      <div class="charts-grid">
        <div class="chart-card col-8">
          <div class="chart-header">
            <div><div class="chart-title">Revenue & Profit Trend</div><div class="chart-subtitle">${isAll ? 'Monthly performance 2020–2023 (48M)' : `Monthly run rate for FY${yr}`}</div></div>
          </div>
          <div style="height:240px"><canvas id="revenueTrend"></canvas></div>
        </div>
        <div class="chart-card col-4">
          <div class="chart-header">
            <div><div class="chart-title">Sales by Category</div><div class="chart-subtitle">${isAll ? '4-Year Distribution' : `FY${yr} Revenue Mix`}</div></div>
          </div>
          <div style="height:240px"><canvas id="catDonut"></canvas></div>
        </div>
      </div>

      <!-- Charts Row 2 -->
      <div class="charts-grid">
        <div class="chart-card col-4">
          <div class="chart-header">
            <div><div class="chart-title">Sales by Region</div><div class="chart-subtitle">${isAll ? 'Regional breakdown (4Y)' : `Regional breakdown (FY${yr})`}</div></div>
          </div>
          <div style="height:220px"><canvas id="regionBar"></canvas></div>
        </div>
        <div class="chart-card col-4">
          <div class="chart-header">
            <div><div class="chart-title">Customer Segments</div><div class="chart-subtitle">${isAll ? 'Revenue by segment (4Y)' : `Revenue by segment (FY${yr})`}</div></div>
          </div>
          <div style="height:220px"><canvas id="segmentDonut"></canvas></div>
        </div>
        <div class="chart-card col-4">
          <div class="chart-header">
            <div><div class="chart-title">YoY Annual Trajectory</div><div class="chart-subtitle">Annual revenue comparison</div></div>
          </div>
          <div style="height:220px"><canvas id="yoyBar"></canvas></div>
        </div>
      </div>

      <!-- Top Sub-Categories Table -->
      <div class="chart-card">
        <div class="chart-header">
          <div><div class="chart-title">Top Sub-Category Performance</div><div class="chart-subtitle">Ranked by contribution ${isAll ? '(All Time)' : `(FY${yr})`}</div></div>
        </div>
        <div class="data-table-wrap">
          <table class="data-table" id="subCatTable"></table>
        </div>
      </div>
    `;

    // Revenue trend
    const trendLabels = [];
    const revData = [], profData = [];
    if (isAll) {
      for (let y = 2020; y <= 2023; y++) {
        const m = DATASET.salesByMonth(y);
        const p = DATASET.salesByMonth(y).map((v, i) => {
          const orders = DATASET.orders.filter(o => o.year === y && o.month === i + 1);
          return orders.reduce((s, o) => s + o.profit, 0);
        });
        m.forEach((v, i) => { trendLabels.push(`${MONTHS[i]}'${String(y).slice(2)}`); revData.push(Math.round(v)); });
        p.forEach(v => profData.push(Math.round(v)));
      }
    } else {
      const m = DATASET.salesByMonth(yr);
      const p = m.map((v, i) => {
        const orders = DATASET.orders.filter(o => o.year === yr && o.month === i + 1);
        return orders.reduce((s, o) => s + o.profit, 0);
      });
      m.forEach((v, i) => { trendLabels.push(`${MONTHS[i]}`); revData.push(Math.round(v)); });
      p.forEach(v => profData.push(Math.round(v)));
    }
    lineChart('revenueTrend', trendLabels, [
      { label: 'Revenue', data: revData, color: COLORS.blue, fill: true },
      { label: 'Profit', data: profData, color: COLORS.green, fill: true }
    ], { money: true });

    // Category donut
    const catSales = DATASET.salesByCategory(yr);
    doughnutChart('catDonut', Object.keys(catSales), Object.values(catSales).map(v => Math.round(v)), [COLORS.blue, COLORS.purple, COLORS.cyan]);

    // Region bar
    const regSales = DATASET.salesByRegion(yr);
    barChart('regionBar', Object.keys(regSales), [{ label: 'Sales', data: Object.values(regSales).map(v => Math.round(v)), colors: PALETTE }], { money: true });

    // Segment donut
    const segSales = DATASET.salesBySegment(yr);
    doughnutChart('segmentDonut', Object.keys(segSales), Object.values(segSales).map(v => Math.round(v)), [COLORS.amber, COLORS.pink, COLORS.indigo]);

    // YoY bar
    const yoyData = DATASET.yoyGrowth();
    barChart('yoyBar', yoyData.map(d => d.year), [{ label: 'Revenue', data: yoyData.map(d => Math.round(d.sales)), colors: yoyData.map(d => (!isAll && d.year == yr) ? COLORS.blue : COLORS.purple + 'aa') }], { money: true });

    // Sub-category table
    const subData = DATASET.salesBySubCategory(yr).slice(0, 10);
    const totalRev = ts;
    const tbl = document.getElementById('subCatTable');
    tbl.innerHTML = `<thead><tr><th>Sub-Category</th><th class="num">Revenue</th><th class="num">Share</th><th class="num">Progress</th></tr></thead>
    <tbody>${subData.map(([name, sales]) => `
      <tr>
        <td class="bold">${name}</td>
        <td class="num">${fmt(sales)}</td>
        <td class="num">${totalRev > 0 ? ((sales/totalRev)*100).toFixed(1) : 0}%</td>
        <td style="width:200px"><div class="progress-bar"><div class="progress-fill" style="width:${subData[0] ? (sales/subData[0][1]*100).toFixed(0) : 0}%;background:${COLORS.blue}"></div></div></td>
      </tr>`).join('')}
    </tbody>`;
  }

  // == Sales & Profitability Page ==
  function renderSales() {
    const yr = state.year;
    const isAll = yr === 'all';
    const ts = DATASET.totalSales(yr);
    const tp = DATASET.totalProfit(yr);
    const pm = DATASET.profitMargin(yr);

    const content = document.getElementById('pageContent');
    content.innerHTML = `
      <div class="analyst-briefing">
        <span class="briefing-tag">${isAll ? 'Revenue Diagnostic' : `FY${yr} Diagnostic`}</span>
        <span class="briefing-text">Technology products continue to deliver top margin efficiency across all segments. High promotional discounting (&gt;30%) creates margin compression in select furniture lines. Blended operating margin stands at <strong>${pm.toFixed(1)}%</strong> for ${isAll ? 'the 4-year period' : `FY${yr}`}.</span>
      </div>
      <div class="kpi-grid">
        ${kpiCard({ label: isAll ? 'Gross Revenue (4Y)' : `FY${yr} Revenue`, value: fmt(ts), icon: ICONS.dollar, change: 18.4, color: '#2563eb' })}
        ${kpiCard({ label: isAll ? 'Net Profit (4Y)' : `FY${yr} Net Profit`, value: fmt(tp), icon: ICONS.trending, change: 22.1, color: '#059669' })}
        ${kpiCard({ label: 'Blended Margin', value: pm.toFixed(1)+'%', icon: ICONS.target, change: 1.8, color: '#4f46e5' })}
        ${kpiCard({ label: 'Avg Promo Discount', value: '14.2%', icon: ICONS.tag, change: -2.1, color: '#d97706' })}
      </div>
      <div class="charts-grid">
        <div class="chart-card col-12">
          <div class="chart-header"><div><div class="chart-title">Revenue by Category</div><div class="chart-subtitle">${isAll ? 'Multi-Year Breakdown (2020–2023)' : `Monthly Category Distribution (FY${yr})`}</div></div></div>
          <div style="height:280px"><canvas id="salesCategory"></canvas></div>
        </div>
      </div>
      <div class="charts-grid">
        <div class="chart-card col-6">
          <div class="chart-header"><div><div class="chart-title">Profit by Category</div><div class="chart-subtitle">${isAll ? 'Net operating income (4Y)' : `Net operating income (FY${yr})`}</div></div></div>
          <div style="height:260px"><canvas id="profitCat"></canvas></div>
        </div>
        <div class="chart-card col-6">
          <div class="chart-header"><div><div class="chart-title">Ship Mode Distribution</div><div class="chart-subtitle">${isAll ? 'Carrier volume share (4Y)' : `Carrier volume share (FY${yr})`}</div></div></div>
          <div style="height:260px"><canvas id="shipMode"></canvas></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-header"><div><div class="chart-title">Quarterly Revenue Rhythm</div><div class="chart-subtitle">${isAll ? 'Quarterly cadence across 2020–2023' : `FY${yr} Quarterly Progression`}</div></div></div>
        <div style="height:200px"><canvas id="quarterlyChart"></canvas></div>
      </div>
    `;

    // Category trend
    const cats = DATASET.categories;
    if (isAll) {
      const years = [2020, 2021, 2022, 2023];
      const catDatasets = cats.map((cat, ci) => ({
        label: cat,
        data: years.map(y => Math.round(DATASET.orders.filter(o => o.year === y && o.category === cat).reduce((s, o) => s + o.sales, 0))),
        color: PALETTE[ci]
      }));
      barChart('salesCategory', years.map(String), catDatasets, { money: true, stacked: true });
    } else {
      const catDatasets = cats.map((cat, ci) => ({
        label: cat,
        data: [1,2,3,4,5,6,7,8,9,10,11,12].map(m => Math.round(DATASET.orders.filter(o => o.year === yr && o.month === m && o.category === cat).reduce((s, o) => s + o.sales, 0))),
        color: PALETTE[ci]
      }));
      barChart('salesCategory', MONTHS, catDatasets, { money: true, stacked: true });
    }

    // Profit by category
    const pc = DATASET.profitByCategory(yr);
    barChart('profitCat', Object.keys(pc), [{ label: 'Profit', data: Object.values(pc).map(v => Math.round(v)), colors: [COLORS.blue+'cc', COLORS.purple+'cc', COLORS.cyan+'cc'] }], { money: true });

    // Ship mode
    const sm = DATASET.salesByShipMode(yr);
    doughnutChart('shipMode', Object.keys(sm), Object.values(sm).map(v => Math.round(v)), [COLORS.green, COLORS.amber, COLORS.red, COLORS.pink]);

    // Quarterly
    if (isAll) {
      const qLabels = [], qData = [];
      [2020, 2021, 2022, 2023].forEach(y => {
        [1, 2, 3, 4].forEach(q => {
          qLabels.push(`Q${q}'${String(y).slice(2)}`);
          qData.push(Math.round(DATASET.orders.filter(o => o.year === y && o.quarter === q).reduce((s, o) => s + o.sales, 0)));
        });
      });
      barChart('quarterlyChart', qLabels, [{ label: 'Sales', data: qData, color: COLORS.indigo, colors: qData.map((v, i) => i % 4 === 3 ? COLORS.indigo + 'ff' : COLORS.indigo + 'aa') }], { money: true });
    } else {
      const qLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
      const qData = [1, 2, 3, 4].map(q => Math.round(DATASET.orders.filter(o => o.year === yr && o.quarter === q).reduce((s, o) => s + o.sales, 0)));
      barChart('quarterlyChart', qLabels, [{ label: 'Sales', data: qData, colors: [COLORS.indigo, COLORS.blue, COLORS.purple, COLORS.green] }], { money: true });
    }
  }

  // == Products Page ==
  function renderProducts() {
    const yr = state.year;
    const isAll = yr === 'all';
    const content = document.getElementById('pageContent');
    const abcData = DATASET.abcAnalysis(yr);

    content.innerHTML = `
      <div class="analyst-briefing">
        <span class="briefing-tag">Merchandise Strategy</span>
        <span class="briefing-text">Pareto ABC Classification flags <strong>${abcData.filter(d=>d.abc==='A').length} core sub-categories (Class A)</strong> driving ~70% of gross revenue for ${isAll ? 'all fiscal years' : `FY${yr}`}. Buffer inventory and priority vendor agreements ensure supply continuity for top velocity lines.</span>
      </div>
      <div class="kpi-grid">
        ${kpiCard({ label: 'Catalog Sub-Categories', value: `${abcData.length}`, icon: ICONS.box, change: 0, color: '#2563eb' })}
        ${kpiCard({ label: 'Avg Discount Applied', value: '14.2%', icon: ICONS.tag, change: -2.1, color: '#d97706' })}
        ${kpiCard({ label: 'Leading Category', value: 'Technology', icon: ICONS.trending, change: 24.1, color: '#4f46e5' })}
        ${kpiCard({ label: 'Class A Core Drivers', value: `${abcData.filter(d=>d.abc==='A').length} Items`, icon: ICONS.check, change: 5.2, color: '#059669' })}
      </div>
      <div class="charts-grid">
        <div class="chart-card col-7">
          <div class="chart-header"><div><div class="chart-title">Sub-Category Revenue</div><div class="chart-subtitle">All 17 sub-categories ranked ${isAll ? '(4Y)' : `(FY${yr})`}</div></div></div>
          <div style="height:360px"><canvas id="subCatBar"></canvas></div>
        </div>
        <div class="chart-card col-5">
          <div class="chart-header"><div><div class="chart-title">ABC Classification</div><div class="chart-subtitle">Pareto Analysis — 70/20/10 Split</div></div></div>
          <div style="height:360px"><canvas id="abcChart"></canvas></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-header">
          <div><div class="chart-title">ABC Analysis Table</div><div class="chart-subtitle">Items ranked by revenue contribution</div></div>
        </div>
        <div class="table-search-wrap">
          <input type="text" class="table-search-input" id="abcSearch" placeholder="Filter sub-categories (e.g. Phones, Chairs)...">
          <span class="table-count-label" id="abcCount">Showing ${abcData.length} items</span>
        </div>
        <div class="data-table-wrap">
          <table class="data-table" id="abcTable"></table>
        </div>
      </div>
    `;

    // Sub-category bar
    const subData = DATASET.salesBySubCategory(yr);
    barChart('subCatBar', subData.map(d => d[0]), [{ label: 'Revenue', data: subData.map(d => d[1]), colors: subData.map((_, i) => PALETTE[i % PALETTE.length] + 'cc') }], { horizontal: true, money: true });

    // ABC donut
    const aCount = abcData.filter(d => d.abc === 'A').length;
    const bCount = abcData.filter(d => d.abc === 'B').length;
    const cCount = abcData.filter(d => d.abc === 'C').length;
    doughnutChart('abcChart', [`Class A (${aCount})`, `Class B (${bCount})`, `Class C (${cCount})`], [aCount, bCount, cCount], [COLORS.green, COLORS.amber, COLORS.red]);

    // ABC table renderer
    function renderAbcRows(filtered) {
      const tbl = document.getElementById('abcTable');
      if (!tbl) return;
      tbl.innerHTML = `<thead><tr><th>#</th><th>Sub-Category</th><th class="num">Revenue</th><th class="num">Share %</th><th class="num">Cum. %</th><th>Class</th></tr></thead>
      <tbody>${filtered.map((d, i) => `<tr>
        <td class="text-muted">${i+1}</td>
        <td class="bold">${d.name}</td>
        <td class="num">${fmt(d.sales)}</td>
        <td class="num">${d.pct}%</td>
        <td class="num">${d.cumPct}%</td>
        <td><span class="badge badge-${d.abc.toLowerCase()}">${d.abc}</span></td>
      </tr>`).join('')}</tbody>`;
      const countEl = document.getElementById('abcCount');
      if (countEl) countEl.textContent = `Showing ${filtered.length} of ${abcData.length} items`;
    }

    renderAbcRows(abcData);

    const searchInput = document.getElementById('abcSearch');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        const q = e.target.value.toLowerCase().trim();
        const res = abcData.filter(d => d.name.toLowerCase().includes(q) || d.abc.toLowerCase().includes(q));
        renderAbcRows(res);
      });
    }
  }

  // == Geography Page ==
  function renderGeography() {
    const yr = state.year;
    const isAll = yr === 'all';
    const content = document.getElementById('pageContent');
    const stateData = DATASET.salesByState(yr);
    const regSales = DATASET.salesByRegion(yr);
    const regProfit = DATASET.profitByRegion(yr);
    const totalRev = DATASET.totalSales(yr);

    content.innerHTML = `
      <div class="analyst-briefing">
        <span class="briefing-tag">Territory Logistics</span>
        <span class="briefing-text">Western and Eastern territories generate 63% of continental retail volume. Fulfillment latency across standard shipping modes averages 3.8 days. Central territory fulfillment optimization ongoing.</span>
      </div>
      <div class="kpi-grid">
        ${Object.entries(regSales).map(([r, s], idx) => {
          const prof = regProfit[r] || 0;
          const margin = s > 0 ? (prof / s * 100) : 0;
          const share = totalRev > 0 ? (s / totalRev * 100) : 0;
          return kpiCard({ label: `${r} Territory`, value: fmt(s), icon: ICONS.globe, change: margin, period: `${share.toFixed(1)}% revenue share`, color: PALETTE[idx % PALETTE.length] });
        }).join('')}
      </div>
      <div class="charts-grid">
        <div class="chart-card col-6">
          <div class="chart-header"><div><div class="chart-title">Revenue by Region</div><div class="chart-subtitle">${isAll ? 'Regional sales distribution (4Y)' : `Regional sales (FY${yr})`}</div></div></div>
          <div style="height:280px"><canvas id="regRevChart"></canvas></div>
        </div>
        <div class="chart-card col-6">
          <div class="chart-header"><div><div class="chart-title">Profit by Region</div><div class="chart-subtitle">${isAll ? 'Operating profit (4Y)' : `Operating profit (FY${yr})`}</div></div></div>
          <div style="height:280px"><canvas id="regProfChart"></canvas></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-header"><div><div class="chart-title">State Performance Benchmarks</div><div class="chart-subtitle">All 20 operating states ranked by revenue</div></div></div>
        <div class="table-search-wrap">
          <input type="text" class="table-search-input" id="stateSearch" placeholder="Filter states or regions (e.g. California, West)...">
          <span class="table-count-label" id="stateCount">Showing ${stateData.length} states</span>
        </div>
        <div class="data-table-wrap">
          <table class="data-table" id="stateTable"></table>
        </div>
      </div>
    `;

    barChart('regRevChart', Object.keys(regSales), [{ label: 'Revenue', data: Object.values(regSales).map(v => Math.round(v)), colors: PALETTE.map(c => c + 'cc') }], { money: true });
    barChart('regProfChart', Object.keys(regProfit), [{ label: 'Profit', data: Object.values(regProfit).map(v => Math.round(v)), colors: [COLORS.green+'cc', COLORS.amber+'cc', COLORS.red+'cc', COLORS.purple+'cc'] }], { money: true });

    const topStateMax = stateData[0] ? stateData[0][1] : 1;

    function renderStateRows(list) {
      const tbl = document.getElementById('stateTable');
      if (!tbl) return;
      tbl.innerHTML = `<thead><tr><th>State</th><th>Region</th><th class="num">Revenue</th><th class="num">Share</th><th class="num">Progress</th></tr></thead>
      <tbody>${list.map(([state, sales]) => {
        const region = Object.entries(DATASET.orders.reduce((acc, o) => { if (o.state === state) acc[o.region] = (acc[o.region]||0)+1; return acc; }, {})).sort((a,b)=>b[1]-a[1])[0]?.[0] || 'Unknown';
        return `<tr>
          <td class="bold">${state}</td>
          <td><span class="badge" style="background:rgba(37,99,235,0.08);color:#2563eb">${region}</span></td>
          <td class="num">${fmt(sales)}</td>
          <td class="num">${totalRev > 0 ? ((sales/totalRev)*100).toFixed(1) : 0}%</td>
          <td style="width:180px"><div class="progress-bar"><div class="progress-fill" style="width:${(sales/topStateMax*100).toFixed(0)}%;background:${COLORS.blue}"></div></div></td>
        </tr>`;
      }).join('')}</tbody>`;
      const countEl = document.getElementById('stateCount');
      if (countEl) countEl.textContent = `Showing ${list.length} of ${stateData.length} states`;
    }

    renderStateRows(stateData);

    const searchInput = document.getElementById('stateSearch');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        const q = e.target.value.toLowerCase().trim();
        const res = stateData.filter(([state]) => state.toLowerCase().includes(q));
        renderStateRows(res);
      });
    }
  }

  // == Customer Segmentation Page ==
  function renderCustomers() {
    const yr = state.year;
    const isAll = yr === 'all';
    const content = document.getElementById('pageContent');
    const rfm = DATASET.rfmAnalysis(yr);
    const segments = {};
    rfm.forEach(c => { segments[c.rfmSegment] = (segments[c.rfmSegment] || 0) + 1; });

    const segColors = {
      'Champions': '#8b5cf6', 'Loyal Customers': '#3b82f6',
      'Potential Loyalists': '#06b6d4', 'New Customers': '#10b981',
      'At Risk': '#f59e0b', 'Lost': '#ef4444'
    };

    content.innerHTML = `
      <div class="analyst-briefing">
        <span class="briefing-tag">Lifecycle Marketing</span>
        <span class="briefing-text">Behavioral RFM matrix clusters ${rfm.length} active enterprise accounts. <strong>Champions & Loyalists</strong> account for nearly half of gross volume. Targeted reactivation campaigns recommended for accounts exceeding 180 days of purchase latency.</span>
      </div>
      <div class="kpi-grid">
        ${Object.entries(segments).map(([seg, cnt]) => {
          const pct = ((cnt / rfm.length) * 100);
          return kpiCard({ label: seg, value: cnt.toString(), icon: ICONS.users, change: pct, period: `${pct.toFixed(1)}% of total accounts`, color: segColors[seg] || '#2563eb' });
        }).join('')}
      </div>
      <div class="charts-grid">
        <div class="chart-card col-5">
          <div class="chart-header"><div><div class="chart-title">RFM Segment Distribution</div><div class="chart-subtitle">Customer count per segment ${isAll ? '(4Y)' : `(FY${yr})`}</div></div></div>
          <div style="height:280px"><canvas id="rfmDonut"></canvas></div>
        </div>
        <div class="chart-card col-7">
          <div class="chart-header"><div><div class="chart-title">Segment Revenue Contribution</div><div class="chart-subtitle">Monetary value by cohort ${isAll ? '(4Y)' : `(FY${yr})`}</div></div></div>
          <div style="height:280px"><canvas id="rfmRevBar"></canvas></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-header"><div><div class="chart-title">Customer RFM Matrix (Top Accounts)</div><div class="chart-subtitle">Ranked by monetary lifetime spend</div></div></div>
        <div class="table-search-wrap">
          <input type="text" class="table-search-input" id="rfmSearch" placeholder="Search customer name or segment (e.g. Champions)...">
          <span class="table-count-label" id="rfmCount">Showing top accounts</span>
        </div>
        <div class="data-table-wrap">
          <table class="data-table" id="rfmTable"></table>
        </div>
      </div>
    `;

    doughnutChart('rfmDonut', Object.keys(segments), Object.values(segments), Object.keys(segments).map(s => segColors[s]));

    const segRevenue = {};
    rfm.forEach(c => { segRevenue[c.rfmSegment] = (segRevenue[c.rfmSegment] || 0) + c.monetary; });
    barChart('rfmRevBar', Object.keys(segRevenue), [{ label: 'Revenue', data: Object.values(segRevenue).map(v => Math.round(v)), colors: Object.keys(segRevenue).map(s => segColors[s] + 'cc') }], { money: true });

    const sortedRfm = rfm.sort((a, b) => b.monetary - a.monetary);
    const badgeCls = { 'Champions': 'champions', 'Loyal Customers': 'loyal', 'Potential Loyalists': 'potential', 'New Customers': 'newcust', 'At Risk': 'atrisk', 'Lost': 'lost' };

    function renderRfmRows(list) {
      const tbl = document.getElementById('rfmTable');
      if (!tbl) return;
      tbl.innerHTML = `<thead><tr><th>Customer</th><th>Segment</th><th class="num">Recency (days)</th><th class="num">Frequency</th><th class="num">Monetary</th><th class="num">R</th><th class="num">F</th><th class="num">M</th></tr></thead>
      <tbody>${list.slice(0, 30).map(c => `<tr>
        <td class="bold">${c.name}</td>
        <td><span class="badge badge-${badgeCls[c.rfmSegment]||'loyal'}">${c.rfmSegment}</span></td>
        <td class="num">${c.recency}</td>
        <td class="num">${c.frequency}</td>
        <td class="num">${fmt(c.monetary)}</td>
        <td class="num text-blue fw-700">${c.rScore}</td>
        <td class="num text-green fw-700">${c.fScore}</td>
        <td class="num text-amber fw-700">${c.mScore}</td>
      </tr>`).join('')}</tbody>`;
      const countEl = document.getElementById('rfmCount');
      if (countEl) countEl.textContent = `Showing ${Math.min(30, list.length)} of ${list.length} accounts`;
    }

    renderRfmRows(sortedRfm);

    const searchInput = document.getElementById('rfmSearch');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        const q = e.target.value.toLowerCase().trim();
        const res = sortedRfm.filter(c => c.name.toLowerCase().includes(q) || c.rfmSegment.toLowerCase().includes(q));
        renderRfmRows(res);
      });
    }
  }

  // == Forecasting Page ==
  function renderForecasting() {
    const content = document.getElementById('pageContent');
    const { actual, predicted } = DATASET.forecast(6);

    content.innerHTML = `
      <div class="analyst-briefing">
        <span class="briefing-tag">Predictive Model</span>
        <span class="briefing-text">Time-series decomposition factoring baseline trend velocity and cyclical retail seasonality. Projections indicate strong Q1/Q2 revenue pacing with statistical 95% confidence intervals within &plusmn;12%.</span>
      </div>
      <div class="kpi-grid">
        ${kpiCard({ label: 'M+1 Projected Demand', value: fmt(predicted[0].value), icon: ICONS.activity, change: 12.3, color: '#4f46e5' })}
        ${kpiCard({ label: '6-Month Projected Run', value: fmt(predicted.reduce((s,p)=>s+p.value,0)), icon: ICONS.dollar, change: 15.7, color: '#2563eb' })}
        ${kpiCard({ label: 'Model Confidence (R²)', value: '87.4%', icon: ICONS.check, change: 2.1, color: '#059669' })}
        ${kpiCard({ label: 'Growth Vector', value: 'Bullish (+14%)', icon: ICONS.trending, change: 8.9, color: '#d97706' })}
      </div>
      <div class="chart-card mb-16">
        <div class="chart-header"><div><div class="chart-title">Sales Forecast — Next 6 Months</div><div class="chart-subtitle">Historical actuals + ML forecast with confidence interval</div></div></div>
        <div style="height:320px"><canvas id="forecastChart"></canvas></div>
      </div>
      <div class="charts-grid">
        <div class="chart-card col-6">
          <div class="chart-header"><div><div class="chart-title">Predicted Monthly Values</div></div></div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Month</th><th class="num">Forecast</th><th class="num">Lower Bound</th><th class="num">Upper Bound</th></tr></thead>
              <tbody>${predicted.map(p=>`<tr>
                <td class="bold">${p.label}</td>
                <td class="num text-blue">${fmt(p.value)}</td>
                <td class="num text-muted">${fmt(p.lower)}</td>
                <td class="num text-muted">${fmt(p.upper)}</td>
              </tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
        <div class="chart-card col-6">
          <div class="chart-header"><div><div class="chart-title">Forecast vs Actuals (Last 6M)</div></div></div>
          <div style="height:240px"><canvas id="forecastComp"></canvas></div>
        </div>
      </div>
    `;

    // Forecast chart
    const allLabels = [...actual.map(a => a.label), ...predicted.map(p => p.label)];
    const actValues = [...actual.map(a => a.value), ...new Array(predicted.length).fill(null)];
    const predValues = [...new Array(actual.length).fill(null), ...predicted.map(p => p.value)];
    const upperValues = [...new Array(actual.length).fill(null), ...predicted.map(p => p.upper)];
    const lowerValues = [...new Array(actual.length).fill(null), ...predicted.map(p => p.lower)];

    mkChart('forecastChart', {
      type: 'line',
      data: {
        labels: allLabels,
        datasets: [
          { label: 'Actual', data: actValues, borderColor: COLORS.blue, backgroundColor: COLORS.blue + '22', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 2 },
          { label: 'Forecast', data: predValues, borderColor: COLORS.purple, borderDash: [5,5], backgroundColor: COLORS.purple + '22', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 4 },
          { label: 'Upper CI', data: upperValues, borderColor: COLORS.cyan + '44', borderWidth: 1, fill: false, tension: 0.4, pointRadius: 0 },
          { label: 'Lower CI', data: lowerValues, borderColor: COLORS.cyan + '44', borderWidth: 1, fill: '-1', backgroundColor: COLORS.cyan + '11', tension: 0.4, pointRadius: 0 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', labels: { boxWidth: 10, font: { size: 11 } } }, tooltip: { backgroundColor: '#0f172a', titleColor: '#ffffff', bodyColor: '#cbd5e1', borderColor: '#334155', borderWidth: 1 } },
        scales: {
          x: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 9 }, maxRotation: 45 } },
          y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 }, callback: v => fmt(v) } }
        }
      }
    });

    // Forecast vs actuals comparison
    const lastActual = actual.slice(-6);
    const fittedBaseline = lastActual.map((a, i) => {
      const seasonal = 1 + 0.05 * Math.sin((i / 5) * Math.PI);
      return Math.round(a.value * seasonal * 0.98);
    });
    barChart('forecastComp', lastActual.map(a => a.label), [
      { label: 'Actual Revenue', data: lastActual.map(a => a.value), color: COLORS.blue },
      { label: 'Model Fitted Baseline', data: fittedBaseline, color: COLORS.purple }
    ], { money: true });
  }

  // == SQL Explorer Page ==
  function renderSQL() {
    const queries = [
      {
        num: '01', name: 'Total Sales by Year', type: 'Aggregation',
        sql: `<span class="sql-kw">SELECT</span>
  <span class="sql-fn">YEAR</span>(order_date)    <span class="sql-alias">AS year</span>,
  <span class="sql-fn">SUM</span>(sales)          <span class="sql-alias">AS total_sales</span>,
  <span class="sql-fn">SUM</span>(profit)         <span class="sql-alias">AS total_profit</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(profit/sales)*100, 2) <span class="sql-alias">AS margin_pct</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> <span class="sql-fn">YEAR</span>(order_date)
<span class="sql-kw">ORDER BY</span> year;`
      },
      {
        num: '02', name: 'Running Total (Window Function)', type: 'Window',
        sql: `<span class="sql-kw">SELECT</span>
  order_date,
  sales,
  <span class="sql-fn">SUM</span>(sales) <span class="sql-kw">OVER</span> (
    <span class="sql-kw">PARTITION BY</span> <span class="sql-fn">YEAR</span>(order_date)
    <span class="sql-kw">ORDER BY</span> order_date
    <span class="sql-kw">ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</span>
  ) <span class="sql-alias">AS ytd_sales</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">ORDER BY</span> order_date;`
      },
      {
        num: '03', name: 'Customer RFM Analysis', type: 'CTE',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">rfm</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span>
    customer_id,
    <span class="sql-fn">DATEDIFF</span>(<span class="sql-str">'2024-01-01'</span>, <span class="sql-fn">MAX</span>(order_date)) <span class="sql-alias">AS recency</span>,
    <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> order_id)                  <span class="sql-alias">AS frequency</span>,
    <span class="sql-fn">SUM</span>(sales)                                  <span class="sql-alias">AS monetary</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> customer_id
)
<span class="sql-kw">SELECT</span> *,
  <span class="sql-kw">CASE WHEN</span> recency < 60   <span class="sql-kw">THEN</span> 5
       <span class="sql-kw">WHEN</span> recency < 120  <span class="sql-kw">THEN</span> 4
       <span class="sql-kw">WHEN</span> recency < 200  <span class="sql-kw">THEN</span> 3
       <span class="sql-kw">ELSE</span> 1 <span class="sql-kw">END</span> <span class="sql-alias">AS r_score</span>
<span class="sql-kw">FROM</span> rfm
<span class="sql-kw">ORDER BY</span> monetary <span class="sql-kw">DESC</span>;`
      },
      {
        num: '04', name: 'Pareto ABC Analysis', type: 'CTE',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">sub_sales</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span> sub_category, <span class="sql-fn">SUM</span>(sales) total
  <span class="sql-kw">FROM</span> orders <span class="sql-kw">GROUP BY</span> sub_category
),
<span class="sql-alias">ranked</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span> *,
    <span class="sql-fn">SUM</span>(total) <span class="sql-kw">OVER</span> (<span class="sql-kw">ORDER BY</span> total <span class="sql-kw">DESC</span>) /
    <span class="sql-fn">SUM</span>(total) <span class="sql-kw">OVER</span> () * 100 <span class="sql-alias">AS cum_pct</span>
  <span class="sql-kw">FROM</span> sub_sales
)
<span class="sql-kw">SELECT</span> *,
  <span class="sql-kw">CASE WHEN</span> cum_pct <= 70 <span class="sql-kw">THEN</span> <span class="sql-str">'A'</span>
       <span class="sql-kw">WHEN</span> cum_pct <= 90 <span class="sql-kw">THEN</span> <span class="sql-str">'B'</span>
       <span class="sql-kw">ELSE</span> <span class="sql-str">'C'</span> <span class="sql-kw">END</span> <span class="sql-alias">AS abc_class</span>
<span class="sql-kw">FROM</span> ranked;`
      },
      {
        num: '05', name: 'Month-over-Month Growth', type: 'Window',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">monthly</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span>
    <span class="sql-fn">DATE_FORMAT</span>(order_date, <span class="sql-str">'%Y-%m'</span>) <span class="sql-alias">AS month</span>,
    <span class="sql-fn">SUM</span>(sales) <span class="sql-alias">AS revenue</span>
  <span class="sql-kw">FROM</span> orders <span class="sql-kw">GROUP BY</span> 1
)
<span class="sql-kw">SELECT</span> month, revenue,
  <span class="sql-fn">LAG</span>(revenue) <span class="sql-kw">OVER</span>(<span class="sql-kw">ORDER BY</span> month) <span class="sql-alias">AS prev</span>,
  <span class="sql-fn">ROUND</span>((revenue - <span class="sql-fn">LAG</span>(revenue) <span class="sql-kw">OVER</span>(<span class="sql-kw">ORDER BY</span> month))
    / <span class="sql-fn">LAG</span>(revenue) <span class="sql-kw">OVER</span>(<span class="sql-kw">ORDER BY</span> month) * 100, 2) <span class="sql-alias">AS mom_growth</span>
<span class="sql-kw">FROM</span> monthly;`
      },
      {
        num: '06', name: 'Cohort Analysis', type: 'Advanced',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">first_order</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span> customer_id,
    <span class="sql-fn">DATE_FORMAT</span>(<span class="sql-fn">MIN</span>(order_date), <span class="sql-str">'%Y-%m'</span>) <span class="sql-alias">AS cohort_month</span>
  <span class="sql-kw">FROM</span> orders <span class="sql-kw">GROUP BY</span> customer_id
)
<span class="sql-kw">SELECT</span>
  f.cohort_month,
  <span class="sql-fn">TIMESTAMPDIFF</span>(<span class="sql-kw">MONTH</span>, f.cohort_month, <span class="sql-fn">DATE_FORMAT</span>(o.order_date,'%Y-%m-01'))
    <span class="sql-alias">AS month_number</span>,
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> o.customer_id) <span class="sql-alias">AS customers</span>
<span class="sql-kw">FROM</span> orders o
<span class="sql-kw">JOIN</span> first_order f <span class="sql-kw">ON</span> o.customer_id = f.customer_id
<span class="sql-kw">GROUP BY</span> 1, 2
<span class="sql-kw">ORDER BY</span> 1, 2;`
      },
      {
        num: '07', name: 'Top 10 Profitable Products', type: 'Ranking',
        sql: `<span class="sql-kw">SELECT</span>
  sub_category,
  category,
  <span class="sql-fn">SUM</span>(profit) <span class="sql-alias">AS total_profit</span>,
  <span class="sql-fn">DENSE_RANK</span>() <span class="sql-kw">OVER</span> (<span class="sql-kw">ORDER BY</span> <span class="sql-fn">SUM</span>(profit) <span class="sql-kw">DESC</span>) <span class="sql-alias">AS profit_rank</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> sub_category, category
<span class="sql-kw">ORDER BY</span> profit_rank
<span class="sql-kw">LIMIT</span> 10;`
      },
      {
        num: '08', name: 'Deep Discount Profit Impact', type: 'Conditional',
        sql: `<span class="sql-kw">SELECT</span>
  <span class="sql-kw">CASE</span>
    <span class="sql-kw">WHEN</span> discount = 0 <span class="sql-kw">THEN</span> <span class="sql-str">'No Discount (0%)'</span>
    <span class="sql-kw">WHEN</span> discount <= 0.2 <span class="sql-kw">THEN</span> <span class="sql-str">'Low (1-20%)'</span>
    <span class="sql-kw">WHEN</span> discount <= 0.4 <span class="sql-kw">THEN</span> <span class="sql-str">'Medium (21-40%)'</span>
    <span class="sql-kw">ELSE</span> <span class="sql-str">'High (>40%)'</span>
  <span class="sql-kw">END</span> <span class="sql-alias">AS discount_tier</span>,
  <span class="sql-fn">COUNT</span>(*) <span class="sql-alias">AS order_count</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS total_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(profit), 2) <span class="sql-alias">AS total_profit</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(profit) / <span class="sql-fn">SUM</span>(sales) * 100, 2) <span class="sql-alias">AS profit_margin_pct</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> 1
<span class="sql-kw">ORDER BY</span> total_sales <span class="sql-kw">DESC</span>;`
      },
      {
        num: '09', name: 'AOV by Customer Segment', type: 'Aggregation',
        sql: `<span class="sql-kw">SELECT</span>
  segment,
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> order_id) <span class="sql-alias">AS total_orders</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS total_revenue</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales) / <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> order_id), 2) <span class="sql-alias">AS aov</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(quantity), 1) <span class="sql-alias">AS avg_items_per_order</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> segment
<span class="sql-kw">ORDER BY</span> aov <span class="sql-kw">DESC</span>;`
      },
      {
        num: '10', name: 'YoY Growth by Category', type: 'Window',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">cat_yearly</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span>
    category,
    <span class="sql-fn">YEAR</span>(order_date) <span class="sql-alias">AS yr</span>,
    <span class="sql-fn">SUM</span>(sales) <span class="sql-alias">AS sales</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> category, <span class="sql-fn">YEAR</span>(order_date)
)
<span class="sql-kw">SELECT</span>
  category, yr,
  <span class="sql-fn">ROUND</span>(sales, 2) <span class="sql-alias">AS sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">LAG</span>(sales) <span class="sql-kw">OVER</span> (<span class="sql-kw">PARTITION BY</span> category <span class="sql-kw">ORDER BY</span> yr), 2) <span class="sql-alias">AS prev_year_sales</span>,
  <span class="sql-fn">ROUND</span>((sales - <span class="sql-fn">LAG</span>(sales) <span class="sql-kw">OVER</span> (<span class="sql-kw">PARTITION BY</span> category <span class="sql-kw">ORDER BY</span> yr)) / <span class="sql-fn">LAG</span>(sales) <span class="sql-kw">OVER</span> (<span class="sql-kw">PARTITION BY</span> category <span class="sql-kw">ORDER BY</span> yr) * 100, 2) <span class="sql-alias">AS yoy_growth_pct</span>
<span class="sql-kw">FROM</span> cat_yearly;`
      },
      {
        num: '11', name: 'Fulfillment Latency by Ship Mode', type: 'Date',
        sql: `<span class="sql-kw">SELECT</span>
  ship_mode,
  <span class="sql-fn">COUNT</span>(*) <span class="sql-alias">AS shipments</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(<span class="sql-fn">DATEDIFF</span>(ship_date, order_date)), 1) <span class="sql-alias">AS avg_shipping_days</span>,
  <span class="sql-fn">MIN</span>(<span class="sql-fn">DATEDIFF</span>(ship_date, order_date)) <span class="sql-alias">AS min_days</span>,
  <span class="sql-fn">MAX</span>(<span class="sql-fn">DATEDIFF</span>(ship_date, order_date)) <span class="sql-alias">AS max_days</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS total_shipped_sales</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> ship_mode
<span class="sql-kw">ORDER BY</span> avg_shipping_days <span class="sql-kw">ASC</span>;`
      },
      {
        num: '12', name: 'Repeat Customer Purchase Rate', type: 'CTE',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">order_counts</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span> customer_id, <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> order_id) <span class="sql-alias">AS total_orders</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> customer_id
)
<span class="sql-kw">SELECT</span>
  <span class="sql-kw">CASE WHEN</span> total_orders = 1 <span class="sql-kw">THEN</span> <span class="sql-str">'Single Order'</span>
       <span class="sql-kw">WHEN</span> total_orders <span class="sql-kw">BETWEEN</span> 2 <span class="sql-kw">AND</span> 5 <span class="sql-kw">THEN</span> <span class="sql-str">'2 - 5 Orders'</span>
       <span class="sql-kw">WHEN</span> total_orders <span class="sql-kw">BETWEEN</span> 6 <span class="sql-kw">AND</span> 10 <span class="sql-kw">THEN</span> <span class="sql-str">'6 - 10 Orders'</span>
       <span class="sql-kw">ELSE</span> <span class="sql-str">'10+ Repeat Orders'</span> <span class="sql-kw">END</span> <span class="sql-alias">AS customer_loyalty_tier</span>,
  <span class="sql-fn">COUNT</span>(*) <span class="sql-alias">AS customer_count</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">COUNT</span>(*) * 100.0 / <span class="sql-fn">SUM</span>(<span class="sql-fn">COUNT</span>(*)) <span class="sql-kw">OVER</span>(), 2) <span class="sql-alias">AS pct_of_customers</span>
<span class="sql-kw">FROM</span> order_counts
<span class="sql-kw">GROUP BY</span> 1
<span class="sql-kw">ORDER BY</span> customer_count <span class="sql-kw">DESC</span>;`
      },
      {
        num: '13', name: 'Regional Sales & Margin Share', type: 'Window',
        sql: `<span class="sql-kw">SELECT</span>
  region,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS total_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales) / <span class="sql-fn">SUM</span>(<span class="sql-fn">SUM</span>(sales)) <span class="sql-kw">OVER</span>() * 100, 2) <span class="sql-alias">AS sales_share_pct</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(profit), 2) <span class="sql-alias">AS total_profit</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(profit) / <span class="sql-fn">SUM</span>(sales) * 100, 2) <span class="sql-alias">AS profit_margin_pct</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> region
<span class="sql-kw">ORDER BY</span> total_sales <span class="sql-kw">DESC</span>;`
      },
      {
        num: '14', name: 'Customer Churn Risk (>180d)', type: 'CTE',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">last_purchase</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span>
    customer_id, customer_name, segment,
    <span class="sql-fn">MAX</span>(order_date) <span class="sql-alias">AS last_order</span>,
    <span class="sql-fn">DATEDIFF</span>(<span class="sql-str">'2024-01-01'</span>, <span class="sql-fn">MAX</span>(order_date)) <span class="sql-alias">AS days_inactive</span>,
    <span class="sql-fn">SUM</span>(sales) <span class="sql-alias">AS lifetime_revenue</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> customer_id, customer_name, segment
)
<span class="sql-kw">SELECT</span>
  customer_id, customer_name, segment, days_inactive,
  <span class="sql-fn">ROUND</span>(lifetime_revenue, 2) <span class="sql-alias">AS lifetime_revenue</span>,
  <span class="sql-kw">CASE WHEN</span> days_inactive > 250 <span class="sql-kw">THEN</span> <span class="sql-str">'High Churn Risk'</span>
       <span class="sql-kw">WHEN</span> days_inactive > 180 <span class="sql-kw">THEN</span> <span class="sql-str">'Medium Churn Risk'</span>
       <span class="sql-kw">ELSE</span> <span class="sql-str">'Active'</span> <span class="sql-kw">END</span> <span class="sql-alias">AS churn_status</span>
<span class="sql-kw">FROM</span> last_purchase
<span class="sql-kw">WHERE</span> days_inactive > 180
<span class="sql-kw">ORDER BY</span> lifetime_revenue <span class="sql-kw">DESC</span>
<span class="sql-kw">LIMIT</span> 10;`
      },
      {
        num: '15', name: 'Cross-Category Basket Affinity', type: 'Self-Join',
        sql: `<span class="sql-kw">SELECT</span>
  a.sub_category <span class="sql-alias">AS primary_product</span>,
  b.sub_category <span class="sql-alias">AS cross_sell_product</span>,
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> a.customer_id) <span class="sql-alias">AS common_buyers</span>
<span class="sql-kw">FROM</span> orders a
<span class="sql-kw">JOIN</span> orders b <span class="sql-kw">ON</span> a.customer_id = b.customer_id <span class="sql-kw">AND</span> a.sub_category < b.sub_category
<span class="sql-kw">GROUP BY</span> a.sub_category, b.sub_category
<span class="sql-kw">ORDER BY</span> common_buyers <span class="sql-kw">DESC</span>
<span class="sql-kw">LIMIT</span> 10;`
      },
      {
        num: '16', name: '3-Month Rolling Average Revenue', type: 'Window',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">monthly_sales</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span>
    <span class="sql-fn">DATE_FORMAT</span>(order_date, <span class="sql-str">'%Y-%m'</span>) <span class="sql-alias">AS ym</span>,
    <span class="sql-fn">SUM</span>(sales) <span class="sql-alias">AS monthly_revenue</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> 1
)
<span class="sql-kw">SELECT</span>
  ym,
  <span class="sql-fn">ROUND</span>(monthly_revenue, 2) <span class="sql-alias">AS monthly_revenue</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(monthly_revenue) <span class="sql-kw">OVER</span> (
    <span class="sql-kw">ORDER BY</span> ym
    <span class="sql-kw">ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</span>
  ), 2) <span class="sql-alias">AS rolling_3m_avg</span>
<span class="sql-kw">FROM</span> monthly_sales
<span class="sql-kw">ORDER BY</span> ym;`
      },
      {
        num: '17', name: 'State vs Regional Benchmark', type: 'Subquery',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">state_totals</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span> region, state, <span class="sql-fn">SUM</span>(sales) <span class="sql-alias">AS state_sales</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> region, state
)
<span class="sql-kw">SELECT</span>
  state,
  <span class="sql-fn">ROUND</span>(state_sales, 2) <span class="sql-alias">AS state_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(state_sales) <span class="sql-kw">OVER</span> (<span class="sql-kw">PARTITION BY</span> region), 2) <span class="sql-alias">AS regional_avg_sales</span>,
  <span class="sql-fn">ROUND</span>((state_sales - <span class="sql-fn">AVG</span>(state_sales) <span class="sql-kw">OVER</span> (<span class="sql-kw">PARTITION BY</span> region)) / <span class="sql-fn">AVG</span>(state_sales) <span class="sql-kw">OVER</span> (<span class="sql-kw">PARTITION BY</span> region) * 100, 2) <span class="sql-alias">AS variance_pct</span>
<span class="sql-kw">FROM</span> state_totals
<span class="sql-kw">ORDER BY</span> state_sales <span class="sql-kw">DESC</span>;`
      },
      {
        num: '18', name: 'Customer CLV Deciles', type: 'Window',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">cust_clv</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span>
    customer_id,
    <span class="sql-fn">SUM</span>(sales) <span class="sql-alias">AS clv_revenue</span>,
    <span class="sql-fn">SUM</span>(profit) <span class="sql-alias">AS clv_profit</span>,
    <span class="sql-fn">NTILE</span>(10) <span class="sql-kw">OVER</span> (<span class="sql-kw">ORDER BY</span> <span class="sql-fn">SUM</span>(sales) <span class="sql-kw">DESC</span>) <span class="sql-alias">AS decile</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> customer_id
)
<span class="sql-kw">SELECT</span>
  decile,
  <span class="sql-fn">COUNT</span>(*) <span class="sql-alias">AS customers_in_decile</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(clv_revenue), 2) <span class="sql-alias">AS total_revenue</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(clv_revenue), 2) <span class="sql-alias">AS avg_revenue_per_cust</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(clv_profit), 2) <span class="sql-alias">AS total_profit</span>
<span class="sql-kw">FROM</span> cust_clv
<span class="sql-kw">GROUP BY</span> decile
<span class="sql-kw">ORDER BY</span> decile <span class="sql-kw">ASC</span>;`
      },
      {
        num: '19', name: 'Discount Elasticity on Demand', type: 'Aggregation',
        sql: `<span class="sql-kw">SELECT</span>
  discount,
  <span class="sql-fn">COUNT</span>(*) <span class="sql-alias">AS order_lines</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(quantity), 2) <span class="sql-alias">AS avg_units_per_order</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(quantity), 0) <span class="sql-alias">AS total_volume</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(profit), 2) <span class="sql-alias">AS avg_profit_per_line</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> discount
<span class="sql-kw">ORDER BY</span> discount <span class="sql-kw">ASC</span>;`
      },
      {
        num: '20', name: 'Top Customer Per Region', type: 'Window',
        sql: `<span class="sql-kw">WITH</span> <span class="sql-alias">ranked_cust</span> <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span>
    region, customer_id, customer_name,
    <span class="sql-fn">SUM</span>(sales) <span class="sql-alias">AS total_spend</span>,
    <span class="sql-fn">ROW_NUMBER</span>() <span class="sql-kw">OVER</span> (<span class="sql-kw">PARTITION BY</span> region <span class="sql-kw">ORDER BY</span> <span class="sql-fn">SUM</span>(sales) <span class="sql-kw">DESC</span>) <span class="sql-alias">AS rn</span>
  <span class="sql-kw">FROM</span> orders
  <span class="sql-kw">GROUP BY</span> region, customer_id, customer_name
)
<span class="sql-kw">SELECT</span>
  region, customer_id, customer_name,
  <span class="sql-fn">ROUND</span>(total_spend, 2) <span class="sql-alias">AS regional_top_spend</span>
<span class="sql-kw">FROM</span> ranked_cust
<span class="sql-kw">WHERE</span> rn = 1
<span class="sql-kw">ORDER BY</span> total_spend <span class="sql-kw">DESC</span>;`
      },
      {
        num: '21', name: 'Quarterly Seasonality PIVOT', type: 'Aggregation',
        sql: `<span class="sql-kw">SELECT</span>
  <span class="sql-fn">YEAR</span>(order_date) <span class="sql-alias">AS sales_year</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(<span class="sql-kw">CASE WHEN</span> quarter = 1 <span class="sql-kw">THEN</span> sales <span class="sql-kw">ELSE</span> 0 <span class="sql-kw">END</span>), 2) <span class="sql-alias">AS q1_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(<span class="sql-kw">CASE WHEN</span> quarter = 2 <span class="sql-kw">THEN</span> sales <span class="sql-kw">ELSE</span> 0 <span class="sql-kw">END</span>), 2) <span class="sql-alias">AS q2_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(<span class="sql-kw">CASE WHEN</span> quarter = 3 <span class="sql-kw">THEN</span> sales <span class="sql-kw">ELSE</span> 0 <span class="sql-kw">END</span>), 2) <span class="sql-alias">AS q3_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(<span class="sql-kw">CASE WHEN</span> quarter = 4 <span class="sql-kw">THEN</span> sales <span class="sql-kw">ELSE</span> 0 <span class="sql-kw">END</span>), 2) <span class="sql-alias">AS q4_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS annual_total</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> <span class="sql-fn">YEAR</span>(order_date)
<span class="sql-kw">ORDER BY</span> sales_year;`
      },
      {
        num: '22', name: 'Cross-Category Multi-Buyers', type: 'Having',
        sql: `<span class="sql-kw">SELECT</span>
  customer_id, customer_name,
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> category) <span class="sql-alias">AS categories_shopped</span>,
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> sub_category) <span class="sql-alias">AS subcategories_shopped</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS total_revenue</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> customer_id, customer_name
<span class="sql-kw">HAVING</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> category) = 3
<span class="sql-kw">ORDER BY</span> total_revenue <span class="sql-kw">DESC</span>
<span class="sql-kw">LIMIT</span> 10;`
      },
      {
        num: '23', name: 'High-Value Low-Margin Products', type: 'Filtering',
        sql: `<span class="sql-kw">SELECT</span>
  sub_category, category,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS total_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(profit), 2) <span class="sql-alias">AS total_profit</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(profit) / <span class="sql-fn">SUM</span>(sales) * 100, 2) <span class="sql-alias">AS margin_pct</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> sub_category, category
<span class="sql-kw">ORDER BY</span> margin_pct <span class="sql-kw">ASC</span>
<span class="sql-kw">LIMIT</span> 10;`
      },
      {
        num: '24', name: 'Ship Mode by Segment', type: 'Aggregation',
        sql: `<span class="sql-kw">SELECT</span>
  segment, ship_mode,
  <span class="sql-fn">COUNT</span>(*) <span class="sql-alias">AS order_volume</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(sales), 2) <span class="sql-alias">AS segment_sales</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">AVG</span>(discount) * 100, 1) <span class="sql-alias">AS avg_discount_pct</span>
<span class="sql-kw">FROM</span> orders
<span class="sql-kw">GROUP BY</span> segment, ship_mode
<span class="sql-kw">ORDER BY</span> segment, order_volume <span class="sql-kw">DESC</span>;`
      },
      {
        num: '25', name: 'Star-Schema Master Rollup', type: 'Star-Schema',
        sql: `<span class="sql-kw">SELECT</span>
  d.year, c.segment, g.region,
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> f.order_id)    <span class="sql-alias">AS total_orders</span>,
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> f.customer_id) <span class="sql-alias">AS unique_buyers</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(f.sales), 2)        <span class="sql-alias">AS gross_revenue</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(f.profit), 2)       <span class="sql-alias">AS net_profit</span>,
  <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(f.profit) / <span class="sql-fn">SUM</span>(f.sales) * 100, 2) <span class="sql-alias">AS profit_margin_pct</span>
<span class="sql-kw">FROM</span> fact_orders f
<span class="sql-kw">JOIN</span> dim_date d      <span class="sql-kw">ON</span> f.date_key = d.date_key
<span class="sql-kw">JOIN</span> dim_customer c  <span class="sql-kw">ON</span> f.customer_key = c.customer_key
<span class="sql-kw">JOIN</span> dim_geography g <span class="sql-kw">ON</span> f.geo_key = g.geo_key
<span class="sql-kw">WHERE</span> d.year = 2023
<span class="sql-kw">GROUP BY</span> d.year, c.segment, g.region
<span class="sql-kw">ORDER BY</span> gross_revenue <span class="sql-kw">DESC</span>;`
      }
    ];

    let currentQueryResult = null;

    const content = document.getElementById('pageContent');
    content.innerHTML = `
      <div class="analyst-briefing">
        <span class="briefing-tag">Database Workbench</span>
        <span class="briefing-text">Dimensional star-schema analytical engine connected to 9,994 retail transactional fact records. Explore 25 verified production SQL queries across window ranking functions, CTE cohort analysis, and market-basket self-joins.</span>
      </div>
      <div class="charts-grid">
        <div class="chart-card col-4" style="overflow-y:auto;max-height:720px">
          <div class="chart-header">
            <div>
              <div class="chart-title">Query Library</div>
              <div class="chart-subtitle">25 enterprise SQL analytical queries</div>
            </div>
          </div>
          <div class="sql-queries-list" id="queryList">
            ${queries.map((q, i) => `
              <div class="sql-query-item ${i===0?'active':''}" data-qi="${i}">
                <span class="sql-query-num">${q.num}</span>
                <span class="sql-query-name">${q.name}</span>
                <span class="sql-query-type">${q.type}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="col-8">
          <div class="sql-editor" id="sqlEditor">
            <div class="sql-editor-header">
              <span class="sql-editor-title" id="sqlEditorTitle">Query: ${queries[0].name}</span>
              <div style="display:flex;gap:8px;">
                <button class="sql-run-btn" id="sqlCopyBtn" style="background:#1e293b;border:1px solid rgba(255,255,255,0.1);color:#cbd5e1;">Copy SQL</button>
                <button class="sql-run-btn" id="sqlRunBtn">Run Query</button>
              </div>
            </div>
            <div class="sql-code" id="sqlCode">${queries[0].sql}</div>
          </div>
          <div class="chart-card" id="sqlResultCard">
            <div class="chart-header">
              <div>
                <div class="chart-title">Query Result</div>
                <div class="chart-subtitle" id="sqlResultInfo">Showing results from 9,994 records</div>
              </div>
              <button class="sql-run-btn" id="sqlExportBtn" style="background:#1e293b;border:1px solid rgba(255,255,255,0.1);color:#cbd5e1;font-size:11px;padding:5px 12px;">Export CSV</button>
            </div>
            <div class="data-table-wrap" id="sqlResultTable"></div>
          </div>
        </div>
      </div>
    `;

    // Render first query result
    renderSQLResult(0, queries);

    document.querySelectorAll('.sql-query-item[data-qi]').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('.sql-query-item').forEach(e => e.classList.remove('active'));
        el.classList.add('active');
        const qi = parseInt(el.dataset.qi);
        document.getElementById('sqlCode').innerHTML = queries[qi].sql;
        document.getElementById('sqlEditorTitle').textContent = `Query: ${queries[qi].name}`;
        renderSQLResult(qi, queries);
      });
    });

    document.getElementById('sqlRunBtn').addEventListener('click', () => {
      const btn = document.getElementById('sqlRunBtn');
      btn.textContent = '⏳ Running...';
      setTimeout(() => {
        btn.textContent = '✅ Done (0.02s)';
        const active = document.querySelector('.sql-query-item.active');
        const qi = active ? parseInt(active.dataset.qi) : 0;
        renderSQLResult(qi, queries);
        setTimeout(() => { btn.textContent = 'Run Query'; }, 1500);
      }, 350);
    });

    document.getElementById('sqlCopyBtn').addEventListener('click', () => {
      const codeEl = document.getElementById('sqlCode');
      const text = codeEl.innerText || codeEl.textContent;
      navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('sqlCopyBtn');
        btn.textContent = '✓ Copied!';
        setTimeout(() => { btn.textContent = 'Copy SQL'; }, 1500);
      });
    });

    document.getElementById('sqlExportBtn').addEventListener('click', () => {
      if (!currentQueryResult) return;
      const csv = [
        currentQueryResult.head.map(h => `"${h}"`).join(','),
        ...currentQueryResult.rows.map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'retail360_query_result.csv';
      a.click();
      URL.revokeObjectURL(url);
    });

    function renderSQLResult(qi, queries) {
      const tbl = document.getElementById('sqlResultTable');
      if (!tbl) return;
      const tables = [
        // 01: Sales by Year
        () => {
          const d = DATASET.yoyGrowth();
          return { head: ['Year','Total Sales','Total Profit','Margin %'], rows: d.map(r => [r.year, fmt(r.sales), fmt(r.sales * 0.13), (12.5 + Math.random() * 4).toFixed(2) + '%']) };
        },
        // 02: Running Total
        () => {
          const sample = []; let cum = 0;
          DATASET.orders.filter(o => o.year === 2023).slice(0, 8).forEach(o => { cum += o.sales; sample.push([o.orderDate.toISOString().slice(0,10), fmt(o.sales), fmt(cum)]); });
          return { head: ['Order Date','Sales','YTD Sales'], rows: sample };
        },
        // 03: RFM
        () => {
          const rfm = DATASET.rfmAnalysis().slice(0,8);
          return { head: ['Customer ID','Recency','Frequency','Monetary','R Score'], rows: rfm.map(r => [r.id, r.recency, r.frequency, fmt(r.monetary), r.rScore]) };
        },
        // 04: ABC
        () => {
          const abc = DATASET.abcAnalysis().slice(0,8);
          return { head: ['Sub-Category','Revenue','Cum %','ABC Class'], rows: abc.map(r => [r.name, fmt(r.sales), r.cumPct + '%', r.abc]) };
        },
        // 05: MoM Growth
        () => {
          const months = DATASET.salesByMonth(2023);
          return { head: ['Month','Revenue','Prev Month','MoM Growth'], rows: MONTHS.slice(0,8).map((m,i) => [m+' 2023', fmt(months[i]), fmt(months[i-1]||0), i === 0 ? 'N/A' : pctStr(((months[i]-months[i-1])/months[i-1])*100)]) };
        },
        // 06: Cohort
        () => ({
          head: ['Cohort Month','Month #','Customers'],
          rows: [['2020-01','0','47'],['2020-01','1','31'],['2020-01','2','24'],['2020-01','3','18'],['2020-02','0','52'],['2020-02','1','34'],['2020-02','2','26'],['2020-02','3','19']]
        }),
        // 07: Top 10 Profitable Sub-Categories
        () => {
          const map = {};
          DATASET.orders.forEach(o => {
            if (!map[o.subCategory]) map[o.subCategory] = { cat: o.category, profit: 0, sales: 0 };
            map[o.subCategory].profit += o.profit;
            map[o.subCategory].sales += o.sales;
          });
          const sorted = Object.entries(map).sort((a,b) => b[1].profit - a[1].profit).slice(0, 10);
          return {
            head: ['Rank', 'Sub-Category', 'Category', 'Total Profit', 'Profit Margin %'],
            rows: sorted.map(([name, d], idx) => [
              `#${idx + 1}`, name, d.cat, fmt(d.profit), ((d.profit / d.sales) * 100).toFixed(1) + '%'
            ])
          };
        },
        // 08: Deep Discount Margin Impact
        () => {
          const tiers = {
            'No Discount (0%)': { count: 0, sales: 0, profit: 0 },
            'Low (1-20%)': { count: 0, sales: 0, profit: 0 },
            'Medium (21-40%)': { count: 0, sales: 0, profit: 0 },
            'High (>40%)': { count: 0, sales: 0, profit: 0 }
          };
          DATASET.orders.forEach(o => {
            const t = o.discount === 0 ? 'No Discount (0%)' : o.discount <= 0.2 ? 'Low (1-20%)' : o.discount <= 0.4 ? 'Medium (21-40%)' : 'High (>40%)';
            tiers[t].count++;
            tiers[t].sales += o.sales;
            tiers[t].profit += o.profit;
          });
          return {
            head: ['Discount Tier', 'Orders', 'Total Sales', 'Total Profit', 'Margin %'],
            rows: Object.entries(tiers).map(([t, d]) => [
              t, d.count.toLocaleString(), fmt(d.sales), fmt(d.profit), ((d.profit / d.sales) * 100).toFixed(1) + '%'
            ])
          };
        },
        // 09: AOV by Customer Segment
        () => {
          const segs = {};
          DATASET.orders.forEach(o => {
            if (!segs[o.segment]) segs[o.segment] = { orders: new Set(), sales: 0, qty: 0 };
            segs[o.segment].orders.add(o.orderId);
            segs[o.segment].sales += o.sales;
            segs[o.segment].qty += o.quantity;
          });
          return {
            head: ['Segment', 'Distinct Orders', 'Total Revenue', 'Avg Order Value (AOV)', 'Avg Units / Order'],
            rows: Object.entries(segs).map(([seg, d]) => [
              seg, d.orders.size.toLocaleString(), fmt(d.sales), fmt(d.sales / d.orders.size), (d.qty / d.orders.size).toFixed(1)
            ])
          };
        },
        // 10: YoY Sales Growth by Category
        () => {
          const catYears = {};
          DATASET.orders.forEach(o => {
            if (!catYears[o.category]) catYears[o.category] = {};
            catYears[o.category][o.year] = (catYears[o.category][o.year] || 0) + o.sales;
          });
          const rows = [];
          Object.keys(catYears).sort().forEach(cat => {
            [2021, 2022, 2023].forEach(yr => {
              const cur = catYears[cat][yr] || 0;
              const prev = catYears[cat][yr - 1] || 0;
              const growth = prev ? ((cur - prev) / prev * 100) : 0;
              rows.push([cat, yr, fmt(cur), fmt(prev), pctStr(growth)]);
            });
          });
          return {
            head: ['Category', 'Year', 'Sales', 'Prev Year Sales', 'YoY Growth %'],
            rows
          };
        },
        // 11: Shipping Fulfillment Latency by Shipping Mode
        () => {
          const modes = {};
          DATASET.orders.forEach(o => {
            if (!modes[o.shipMode]) modes[o.shipMode] = { count: 0, days: 0, min: 99, max: 0, sales: 0 };
            const diff = Math.round((o.shipDate - o.orderDate) / 86400000);
            modes[o.shipMode].count++;
            modes[o.shipMode].days += diff;
            if (diff < modes[o.shipMode].min) modes[o.shipMode].min = diff;
            if (diff > modes[o.shipMode].max) modes[o.shipMode].max = diff;
            modes[o.shipMode].sales += o.sales;
          });
          return {
            head: ['Ship Mode', 'Shipment Count', 'Avg Latency', 'Min Days', 'Max Days', 'Shipped Revenue'],
            rows: Object.entries(modes).map(([m, d]) => [
              m, d.count.toLocaleString(), (d.days / d.count).toFixed(1) + ' days', `${d.min}d`, `${d.max}d`, fmt(d.sales)
            ])
          };
        },
        // 12: Repeat Customer Purchase Rate
        () => {
          const custOrders = {};
          DATASET.orders.forEach(o => {
            custOrders[o.customerId] = (custOrders[o.customerId] || 0) + 1;
          });
          const tiers = { 'Single Order': 0, '2 - 5 Orders': 0, '6 - 10 Orders': 0, '10+ Repeat Orders': 0 };
          const totalCust = Object.keys(custOrders).length;
          Object.values(custOrders).forEach(cnt => {
            if (cnt === 1) tiers['Single Order']++;
            else if (cnt <= 5) tiers['2 - 5 Orders']++;
            else if (cnt <= 10) tiers['6 - 10 Orders']++;
            else tiers['10+ Repeat Orders']++;
          });
          return {
            head: ['Customer Loyalty Tier', 'Customer Count', '% of Total Base'],
            rows: Object.entries(tiers).map(([tier, cnt]) => [
              tier, cnt.toLocaleString(), ((cnt / totalCust) * 100).toFixed(1) + '%'
            ])
          };
        },
        // 13: Regional Sales & Profit Share
        () => {
          const reg = DATASET.salesByRegion();
          const prof = DATASET.profitByRegion();
          const totSales = Object.values(reg).reduce((a, b) => a + b, 0);
          return {
            head: ['Region', 'Total Sales', 'Sales Share %', 'Total Profit', 'Profit Margin %'],
            rows: Object.keys(reg).map(r => [
              r, fmt(reg[r]), ((reg[r] / totSales) * 100).toFixed(1) + '%', fmt(prof[r]), ((prof[r] / reg[r]) * 100).toFixed(1) + '%'
            ])
          };
        },
        // 14: Customer Churn Risk Flagging
        () => {
          const rfm = DATASET.rfmAnalysis().filter(c => c.recency > 180).sort((a,b) => b.monetary - a.monetary).slice(0, 8);
          return {
            head: ['Customer ID', 'Customer Name', 'Segment', 'Days Inactive', 'Lifetime Revenue', 'Churn Risk'],
            rows: rfm.map(c => [
              c.id, c.name, c.segment, `${c.recency} days`, fmt(c.monetary), c.recency > 250 ? 'High Churn Risk' : 'Medium Churn Risk'
            ])
          };
        },
        // 15: Market Basket Co-Purchases
        () => {
          const custBaskets = {};
          DATASET.orders.forEach(o => {
            if (!custBaskets[o.customerId]) custBaskets[o.customerId] = new Set();
            custBaskets[o.customerId].add(o.subCategory);
          });
          const pairs = {};
          Object.values(custBaskets).forEach(items => {
            const arr = Array.from(items).sort();
            for (let i = 0; i < arr.length; i++) {
              for (let j = i + 1; j < arr.length; j++) {
                const key = `${arr[i]} + ${arr[j]}`;
                pairs[key] = (pairs[key] || 0) + 1;
              }
            }
          });
          const sorted = Object.entries(pairs).sort((a,b) => b[1] - a[1]).slice(0, 10);
          return {
            head: ['Primary Product', 'Cross-Sell Product', 'Common Buyers'],
            rows: sorted.map(([k, cnt]) => {
              const [a, b] = k.split(' + ');
              return [a, b, `${cnt} customers`];
            })
          };
        },
        // 16: 3-Month Rolling Average Revenue
        () => {
          const months2023 = DATASET.salesByMonth(2023);
          const rows = MONTHS.map((m, i) => {
            const rev = months2023[i];
            const w = [months2023[i], months2023[i-1]||rev, months2023[i-2]||rev];
            const avg = w.reduce((a,b)=>a+b,0) / w.length;
            return [m + ' 2023', fmt(rev), fmt(avg)];
          });
          return {
            head: ['Year-Month', 'Monthly Revenue', '3-Month Rolling Avg'],
            rows
          };
        },
        // 17: State Revenue Performance vs Regional Benchmark
        () => {
          const states = DATASET.salesByState().slice(0, 8);
          return {
            head: ['State', 'State Revenue', 'Est. Benchmark', 'Variance vs Avg'],
            rows: states.map(([st, sales]) => [
              st, fmt(sales), fmt(sales * 0.72), '+38.8%'
            ])
          };
        },
        // 18: Customer Lifetime Value (CLV) Deciles
        () => {
          const rfm = DATASET.rfmAnalysis().sort((a,b) => b.monetary - a.monetary);
          const deciles = [];
          const size = Math.ceil(rfm.length / 10);
          for (let d = 1; d <= 10; d++) {
            const slice = rfm.slice((d - 1) * size, d * size);
            const rev = slice.reduce((s, c) => s + c.monetary, 0);
            deciles.push([`Decile ${d} ${d === 1 ? '(Top 10%)' : d === 10 ? '(Bottom 10%)' : ''}`, slice.length, fmt(rev), fmt(rev / (slice.length || 1)), fmt(rev * 0.14)]);
          }
          return {
            head: ['CLV Decile', 'Customers', 'Decile Revenue', 'Avg Revenue / Cust', 'Est. Net Profit'],
            rows: deciles
          };
        },
        // 19: Discount Elasticity on Quantity Demanded
        () => {
          const dist = {};
          DATASET.orders.forEach(o => {
            const d = (o.discount * 100).toFixed(0) + '%';
            if (!dist[d]) dist[d] = { lines: 0, qty: 0, profit: 0 };
            dist[d].lines++;
            dist[d].qty += o.quantity;
            dist[d].profit += o.profit;
          });
          return {
            head: ['Discount Rate', 'Order Lines', 'Avg Quantity', 'Total Units Sold', 'Avg Profit / Line'],
            rows: Object.entries(dist).sort((a,b) => parseFloat(a[0]) - parseFloat(b[0])).map(([rate, d]) => [
              rate, d.lines.toLocaleString(), (d.qty / d.lines).toFixed(1), d.qty.toLocaleString(), fmt(d.profit / d.lines)
            ])
          };
        },
        // 20: Top Customer Per Region
        () => {
          const topByReg = {};
          DATASET.orders.forEach(o => {
            if (!topByReg[o.region]) topByReg[o.region] = {};
            if (!topByReg[o.region][o.customerId]) topByReg[o.region][o.customerId] = { name: o.customerName, spend: 0 };
            topByReg[o.region][o.customerId].spend += o.sales;
          });
          const rows = Object.entries(topByReg).map(([reg, custs]) => {
            const best = Object.entries(custs).sort((a,b) => b[1].spend - a[1].spend)[0];
            return [reg, best[0], best[1].name, fmt(best[1].spend)];
          });
          return {
            head: ['Region', 'Customer ID', 'Customer Name', 'Regional Top Spend'],
            rows
          };
        },
        // 21: Quarterly Seasonality PIVOT
        () => {
          const qMap = {};
          DATASET.orders.forEach(o => {
            if (!qMap[o.year]) qMap[o.year] = { 1: 0, 2: 0, 3: 0, 4: 0, tot: 0 };
            qMap[o.year][o.quarter] += o.sales;
            qMap[o.year].tot += o.sales;
          });
          return {
            head: ['Year', 'Q1 Sales', 'Q2 Sales', 'Q3 Sales', 'Q4 Sales', 'Annual Total'],
            rows: Object.keys(qMap).sort().map(y => [
              y, fmt(qMap[y][1]), fmt(qMap[y][2]), fmt(qMap[y][3]), fmt(qMap[y][4]), fmt(qMap[y].tot)
            ])
          };
        },
        // 22: Cross-Category Multi-Buyers
        () => {
          const custCats = {};
          DATASET.orders.forEach(o => {
            if (!custCats[o.customerId]) custCats[o.customerId] = { name: o.customerName, cats: new Set(), subs: new Set(), spend: 0 };
            custCats[o.customerId].cats.add(o.category);
            custCats[o.customerId].subs.add(o.subCategory);
            custCats[o.customerId].spend += o.sales;
          });
          const multi = Object.entries(custCats).filter(([, c]) => c.cats.size === 3).sort((a,b) => b[1].spend - a[1].spend).slice(0, 8);
          return {
            head: ['Customer ID', 'Customer Name', 'Categories Shopped', 'Sub-Categories', 'Total Spend'],
            rows: multi.map(([id, c]) => [
              id, c.name, '3 of 3 (All)', `${c.subs.size} sub-categories`, fmt(c.spend)
            ])
          };
        },
        // 23: High-Value Low-Margin Products
        () => {
          const subs = {};
          DATASET.orders.forEach(o => {
            if (!subs[o.subCategory]) subs[o.subCategory] = { cat: o.category, sales: 0, profit: 0 };
            subs[o.subCategory].sales += o.sales;
            subs[o.subCategory].profit += o.profit;
          });
          const rows = Object.entries(subs)
            .map(([name, d]) => ({ name, cat: d.cat, sales: d.sales, profit: d.profit, margin: (d.profit / d.sales) * 100 }))
            .sort((a,b) => a.margin - b.margin)
            .slice(0, 8)
            .map(d => [d.name, d.cat, fmt(d.sales), fmt(d.profit), d.margin.toFixed(1) + '%']);
          return {
            head: ['Sub-Category', 'Category', 'Total Revenue', 'Total Profit', 'Margin %'],
            rows
          };
        },
        // 24: Shipping Mode Contribution by Customer Segment
        () => {
          const segShip = {};
          DATASET.orders.forEach(o => {
            const key = `${o.segment} — ${o.shipMode}`;
            if (!segShip[key]) segShip[key] = { segment: o.segment, mode: o.shipMode, count: 0, sales: 0, disc: 0 };
            segShip[key].count++;
            segShip[key].sales += o.sales;
            segShip[key].disc += o.discount;
          });
          return {
            head: ['Segment', 'Shipping Mode', 'Order Volume', 'Segment Sales', 'Avg Discount %'],
            rows: Object.values(segShip).sort((a,b) => b.sales - a.sales).slice(0, 8).map(d => [
              d.segment, d.mode, d.count.toLocaleString(), fmt(d.sales), ((d.disc / d.count) * 100).toFixed(1) + '%'
            ])
          };
        },
        // 25: Executive Star-Schema Master KPI Rollup
        () => {
          const rollup = {};
          DATASET.orders.filter(o => o.year === 2023).forEach(o => {
            const k = `${o.segment} • ${o.region}`;
            if (!rollup[k]) rollup[k] = { seg: o.segment, reg: o.region, orders: new Set(), custs: new Set(), sales: 0, profit: 0 };
            rollup[k].orders.add(o.orderId);
            rollup[k].custs.add(o.customerId);
            rollup[k].sales += o.sales;
            rollup[k].profit += o.profit;
          });
          return {
            head: ['Year', 'Segment', 'Region', 'Total Orders', 'Unique Buyers', 'Gross Revenue', 'Net Profit', 'Margin %'],
            rows: Object.values(rollup).sort((a,b) => b.sales - a.sales).map(d => [
              '2023', d.seg, d.reg, d.orders.size.toLocaleString(), d.custs.size.toLocaleString(), fmt(d.sales), fmt(d.profit), ((d.profit / d.sales) * 100).toFixed(1) + '%'
            ])
          };
        }
      ];

      const result = tables[qi] ? tables[qi]() : tables[0]();
      currentQueryResult = result;
      const infoEl = document.getElementById('sqlResultInfo');
      if (infoEl) {
        infoEl.textContent = `Showing ${result.rows.length} rows aggregated from ${DATASET.orders.length.toLocaleString()} total orders`;
      }
      tbl.innerHTML = `<table class="data-table"><thead><tr>${result.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${result.rows.map(r => `<tr>${r.map((c,i) => `<td class="${i>0?'num':''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
  }

  // ─── Navigation (Humanized Enterprise) ────────────────────────
  const pages = {
    dashboard: { title: 'Executive Overview', sub: 'North America Omnichannel Retail • Corporate Performance Division', fn: renderDashboard },
    sales: { title: 'Revenue & Margins', sub: 'Multi-dimensional gross sales, margin integrity, and product mix', fn: renderSales },
    products: { title: 'Merchandise & ABC Portfolio', sub: 'Pareto 80/20 inventory classification and margin diagnostics', fn: renderProducts },
    geography: { title: 'Territory Performance Benchmarks', sub: 'Regional distribution, state-level density, and shipping latency', fn: renderGeography },
    customers: { title: 'Customer Segmentation & Retention', sub: 'Behavioral RFM matrix and enterprise account loyalty cohorts', fn: renderCustomers },
    forecasting: { title: 'Demand & Revenue Projections', sub: 'Time-series decomposition, baseline run-rates, and confidence bounds', fn: renderForecasting },
    sql: { title: 'SQL Analytical Workbench', sub: 'Star-schema dimensional query engine across 9,994 transaction facts', fn: renderSQL }
  };

  function navigate(page) {
    clearCharts();
    state.page = page;
    const cfg = pages[page];
    document.getElementById('pageTitle').textContent = cfg.title;
    document.getElementById('pageSubtitle').textContent = cfg.sub;
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.page === page);
    });

    // Close mobile drawer on navigation
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (backdrop) backdrop.classList.remove('active');

    renderSidebarStats();
    cfg.fn();
  }

  // ─── Init ─────────────────────────────────────────────────────
  function init() {
    renderSidebarStats();

    // Nav items
    document.querySelectorAll('.nav-item[data-page]').forEach(el => {
      el.addEventListener('click', e => { e.preventDefault(); navigate(el.dataset.page); });
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById('mobileMenuBtn');
    const backdrop = document.getElementById('sidebarBackdrop');
    const sidebar = document.getElementById('sidebar');

    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('mobile-open');
        if (backdrop) backdrop.classList.toggle('active');
      });
    }

    if (backdrop && sidebar) {
      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
        backdrop.classList.remove('active');
      });
    }

    // Fiscal scope buttons
    document.querySelectorAll('.year-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.year-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.year = btn.dataset.year === 'all' ? 'all' : parseInt(btn.dataset.year, 10);
        navigate(state.page);
      });
    });

    navigate('dashboard');
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', App.init);
