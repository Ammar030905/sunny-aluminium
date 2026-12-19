// ── LOADER ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 1200);
});
// Fallback: hide loader after 3s no matter what
setTimeout(() => document.getElementById('loader').classList.add('hidden'), 3000);

// ── ENQUIRY (localStorage cart) ─────────────────────────────────────────────
let enquiry = JSON.parse(localStorage.getItem('sa_enquiry') || '[]');

function saveEnquiry() { localStorage.setItem('sa_enquiry', JSON.stringify(enquiry)); }

function addToEnquiry(id) {
  const s = SERIES.find(x => x.id === id);
  if (!s || enquiry.find(x => x.id === id)) return;
  enquiry.push({ id: s.id, name: s.name, image: s.image, note: '' });
  saveEnquiry(); renderEnquiry(); updateCount();
}

function removeFromEnquiry(id) {
  enquiry = enquiry.filter(x => x.id !== id);
  saveEnquiry(); renderEnquiry(); updateCount();
}

function updateCount() {
  document.querySelectorAll('.enquiry-count, #navCount').forEach(el => el.textContent = enquiry.length);
}

function toggleEnquiry() {
  document.getElementById('enquiryPanel').classList.toggle('open');
}

function renderEnquiry() {
  const list = document.getElementById('epList');
  if (!enquiry.length) { list.innerHTML = '<p class="ep-empty">No items yet. Add a series below.</p>'; return; }
  list.innerHTML = enquiry.map(item => `
    <div class="ep-item">
      <img class="ep-item-img" src="${item.image}" alt="${item.name}"/>
      <div class="ep-item-info">
        <div class="ep-item-name">${item.name}</div>
        <input class="ep-item-note" value="${item.note}" placeholder="Add a note..." oninput="updateNote('${item.id}',this.value)" aria-label="Note for ${item.name}"/>
      </div>
      <button class="ep-item-remove" onclick="removeFromEnquiry('${item.id}')" aria-label="Remove">&#10005;</button>
    </div>`).join('');
}

function updateNote(id, val) {
  const item = enquiry.find(x => x.id === id);
  if (item) { item.note = val; saveEnquiry(); }
}

function sendEnquiry() {
  if (!enquiry.length) { alert('Add at least one series first.'); return; }
  const lines = enquiry.map(i => `• ${i.name}${i.note ? ' — ' + i.note : ''}`).join('\n');
  const msg = encodeURIComponent(`Hello Sunny Aluminium,\n\nI'd like a quote for:\n${lines}\n\nPlease get in touch. Thank you.`);
  window.open(`https://wa.me/${COMPANY.whatsapp}?text=${msg}`, '_blank');
}

// ── TICKER ───────────────────────────────────────────────────────────────────
(function buildTicker() {
  const track = document.getElementById('tickerTrack');
  const items = [...TICKER, ...TICKER];
  track.innerHTML = items.map(t => `<span class="ticker-item">${t}</span>`).join('');
})();

// ── ARCHES GRID ──────────────────────────────────────────────────────────────
(function buildArches() {
  const grid = document.getElementById('archesGrid');
  const archSeries = SERIES.filter(s => s.id !== 'railing');
  grid.innerHTML = archSeries.map(s => `
    <a class="arch-card" href="#profile-rail" onclick="openModal('${s.id}')" role="button">
      <div class="arch-frame">
        <svg viewBox="0 0 155 215" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 215 V90 Q8 8 77.5 8 Q147 8 147 90 V215 Z" stroke="#c9a84c" stroke-width="2" fill="none"/>
          <line x1="77.5" y1="0" x2="77.5" y2="10" stroke="#c9a84c" stroke-width="2"/>
          <circle cx="77.5" cy="4" r="4" fill="#c9a84c"/>
        </svg>
        <div class="arch-img">
          <img src="${s.image}" alt="${s.name}" loading="lazy"/>
        </div>
      </div>
      <p class="arch-label">${s.label}</p>
      <p class="img-disclaimer">Illustrative &middot; to be replaced</p>
    </a>`).join('');
})();

// ── SPACES CAROUSEL ──────────────────────────────────────────────────────────
let spaceIdx = 0;
const spaceTrack = document.getElementById('spaceTrack');

(function buildSpaces() {
  spaceTrack.innerHTML = SPACES.map((sp, i) => `
    <div class="carousel-slide">
      <img src="${sp.scene}" alt="${sp.name}" loading="lazy"/>
      <p style="position:absolute;bottom:0.5rem;left:0.75rem;font-size:0.6rem;color:rgba(255,255,255,0.5)">Illustrative &middot; to be replaced with real projects</p>
    </div>`).join('');
  renderSpacePanel();
})();

