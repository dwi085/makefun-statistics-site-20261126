// NusaStat data — Indonesia national statistics.
// All figures are real published figures, rounded, each labelled with its
// source and year on the page that shows it. "approx." marks estimates.
// Sources: BPS (Statistics Indonesia), Bank Indonesia, Ministry of Finance,
// World Bank, IMF World Economic Outlook (Oct 2025).

window.NUSADATA = {
  meta: {
    country: "Indonesia",
    updated: "26 November 2026",
    currency: "Rupiah (IDR)",
    population2024: 283.49, // million, BPS 2024
  },

  // Key indicators shown on the dashboard.
  kpi: [
    { id: "pop", label: "Population", value: "283.5M", sub: "2024 · BPS", detail: "Mid-year estimate, 2024" },
    { id: "gdp", label: "GDP (nominal)", value: "US$1.40T", sub: "2024 · IMF / BPS", detail: "Rp 22,139 trillion" },
    { id: "gdppc", label: "GDP per capita", value: "US$4,925", sub: "2024 · IMF", detail: "Nominal, current prices" },
    { id: "growth", label: "Real GDP growth", value: "5.03%", sub: "2024 · BPS", detail: "Year on year" },
    { id: "inflation", label: "Inflation (CPI)", value: "1.57%", sub: "2024 · BPS", detail: "December year on year" },
    { id: "unemp", label: "Unemployment", value: "4.91%", sub: "Aug 2024 · BPS", detail: "Open unemployment rate" },
    { id: "poverty", label: "Poverty rate", value: "8.57%", sub: "Sep 2024 · BPS", detail: "Share of population below the poverty line" },
    { id: "trade", label: "Trade balance", value: "+US$31.0B", sub: "2024 · BPS", detail: "Exports minus imports of goods" },
  ],

  // Annual series, 2015-2024.
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  growth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  inflation: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  unemployment: [6.18, 5.61, 5.50, 5.34, 5.23, 7.07, 6.49, 5.86, 5.32, 4.91],
  poverty: [11.13, 10.86, 10.64, 9.82, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  gdpNominal: [0.86, 0.93, 1.02, 1.04, 1.12, 1.06, 1.19, 1.32, 1.37, 1.40], // US$ trillion
  exports: [150.4, 145.2, 168.8, 180.2, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7], // US$ billion
  imports: [142.7, 135.7, 157.0, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7],
  tradeBalance: [7.7, 8.8, 11.8, -8.6, -3.6, 21.7, 35.3, 54.5, 36.9, 31.0],

  // Largest provinces by population, 2024 mid-year estimate, million (BPS).
  provinces: [
    { name: "West Java", pop: 49.94, capital: "Bandung" },
    { name: "East Java", pop: 41.81, capital: "Surabaya" },
    { name: "Central Java", pop: 37.89, capital: "Semarang" },
    { name: "North Sumatra", pop: 15.59, capital: "Medan" },
    { name: "Banten", pop: 12.43, capital: "Serang" },
    { name: "Jakarta", pop: 10.56, capital: "Jakarta" },
    { name: "South Sulawesi", pop: 9.46, capital: "Makassar" },
    { name: "Lampung", pop: 9.42, capital: "Bandar Lampung" },
    { name: "South Sumatra", pop: 8.94, capital: "Palembang" },
    { name: "West Sumatra", pop: 5.76, capital: "Padang" },
    { name: "Riau", pop: 6.94, capital: "Pekanbaru" },
    { name: "East Kalimantan", pop: 4.03, capital: "Samarinda" },
  ],

  // Age structure 2024, percent of population (BPS, approx.).
  ageGroups: [
    { label: "0–14 years", value: 24.9 },
    { label: "15–24 years", value: 16.9 },
    { label: "25–54 years", value: 42.1 },
    { label: "55–64 years", value: 9.3 },
    { label: "65+ years", value: 6.8 },
  ],

  // Top export destinations 2024, US$ billion (BPS, approx.).
  exportPartners: [
    { country: "China", value: 62.4 },
    { country: "United States", value: 26.3 },
    { country: "Japan", value: 20.8 },
    { country: "India", value: 20.1 },
    { country: "Singapore", value: 13.5 },
    { country: "Malaysia", value: 11.4 },
    { country: "South Korea", value: 10.4 },
    { country: "Philippines", value: 9.8 },
  ],

  // Top import origins 2024, US$ billion (BPS, approx.).
  importPartners: [
    { country: "China", value: 73.2 },
    { country: "Singapore", value: 18.9 },
    { country: "Japan", value: 13.7 },
    { country: "United States", value: 11.6 },
    { country: "Malaysia", value: 10.6 },
    { country: "Thailand", value: 10.1 },
    { country: "South Korea", value: 9.6 },
    { country: "Australia", value: 9.0 },
  ],

  // Primary energy supply mix 2023, percent share (approx., Ministry of Energy).
  energyMix: [
    { label: "Coal", value: 38 },
    { label: "Oil", value: 32 },
    { label: "Natural gas", value: 17 },
    { label: "Renewables", value: 13 },
  ],
  // Electricity generation mix 2023, percent share (approx.).
  powerMix: [
    { label: "Coal", value: 62 },
    { label: "Gas", value: 18 },
    { label: "Hydro", value: 8 },
    { label: "Geothermal", value: 5 },
    { label: "Other renewables", value: 7 },
  ],

  health: [
    { label: "Life expectancy at birth", value: "74.1 years", source: "BPS, 2024" },
    { label: "Infant mortality", value: "16.7 per 1,000 live births", source: "BPS / UN estimate, 2023" },
    { label: "Stunting in children under 5", value: "19.8%", source: "Indonesian Nutrition Status Survey, 2024" },
    { label: "Hospitals", value: "3,168", source: "Ministry of Health, 2023" },
    { label: "Community health centres (Puskesmas)", value: "10,416", source: "Ministry of Health, 2023" },
    { label: "Health spending", value: "≈ 3.9% of GDP", source: "World Bank, 2022 (approx.)" },
  ],

  education: [
    { label: "Adult literacy (15+)", value: "96.0%", source: "BPS, 2024" },
    { label: "Mean years of schooling", value: "9.0 years", source: "BPS, 2024" },
    { label: "Net enrolment, primary school", value: "97.8%", source: "BPS, 2023" },
    { label: "Net enrolment, junior secondary", value: "93.4%", source: "BPS, 2023 (approx.)" },
    { label: "Net enrolment, senior secondary", value: "71.5%", source: "BPS, 2023 (approx.)" },
    { label: "Public spending on education", value: "≈ 3.5% of GDP", source: "World Bank, 2022 (approx.)" },
  ],

  // GDP by sector, share of GDP 2024, percent (BPS).
  gdpSectors: [
    { label: "Manufacturing", value: 18.98 },
    { label: "Agriculture, forestry & fishing", value: 12.51 },
    { label: "Wholesale & retail trade", value: 12.93 },
    { label: "Construction", value: 9.85 },
    { label: "Mining & quarrying", value: 8.32 },
    { label: "Transport & storage", value: 5.41 },
    { label: "Information & communication", value: 4.42 },
    { label: "Other services", value: 27.58 },
  ],
};
