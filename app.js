'use strict';

// ════════════════════════════════════════════════════════════
// PLANT DEFINITIONS
// Care schedules and tips tuned for a south-facing 3rd-floor
// condo in downtown Victoria, BC (zone 8b, mild maritime).
// ════════════════════════════════════════════════════════════
const PLANT_DEFS = [
  {
    id: 'pothos',
    name: 'Pothos',
    latinName: 'Epipremnum aureum',
    emoji: '🌿',
    bgGradient: 'linear-gradient(135deg, #b8d9b0 0%, #8abe82 100%)',
    defaultWaterDays: 8,
    defaultFertilizeDays: 30,
    defaultRepotDays: 540,
    lightNote: 'Thrives in bright indirect light from your south window — keep it 2–3 ft back to prevent leaf scorch in summer. Victoria\'s mild sun is ideal; it will tolerate slightly lower light in winter without much fuss.',
    waterNote: 'Let the top 2 inches of soil dry out between waterings. Yellow leaves = overwatered; wilting = thirsty. In winter, cut back to every 10–12 days.',
    fertilizeNote: 'Feed monthly in spring & summer with a balanced liquid fertilizer (e.g. 20-20-20 at half strength). Skip fertilizing October through February.',
    repotNote: 'Repot every 18 months or when roots circle the bottom or poke out of the drainage holes. Spring is the best time.',
  },
  {
    id: 'anthurium',
    name: 'Anthurium',
    latinName: 'Anthurium andraeanum',
    emoji: '🌺',
    bgGradient: 'linear-gradient(135deg, #f4b8c0 0%, #e88a98 100%)',
    defaultWaterDays: 7,
    defaultFertilizeDays: 30,
    defaultRepotDays: 730,
    lightNote: 'Prefers bright indirect light — avoid direct south sun which can bleach or burn the leaves. A spot a few feet from your window, or behind a sheer curtain in summer, is perfect for getting those vibrant blooms.',
    waterNote: 'Water when the top inch of soil is dry. Keep it moist but never waterlogged — it is prone to root rot. Use room-temperature water; it dislikes cold water on its roots.',
    fertilizeNote: 'Feed every 3–4 weeks in spring & summer with a high-phosphorus fertilizer to encourage blooming. Reduce to every 6–8 weeks in fall and winter.',
    repotNote: 'Repot every 2 years or when roots appear at the soil surface. Move up only one pot size — too large a pot holds excess moisture.',
  },
  {
    id: 'dracaena-marginata',
    name: 'Dracaena',
    latinName: 'Dracaena marginata',
    emoji: '🌴',
    bgGradient: 'linear-gradient(135deg, #c9ddb8 0%, #9aba88 100%)',
    defaultWaterDays: 12,
    defaultFertilizeDays: 30,
    defaultRepotDays: 730,
    lightNote: 'Tolerates your bright south-facing light well, though indirect is ideal. Avoid harsh direct afternoon sun in midsummer. Victoria\'s mild, maritime sunshine is generally gentle enough that it will do well near the window.',
    waterNote: 'Let the top half of the soil dry before watering. Very sensitive to fluoride — brown leaf tips are a telltale sign. Use filtered water, rainwater, or let tap water sit overnight before using.',
    fertilizeNote: 'Feed monthly spring through summer with a balanced liquid fertilizer. Do not fertilize in fall or winter — it is in slow-growth mode.',
    repotNote: 'Slow grower — repot every 2 years or when visibly rootbound. Spring is best. Use well-draining potting mix.',
  },
  {
    id: 'ficus-elastica',
    name: 'Rubber Plant',
    latinName: 'Ficus elastica',
    emoji: '🍃',
    bgGradient: 'linear-gradient(135deg, #a8c990 0%, #6fa860 100%)',
    defaultWaterDays: 9,
    defaultFertilizeDays: 30,
    defaultRepotDays: 548,
    lightNote: 'Loves your bright south-facing light and can handle some gentle direct morning sun. Rotate the pot a quarter turn monthly for even, upright growth. Important: once it\'s settled and growing happily, avoid moving it — it will drop leaves in protest.',
    waterNote: 'Water when the top 1–2 inches of soil are dry. Wipe the large leaves with a damp cloth monthly to remove dust — clean leaves photosynthesize much more efficiently.',
    fertilizeNote: 'Feed monthly in spring and summer with a balanced fertilizer at half strength. Taper off in fall; skip entirely in winter.',
    repotNote: 'Repot every 1–2 years in spring when roots circle the bottom or emerge from drainage holes. It can grow quickly in your bright conditions.',
  },
  {
    id: 'norfolk-pine',
    name: 'Norfolk Island Pine',
    latinName: 'Araucaria heterophylla',
    emoji: '🌲',
    bgGradient: 'linear-gradient(135deg, #a0c898 0%, #6aaa72 100%)',
    defaultWaterDays: 9,
    defaultFertilizeDays: 60,
    defaultRepotDays: 730,
    lightNote: 'An excellent match for your south window! It loves bright light and appreciates a few hours of direct sun. Rotate it a quarter turn every month to keep its shape symmetrical — it leans strongly toward the light source.',
    waterNote: 'Keep soil evenly moist — not soggy and never fully dried out. Water when the top inch is dry. Brown lower branches (not tips) usually mean the air is too dry; mist occasionally or place a pebble tray with water nearby.',
    fertilizeNote: 'Feed every 2 months in spring and summer only, with a balanced fertilizer at half strength. Over-fertilizing causes weak, leggy growth.',
    repotNote: 'Repot every 2 years in spring. It actually prefers being slightly root-bound, so don\'t rush it. Move up only one pot size.',
  },
  {
    id: 'dracaena-fragrans',
    name: 'Corn Plant',
    latinName: 'Dracaena fragrans',
    emoji: '🌾',
    bgGradient: 'linear-gradient(135deg, #c2daa8 0%, #90bc78 100%)',
    defaultWaterDays: 12,
    defaultFertilizeDays: 30,
    defaultRepotDays: 730,
    lightNote: 'Prefers bright indirect light. Your south-facing window is great — position it slightly back from the glass or use a sheer curtain. It will tolerate lower light but won\'t grow as vigorously. Avoid deep shade for long periods.',
    waterNote: 'Let the top half of the soil dry before watering. Like the Dracaena marginata, it is very sensitive to fluoride — brown or yellow tips are the first sign. Use filtered or overnight-rested tap water.',
    fertilizeNote: 'Feed monthly in spring and summer. Skip entirely in fall and winter — feeding during dormancy causes salt buildup and weak growth.',
    repotNote: 'Slow grower — repot every 2 years in spring, or when you see roots circling the pot or pushing through the drainage holes.',
  },
  {
    id: 'spider-plant',
    name: 'Spider Plant',
    latinName: 'Chlorophytum comosum',
    emoji: '🌱',
    bgGradient: 'linear-gradient(135deg, #d0e8b8 0%, #a8d490 100%)',
    defaultWaterDays: 7,
    defaultFertilizeDays: 30,
    defaultRepotDays: 365,
    lightNote: 'Extremely adaptable — it will thrive in your bright south-facing window (indirect is best). Avoid harsh direct summer sun. In your conditions it will grow quickly and produce lots of baby "spiderettes" you can propagate.',
    waterNote: 'Keep soil lightly moist in spring & summer. Allow it to dry slightly more in winter. Very forgiving of occasional missed waterings. Brown tips can indicate fluoride sensitivity or low humidity — use filtered water if tips brown.',
    fertilizeNote: 'Feed monthly in spring and summer. Avoid over-fertilizing as it causes brown leaf tips. Half-strength is plenty.',
    repotNote: 'Fast grower — check it annually and repot when it becomes pot-bound. Those spiderettes hanging down are easy to propagate: just set them in water or moist soil.',
  },
  {
    id: 'sansevieria',
    name: 'Snake Plant',
    latinName: 'Sansevieria cylindrica',
    emoji: '🌵',
    bgGradient: 'linear-gradient(135deg, #b8ccb8 0%, #88a888 100%)',
    defaultWaterDays: 18,
    defaultFertilizeDays: 60,
    defaultRepotDays: 730,
    lightNote: 'Extremely tolerant — it can handle your direct south-facing sun with no problems. It is one of the most adaptable plants you own and is also a great air purifier. In low light it simply grows more slowly.',
    waterNote: 'Allow the soil to dry completely between waterings — even slightly past dry is fine. Root rot from overwatering is the #1 killer of snake plants. In winter, water as infrequently as every 4–6 weeks.',
    fertilizeNote: 'Very low feeder — fertilize every 2 months during the growing season only (spring & summer). Use a diluted balanced fertilizer. Never feed in winter.',
    repotNote: 'Repot every 2+ years. It actually prefers being root-bound, so only repot when roots are visibly escaping the pot. Move up only one pot size each time.',
  },
  {
    id: 'philodendron',
    name: 'Philodendron',
    latinName: 'Philodendron spp.',
    emoji: '💚',
    bgGradient: 'linear-gradient(135deg, #b0d8b0 0%, #78ba80 100%)',
    defaultWaterDays: 8,
    defaultFertilizeDays: 30,
    defaultRepotDays: 548,
    lightNote: 'Loves bright indirect light from your south window. Keep it back from the glass to avoid direct sun, which can scorch the leaves. In your warm, well-lit condo it will be a fast, rewarding grower.',
    waterNote: 'Water when the top inch of soil is dry. Yellowing leaves = overwatered; drooping or curling = thirsty. In winter, allow the soil to dry a bit more between waterings.',
    fertilizeNote: 'Feed monthly in spring and summer with a balanced liquid fertilizer. Healthy philodendrons are heavy feeders during active growth.',
    repotNote: 'Repot every 18 months or when roots circle the pot or emerge from drainage holes. Spring is ideal. Good drainage is essential — ensure the pot has holes.',
  },
];