function renderSpacePanel() {
  const sp = SPACES[spaceIdx];
  document.getElementById('spaceCounter').innerHTML = `${spaceIdx + 1} of ${SPACES.length} &middot; ${sp.name}`;
  document.getElementById('componentList').innerHTML = sp.components.map(c => `
    <div class="component-item">
      <div class="component-thumb" style="background:#ddd"></div>
      <div class="component-info">
        <div class="component-name">${c}</div>
        <div class="component-qor">Quote on request</div>
      </div>
      <div class="component-actions">
        <button class="icon-btn" onclick="this.classList.toggle('active')" aria-label="Wishlist">&#9825;</button>
        <button class="icon-btn" onclick="addComponentEnquiry('${c}')" aria-label="Add">+</button>
      </div>
    </div>`).join('');
}

function addComponentEnquiry(name) {
  const id = 'comp-' + name.replace(/\s+/g,'-').toLowerCase();
  if (!enquiry.find(x => x.id === id)) {
    enquiry.push({ id, name, image: '', note: '' });
    saveEnquiry(); renderEnquiry(); updateCount();
  }
}

function addSpaceToEnquiry() {
  const sp = SPACES[spaceIdx];
  sp.components.forEach(c => addComponentEnquiry(c));
  toggleEnquiry();
}

function spaceNav(dir) {
  spaceIdx = (spaceIdx + dir + SPACES.length) % SPACES.length;
  spaceTrack.style.transform = `translateX(-${spaceIdx * 100}%)`;
  renderSpacePanel();
}

// drag support
let dragStart = null;
spaceTrack.addEventListener('mousedown', e => { dragStart = e.clientX; spaceTrack.classList.add('dragging'); });
window.addEventListener('mouseup', e => {
  if (dragStart === null) return;
  const diff = e.clientX - dragStart;
  if (Math.abs(diff) > 50) spaceNav(diff < 0 ? 1 : -1);
  dragStart = null; spaceTrack.classList.remove('dragging');
});
spaceTrack.addEventListener('touchstart', e => { dragStart = e.touches[0].clientX; }, { passive: true });
spaceTrack.addEventListener('touchend', e => {
  if (dragStart === null) return;
  const diff = e.changedTouches[0].clientX - dragStart;
  if (Math.abs(diff) > 50) spaceNav(diff < 0 ? 1 : -1);
  dragStart = null;
});

// ── FAN CARDS ────────────────────────────────────────────────────────────────
(function buildFan() {
  const container = document.getElementById('fanContainer');
  const total = SERIES.length;
  const spread = 28;
  container.innerHTML = SERIES.map((s, i) => {
    const mid = (total - 1) / 2;
    const rot = (i - mid) * spread;
    const tx = (i - mid) * 30;
    const ty = Math.abs(i - mid) * 18;
    return `
    <div class="fan-card" data-id="${s.id}" style="background:${s.color};transform:rotate(${rot}deg) translateX(${tx}px) translateY(${ty}px);z-index:${total - Math.abs(i - Math.round(mid))}"
      onclick="openModal('${s.id}')" onmousemove="tiltCard(event,this)" onmouseleave="resetTilt(this)">
      <div class="fan-bg-title">${s.label}</div>
      <img class="fan-img" src="${s.image}" alt="${s.name}" loading="lazy"/>
      <button class="fan-heart" onclick="event.stopPropagation();this.classList.toggle('active')" aria-label="Wishlist">&#9825;</button>
      <div class="fan-footer">
        <span class="fan-qor">Quote on request</span>
        <button class="fan-plus" onclick="event.stopPropagation();addToEnquiry('${s.id}')" aria-label="Add to enquiry">+</button>
      </div>
    </div>`;
  }).join('');
})();

function tiltCard(e, card) {
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const r = card.getBoundingClientRect();
  const x = ((e.clientY - r.top) / r.height - 0.5) * 16;
  const y = ((e.clientX - r.left) / r.width - 0.5) * -16;
  const base = card.dataset.baseTransform || '';
  card.style.transform = `${base} rotateX(${x}deg) rotateY(${y}deg) scale(1.06)`;
  card.style.zIndex = 20;
}
function resetTilt(card) {
  const s = SERIES.find(x => x.id === card.dataset.id);
  const i = SERIES.indexOf(s);
  const total = SERIES.length; const mid = (total - 1) / 2;
  const rot = (i - mid) * 28; const tx = (i - mid) * 30; const ty = Math.abs(i - mid) * 18;
  card.style.transform = `rotate(${rot}deg) translateX(${tx}px) translateY(${ty}px)`;
  card.style.zIndex = total - Math.abs(i - Math.round(mid));
}

