/* =============================================
   iApple Store — app.js
   Complete frontend application logic
   ============================================= */

'use strict';

// ================================================
//  DATA STORE
// ================================================

/** iPhone product catalogue */
const PHONES = [
  {
    id: 'iphone16promax',
    name: 'iPhone 16 Pro Max',
    tagline: 'Titanio. Potencia total.',
    badge: 'new',
    baseColor: '#2a2a2a',
    colors: ['#2a2a2a', '#8B7355', '#C0C0C0', '#1C1C1E'],
    colorNames: ['Black Titanium', 'Desert Titanium', 'Natural Titanium', 'White Titanium'],
    storage: ['256 GB', '512 GB', '1 TB'],
    price: 1199,
    screenSize: '6.9"',
    chip: 'A18 Pro',
    camera: '48 MP + 48 MP + 12 MP',
    battery: '4422 mAh / 33h',
    weight: '227 g',
    series: ['16', 'pro'],
    specs: {
      Pantalla: '6.9" Super Retina XDR, 120 Hz ProMotion',
      Chip: 'A18 Pro (3 nm, 6 núcleos CPU)',
      Cámara: 'Triple 48+48+12 MP, zoom óptico 5x',
      Batería: '4422 mAh — hasta 33h video',
      Almacenamiento: '256 GB / 512 GB / 1 TB',
      Conectividad: 'USB-C 3.0, Wi-Fi 7, 5G',
      Resistencia: 'IP68 — 6m por 30min',
      Material: 'Titanio Grado 5 + Vidrio Cerámico',
    }
  },
  {
    id: 'iphone16pro',
    name: 'iPhone 16 Pro',
    tagline: 'Cámara épica en tamaño compacto.',
    badge: 'new',
    baseColor: '#1C1C1E',
    colors: ['#1C1C1E', '#8B7355', '#C0C0C0', '#f5f5f5'],
    colorNames: ['Black Titanium', 'Desert Titanium', 'Natural Titanium', 'White Titanium'],
    storage: ['128 GB', '256 GB', '512 GB', '1 TB'],
    price: 999,
    screenSize: '6.3"',
    chip: 'A18 Pro',
    camera: '48 MP + 48 MP + 12 MP',
    battery: '3582 mAh / 27h',
    weight: '199 g',
    series: ['16', 'pro'],
    specs: {
      Pantalla: '6.3" Super Retina XDR, 120 Hz ProMotion',
      Chip: 'A18 Pro (3 nm, 6 núcleos CPU)',
      Cámara: 'Triple 48+48+12 MP, zoom óptico 5x',
      Batería: '3582 mAh — hasta 27h video',
      Almacenamiento: '128 GB – 1 TB',
      Conectividad: 'USB-C 3.0, Wi-Fi 7, 5G',
      Resistencia: 'IP68 — 6m por 30min',
      Material: 'Titanio Grado 5 + Vidrio Cerámico',
    }
  },
  {
    id: 'iphone16plus',
    name: 'iPhone 16 Plus',
    tagline: 'Gran pantalla. Larga duración.',
    badge: 'new',
    baseColor: '#f5f5f5',
    colors: ['#1C1C1E', '#f5f5f5', '#4db8ff', '#ff6b6b', '#a8e6a3'],
    colorNames: ['Black', 'White', 'Ultramarine', 'Pink', 'Teal'],
    storage: ['128 GB', '256 GB', '512 GB'],
    price: 899,
    screenSize: '6.7"',
    chip: 'A18',
    camera: '48 MP + 12 MP',
    battery: '4685 mAh / 27h',
    weight: '223 g',
    series: ['16'],
    specs: {
      Pantalla: '6.7" Super Retina XDR OLED',
      Chip: 'A18 (3 nm)',
      Cámara: 'Dual 48+12 MP, zoom óptico 2x',
      Batería: '4685 mAh — hasta 27h video',
      Almacenamiento: '128 GB / 256 GB / 512 GB',
      Conectividad: 'USB-C, Wi-Fi 7, 5G',
      Resistencia: 'IP68',
      Material: 'Aluminio + Vidrio trasero mate',
    }
  },
  {
    id: 'iphone16',
    name: 'iPhone 16',
    tagline: 'Potencia esencial, diseño premium.',
    badge: 'new',
    baseColor: '#4db8ff',
    colors: ['#4db8ff', '#ff6b6b', '#1C1C1E', '#f5f5f5', '#a8e6a3'],
    colorNames: ['Ultramarine', 'Pink', 'Black', 'White', 'Teal'],
    storage: ['128 GB', '256 GB', '512 GB'],
    price: 799,
    screenSize: '6.1"',
    chip: 'A18',
    camera: '48 MP + 12 MP',
    battery: '3561 mAh / 22h',
    weight: '170 g',
    series: ['16'],
    specs: {
      Pantalla: '6.1" Super Retina XDR OLED',
      Chip: 'A18 (3 nm)',
      Cámara: 'Dual 48+12 MP, zoom óptico 2x',
      Batería: '3561 mAh — hasta 22h video',
      Almacenamiento: '128 GB / 256 GB / 512 GB',
      Conectividad: 'USB-C, Wi-Fi 7, 5G',
      Resistencia: 'IP68',
      Material: 'Aluminio aeroespacial + Vidrio',
    }
  },
  {
    id: 'iphone15pro',
    name: 'iPhone 15 Pro',
    tagline: 'El pro de la generación anterior.',
    badge: 'popular',
    baseColor: '#8B7355',
    colors: ['#1C1C1E', '#8B7355', '#C0C0C0', '#f5f5f5'],
    colorNames: ['Black Titanium', 'Natural Titanium', 'Blue Titanium', 'White Titanium'],
    storage: ['128 GB', '256 GB', '512 GB', '1 TB'],
    price: 849,
    screenSize: '6.1"',
    chip: 'A17 Pro',
    camera: '48 MP + 12 MP + 12 MP',
    battery: '3274 mAh / 23h',
    weight: '187 g',
    series: ['15', 'pro'],
    specs: {
      Pantalla: '6.1" Super Retina XDR, 120 Hz ProMotion',
      Chip: 'A17 Pro (3 nm)',
      Cámara: 'Triple 48+12+12 MP, zoom óptico 3x',
      Batería: '3274 mAh — hasta 23h video',
      Almacenamiento: '128 GB – 1 TB',
      Conectividad: 'USB-C 3.0, Wi-Fi 6E, 5G',
      Resistencia: 'IP68',
      Material: 'Titanio Grado 5',
    }
  },
  {
    id: 'iphone15',
    name: 'iPhone 15',
    tagline: 'Generación anterior. Precio atractivo.',
    badge: null,
    baseColor: '#f9d1c5',
    colors: ['#1C1C1E', '#f5f5f5', '#F9D1C5', '#4db8ff', '#d4b8e0'],
    colorNames: ['Black', 'White', 'Pink', 'Blue', 'Yellow'],
    storage: ['128 GB', '256 GB', '512 GB'],
    price: 699,
    screenSize: '6.1"',
    chip: 'A16 Bionic',
    camera: '48 MP + 12 MP',
    battery: '3349 mAh / 20h',
    weight: '171 g',
    series: ['15'],
    specs: {
      Pantalla: '6.1" Super Retina XDR OLED',
      Chip: 'A16 Bionic',
      Cámara: 'Dual 48+12 MP, zoom óptico 2x',
      Batería: '3349 mAh — hasta 20h video',
      Almacenamiento: '128 GB / 256 GB / 512 GB',
      Conectividad: 'USB-C, Wi-Fi 6, 5G',
      Resistencia: 'IP68',
      Material: 'Aluminio + Vidrio trasero mate',
    }
  }
];