// ════════════════════════════════════════════════════════════
// STATE & PERSISTENCE
// ════════════════════════════════════════════════════════════
const STORAGE_KEY = 'plants-app-v2';

let state = {
  plants: [],  // one entry per plant id: { id, photo, notes, waterDays, fertilizeDays, repotDays }
  log: [],     // { id, plantId, type, date }
};

let _logIdSeq = 1;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      state.plants = saved.plants || [];
      state.log    = saved.log    || [];
      _logIdSeq    = state.log.reduce((m, e) => Math.max(m, e.id || 0), 0) + 1;
    }
  } catch (e) {
    console.warn('Failed to load state:', e);
  }

  // Ensure every defined plant has a state entry (handles new plants added in updates)
  for (const def of PLANT_DEFS) {
    if (!state.plants.find(p => p.id === def.id)) {
      state.plants.push({
        id: def.id,
        photo: null,
        notes: '',
        waterDays: def.defaultWaterDays,
        fertilizeDays: def.defaultFertilizeDays,
        repotDays: def.defaultRepotDays,
      });
    }
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state (localStorage full?):', e);
    showToast('Warning: could not save — storage may be full');
  }
}

function getPlant(id)  { return state.plants.find(p => p.id === id); }
function getDef(id)    { return PLANT_DEFS.find(d => d.id === id); }

