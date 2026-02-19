'use strict';

// ── Plant definitions ──────────────────────────────────────────────────────
// Care schedules are tailored for a south-facing 3rd-floor condo in
// downtown Victoria, BC (temperate oceanic climate, Cfb).
//
// waterDays: days between waterings per season
// fertDays:  days between fertilizing per season (null = skip this season)

const PLANTS = [
  {
    id: 'pothos',
    name: 'Pothos',
    species: 'Epipremnum aureum',
    icon: '🌿',
    lightNote: 'Bright indirect light. In Jul–Aug pull it back from direct south sun to avoid leaf scorch.',
    waterDays: { spring: 8, summer: 7, fall: 10, winter: 14 },
    fertDays:  { spring: 30, summer: 30, fall: null, winter: null },
    careNote: 'Allow the top inch of soil to dry between waterings. Drooping leaves = thirsty; yellowing leaves = overwatered. Wipe leaves occasionally. Very easy to propagate from cuttings in water.'
  },
  {
    id: 'anthurium',
    name: 'Anthurium',
    species: 'Anthurium andraeanum',
    icon: '🌺',
    lightNote: 'Bright indirect is ideal. Shield from direct south sun in peak summer — anthuriums hate harsh direct rays.',
    waterDays: { spring: 8, summer: 7, fall: 10, winter: 12 },
    fertDays:  { spring: 42, summer: 42, fall: null, winter: null },
    careNote: 'Keep soil lightly moist, never waterlogged. Anthuriums love humidity — occasional misting or a pebble tray helps. Use a phosphorus-rich fertilizer to encourage blooms. Brown leaf tips usually mean dry air.'
  },
  {
    id: 'dracaena_marginata',
    name: 'Dragon Tree',
    species: 'Dracaena marginata',
    icon: '🌴',
    lightNote: 'Adapts well to your bright indirect south-facing light. Can handle a few hours of direct morning sun.',
    waterDays: { spring: 10, summer: 10, fall: 14, winter: 21 },
    fertDays:  { spring: 60, summer: 60, fall: null, winter: null },
    careNote: 'Very drought-tolerant — one of the easiest to underwater, hardest to overwater. Important: Dracaenas are sensitive to fluoride in tap water. Let tap water sit overnight uncovered, or use filtered water. Brown leaf tips are usually a fluoride or overwatering sign.'
  },
  {
    id: 'ficus_elastica',
    name: 'Rubber Plant',
    species: 'Ficus elastica',
    icon: '🍃',
    lightNote: 'Thrives in bright indirect light. Your south-facing spot is great — it can even tolerate some direct light in the cooler months.',
    waterDays: { spring: 8, summer: 7, fall: 14, winter: 21 },
    fertDays:  { spring: 30, summer: 30, fall: null, winter: null },
    careNote: 'Dislikes being moved once settled — find a good spot and leave it. Let the top inch dry between waterings. Reduce watering significantly in winter. Wipe large leaves with a damp cloth to keep them glossy and photosynthesising well.'
  },
  {
    id: 'norfolk_pine',
    name: 'Norfolk Island Pine',
    species: 'Araucaria heterophylla',
    icon: '🌲',
    lightNote: 'Your south-facing window is ideal for this one — it loves as much bright light as it can get indoors.',
    waterDays: { spring: 8, summer: 7, fall: 10, winter: 14 },
    fertDays:  { spring: 30, summer: 30, fall: null, winter: null },
    careNote: 'Never let it dry out completely — unlike most other plants here, Norfolk Pines dislike drought. Rotate it a quarter-turn each month for even, symmetrical growth. Keep away from heating vents; dry air causes needle drop. Yellowing lower branches are normal as the tree ages.'
  },
  {
    id: 'dracaena_fragrans',
    name: 'Corn Plant',
    species: 'Dracaena fragrans',
    icon: '🌾',
    lightNote: 'Prefers bright indirect light; tolerates lower light but grows noticeably faster near your south window.',
    waterDays: { spring: 10, summer: 10, fall: 14, winter: 21 },
    fertDays:  { spring: 60, summer: 60, fall: null, winter: null },
    careNote: 'Same fluoride sensitivity as the Dragon Tree — use filtered or overnight-rested tap water. Allow soil to partially dry between waterings. Brown-tipped leaves are usually fluoride or inconsistent watering. One of the most air-purifying plants on the list.'
  },
  {
    id: 'spider_plant',
    name: 'Spider Plant',
    species: 'Chlorophytum comosum',
    icon: '🕷️',
    lightNote: 'Very adaptable. Thrives in your bright indirect south light. Avoid prolonged direct summer sun.',
    waterDays: { spring: 7, summer: 7, fall: 10, winter: 14 },
    fertDays:  { spring: 30, summer: 30, fall: null, winter: null },
    careNote: 'One of the most forgiving plants — tolerates neglect well. Let soil dry slightly between waterings. Brown tips can indicate fluoride sensitivity or dry air. The plantlets (spiderettes) that hang down can be rooted in water and potted up.'
  },
  {
    id: 'sansevieria',
    name: 'Cylindrical Snake Plant',
    species: 'Sansevieria cylindrica',
    icon: '🪴',
    lightNote: 'Extremely adaptable — even tolerates direct south sun. Virtually indestructible in your location.',
    waterDays: { spring: 14, summer: 14, fall: 21, winter: 42 },
    fertDays:  { spring: 60, summer: 60, fall: null, winter: null },
    careNote: 'The #1 killer of snake plants is overwatering. Let soil dry out COMPLETELY between waterings, especially in winter. If in doubt, wait another week. Rarely needs repotting. One of the best low-maintenance plants for a busy person.'
  },
  {
    id: 'philodendron',
    name: 'Philodendron',
    species: 'Philodendron sp.',
    icon: '🌱',
    lightNote: 'Bright indirect light is ideal. Keep a little back from the south window to avoid direct harsh rays.',
    waterDays: { spring: 8, summer: 7, fall: 10, winter: 14 },
    fertDays:  { spring: 30, summer: 30, fall: null, winter: null },
    careNote: 'Water when the top inch of soil is dry. Yellow leaves usually mean overwatering; drooping = underwatering. Philodendrons are fast growers in spring and summer — great time to fertilize. Wipe leaves to remove dust.'
  }
];