/** Accessories */
const ACCESSORIES = [
  { id: 'airpods-pro', name: 'AirPods Pro (2.ª gen)', desc: 'Cancelación activa de ruido. Modo Transparencia. Audio espacial personalizado.', price: 249, icon: '🎧', color: '#f5f5f5' },
  { id: 'charger-usbc', name: 'Adaptador USB-C 30W', desc: 'Carga rápida. Compatible con todos los iPhone 15 y 16. Diseño compacto.', price: 49, icon: '🔌', color: '#f5f5f5' },
  { id: 'cable-usbc', name: 'Cable USB-C 1 m', desc: 'Cable trenzado USB-C de alta resistencia. Compatible con datos y carga rápida.', price: 29, icon: '🔗', color: '#4db8ff' },
  { id: 'magsafe', name: 'MagSafe Charger', desc: 'Carga inalámbrica magnética de 15W. Se alinea perfectamente con tu iPhone.', price: 39, icon: '🧲', color: '#f5f5f5' },
  { id: 'case-clear', name: 'Case Transparente', desc: 'Protección total con diseño transparente. Muestra el color de tu iPhone.', price: 49, icon: '📱', color: 'rgba(200,220,255,0.3)' },
  { id: 'watch-series9', name: 'Watch Series 9 (inspirado)', desc: 'Monitoreo de salud avanzado. Display Always-On. Compatible con iPhone.', price: 399, icon: '⌚', color: '#1C1C1E' },
];