// ════════════════════════════════════════════════════════════
// DATE UTILITIES
// ════════════════════════════════════════════════════════════
function todayStr() {
  return new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'
}

function daysBetween(dateStrA, dateStrB) {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((new Date(dateStrB) - new Date(dateStrA)) / msPerDay);
}

function formatRelative(dateStr) {
  if (!dateStr) return 'Never';
  const diff = daysBetween(dateStr, todayStr());
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff <  7)  return `${diff} days ago`;
  if (diff < 14)  return '1 week ago';
  if (diff < 30)  return `${Math.floor(diff / 7)} weeks ago`;
  if (diff < 60)  return '1 month ago';
  return `${Math.floor(diff / 30)} months ago`;
}

function formatDateFull(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-CA', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

// ════════════════════════════════════════════════════════════
// CARE STATUS CALCULATIONS
// ════════════════════════════════════════════════════════════
function getLastCareDate(plantId, type) {
  const entries = state.log
    .filter(e => e.plantId === plantId && e.type === type)
    .sort((a, b) => b.date.localeCompare(a.date));
  return entries.length ? entries[0].date : null;
}

/**
 * Returns { status: 'good'|'warn'|'bad', label: string }
 * 'bad'  = overdue or never logged
 * 'warn' = due today or within 2 days
 * 'good' = not yet due
 */
function getCareStatus(plantId, type) {
  const plant     = getPlant(plantId);
  const intervalKey = type + 'Days';
  const interval  = plant[intervalKey];
  const lastDate  = getLastCareDate(plantId, type);

  if (!lastDate) {
    return { status: 'bad', label: 'Not logged' };
  }

  const daysSince    = daysBetween(lastDate, todayStr());
  const daysUntilDue = interval - daysSince;

  if (daysUntilDue < 0)  return { status: 'bad',  label: `${Math.abs(daysUntilDue)}d overdue` };
  if (daysUntilDue === 0) return { status: 'warn', label: 'Due today' };
  if (daysUntilDue <= 2)  return { status: 'warn', label: `Due in ${daysUntilDue}d` };
  return { status: 'good', label: `${daysUntilDue}d left` };
}

// ════════════════════════════════════════════════════════════
// CARE LOGGING
// ════════════════════════════════════════════════════════════
const CARE_TYPE_LABELS = { water: 'watered', fertilize: 'fertilized', repot: 'repotted' };

function logCare(plantId, type) {
  const entry = { id: _logIdSeq++, plantId, type, date: todayStr() };
  state.log.push(entry);
  saveState();

  const def = getDef(plantId);
  showToast(`${def.name} ${CARE_TYPE_LABELS[type]} ✓`);
  return entry;
}

// ════════════════════════════════════════════════════════════
// PHOTO HANDLING
// Resizes to max 600px and stores as base64 JPEG in localStorage
// ════════════════════════════════════════════════════════════
function storePhoto(plantId, file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const MAX = 600;
        let w = img.width, h = img.height;
        if (w > h) { if (w > MAX) { h = Math.round(h * MAX / w); w = MAX; } }
        else       { if (h > MAX) { w = Math.round(w * MAX / h); h = MAX; } }

        const canvas = document.createElement('canvas');
        canvas.width  = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        getPlant(plantId).photo = dataUrl;
        saveState();
        resolve(dataUrl);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ════════════════════════════════════════════════════════════
// TOAST NOTIFICATIONS
// ════════════════════════════════════════════════════════════
function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className  = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

// ════════════════════════════════════════════════════════════
// HEADER STATS
// ════════════════════════════════════════════════════════════
function updateHeaderStats() {
  let overdue = 0, dueSoon = 0;

  for (const plant of state.plants) {
    for (const type of ['water', 'fertilize', 'repot']) {
      const { status } = getCareStatus(plant.id, type);
      if (status === 'bad')  overdue++;
      if (status === 'warn') dueSoon++;
    }
  }

  const elOverdue = document.getElementById('stat-overdue');
  const elDue     = document.getElementById('stat-due');
  const elGood    = document.getElementById('stat-good');

  elOverdue.textContent = overdue > 0 ? `${overdue} overdue`  : '';
  elDue.textContent     = dueSoon > 0 ? `${dueSoon} due soon` : '';
  elGood.textContent    = (overdue === 0 && dueSoon === 0) ? 'All plants happy ✓' : '';
}

// ════════════════════════════════════════════════════════════
// PLANT GRID
// ════════════════════════════════════════════════════════════
const CARE_TYPES = [
  { type: 'water',     icon: '💧', label: 'Water'     },
  { type: 'fertilize', icon: '🌱', label: 'Fertilize' },
  { type: 'repot',     icon: '🪴', label: 'Repot'     },
];

function renderPlantGrid() {
  const grid = document.getElementById('plant-grid');
  grid.innerHTML = '';
  for (const def of PLANT_DEFS) {
    grid.appendChild(buildPlantCard(def, getPlant(def.id)));
  }
  updateHeaderStats();
}

function buildPlantCard(def, plant) {
  const card = document.createElement('div');
  card.className = 'plant-card';

  // — Photo area —
  const photoDiv = document.createElement('div');
  photoDiv.className = 'plant-card-photo';
  photoDiv.style.background = def.bgGradient;

  if (plant.photo) {
    const img = document.createElement('img');
    img.src = plant.photo;
    img.alt = def.name;
    photoDiv.appendChild(img);
  } else {
    const emoji = document.createElement('span');
    emoji.className = 'plant-emoji';
    emoji.textContent = def.emoji;
    photoDiv.appendChild(emoji);
  }

  // — Body —
  const body = document.createElement('div');
  body.className = 'plant-card-body';

  const name = document.createElement('div');
  name.className = 'plant-card-name';
  name.textContent = def.name;

  const latin = document.createElement('div');
  latin.className = 'plant-card-latin';
  latin.textContent = def.latinName;

  const careRow = document.createElement('div');
  careRow.className = 'care-status-row';

  for (const { type, icon, label } of CARE_TYPES) {
    const { status, label: statusLabel } = getCareStatus(def.id, type);
    const pill = document.createElement('button');
    pill.className = `care-pill ${status}`;
    pill.title = `Tap to log ${label.toLowerCase()} now`;
    pill.innerHTML = `<span class="care-pill-icon">${icon}</span>${statusLabel}`;
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      logCare(def.id, type);
      renderPlantGrid();
    });
    careRow.appendChild(pill);
  }

  body.appendChild(name);
  body.appendChild(latin);
  body.appendChild(careRow);

  card.appendChild(photoDiv);
  card.appendChild(body);

  card.addEventListener('click', () => openPlantModal(def.id));

  return card;
}