// ── Season helpers ─────────────────────────────────────────────────────────
// Victoria, BC: temperate oceanic (Cfb)
//   Spring: Mar–May  |  Summer: Jun–Aug  |  Fall: Sep–Nov  |  Winter: Dec–Feb

const SEASON_INFO = {
  spring: {
    label: 'Spring',
    icon: '🌸',
    tip: 'Plants are waking up. Resume fertilizing, increase watering frequency, and check if any root-bound plants need repotting.'
  },
  summer: {
    label: 'Summer',
    icon: '☀️',
    tip: 'Peak growing season. Water and fertilize regularly. Your south-facing windows get intense light Jul–Aug — consider sheer curtains for heat-sensitive plants.'
  },
  fall: {
    label: 'Fall',
    icon: '🍂',
    tip: 'Taper off fertilizing — most plants are wrapping up their growing season. Slowly reduce watering frequency as growth slows.'
  },
  winter: {
    label: 'Winter',
    icon: '❄️',
    tip: 'Most plants are dormant. Cut watering back significantly and stop fertilizing until March. Watch for spider mites in dry heated indoor air.'
  }
};

function getSeason() {
  const m = new Date().getMonth(); // 0 = Jan
  if (m >= 2 && m <= 4) return 'spring';
  if (m >= 5 && m <= 7) return 'summer';
  if (m >= 8 && m <= 10) return 'fall';
  return 'winter';
}

// ── Date helpers ───────────────────────────────────────────────────────────

function todayStr() {
  return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
}

/** Days elapsed since a YYYY-MM-DD date string. Returns null if dateStr is falsy. */
function daysSince(dateStr) {
  if (!dateStr) return null;
  const diffMs = Date.now() - new Date(dateStr + 'T12:00:00').getTime();
  return Math.floor(diffMs / 86400000);
}