/** Dashboard data per period */
const DASHBOARD_DATA = {
  enero:   { ventas: 980000,  pedidos: 267, clientes: 7820, bars: [45,58,62,70,68,75,80,85,72,88,90,95] },
  febrero: { ventas: 1050000, pedidos: 290, clientes: 8100, bars: [55,62,70,75,72,78,82,88,80,92,94,98] },
  marzo:   { ventas: 1120000, pedidos: 310, clientes: 8450, bars: [60,68,72,80,78,84,86,90,88,94,96,100] },
  abril:   { ventas: 1180000, pedidos: 328, clientes: 8720, bars: [65,72,76,84,82,88,90,94,92,96,98,100] },
  mayo:    { ventas: 1248350, pedidos: 342, clientes: 8943, bars: [70,78,82,88,86,90,94,98,95,100,98,100] },
};

const RANKING_DATA = [
  { pos: 1, name: 'iPhone 16 Pro Max', sales: '4,382', growth: '+38%', top: true },
  { pos: 2, name: 'iPhone 16 Pro',     sales: '3,219', growth: '+27%', top: true },
  { pos: 3, name: 'iPhone 16',         sales: '2,841', growth: '+21%', top: false },
  { pos: 4, name: 'iPhone 15 Pro',     sales: '1,923', growth: '+12%', top: false },
  { pos: 5, name: 'iPhone 15',         sales: '1,247', growth: '+5%',  top: false },
];

const USAGE_DATA = [
  { name: 'iPhone 13', pct: 24 },
  { name: 'iPhone 14', pct: 19 },
  { name: 'iPhone 15', pct: 16 },
  { name: 'iPhone 15 Pro Max', pct: 14 },
  { name: 'iPhone 12', pct: 10 },
];

const ACTIVITY_DATA = [
  { type: 'order',   color: '#0071e3', text: '<strong>Juan G.</strong> realizó un pedido de iPhone 16 Pro Max 512 GB',         time: 'hace 2 min' },
  { type: 'cart',    color: '#a78bfa', text: '<strong>María L.</strong> agregó AirPods Pro al carrito',                           time: 'hace 5 min' },
  { type: 'support', color: '#f5a623', text: '<strong>Carlos R.</strong> abrió consulta de soporte sobre garantía',              time: 'hace 12 min' },
  { type: 'order',   color: '#0071e3', text: '<strong>Ana P.</strong> completó compra de iPhone 16 Plus + Case',                 time: 'hace 18 min' },
  { type: 'ship',    color: '#30d158', text: '<strong>Pedido #47821</strong> enviado — entrega estimada mañana',                  time: 'hace 25 min' },
  { type: 'cart',    color: '#a78bfa', text: '<strong>Lucía M.</strong> comparó iPhone 16 Pro Max vs iPhone 16 Pro',             time: 'hace 31 min' },
];

const ACCESSORY_BARS = [
  { name: 'AirPods Pro', count: '1,234', pct: 100, color: '#0071e3' },
  { name: 'MagSafe Charger', count: '987', pct: 80, color: '#a78bfa' },
  { name: 'Case Transparente', count: '743', pct: 60, color: '#30d158' },
  { name: 'Cable USB-C', count: '621', pct: 50, color: '#4db8ff' },
  { name: 'Watch Series 9', count: '458', pct: 37, color: '#f5a623' },
];

/** Phone specs for comparator */
const PHONE_SPECS_MAP = {
  iphone16promax: { display: '6.9" ProMotion 120Hz', chip: 'A18 Pro', camera: '48+48+12 MP', battery: '33h video', weight: '227 g', price: 1199, storage: '256 GB–1 TB', score: { display:100, chip:100, camera:100, battery:95, weight:40 } },
  iphone16pro:    { display: '6.3" ProMotion 120Hz', chip: 'A18 Pro', camera: '48+48+12 MP', battery: '27h video', weight: '199 g', price: 999,  storage: '128 GB–1 TB', score: { display:88, chip:100, camera:100, battery:80, weight:60 } },
  iphone16plus:   { display: '6.7" OLED',            chip: 'A18',     camera: '48+12 MP',    battery: '27h video', weight: '223 g', price: 899,  storage: '128–512 GB',  score: { display:90, chip:85,  camera:78,  battery:80, weight:45 } },
  iphone16:       { display: '6.1" OLED',            chip: 'A18',     camera: '48+12 MP',    battery: '22h video', weight: '170 g', price: 799,  storage: '128–512 GB',  score: { display:78, chip:85,  camera:78,  battery:68, weight:82 } },
  iphone15pro:    { display: '6.1" ProMotion 120Hz', chip: 'A17 Pro', camera: '48+12+12 MP', battery: '23h video', weight: '187 g', price: 849,  storage: '128 GB–1 TB', score: { display:80, chip:92,  camera:88,  battery:70, weight:74 } },
  iphone15:       { display: '6.1" OLED',            chip: 'A16',     camera: '48+12 MP',    battery: '20h video', weight: '171 g', price: 699,  storage: '128–512 GB',  score: { display:76, chip:78,  camera:72,  battery:62, weight:80 } },
};

