/* ═══════════════════════════════════════════════════════════
   ErisGashi — Car Browser & Detail (v4 — brand logos + real photos)
   ═══════════════════════════════════════════════════════════ */

let currentPage = 1;
let totalPages = 1;
let currentFilters = {};

function fuelClass(fuel) {
  const map = { 'Electric': 'electric', 'Hybrid': 'hybrid', 'Diesel': 'diesel' };
  return map[fuel] || '';
}
function fuelEmoji(fuel) {
  const map = { 'Petrol': '⛽', 'Diesel': '🛢️', 'Hybrid': '🔋', 'Electric': '⚡' };
  return map[fuel] || '⛽';
}
function formatPrice(p) { return '£' + p.toLocaleString('en-GB'); }

// ── Render car image: try real photo → shimmer → SVG fallback ──
function carImageHTML(car, size) {
  const svg = getCarSVG(car.body, car.brand_color || '#b8860b');
  const imgUrl = size === 'large' ? (car.image_large || car.image) : car.image;
  return `
    <div class="img-placeholder"></div>
    ${imgUrl ? `<img src="${imgUrl}" alt="${car.brand} ${car.name}" loading="lazy"
      onload="var p=this.previousElementSibling;if(p)p.remove()"
      onerror="this.remove();var p=this.previousElementSibling;if(p)p.remove();var s=this.parentElement.querySelector('.svg-fallback');if(s)s.style.display='flex'">` : ''}
    <div class="svg-fallback" style="display:${imgUrl ? 'none' : 'flex'};width:100%;height:100%;align-items:center;justify-content:center;padding:8px">
      ${svg}
    </div>`;
}

// ── Load Cars ─────────────────────────────────────────────
async function loadCars(page = 1) {
  currentPage = page;
  const grid = $('#cars-grid');
  grid.innerHTML = '<div class="loading-spinner">Loading cars...</div>';
  const params = new URLSearchParams();
  params.set('page', page); params.set('per_page', 24);
  if (currentFilters.search) params.set('search', currentFilters.search);
  if (currentFilters.brand) params.set('brand', currentFilters.brand);
  if (currentFilters.fuel) params.set('fuel', currentFilters.fuel);
  if (currentFilters.body) params.set('body', currentFilters.body);
  if (currentFilters.minPrice) params.set('min_price', currentFilters.minPrice);
  if (currentFilters.maxPrice) params.set('max_price', currentFilters.maxPrice);
  if (currentFilters.minYear) params.set('min_year', currentFilters.minYear);
  if (currentFilters.maxYear) params.set('max_year', currentFilters.maxYear);
  if (currentFilters.sort) params.set('sort', currentFilters.sort);
  try {
    const data = await api('GET', '/cars?' + params.toString());
    STATE.cars = data.cars; totalPages = data.pages;
    renderCars(data); populateFilters(data.filters);
    $('#cars-count').textContent = `${data.total} cars found`;
    $('#page-info').textContent = `Page ${data.page} of ${data.pages}`;
    $('#btn-prev').disabled = page <= 1;
    $('#btn-next').disabled = page >= data.pages;
  } catch(err) {
    grid.innerHTML = `<div class="loading-spinner">Error: ${err.message}</div>`;
  }
}