/**
 * How many days until the next care event is due.
 * Negative = overdue by that many days.
 * Returns null if interval is null (skip this season).
 */
function daysUntilDue(lastDate, intervalDays) {
  if (intervalDays === null) return null;
  if (!lastDate) return -9999; // never done = very overdue
  const elapsed = daysSince(lastDate);
  return intervalDays - elapsed;
}

function formatDate(dateStr) {
  if (!dateStr) return 'Never';
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
}

// ── Local storage ──────────────────────────────────────────────────────────

const LS_KEY = 'plantcare_victoria';

function loadData() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveData(data) {
  localStorage.setItem(LS_KEY, JSON.stringify(data));
}

function getPlantRecord(data, id) {
  return data[id] || { lastWatered: null, lastFertilized: null, history: [] };
}

// ── Status helpers ─────────────────────────────────────────────────────────

function statusClass(daysUntil) {
  if (daysUntil === null) return 'status-na';
  if (daysUntil < 0) return 'status-overdue';
  if (daysUntil === 0) return 'status-today';
  if (daysUntil <= 2) return 'status-soon';
  return 'status-ok';
}

function statusLabel(daysUntil, neverDoneLabel) {
  if (daysUntil === null) return 'Not this season';
  if (daysUntil === -9999) return neverDoneLabel || 'Never done — do it now';
  if (daysUntil < 0) return `Overdue by ${Math.abs(daysUntil)} day${Math.abs(daysUntil) !== 1 ? 's' : ''}`;
  if (daysUntil === 0) return 'Due today';
  if (daysUntil === 1) return 'Due tomorrow';
  return `Due in ${daysUntil} days`;
}

/** Urgency score for sorting: lower = more urgent */
function urgencyScore(record, plant, season) {
  const wDue = daysUntilDue(record.lastWatered, plant.waterDays[season]);
  const fInterval = plant.fertDays[season];
  const fDue = fInterval ? daysUntilDue(record.lastFertilized, fInterval) : 999;
  return Math.min(wDue ?? -9999, fDue);
}

// ── Filter state ───────────────────────────────────────────────────────────

let activeFilter = 'all';

// ── Render ─────────────────────────────────────────────────────────────────