// ================================================
//  STATE
// ================================================
let cart = [];
let currentFilter = 'all';
let currentPeriod = 'mayo';

// ================================================
//  UTILS
// ================================================

/** Format currency */
const fmt = (n) => '$' + n.toLocaleString('en-US');

/** Create SVG phone mockup */
function createPhoneSVG(color = '#1C1C1E', screenColor = '#0a0f1e', size = 'card') {
  const w = size === 'modal' ? 140 : 100;
  const h = size === 'modal' ? 280 : 200;
  const rx = size === 'modal' ? 22 : 16;
  const isLight = isLightColor(color);
  const textColor = isLight ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.7)';

  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="body_${Math.random().toString(36).slice(2,7)}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${lightenColor(color, 20)}"/>
        <stop offset="100%" stop-color="${color}"/>
      </linearGradient>
      <linearGradient id="scr${Math.random().toString(36).slice(2,7)}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${screenColor}"/>
        <stop offset="100%" stop-color="#020508"/>
      </linearGradient>
      <filter id="sh${Math.random().toString(36).slice(2,7)}"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="rgba(0,0,0,0.35)"/></filter>
    </defs>
    <rect x="3" y="2" width="${w-6}" height="${h-4}" rx="${rx}" fill="${color}" filter="url(#sh${Math.random().toString(36).slice(2,7)})"/>
    <rect x="7" y="6" width="${w-14}" height="${h-12}" rx="${rx-4}" fill="#0a0a0a"/>
    <rect x="9" y="8" width="${w-18}" height="${h-16}" rx="${rx-6}" fill="${screenColor}"/>
    <rect x="${w/2-12}" y="11" width="24" height="7" rx="3.5" fill="#000"/>
    <rect x="9" y="8" width="${w-18}" height="${h-16}" rx="${rx-6}" fill="rgba(255,255,255,0.08)"/>
    <rect x="${w/2-10}" y="${h-12}" width="20" height="3" rx="1.5" fill="rgba(255,255,255,0.25)"/>
    <circle cx="${w/2}" cy="${h*0.48}" r="${w*0.12}" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
    <circle cx="${w/2}" cy="${h*0.48}" r="${w*0.06}" fill="rgba(77,184,255,0.3)"/>
  </svg>`;
}

/** Check if a hex color is light */
function isLightColor(hex) {
  if (!hex || hex.startsWith('rgba') || hex.startsWith('rgb')) return true;
  const c = hex.replace('#', '');
  if (c.length < 6) return true;
  const r = parseInt(c.slice(0,2),16);
  const g = parseInt(c.slice(2,4),16);
  const b = parseInt(c.slice(4,6),16);
  return (0.299*r + 0.587*g + 0.114*b) > 186;
}

/** Lighten a hex color slightly */
function lightenColor(hex, amount = 20) {
  if (!hex || !hex.startsWith('#') || hex.length < 7) return hex;
  try {
    const r = Math.min(255, parseInt(hex.slice(1,3),16) + amount);
    const g = Math.min(255, parseInt(hex.slice(3,5),16) + amount);
    const b = Math.min(255, parseInt(hex.slice(5,7),16) + amount);
    return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
  } catch(e) { return hex; }
}

// ================================================
//  NAVBAR
// ================================================
(function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const ham     = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  // Scroll handler
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveLink();
  }, { passive: true });

  // Hamburger
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) {
      ham.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });

  // Active link based on scroll
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top < 100) current = sec.id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }
})();

// ================================================
//  PARALLAX
// ================================================
(function initParallax() {
  const heroBg   = document.getElementById('hero-bg');
  const phoneWrap = document.getElementById('hero-phone-wrap');
  const futureBg  = document.getElementById('future-bg');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;

    if (heroBg) {
      heroBg.style.transform = `translateY(${sy * 0.4}px)`;
    }
    if (phoneWrap) {
      phoneWrap.style.transform = `translateY(${sy * 0.2}px)`;
    }
    if (futureBg) {
      const rect = futureBg.closest('section').getBoundingClientRect();
      const offset = -rect.top * 0.3;
      futureBg.style.transform = `translateY(${offset}px)`;
    }
  }, { passive: true });
})();

// ================================================
//  SCROLL REVEAL
// ================================================
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate counters
        if (entry.target.querySelector('.counter')) {
          entry.target.querySelectorAll('.counter').forEach(animateCounter);
        }
        if (entry.target.classList.contains('counter')) {
          animateCounter(entry.target);
        }
        // Animate bars
        entry.target.querySelectorAll('[data-bar-width]').forEach(bar => {
          setTimeout(() => {
            bar.style.width = bar.dataset.barWidth + '%';
          }, 200);
        });
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });
})();

// ================================================
//  COUNTER ANIMATION
// ================================================
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  if (!target || el.dataset.animated) return;
  el.dataset.animated = '1';

  const isPrice = el.dataset.target > 10000;
  const duration = 1600;
  const step = 16;
  let current = 0;
  const increment = target / (duration / step);

  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    if (isPrice) {
      el.textContent = '$' + Math.round(current).toLocaleString('en-US');
    } else {
      el.textContent = Math.round(current).toLocaleString('en-US');
    }
    if (current >= target) clearInterval(timer);
  }, step);
}

// ================================================
//  DASHBOARD
// ================================================
(function initDashboard() {
  renderRanking();
  renderUsage();
  renderActivity();
  renderAccessoryBars();
  renderChart(DASHBOARD_DATA[currentPeriod].bars);

  // Period filter
  document.querySelectorAll('.dashboard-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dashboard-filters .filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const period = btn.dataset.period;
      currentPeriod = period;
      const data = DASHBOARD_DATA[period];
      // Update KPIs
      const kpis = document.querySelectorAll('.kpi-value.counter');
      if (kpis[0]) { kpis[0].dataset.target = data.ventas; kpis[0].dataset.animated = ''; animateCounter(kpis[0]); }
      if (kpis[1]) { kpis[1].dataset.target = data.pedidos; kpis[1].dataset.animated = ''; animateCounter(kpis[1]); }
      if (kpis[2]) { kpis[2].dataset.target = data.clientes; kpis[2].dataset.animated = ''; animateCounter(kpis[2]); }
      renderChart(data.bars);
    });
  });

  // Observe KPI cards for counter
  const kpiObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.counter').forEach(animateCounter);
        entry.target.querySelectorAll('.usage-bar-fill, .acc-bar-fill').forEach(bar => {
          setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 300);
        });
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.kpi-grid, .dashboard-bottom').forEach(el => kpiObs.observe(el));
})();

function renderChart(bars) {
  const container = document.getElementById('sales-chart');
  if (!container) return;

  const months = ['E','F','M','A','M','J','J','A','S','O','N','D'];
  const prevBars = bars.map(v => Math.max(10, v - Math.floor(Math.random() * 20 + 5)));

  container.innerHTML = months.map((m, i) => `
    <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:4px;">
      <div class="chart-bar-group" style="height:160px;">
        <div class="chart-bar" style="background:rgba(77,184,255,0.35); height:${prevBars[i]}%; animation-delay:${i*0.05}s"></div>
        <div class="chart-bar" style="background:linear-gradient(0deg,#0071e3,#4db8ff); height:${bars[i]}%; animation-delay:${i*0.05+0.1}s"></div>
      </div>
      <span class="chart-label">${m}</span>
    </div>
  `).join('');
}

function renderRanking() {
  const list = document.getElementById('ranking-list');
  if (!list) return;
  const colors = ['gold', 'silver', 'bronze', '', ''];
  list.innerHTML = RANKING_DATA.map((item, i) => `
    <div class="ranking-item">
      <span class="rank-pos ${colors[i]}">${item.pos}</span>
      <div class="rank-info">
        <div class="rank-name">${item.name}</div>
        <div class="rank-sales">${item.sales} unidades</div>
      </div>
      ${item.top ? '<span class="rank-badge-top">Top</span>' : ''}
      <span class="rank-growth">${item.growth}</span>
    </div>
  `).join('');
}

function renderUsage() {
  const list = document.getElementById('usage-list');
  if (!list) return;
  list.innerHTML = USAGE_DATA.map(item => `
    <div class="usage-item">
      <div class="usage-header">
        <span class="usage-name">${item.name}</span>
        <span class="usage-pct">${item.pct}%</span>
      </div>
      <div class="usage-bar-bg">
        <div class="usage-bar-fill" data-width="${item.pct}" style="width:0%"></div>
      </div>
    </div>
  `).join('');
}

function renderActivity() {
  const feed = document.getElementById('activity-feed');
  if (!feed) return;
  feed.innerHTML = ACTIVITY_DATA.map(item => `
    <li class="activity-item">
      <span class="activity-dot" style="background:${item.color}"></span>
      <span class="activity-text">${item.text}</span>
      <span class="activity-time">${item.time}</span>
    </li>
  `).join('');
}

function renderAccessoryBars() {
  const wrap = document.getElementById('accessory-bars');
  if (!wrap) return;
  wrap.innerHTML = ACCESSORY_BARS.map(item => `
    <div class="acc-item">
      <div class="acc-header">
        <span>${item.name}</span>
        <span class="acc-count">${item.count}</span>
      </div>
      <div class="acc-bar-bg">
        <div class="acc-bar-fill" data-width="${item.pct}" style="width:0%; background:${item.color}"></div>
      </div>
    </div>
  `).join('');
}

// ================================================
//  PRODUCT GRID
// ================================================
function renderProducts(filter = 'all') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = PHONES.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'pro') return p.series.includes('pro');
    return p.series.includes(filter);
  });

  grid.innerHTML = filtered.map((phone, idx) => `
    <div class="product-card reveal-up" style="animation-delay:${idx * 0.08}s">
      ${phone.badge ? `<span class="product-badge badge-${phone.badge}">${phone.badge === 'new' ? 'Nuevo' : 'Popular'}</span>` : ''}
      <div class="product-phone">
        ${createPhoneSVG(phone.baseColor)}
      </div>
      <h3 class="product-name">${phone.name}</h3>
      <p class="product-tagline">${phone.tagline}</p>
      <div class="product-colors">
        ${phone.colors.slice(0,5).map((c, ci) => `
          <div class="color-dot" style="background:${c}" title="${phone.colorNames[ci]}"></div>
        `).join('')}
      </div>
      <div class="product-storage">
        ${phone.storage.map(s => `<span class="storage-tag">${s}</span>`).join('')}
      </div>
      <p class="product-price">${fmt(phone.price)}</p>
      <p class="product-price-note">Desde / mes con financiamiento</p>
      <div class="product-actions">
        <button class="btn-card btn-card--primary" onclick="addToCart('${phone.id}')">+ Carrito</button>
        <button class="btn-card btn-card--ghost" onclick="openProductModal('${phone.id}')">Detalles</button>
      </div>
    </div>
  `).join('');

  // Re-observe new cards
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  grid.querySelectorAll('.product-card').forEach(c => observer.observe(c));
}

// Product filter buttons
document.querySelectorAll('.product-filters .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.product-filters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts(currentFilter);
  });
});

// Hero CTA → buy / details
document.getElementById('hero-buy-btn')?.addEventListener('click', () => {
  addToCart('iphone16promax');
});
document.getElementById('hero-details-btn')?.addEventListener('click', () => {
  openProductModal('iphone16promax');
});

// ================================================
//  PRODUCT MODAL
// ================================================
function openProductModal(id) {
  const phone = PHONES.find(p => p.id === id);
  if (!phone) return;

  const inner = document.getElementById('modal-inner');
  inner.innerHTML = `
    <div class="modal-product-layout">
      <div class="modal-phone-wrap">
        ${createPhoneSVG(phone.baseColor, '#0a0f1e', 'modal')}
      </div>
      <div class="modal-info">
        <p class="modal-eyebrow">iApple Store — iPhone</p>
        <h2 class="modal-title">${phone.name}</h2>
        <p class="modal-tagline">${phone.tagline}</p>
        <p class="modal-price">${fmt(phone.price)}</p>
        <div class="modal-specs">
          ${Object.entries(phone.specs).map(([k,v]) => `
            <div class="modal-spec">
              <span class="spec-label">${k}</span>
              <span class="spec-value">${v}</span>
            </div>
          `).join('')}
        </div>
        <div class="modal-colors">
          <p class="modal-colors-label">Colores disponibles</p>
          <div class="modal-color-dots">
            ${phone.colors.map((c,i) => `
              <div class="color-dot" style="background:${c}; width:18px; height:18px;" title="${phone.colorNames[i]}"></div>
            `).join('')}
          </div>
        </div>
        <button class="btn-primary btn-full" onclick="addToCart('${phone.id}'); closeModal('product-modal');">
          Agregar al carrito — ${fmt(phone.price)}
        </button>
      </div>
    </div>
  `;

  openModal('product-modal');
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modal-close')?.addEventListener('click', () => closeModal('product-modal'));
document.getElementById('product-modal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal('product-modal');
});

// ================================================
//  CART
// ================================================

/** Load cart from localStorage */
function loadCart() {
  try {
    const saved = localStorage.getItem('iapple_cart');
    cart = saved ? JSON.parse(saved) : [];
  } catch(e) { cart = []; }
}

/** Save cart to localStorage */
function saveCart() {
  localStorage.setItem('iapple_cart', JSON.stringify(cart));
}

/** Add product to cart */
function addToCart(id, isAccessory = false) {
  loadCart();
  let item;
  if (isAccessory) {
    item = ACCESSORIES.find(a => a.id === id);
    if (!item) return;
    item = { id: item.id, name: item.name, price: item.price, color: item.icon, type: 'accessory' };
  } else {
    const phone = PHONES.find(p => p.id === id);
    if (!phone) return;
    item = { id: phone.id, name: phone.name, price: phone.price, color: phone.baseColor, colorName: phone.colorNames[0], type: 'phone' };
  }

  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  renderCart();
  updateCartCount();
  openCartDrawer();

  // Animate cart button
  const cartBtn = document.getElementById('cart-btn');
  cartBtn.style.transform = 'scale(1.25)';
  setTimeout(() => cartBtn.style.transform = '', 250);
}

/** Remove from cart */
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
  updateCartCount();
}

/** Change quantity */
function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
  updateCartCount();
}

/** Calculate totals */
function calcTotals() {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const tax = subtotal * 0.16;
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

/** Render cart items */
function renderCart() {
  const itemsWrap = document.getElementById('cart-items');
  const footerWrap = document.getElementById('cart-footer');

  if (cart.length === 0) {
    itemsWrap.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🛍️</span>
        <p>Tu carrito está vacío</p>
        <p style="font-size:13px; color:var(--clr-muted)">Agrega un iPhone para comenzar.</p>
      </div>`;
    footerWrap.innerHTML = '';
    return;
  }

  itemsWrap.innerHTML = cart.map(item => {
    const isPhone = item.type === 'phone';
    return `
      <div class="cart-item" id="ci-${item.id}">
        <div class="cart-item-img">
          ${isPhone
            ? createPhoneSVG(item.color, '#0a0f1e', 'card')
            : `<div style="font-size:40px; text-align:center; padding:8px">${item.color}</div>`}
        </div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-color">${item.colorName || 'Color único'}</p>
          <div class="cart-qty-controls">
            <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.id}', +1)">+</button>
          </div>
        </div>
        <div>
          <p class="cart-item-price">${fmt(item.price * item.qty)}</p>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" aria-label="Eliminar">×</button>
      </div>
    `;
  }).join('');

  const { subtotal, tax, total } = calcTotals();
  footerWrap.innerHTML = `
    <div class="cart-totals">
      <div class="cart-total-row">
        <span>Subtotal</span><span>${fmt(subtotal)}</span>
      </div>
      <div class="cart-total-row">
        <span>IVA 16%</span><span>${fmt(tax)}</span>
      </div>
      <div class="cart-total-row total">
        <span>Total</span><span>${fmt(total)}</span>
      </div>
    </div>
    <button class="btn-primary btn-full" id="checkout-open-btn">
      Finalizar compra
    </button>
  `;

  document.getElementById('checkout-open-btn')?.addEventListener('click', () => {
    closeCartDrawer();
    setTimeout(() => openCheckout(), 300);
  });
}

