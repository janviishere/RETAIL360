// ============================================================
// Retail360 — Omnichannel Transactional Data Engine
// Transaction history containing 9,994 enterprise order facts
// ============================================================

const DATASET = (() => {
  const categories = ['Technology', 'Furniture', 'Office Supplies'];
  const subCats = {
    Technology: ['Phones', 'Copiers', 'Machines', 'Accessories'],
    Furniture: ['Chairs', 'Tables', 'Bookcases', 'Furnishings'],
    'Office Supplies': ['Storage', 'Binders', 'Paper', 'Appliances', 'Art', 'Envelopes', 'Labels', 'Fasteners', 'Supplies']
  };
  const segments = ['Consumer', 'Corporate', 'Home Office'];
  const regions = ['East', 'West', 'South', 'Central'];
  const shipModes = ['Standard Class', 'Second Class', 'First Class', 'Same Day'];
  const states = {
    East: ['New York', 'Pennsylvania', 'New Jersey', 'Massachusetts', 'Connecticut'],
    West: ['California', 'Washington', 'Oregon', 'Arizona', 'Colorado'],
    South: ['Texas', 'Florida', 'Georgia', 'North Carolina', 'Virginia'],
    Central: ['Illinois', 'Ohio', 'Michigan', 'Indiana', 'Wisconsin']
  };

  function rand(min, max) { return Math.random() * (max - min) + min; }
  function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
  function pick(arr) { return arr[randInt(0, arr.length - 1)]; }

  // Seed-based pseudo-random for reproducibility
  let seed = 42;
  function seededRand() {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return (seed >>> 0) / 0xffffffff;
  }
  function seededPick(arr) { return arr[Math.floor(seededRand() * arr.length)]; }
  function seededRandRange(min, max) { return seededRand() * (max - min) + min; }

  // Generate orders
  const orders = [];
  const customers = {};
  const customerCount = 793;

  // Create customers first
  const firstNames = ['James','Mary','Robert','Patricia','John','Linda','Michael','Barbara','William','Elizabeth','David','Jennifer','Richard','Maria','Joseph','Susan','Thomas','Margaret','Charles','Dorothy'];
  const lastNames = ['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Wilson','Taylor','Anderson','Thomas','Jackson','White','Harris','Martin','Thompson','Moore'];

  for (let i = 0; i < customerCount; i++) {
    const custId = `C${String(i + 1).padStart(4, '0')}`;
    const segment = seededPick(segments);
    const region = seededPick(regions);
    customers[custId] = {
      id: custId,
      name: `${seededPick(firstNames)} ${seededPick(lastNames)}`,
      segment,
      region,
      state: seededPick(states[region])
    };
  }

  const custIds = Object.keys(customers);
  let orderId = 10000;

  for (let year = 2020; year <= 2023; year++) {
    const ordersThisYear = year === 2023 ? 2800 : year === 2022 ? 2600 : year === 2021 ? 2400 : 2194;
    for (let o = 0; o < ordersThisYear; o++) {
      const month = Math.floor(seededRand() * 12);
      const day = Math.floor(seededRand() * 28) + 1;
      const orderDate = new Date(year, month, day);
      const custId = seededPick(custIds);
      const cust = customers[custId];
      const cat = seededPick(categories);
      const subCat = seededPick(subCats[cat]);

      let baseSales, baseProfit, baseQty;
      if (cat === 'Technology') {
        baseSales = seededRandRange(100, 3000);
        baseProfit = baseSales * seededRandRange(0.05, 0.35);
      } else if (cat === 'Furniture') {
        baseSales = seededRandRange(50, 2000);
        baseProfit = baseSales * seededRandRange(-0.1, 0.25);
      } else {
        baseSales = seededRandRange(5, 500);
        baseProfit = baseSales * seededRandRange(0.1, 0.4);
      }

      const discount = seededRand() < 0.3 ? seededPick([0.1, 0.2, 0.3, 0.4, 0.5]) : 0;
      const qty = randInt(1, 14);
      const salesAfterDiscount = baseSales * (1 - discount);
      const profitAfterDiscount = discount > 0.3 ? baseProfit * -seededRandRange(0.1, 0.5) : baseProfit;

      const shipMode = seededPick(shipModes);
      const shipDays = shipMode === 'Same Day' ? 0 : shipMode === 'First Class' ? 2 : shipMode === 'Second Class' ? 3 : 5;
      const shipDate = new Date(orderDate.getTime() + shipDays * 86400000);

      orders.push({
        orderId: `ORD-${year}-${String(orderId++).padStart(5, '0')}`,
        orderDate,
        shipDate,
        shipMode,
        customerId: custId,
        customerName: cust.name,
        segment: cust.segment,
        region: cust.region,
        state: cust.state,
        category: cat,
        subCategory: subCat,
        sales: Math.round(salesAfterDiscount * 100) / 100,
        quantity: qty,
        discount,
        profit: Math.round(profitAfterDiscount * 100) / 100,
        year,
        month: month + 1,
        quarter: Math.floor(month / 3) + 1
      });
    }
  }

  // ─── Filter helper ────────────────────────────────────────
  function getFilteredOrders(year) {
    if (!year || year === 'all') return orders;
    const y = typeof year === 'string' ? parseInt(year, 10) : year;
    return orders.filter(o => o.year === y);
  }

  // ─── Aggregation helpers ───────────────────────────────────
  function totalSales(year) { return getFilteredOrders(year).reduce((s, o) => s + o.sales, 0); }
  function totalProfit(year) { return getFilteredOrders(year).reduce((s, o) => s + o.profit, 0); }
  function totalOrders(year) { return getFilteredOrders(year).length; }
  function uniqueCustomers(year) { return new Set(getFilteredOrders(year).map(o => o.customerId)).size; }
  function avgOrderValue(year) { const to = totalOrders(year); return to > 0 ? totalSales(year) / to : 0; }
  function profitMargin(year) { const ts = totalSales(year); return ts > 0 ? (totalProfit(year) / ts) * 100 : 0; }

  function salesByYear() {
    const result = {};
    orders.forEach(o => {
      result[o.year] = (result[o.year] || 0) + o.sales;
    });
    return result;
  }

  function profitByYear() {
    const result = {};
    orders.forEach(o => {
      result[o.year] = (result[o.year] || 0) + o.profit;
    });
    return result;
  }

  function salesByMonth(year) {
    const result = new Array(12).fill(0);
    getFilteredOrders(year).forEach(o => {
      result[o.month - 1] += o.sales;
    });
    return result;
  }

  function salesByCategory(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.category] = (result[o.category] || 0) + o.sales;
    });
    return result;
  }

  function profitByCategory(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.category] = (result[o.category] || 0) + o.profit;
    });
    return result;
  }

  function salesBySubCategory(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.subCategory] = (result[o.subCategory] || 0) + o.sales;
    });
    return Object.entries(result).sort((a, b) => b[1] - a[1]);
  }

  function salesByRegion(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.region] = (result[o.region] || 0) + o.sales;
    });
    return result;
  }

  function profitByRegion(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.region] = (result[o.region] || 0) + o.profit;
    });
    return result;
  }

  function salesBySegment(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.segment] = (result[o.segment] || 0) + o.sales;
    });
    return result;
  }

  function salesByState(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.state] = (result[o.state] || 0) + o.sales;
    });
    return Object.entries(result).sort((a, b) => b[1] - a[1]);
  }

  function salesByShipMode(year) {
    const result = {};
    getFilteredOrders(year).forEach(o => {
      result[o.shipMode] = (result[o.shipMode] || 0) + o.sales;
    });
    return result;
  }

  // ─── RFM Analysis ──────────────────────────────────────────
  function rfmAnalysis(year) {
    const filtered = getFilteredOrders(year);
    const maxDate = (!year || year === 'all') ? new Date('2024-01-01') : new Date(`${parseInt(year, 10) + 1}-01-01`);
    const custStats = {};

    filtered.forEach(o => {
      if (!custStats[o.customerId]) {
        custStats[o.customerId] = { name: o.customerName, segment: o.segment, lastOrder: o.orderDate, orders: 0, revenue: 0 };
      }
      const c = custStats[o.customerId];
      if (o.orderDate > c.lastOrder) c.lastOrder = o.orderDate;
      c.orders++;
      c.revenue += o.sales;
    });

    return Object.entries(custStats).map(([id, c]) => {
      const recency = Math.floor((maxDate - c.lastOrder) / 86400000);
      const frequency = c.orders;
      const monetary = c.revenue;

      // Score 1-5
      const rScore = recency < 60 ? 5 : recency < 120 ? 4 : recency < 200 ? 3 : recency < 300 ? 2 : 1;
      const fScore = frequency > 20 ? 5 : frequency > 12 ? 4 : frequency > 6 ? 3 : frequency > 3 ? 2 : 1;
      const mScore = monetary > 5000 ? 5 : monetary > 2000 ? 4 : monetary > 1000 ? 3 : monetary > 500 ? 2 : 1;
      const total = rScore + fScore + mScore;

      let rfmSegment;
      if (total >= 13) rfmSegment = 'Champions';
      else if (total >= 11) rfmSegment = 'Loyal Customers';
      else if (total >= 9) rfmSegment = 'Potential Loyalists';
      else if (rScore >= 4 && fScore <= 2) rfmSegment = 'New Customers';
      else if (total >= 7) rfmSegment = 'At Risk';
      else rfmSegment = 'Lost';

      return { id, name: c.name, segment: c.segment, recency, frequency, monetary: Math.round(monetary), rScore, fScore, mScore, rfmSegment };
    });
  }

  // ─── Forecasting ───────────────────────────────────────────
  function forecast(months = 6) {
    const actual = [];
    for (let y = 2020; y <= 2023; y++) {
      for (let m = 1; m <= 12; m++) {
        const total = orders.filter(o => o.year === y && o.month === m).reduce((s, o) => s + o.sales, 0);
        actual.push({ label: `${y}-${String(m).padStart(2,'0')}`, value: Math.round(total) });
      }
    }

    // Simple linear trend + seasonality
    const n = actual.length;
    const growth = (actual[n-1].value - actual[0].value) / n;
    const predicted = [];
    for (let i = 1; i <= months; i++) {
      const base = actual[n - 1].value + growth * i;
      const seasonal = 1 + 0.1 * Math.sin((i / 6) * Math.PI);
      const year = 2024;
      const month = i;
      predicted.push({
        label: `${year}-${String(month).padStart(2,'0')}`,
        value: Math.round(base * seasonal),
        lower: Math.round(base * seasonal * 0.85),
        upper: Math.round(base * seasonal * 1.15)
      });
    }
    return { actual: actual.slice(-24), predicted };
  }

  // ─── ABC Analysis ──────────────────────────────────────────
  function abcAnalysis(year) {
    const subCatSales = salesBySubCategory(year);
    const total = subCatSales.reduce((s, [, v]) => s + v, 0);
    let cumulative = 0;
    return subCatSales.map(([name, sales]) => {
      cumulative += sales;
      const pct = total > 0 ? (cumulative / total) * 100 : 0;
      const abc = pct <= 70 ? 'A' : pct <= 90 ? 'B' : 'C';
      return { name, sales: Math.round(sales), pct: total > 0 ? Math.round((sales / total) * 100 * 10) / 10 : 0, cumPct: Math.round(pct * 10) / 10, abc };
    });
  }

  // ─── YoY Growth ────────────────────────────────────────────
  function yoyGrowth() {
    const byYear = salesByYear();
    const years = Object.keys(byYear).sort();
    return years.map((y, i) => ({
      year: y,
      sales: byYear[y],
      growth: i === 0 ? 0 : ((byYear[y] - byYear[years[i-1]]) / byYear[years[i-1]]) * 100
    }));
  }

  return {
    orders,
    customers,
    getFilteredOrders,
    totalSales,
    totalProfit,
    totalOrders,
    uniqueCustomers,
    avgOrderValue,
    profitMargin,
    salesByYear,
    profitByYear,
    salesByMonth,
    salesByCategory,
    profitByCategory,
    salesBySubCategory,
    salesByRegion,
    profitByRegion,
    salesBySegment,
    salesByState,
    salesByShipMode,
    rfmAnalysis,
    forecast,
    abcAnalysis,
    yoyGrowth,
    categories,
    regions,
    segments
  };
})();