// ════════════════════════════════════════════════════════════
// PLANT DETAIL MODAL
// ════════════════════════════════════════════════════════════
let _currentModalId = null;

function openPlantModal(plantId) {
  _currentModalId = plantId;
  renderModal(plantId);
  document.getElementById('plant-modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePlantModal() {
  document.getElementById('plant-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
  _currentModalId = null;
  renderPlantGrid(); // refresh cards
}

function renderModal(plantId) {
  const def   = getDef(plantId);
  const plant = getPlant(plantId);

  // — Photo section —
  const photoSection = document.getElementById('modal-photo');
  // Remove everything except the close button
  Array.from(photoSection.children).forEach(el => {
    if (!el.classList.contains('modal-close')) el.remove();
  });
  photoSection.style.background = def.bgGradient;

  if (plant.photo) {
    const img = document.createElement('img');
    img.src = plant.photo;
    img.alt = def.name;
    photoSection.insertBefore(img, photoSection.firstChild);
  } else {
    const emoji = document.createElement('span');
    emoji.className = 'plant-emoji-large';
    emoji.textContent = def.emoji;
    photoSection.insertBefore(emoji, photoSection.firstChild);
  }

  const uploadBtn = document.createElement('button');
  uploadBtn.className = 'photo-upload-btn';
  uploadBtn.textContent = plant.photo ? '📷 Change Photo' : '📷 Add Photo';
  uploadBtn.onclick = () => document.getElementById('photo-input').click();
  photoSection.appendChild(uploadBtn);

  // — Name / latin —
  document.getElementById('modal-plant-name').textContent  = def.name;
  document.getElementById('modal-plant-latin').textContent = def.latinName;

  // — Light note —
  document.getElementById('modal-light-note').textContent = def.lightNote;

  // — Care cards —
  const careGrid = document.getElementById('modal-care-cards');
  careGrid.innerHTML = '';

  const careDetails = [
    { type: 'water',     icon: '💧', label: 'Water',     intervalKey: 'waterDays',     note: def.waterNote     },
    { type: 'fertilize', icon: '🌱', label: 'Fertilize', intervalKey: 'fertilizeDays', note: def.fertilizeNote },
    { type: 'repot',     icon: '🪴', label: 'Repot',     intervalKey: 'repotDays',     note: def.repotNote     },
  ];

  for (const care of careDetails) {
    const { status, label: statusLabel } = getCareStatus(plantId, care.type);
    const lastDate = getLastCareDate(plantId, care.type);
    const interval = plant[care.intervalKey];

    const intervalDisplay = care.type === 'repot'
      ? `Every ${Math.round(interval / 30)} mo`
      : `Every ${interval} days`;

    const card = document.createElement('div');
    card.className = `care-card ${status}`;

    card.innerHTML = `
      <span class="care-card-icon">${care.icon}</span>
      <span class="care-card-label">${care.label}</span>
      <span class="care-card-status">${statusLabel}</span>
      <span class="care-card-last">${lastDate ? formatRelative(lastDate) : 'Never'} · ${intervalDisplay}</span>
      <button class="care-log-btn" data-type="${care.type}">Log Today</button>
    `;

    card.querySelector('.care-log-btn').addEventListener('click', () => {
      logCare(plantId, care.type);
      renderModal(plantId);
      updateHeaderStats();
    });

    careGrid.appendChild(card);
  }

  // — Care tip notes —
  document.getElementById('modal-water-note').textContent     = def.waterNote;
  document.getElementById('modal-fertilize-note').textContent = def.fertilizeNote;
  document.getElementById('modal-repot-note').textContent     = def.repotNote;

  // — Interval inputs —
  document.getElementById('int-water').value     = plant.waterDays;
  document.getElementById('int-fertilize').value = plant.fertilizeDays;
  document.getElementById('int-repot').value     = Math.round(plant.repotDays / 30);

  // — History —
  renderHistory(plantId);

  // — Notes —
  document.getElementById('modal-notes').value = plant.notes || '';
}

function renderHistory(plantId) {
  const list = document.getElementById('modal-history-list');
  list.innerHTML = '';

  const entries = state.log
    .filter(e => e.plantId === plantId)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 15);

  if (entries.length === 0) {
    list.innerHTML = '<p class="history-empty">No care logged yet — use the buttons above to get started!</p>';
    return;
  }

  const typeConfig = {
    water:     { icon: '💧', label: 'Watered'    },
    fertilize: { icon: '🌱', label: 'Fertilized' },
    repot:     { icon: '🪴', label: 'Repotted'   },
  };

  for (const entry of entries) {
    const { icon, label } = typeConfig[entry.type] || { icon: '•', label: entry.type };
    const li = document.createElement('li');
    li.className = 'history-item';
    li.innerHTML = `
      <span class="history-item-icon">${icon}</span>
      <span class="history-item-text">${label}</span>
      <span class="history-item-date">${formatDateFull(entry.date)}</span>
      <button class="history-delete-btn" title="Remove this entry">&times;</button>
    `;
    li.querySelector('.history-delete-btn').addEventListener('click', () => {
      state.log = state.log.filter(e => e.id !== entry.id);
      saveState();
      renderHistory(plantId);
      renderModal(plantId);
    });
    list.appendChild(li);
  }
}

// ════════════════════════════════════════════════════════════
// SAVE INTERVALS
// ════════════════════════════════════════════════════════════
function saveIntervals(plantId) {
  const plant = getPlant(plantId);
  const w = parseInt(document.getElementById('int-water').value,     10);
  const f = parseInt(document.getElementById('int-fertilize').value, 10);
  const r = parseInt(document.getElementById('int-repot').value,     10);

  if (!isNaN(w) && w > 0) plant.waterDays     = w;
  if (!isNaN(f) && f > 0) plant.fertilizeDays = f;
  if (!isNaN(r) && r > 0) plant.repotDays     = r * 30;

  saveState();
  showToast('Intervals saved ✓');
  renderModal(plantId);
}

// ════════════════════════════════════════════════════════════
// SAVE NOTES
// ════════════════════════════════════════════════════════════
function saveNotes(plantId) {
  getPlant(plantId).notes = document.getElementById('modal-notes').value;
  saveState();
  showToast('Notes saved ✓');
}

// ════════════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════════════
function init() {
  loadState();
  renderPlantGrid();

  // Close modal on overlay click
  document.getElementById('plant-modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closePlantModal();
  });

  // Close button
  document.getElementById('modal-close-btn').addEventListener('click', closePlantModal);

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && _currentModalId) closePlantModal();
  });

  // Photo upload
  document.getElementById('photo-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file || !_currentModalId) return;
    await storePhoto(_currentModalId, file);
    renderModal(_currentModalId);
    showToast('Photo updated ✓');
    e.target.value = ''; // allow re-uploading same file
  });

  // Save intervals
  document.getElementById('save-intervals-btn').addEventListener('click', () => {
    if (_currentModalId) saveIntervals(_currentModalId);
  });

  // Save notes
  document.getElementById('save-notes-btn').addEventListener('click', () => {
    if (_currentModalId) saveNotes(_currentModalId);
  });
}

document.addEventListener('DOMContentLoaded', init);