function render() {
  const season = getSeason();
  const info   = SEASON_INFO[season];
  const data   = loadData();
  const now    = new Date();

  // Header
  document.getElementById('current-date').textContent =
    now.toLocaleDateString('en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const badge = document.getElementById('season-badge');
  badge.textContent = `${info.icon} ${info.label}`;
  badge.className   = `season-badge season-${season}`;

  document.getElementById('season-tip').textContent = info.tip;

  // Build enriched list
  const enriched = PLANTS.map(plant => {
    const rec     = getPlantRecord(data, plant.id);
    const wDue    = daysUntilDue(rec.lastWatered, plant.waterDays[season]);
    const fIntvl  = plant.fertDays[season];
    const fDue    = fIntvl ? daysUntilDue(rec.lastFertilized, fIntvl) : null;
    return { plant, rec, wDue, fDue, fIntvl };
  });

  // Summary bar
  const needsAttention = enriched.filter(({ wDue, fDue }) =>
    wDue <= 0 || (fDue !== null && fDue <= 0)
  ).length;

  const bar = document.getElementById('summary-bar');
  if (needsAttention === 0) {
    bar.textContent = 'All plants are taken care of.';
    bar.className = 'summary-bar summary-good';
  } else {
    bar.textContent = `${needsAttention} plant${needsAttention !== 1 ? 's' : ''} need${needsAttention === 1 ? 's' : ''} attention.`;
    bar.className = 'summary-bar summary-alert';
  }

  // Filter
  let visible = enriched;
  if (activeFilter === 'attention') {
    visible = enriched.filter(({ wDue, fDue }) => wDue <= 0 || (fDue !== null && fDue <= 0));
  } else if (activeFilter === 'water') {
    visible = enriched.filter(({ wDue }) => wDue <= 0);
  } else if (activeFilter === 'fertilize') {
    visible = enriched.filter(({ fDue }) => fDue !== null && fDue <= 0);
  }

  // Sort by urgency
  visible.sort((a, b) => urgencyScore(a.rec, a.plant, season) - urgencyScore(b.rec, b.plant, season));

  // Render cards
  const grid = document.getElementById('plant-grid');

  if (visible.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p>No plants match this filter.</p>
        <small>Try "All" to see every plant.</small>
      </div>`;
    return;
  }

  grid.innerHTML = visible.map(({ plant, rec, wDue, fDue, fIntvl }) => {
    // Card urgency class
    let cardClass = 'plant-card card-ok';
    if (wDue < 0 || (fDue !== null && fDue < 0)) {
      cardClass = 'plant-card card-overdue';
    } else if (wDue <= 2 || (fDue !== null && fDue <= 2)) {
      cardClass = 'plant-card card-soon';
    }

    // History snippet (last 4 events)
    const history = (rec.history || []).slice(0, 4);
    const historyHtml = history.length > 0
      ? `<ul class="history-list">
           ${history.map(h => `
             <li class="history-item">
               <span class="history-type-${h.type}">${h.type === 'watered' ? '💧' : '🌱'} ${h.type}</span>
               <span>${formatDate(h.date)}</span>
             </li>`).join('')}
         </ul>`
      : '<p style="font-size:0.72rem;color:var(--text-muted);margin-top:6px">No history yet.</p>';

    return `
      <div class="${cardClass}">
        <div class="card-inner">
          <div class="card-header">
            <div class="plant-icon">${plant.icon}</div>
            <div>
              <h2 class="plant-name">${plant.name}</h2>
              <p class="plant-species">${plant.species}</p>
            </div>
          </div>

          <p class="light-note">☀️ ${plant.lightNote}</p>

          <div class="care-grid">
            <!-- Watering -->
            <div class="care-section">
              <div class="care-label">💧 Watering</div>
              <div class="care-status ${statusClass(wDue)}">${statusLabel(wDue, 'Never watered!')}</div>
              <div class="care-last">
                Last: ${formatDate(rec.lastWatered)}<br>
                Every ${plant.waterDays[season]}d this ${SEASON_INFO[season].label.toLowerCase()}
              </div>
              <button class="btn-action btn-water"
                      onclick="markCare('${plant.id}', 'water')">
                Watered today
              </button>
            </div>

            <!-- Fertilizing -->
            <div class="care-section">
              <div class="care-label">🌱 Fertilizing</div>
              <div class="care-status ${statusClass(fDue)}">${statusLabel(fDue)}</div>
              <div class="care-last">
                ${fIntvl
                  ? `Last: ${formatDate(rec.lastFertilized)}<br>Every ${fIntvl}d this ${SEASON_INFO[season].label.toLowerCase()}`
                  : 'Resume in spring'
                }
              </div>
              ${fIntvl
                ? `<button class="btn-action btn-fert" onclick="markCare('${plant.id}', 'fertilize')">Fertilized today</button>`
                : `<div class="btn-placeholder"></div>`
              }
            </div>
          </div>

          <details class="care-tip">
            <summary>Care tips</summary>
            <p>${plant.careNote}</p>
            <div style="margin-top:10px">
              <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--text-muted);margin-bottom:4px">Recent history</div>
              ${historyHtml}
            </div>
          </details>
        </div>
      </div>`;
  }).join('');
}

// ── Actions ────────────────────────────────────────────────────────────────

function markCare(plantId, type) {
  const data = loadData();
  if (!data[plantId]) {
    data[plantId] = { lastWatered: null, lastFertilized: null, history: [] };
  }
  if (!data[plantId].history) data[plantId].history = [];

  const today = todayStr();

  if (type === 'water') {
    data[plantId].lastWatered = today;
  } else {
    data[plantId].lastFertilized = today;
  }

  // Prepend to history, cap at 50 entries
  data[plantId].history.unshift({ type: type === 'water' ? 'watered' : 'fertilized', date: today });
  data[plantId].history = data[plantId].history.slice(0, 50);

  saveData(data);
  render();
}

// ── Filter buttons ─────────────────────────────────────────────────────────

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

// ── Boot ───────────────────────────────────────────────────────────────────

render();