/** Update cart count badge */
function updateCartCount() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cart-count');
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
}

/** Open/Close cart drawer */
function openCartDrawer() {
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('cart-btn')?.addEventListener('click', openCartDrawer);
document.getElementById('cart-close')?.addEventListener('click', closeCartDrawer);
document.getElementById('cart-overlay')?.addEventListener('click', closeCartDrawer);

// ================================================
//  ACCESSORIES
// ================================================
function renderAccessories() {
  const grid = document.getElementById('accessories-grid');
  if (!grid) return;
  grid.innerHTML = ACCESSORIES.map((acc, i) => `
    <div class="accessory-card reveal-up" style="animation-delay:${i*0.07}s">
      <div class="acc-icon-wrap" style="background:${acc.color === '#f5f5f5' ? 'var(--clr-bg)' : acc.color+'22'}">
        <span style="font-size:36px">${acc.icon}</span>
      </div>
      <h3 class="acc-name">${acc.name}</h3>
      <p class="acc-desc">${acc.desc}</p>
      <p class="acc-price">${fmt(acc.price)}</p>
      <div style="display:flex; gap:8px;">
        <button class="btn-card btn-card--primary" style="flex:1; justify-content:center" onclick="addToCart('${acc.id}', true)">
          + Carrito
        </button>
      </div>
    </div>
  `).join('');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.accessory-card').forEach(c => obs.observe(c));
}

// ================================================
//  COMPARATOR
// ================================================
function renderComparator() {
  const selA = document.getElementById('compare-a');
  const selB = document.getElementById('compare-b');
  const table = document.getElementById('compare-table');
  if (!selA || !selB || !table) return;

  function update() {
    const a = PHONE_SPECS_MAP[selA.value];
    const b = PHONE_SPECS_MAP[selB.value];
    if (!a || !b) return;

    const rows = [
      { label: 'Pantalla', kA: a.display, kB: b.display, sA: null, sB: null },
      { label: 'Chip', kA: a.chip, kB: b.chip, sA: a.score.chip, sB: b.score.chip },
      { label: 'Cámara', kA: a.camera, kB: b.camera, sA: a.score.camera, sB: b.score.camera },
      { label: 'Batería', kA: a.battery, kB: b.battery, sA: a.score.battery, sB: b.score.battery },
      { label: 'Peso', kA: a.weight, kB: b.weight, sA: a.score.weight, sB: b.score.weight },
      { label: 'Almacenamiento', kA: a.storage, kB: b.storage, sA: null, sB: null },
      { label: 'Precio', kA: fmt(a.price), kB: fmt(b.price), sA: null, sB: null },
    ];

    table.innerHTML = `
      <div class="compare-row" style="background:var(--clr-bg); border-radius:12px 12px 0 0;">
        <div class="compare-cell"></div>
        <div class="compare-cell" style="font-weight:800; font-size:15px; color:var(--clr-accent)">${PHONE_SPECS_MAP[selA.value] ? selA.options[selA.selectedIndex].text : ''}</div>
        <div class="compare-cell" style="font-weight:800; font-size:15px; color:var(--clr-accent); text-align:right">${PHONE_SPECS_MAP[selB.value] ? selB.options[selB.selectedIndex].text : ''}</div>
      </div>
      ${rows.map(row => `
        <div class="compare-row">
          <div class="compare-cell">${row.label}</div>
          <div class="compare-cell">
            ${row.sA !== null ? `
              <div class="compare-bar-wrap">
                <div class="compare-bar-bg">
                  <div class="compare-bar-fill" style="width:${row.sA}%"></div>
                </div>
                <span style="font-size:12px; font-weight:700; min-width:32px">${row.kA}</span>
              </div>` : `<span>${row.kA}</span>`}
          </div>
          <div class="compare-cell">
            ${row.sB !== null ? `
              <div class="compare-bar-wrap" style="flex-direction:row-reverse">
                <div class="compare-bar-bg">
                  <div class="compare-bar-fill" style="width:${row.sB}%; background:linear-gradient(90deg,var(--clr-purple),var(--clr-accent2))"></div>
                </div>
                <span style="font-size:12px; font-weight:700; min-width:32px; text-align:right">${row.kB}</span>
              </div>` : `<span>${row.kB}</span>`}
          </div>
        </div>
      `).join('')}
    `;

    // Animate bars
    setTimeout(() => {
      table.querySelectorAll('.compare-bar-fill').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0%';
        requestAnimationFrame(() => {
          bar.style.transition = 'width 0.9s cubic-bezier(0.4,0,0.2,1)';
          bar.style.width = w;
        });
      });
    }, 100);
  }

  selA.addEventListener('change', update);
  selB.addEventListener('change', update);
  update();
}