// ── PROFILE RAIL ─────────────────────────────────────────────────────────────
const CATEGORIES = ['All', 'Windows', 'Sliding Doors', 'Folding Doors', 'Office Partition', 'Railing'];

(function buildRail() {
  const chips = document.getElementById('filterChips');
  chips.innerHTML = CATEGORIES.map((c, i) => {
    const count = c === 'All' ? SERIES.length : SERIES.filter(s => s.category === c).length;
    return `<button class="chip${i === 0 ? ' active' : ''}" onclick="filterRail('${c}',this)">${c} (${count})</button>`;
  }).join('');

  const samples = document.getElementById('railSamples');
  samples.innerHTML = SERIES.map(s => `
    <div class="rail-sample" data-cat="${s.category}" data-id="${s.id}" onclick="openModal('${s.id}')">
      <div class="rail-hanger"></div>
      <div class="rail-panel"><img src="${s.image}" alt="${s.name}" loading="lazy"/></div>
      <p class="rail-sample-label">${s.label}</p>
      <p class="rail-sample-qor">Get Quote</p>
    </div>`).join('');
})();

function filterRail(cat, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.rail-sample').forEach(el => {
    const show = cat === 'All' || el.dataset.cat === cat;
    el.classList.toggle('hidden', !show);
  });
}

// ── SERIES MODAL ─────────────────────────────────────────────────────────────
let modalIdx = 0;