// ── Render Cards ──────────────────────────────────────────
function renderCars(data) {
  const grid = $('#cars-grid');
  if (data.cars.length === 0) {
    grid.innerHTML = '<div class="loading-spinner">No cars match your filters.</div>';
    return;
  }
  grid.innerHTML = data.cars.map(car => {
    const fuelCls = fuelClass(car.fuel);
    return `
    <div class="car-card" onclick="viewCarDetail('${car.id}')">
      <div class="car-card-image">${carImageHTML(car, 'card')}</div>
      <div class="car-card-body">
        <div class="car-card-logo">${getBrandLogo(car.brand)}</div>
        <div class="car-card-name">${car.name}</div>
        <div class="car-card-specs">
          <span class="car-card-spec">${car.year}</span>
          <span class="car-card-spec">${car.hp} HP</span>
          <span class="car-card-fuel-badge ${fuelCls}">${fuelEmoji(car.fuel)} ${car.fuel}</span>
        </div>
        <div class="car-card-footer">
          <span class="car-card-price">${formatPrice(car.price)}</span>
          <span class="car-card-country">${car.country} · ${car.body}</span>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ── Filters ───────────────────────────────────────────────
function populateFilters(filters) {
  const bs = $('#filter-brand');
  if (bs.children.length <= 1) filters.brands.forEach(b => { const o = document.createElement('option'); o.value = b; o.textContent = b; bs.appendChild(o); });
  const bd = $('#filter-body');
  if (bd.children.length <= 1) filters.bodies.forEach(b => { const o = document.createElement('option'); o.value = b; o.textContent = b; bd.appendChild(o); });
}

document.addEventListener('DOMContentLoaded', () => {
  $('#btn-search').addEventListener('click', () => { currentFilters.search = $('#search-input').value.trim(); currentPage = 1; loadCars(1); });
  $('#search-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { currentFilters.search = $('#search-input').value.trim(); currentPage = 1; loadCars(1); }});
  ['#filter-brand','#filter-fuel','#filter-body','#filter-sort'].forEach(id => {
    $(id).addEventListener('change', function() { currentFilters[id.replace('#filter-','')] = this.value; currentPage = 1; loadCars(1); });
  });
  let ft;
  ['#filter-min-price','#filter-max-price','#filter-min-year','#filter-max-year'].forEach(id => {
    $(id).addEventListener('input', () => { clearTimeout(ft); ft = setTimeout(() => {
      currentFilters.minPrice = $('#filter-min-price').value || null;
      currentFilters.maxPrice = $('#filter-max-price').value || null;
      currentFilters.minYear = $('#filter-min-year').value || null;
      currentFilters.maxYear = $('#filter-max-year').value || null;
      currentPage = 1; loadCars(1);
    }, 400); });
  });
  $('#btn-reset-filters').addEventListener('click', () => {
    currentFilters = {}; $('#search-input').value = '';
    ['#filter-brand','#filter-fuel','#filter-body'].forEach(id => $(id).value = '');
    ['#filter-min-price','#filter-max-price','#filter-min-year','#filter-max-year'].forEach(id => $(id).value = '');
    $('#filter-sort').value = 'name'; currentPage = 1; loadCars(1);
  });
  $('#btn-prev').addEventListener('click', () => { if (currentPage > 1) loadCars(currentPage - 1); });
  $('#btn-next').addEventListener('click', () => { if (currentPage < totalPages) loadCars(currentPage + 1); });
});

// ── Detail View ───────────────────────────────────────────
async function viewCarDetail(carId) {
  showScreen('detail');
  try {
    const data = await api('GET', '/cars/' + carId);
    const car = data.car;
    const svg = getCarSVG(car.body, car.brand_color || '#b8860b');
    const imgUrl = car.image_large || car.image;
    const fuelCls = fuelClass(car.fuel);
    $('#detail-content').innerHTML = `
      <a class="detail-back" onclick="showScreen('browse');loadCars(currentPage);">← Back to browsing</a>
      <div class="detail-hero">
        <div class="detail-image">
          <div class="img-placeholder"></div>
          ${imgUrl ? `<img src="${imgUrl}" alt="${car.brand} ${car.name}" onload="var p=this.previousElementSibling;if(p)p.remove()" onerror="this.remove();var p=this.previousElementSibling;if(p)p.remove();var s=this.parentElement.querySelector('.svg-fallback');if(s)s.style.display='flex'">` : ''}
          <div class="svg-fallback" style="display:${imgUrl ? 'none' : 'flex'};width:100%;height:100%;align-items:center;justify-content:center;padding:30px">${svg}</div>
        </div>
        <div class="detail-info">
          <div class="car-card-logo" style="margin-bottom:12px">${getBrandLogo(car.brand)}</div>
          <h2 style="margin-top:0">${car.name}</h2>
          <div class="detail-price">${formatPrice(car.price)}</div>
          <p class="detail-description">${car.description}</p>
          <div class="detail-specs">
            <div class="detail-spec"><div class="detail-spec-label">Year</div><div class="detail-spec-value">${car.year}</div></div>
            <div class="detail-spec"><div class="detail-spec-label">Fuel</div><div class="detail-spec-value">${fuelEmoji(car.fuel)} ${car.fuel}</div></div>
            <div class="detail-spec"><div class="detail-spec-label">Power</div><div class="detail-spec-value">${car.hp} HP</div></div>
            <div class="detail-spec"><div class="detail-spec-label">Torque</div><div class="detail-spec-value">${car.torque_nm} Nm</div></div>
            <div class="detail-spec"><div class="detail-spec-label">0-100 km/h</div><div class="detail-spec-value">${car.zero_sixty}s</div></div>
            <div class="detail-spec"><div class="detail-spec-label">Top Speed</div><div class="detail-spec-value">${car.top_speed_kmh} km/h</div></div>
            <div class="detail-spec"><div class="detail-spec-label">Economy</div><div class="detail-spec-value">${car.fuel === 'Electric' ? 'N/A' : car.mpg + ' MPG'}</div></div>
            <div class="detail-spec"><div class="detail-spec-label">Body</div><div class="detail-spec-value">${car.body}</div></div>
          </div>
          <button class="btn btn-primary btn-lg btn-full" onclick="addToCart('${car.id}')">Add to Cart — ${formatPrice(car.price)}</button>
        </div>
      </div>`;
  } catch(err) {
    $('#detail-content').innerHTML = `<a class="detail-back" onclick="showScreen('browse');loadCars(currentPage);">← Back</a><p style="color:var(--red);text-align:center;padding:40px">Error: ${err.message}</p>`;
  }
}