// ================================================
//  CHECKOUT
// ================================================
function openCheckout() {
  const summary = document.getElementById('checkout-summary');
  const { subtotal, tax, total } = calcTotals();
  summary.innerHTML = `
    <div class="checkout-sum-row"><span>Subtotal (${cart.reduce((s,c)=>s+c.qty,0)} artículos)</span><span>${fmt(subtotal)}</span></div>
    <div class="checkout-sum-row"><span>IVA 16%</span><span>${fmt(tax)}</span></div>
    <div class="checkout-sum-row total"><span>Total</span><span>${fmt(total)}</span></div>
  `;
  openModal('checkout-modal');
}

document.getElementById('checkout-close')?.addEventListener('click', () => closeModal('checkout-modal'));
document.getElementById('checkout-modal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal('checkout-modal');
});

document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name  = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();
  const addr  = document.getElementById('cf-address').value.trim();

  if (!name || !email || !phone || !addr) {
    // Shake invalid fields
    [document.getElementById('cf-name'), document.getElementById('cf-email'),
     document.getElementById('cf-phone'), document.getElementById('cf-address')].forEach(f => {
      if (!f.value.trim()) {
        f.style.borderColor = '#ff453a';
        f.style.boxShadow = '0 0 0 3px rgba(255,69,58,0.15)';
        setTimeout(() => { f.style.borderColor = ''; f.style.boxShadow = ''; }, 2000);
      }
    });
    return;
  }

  // Generate order number
  const orderNum = 'IA-' + Date.now().toString(36).toUpperCase();
  document.getElementById('order-number').textContent = 'Número de pedido: ' + orderNum;

  // Clear cart
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();

  closeModal('checkout-modal');
  setTimeout(() => openModal('success-modal'), 200);
});

document.getElementById('checkout-close')?.addEventListener('click', () => closeModal('checkout-modal'));

document.getElementById('success-close')?.addEventListener('click', () => {
  closeModal('success-modal');
  document.getElementById('checkout-form')?.reset();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('success-modal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal('success-modal');
});

// ================================================
//  INIT
// ================================================
(function init() {
  loadCart();
  renderCart();
  updateCartCount();
  renderProducts('all');
  renderAccessories();
  renderComparator();
})();