function openModal(id) {
  modalIdx = SERIES.findIndex(s => s.id === id);
  renderModal();
  document.getElementById('seriesModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('seriesModal').classList.remove('open');
  document.body.style.overflow = '';
}

function modalNav(dir) {
  modalIdx = (modalIdx + dir + SERIES.length) % SERIES.length;
  renderModal();
}

function renderModal() {
  const s = SERIES[modalIdx];
  document.getElementById('modalImg').src = s.image;
  document.getElementById('modalImg').alt = s.name;
  document.getElementById('modalLabel').textContent = s.label;
  document.getElementById('modalTitle').textContent = s.name;
  document.getElementById('modalFinishes').innerHTML = s.finishes.map((f, i) =>
    `<button class="finish-chip${i === 0 ? ' active' : ''}" onclick="selectFinish(this)">${f}</button>`).join('');
  const msg = encodeURIComponent(`Hi, I'd like a quote for the ${s.name} system.`);
  document.getElementById('modalWA').href = `https://wa.me/${COMPANY.whatsapp}?text=${msg}`;
  document.getElementById('modalHeart').classList.remove('active');
}

function selectFinish(btn) {
  btn.closest('.finish-chips').querySelectorAll('.finish-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}

function setView(btn, view) {
  btn.closest('.view-toggle').querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function toggleModalHeart() {
  document.getElementById('modalHeart').classList.toggle('active');
}

document.addEventListener('keydown', e => {
  if (!document.getElementById('seriesModal').classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') modalNav(-1);
  if (e.key === 'ArrowRight') modalNav(1);
});

// ── SHOWROOM FILM ─────────────────────────────────────────────────────────────
const filmImgs = SERIES.map(s => s.image);

(function buildFilmCols() {
  const left = document.getElementById('filmColLeft');
  const right = document.getElementById('filmColRight');
  const doubled = [...filmImgs, ...filmImgs];
  left.innerHTML = doubled.map(src => `<img src="${src}" alt="Project" loading="lazy"/>`).join('');
  right.innerHTML = [...doubled].reverse().map(src => `<img src="${src}" alt="Project" loading="lazy"/>`).join('');
})();

let soundOn = false;
function toggleSound() {
  soundOn = !soundOn;
  document.getElementById('soundPill').innerHTML = soundOn ? '&#128266; Sound on' : '&#128263; Sound off';
}

// ── PROJECTS REELS ────────────────────────────────────────────────────────────
const REELS = [
  { num: '01', dur: '0:32', system: 'Ultra Slim', title: 'Villa Balcony Install', loc: 'Morbi, Gujarat' },
  { num: '02', dur: '0:45', system: 'Railing System', title: 'Staircase Railing', loc: 'Ahmedabad' },
  { num: '03', dur: '0:28', system: 'Office Partition', title: 'Corporate Office', loc: 'Rajkot' },
  { num: '04', dur: '0:38', system: 'Sliding Folding', title: 'Penthouse Terrace', loc: 'Surat' },
  { num: '05', dur: '0:22', system: '32mm Sliding', title: 'Shopfront Facade', loc: 'Morbi' },
];

let reelIdx = 2;
let reelAuto = null;

(function buildReels() {
  renderReels();
  reelAuto = setInterval(() => reelNav(1), 4000);
})();

function renderReels() {
  const arc = document.getElementById('reelsArc');
  arc.innerHTML = REELS.map((r, i) => {
    const isCenter = i === reelIdx;
    return `
    <div class="reel-card${isCenter ? ' center' : ''}" onclick="${isCenter ? `openReelModal(${i})` : `setReel(${i})`}">
      <div class="reel-thumb" style="background:#1a1a1a;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.2);font-size:0.75rem;aspect-ratio:9/16">
        <span>Reel ${r.num}<br/>Placeholder</span>
      </div>
      ${isCenter ? `<div class="reel-play">&#9654;</div><div class="reel-progress"><div class="reel-progress-bar"></div></div>` : ''}
      <div class="reel-info">
        <div class="reel-num">REEL ${r.num} &middot; ${r.dur}</div>
        <div class="reel-title">${r.title}</div>
        <div class="reel-meta">${r.system} &middot; ${r.loc}</div>
      </div>
    </div>`;
  }).join('');
}

function setReel(i) { reelIdx = i; renderReels(); }

function reelNav(dir) {
  reelIdx = (reelIdx + dir + REELS.length) % REELS.length;
  renderReels();
}

function toggleReelAuto() {
  const btn = document.getElementById('reelPauseBtn');
  if (reelAuto) { clearInterval(reelAuto); reelAuto = null; btn.innerHTML = '&#9654;'; }
  else { reelAuto = setInterval(() => reelNav(1), 4000); btn.innerHTML = '&#9646;&#9646;'; }
}

function openReelModal(i) {
  document.getElementById('reelModal').classList.add('open');
  document.getElementById('reelModalContent').textContent = `Reel ${REELS[i].num}: ${REELS[i].title} — placeholder until real video supplied`;
}

function closeReelModal() {
  document.getElementById('reelModal').classList.remove('open');
}

// ── SIGNATURE CAROUSEL ────────────────────────────────────────────────────────
let sigIdx = 0;

(function buildSig() { renderSig(); })();

function renderSig() {
  const car = document.getElementById('sigCarousel');
  car.innerHTML = SIGNATURE.map((s, i) => {
    const isCenter = i === sigIdx;
    return `
    <div class="sig-card${isCenter ? ' center' : ''}">
      <img src="${s.image}" alt="${s.name}" loading="lazy"/>
      ${s.popular ? '<span class="sig-popular">Popular</span>' : ''}
      <button class="sig-heart${isCenter ? '' : ''}" onclick="this.classList.toggle('active')" aria-label="Wishlist">&#9825;</button>
    </div>`;
  }).join('');
  const s = SIGNATURE[sigIdx];
  document.getElementById('sigInfo').innerHTML = `
    <div class="sig-name">${s.name}</div>
    <div class="sig-material">${s.material}</div>
    <div class="sig-finish">${s.finish}</div>
    <div class="sig-qor">Quote on request</div>
    <p style="font-size:0.6rem;color:#aaa;margin-top:0.5rem">Illustrative &middot; to be replaced with real projects</p>`;
}

function sigNav(dir) {
  sigIdx = (sigIdx + dir + SIGNATURE.length) % SIGNATURE.length;
  renderSig();
}

function addSigToEnquiry() {
  const s = SIGNATURE[sigIdx];
  const id = 'sig-' + s.name.replace(/\s+/g,'-').toLowerCase();
  if (!enquiry.find(x => x.id === id)) {
    enquiry.push({ id, name: s.name, image: s.image, note: '' });
    saveEnquiry(); renderEnquiry(); updateCount();
  }
  toggleEnquiry();
}

// ── QUOTE FORM ────────────────────────────────────────────────────────────────
function submitQuote(e) {
  e.preventDefault();
  const name = document.getElementById('qName').value.trim();
  const phone = document.getElementById('qPhone').value.trim();
  let valid = true;
  ['qName','qPhone'].forEach(id => {
    const el = document.getElementById(id);
    if (!el.value.trim()) { el.classList.add('error'); valid = false; }
    else el.classList.remove('error');
  });
  if (!valid) return;
  const product = document.getElementById('qProduct').value;
  const city = document.getElementById('qCity').value.trim();
  const size = document.getElementById('qSize').value.trim();
  const msg = document.getElementById('qMsg').value.trim();
  const text = encodeURIComponent(
    `Hello Sunny Aluminium,\n\nName: ${name}\nPhone: ${phone}${city ? '\nCity: ' + city : ''}${product ? '\nProduct: ' + product : ''}${size ? '\nSize: ' + size : ''}${msg ? '\nMessage: ' + msg : ''}\n\nPlease send me a quote. Thank you.`
  );
  window.open(`https://wa.me/${COMPANY.whatsapp}?text=${text}`, '_blank');
}

// ── INIT ──────────────────────────────────────────────────────────────────────
updateCount();
renderEnquiry();
