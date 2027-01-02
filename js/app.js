import { FAMILY_MEMBERS, getMember } from './penguins.js';
import { TRIP_DAYS, STAY_GROUPS, ACCOMMODATIONS, TRIP_SUMMARY } from './data-trip.js?v=20270102b';
import {
  ROUTE_HUBS,
  ROUTE_PATHS,
  ROUTE_SUBSPOTS,
  AREA_SIDENOTES,
  TRIP_MISSIONS,
  SURVIVAL_DICTIONARY,
  ONE_LANE_BRIDGE_SVG,
  NZ_TRIVIA_GUIDE,
  gm,
  toAppleMapsUrl
} from './data-extras.js?v=20270101a';
import { FamilyVoteStore } from './voting.js';
import { decryptParentVault } from './parent-vault.js?v=20270101a';
import {
  DAY_WEATHER_CONFIG,
  NZTA_JOURNEY_PLANNER_URL,
  METSERVICE_WARNINGS_URL,
  GEONET_URL,
  fetchLocationForecast,
  extractDayForecast,
  extractCurrentWeather,
  describeUvIndex
} from './weather.js?v=20270101a';

const store = new FamilyVoteStore();

const state = {
  tab: 'overview',      // 'overview' | 'days' | 'votes' | 'missions' | 'survival'
  day: 0,               // 0 (Departure Day) .. 15
  dayRouteOpen: false,  // expandable route map & travel time panel on Day Detail
  daySwipeDir: null,    // 'next' | 'prev' | null (for smooth swipe transition)
  selectedHubId: 'chc', // ROUTE_HUBS id
  parentData: null,     // decrypted object (in memory only!)
  parentTab: 'horse'    // 'horse' | 'bookings' | 'todos'
};

let nzMapInstance = null;
let nzHubMarkers = new Map();
let nzRouteBounds = null;
let dayMapInstance = null;
let dayRouteBounds = null;

function getDayByNumber(dayNum) {
  const n = Number(dayNum);
  return TRIP_DAYS.find((d) => d.day === n) || TRIP_DAYS[0];
}

function formatDayLabel(dayNum) {
  return Number(dayNum) === 0 ? '出発日' : `DAY ${dayNum}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBold(str) {
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function renderMapChips(googleUrl, label = '') {
  if (!googleUrl) return '';
  const appleUrl = toAppleMapsUrl(googleUrl);
  const gText = label ? `📍 ${escapeHtml(label)}（Google）` : '📍 Googleマップ';
  const aText = label ? `🍎 ${escapeHtml(label)}（Apple）` : '🍎 Appleマップ';
  return `<a class="map-chip" href="${googleUrl}" target="_blank" rel="noopener noreferrer">${gText}</a><a class="map-chip map-chip-apple" href="${appleUrl}" target="_blank" rel="noopener noreferrer">${aText}</a>`;
}

function renderSpotLinkChip(lk) {
  if (!lk || !lk.mapUrl) return '';
  const appleUrl = toAppleMapsUrl(lk.mapUrl);
  const lbl = escapeHtml(lk.label);
  return `<span class="map-chip-pair"><a class="map-chip-main" href="${lk.mapUrl}" target="_blank" rel="noopener noreferrer" title="${lbl}をGoogleマップで開く">📍 ${lbl} <span class="map-chip-gbadge">G</span></a><a class="map-chip-alt" href="${appleUrl}" target="_blank" rel="noopener noreferrer" title="${lbl}をAppleマップで開く" aria-label="${lbl}をAppleマップで開く">🍎</a></span>`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
}

/* ---------- Header & Navigation ---------- */
function updateNavActive() {
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === state.tab);
  });
}

function destroySouthIslandMap() {
  if (nzMapInstance) {
    nzMapInstance.remove();
    nzMapInstance = null;
  }
  nzHubMarkers.clear();
  nzRouteBounds = null;
}

function destroyDayRouteMap() {
  if (dayMapInstance) {
    dayMapInstance.remove();
    dayMapInstance = null;
  }
  dayRouteBounds = null;
}

function navigateTo(tab, day = null, scrollTop = true) {
  const prevTab = state.tab;
  const prevDay = state.day;
  state.tab = tab;
  if (day !== null) {
    const n = Number(day);
    if (TRIP_DAYS.some((d) => d.day === n)) state.day = n;
  }
  if (state.tab !== prevTab || state.day !== prevDay) {
    state.dayRouteOpen = false;
  }
  const nextHash = tab === 'days' ? `#day-${state.day}` : `#${tab}`;
  if (window.location.hash !== nextHash) {
    history.replaceState(null, '', nextHash);
  }
  renderApp();
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Interactive Real South Island Map (Leaflet) ---------- */
function renderHubDetailInner(hub) {
  return `
    <div>
      <div class="hub-tabs-mini">
        ${ROUTE_HUBS.map(h => `
          <button type="button" class="hub-mini-btn ${h.id === hub.id ? 'is-active' : ''}" data-select-hub="${h.id}">
            ${h.order}. ${h.name}
          </button>
        `).join('')}
      </div>

      <div style="margin-top: 16px;">
        <div class="hub-title-row">
          <h3 class="hub-title">${hub.order}. ${hub.name}</h3>
          <span class="hub-dates">${hub.dates}</span>
        </div>
        <p class="hub-tagline">${hub.tagline}</p>
        <ul class="hub-highlights">
          ${hub.highlights.map(hl => `<li>✦ ${hl}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div style="display:flex; flex-direction:column; gap:10px;">
      <p class="hub-drive">🚗 ${hub.driveToNext}</p>
      <div class="hub-day-buttons">
        ${hub.days.map(dNum => {
          const dObj = getDayByNumber(dNum);
          return `<button type="button" class="btn btn-primary btn-sm" data-go-day="${dNum}">${formatDayLabel(dNum)}（${dObj.dateShort}）を開く →</button>`;
        }).join('')}
        <a href="${hub.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">📍 Googleマップ</a>
        <a href="${toAppleMapsUrl(hub.mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">🍎 Appleマップ</a>
      </div>
    </div>
  `;
}

function createHubMarkerIcon(hub, active) {
  const cfg = {
    chc:       { text: 'クライストチャーチ', pos: 'label-top' },
    dud:       { text: 'ダニーデン',         pos: '' },
    teanau:    { text: 'テアナウ',           pos: 'label-bottom' },
    arrowtown: { text: 'アロータウン',       pos: 'label-top' },
    mackenzie: { text: 'アオラキ',           pos: 'label-left' },
    akaroa:    { text: 'アカロア',           pos: 'label-bottom' }
  }[hub.id] || { text: hub.name, pos: '' };

  return window.L.divIcon({
    className: 'nz-hub-marker-icon',
    iconSize: [0, 0],
    html: `
      <div class="nz-hub-pin ${active ? 'is-active' : ''} ${cfg.pos}" style="--pin-color:${hub.color};" role="button" aria-label="${hub.name}（${hub.dates}）">
        <span class="nz-hub-dot">${hub.order}</span>
        <span class="nz-hub-label">${cfg.text}</span>
      </div>
    `
  });
}

function updateSelectedHubInOverview(hubId, panMap = false) {
  state.selectedHubId = hubId;
  const hub = ROUTE_HUBS.find(h => h.id === hubId) || ROUTE_HUBS[0];

  const detailEl = document.getElementById('map-detail-card');
  if (detailEl) {
    detailEl.innerHTML = renderHubDetailInner(hub);
  }

  if (nzMapInstance && window.L) {
    for (const h of ROUTE_HUBS) {
      const marker = nzHubMarkers.get(h.id);
      if (marker) {
        const isActive = h.id === hub.id;
        marker.setIcon(createHubMarkerIcon(h, isActive));
        marker.setZIndexOffset(isActive ? 1000 : 100);
      }
    }
    if (panMap) {
      nzMapInstance.panTo([hub.lat, hub.lng], { animate: true, duration: 0.45 });
    }
  }
}

function mountSouthIslandMap() {
  const mapEl = document.getElementById('nz-leaflet-map');
  if (!mapEl) return;

  if (!window.L) {
    mapEl.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:20px;text-align:center;color:var(--ink-secondary);font-size:13px;">地図を読み込み中…（オフライン時は右の各エリアボタンから日程を開けます）</div>`;
    return;
  }

  destroySouthIslandMap();

  const L = window.L;
  const map = L.map(mapEl, {
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: true
  });

  // Esri World Topographic Map: rich Southern Alps terrain, turquoise lakes & crisp coastlines (no API key required)
  const topoLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, USGS, FAO, NPS, NRCAN, GeoBase, IGN',
      maxZoom: 16,
      minZoom: 5
    }
  );
  const osmFallback = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 16,
      minZoom: 5
    }
  );
  let fallbackActivated = false;
  topoLayer.on('tileerror', () => {
    if (!fallbackActivated) {
      fallbackActivated = true;
      map.removeLayer(topoLayer);
      osmFallback.addTo(map);
    }
  });
  topoLayer.addTo(map);

  // Main clockwise loop polyline (soft white halo + deep teal line)
  L.polyline(ROUTE_PATHS.mainLoop, {
    color: '#FFFFFF',
    weight: 6.5,
    opacity: 0.9,
    lineJoin: 'round'
  }).addTo(map);
  L.polyline(ROUTE_PATHS.mainLoop, {
    color: '#0B6E75',
    weight: 3.6,
    opacity: 0.96,
    lineJoin: 'round'
  }).addTo(map);

  // Return leg Akaroa -> CHC Airport (terracotta dashed)
  L.polyline(ROUTE_PATHS.returnLeg, {
    color: '#C85A32',
    weight: 3,
    dashArray: '6 6',
    opacity: 0.92
  }).addTo(map);

  // Day-trip excursions (Milford Sound & Wanaka)
  ROUTE_PATHS.sideTrips.forEach((pts, idx) => {
    L.polyline(pts, {
      color: idx === 0 ? '#185A43' : '#B56E2A',
      weight: 2.6,
      dashArray: '5 5',
      opacity: 0.9
    }).addTo(map);
  });

  // Sub-spots (Moeraki, Milford Sound, Wanaka, Tekapo & Fairlie) — clean dots with hover/tap tooltip so overview stays uncluttered
  ROUTE_SUBSPOTS.forEach((sp) => {
    const icon = L.divIcon({
      className: 'nz-subspot-icon',
      iconSize: [0, 0],
      html: `<div class="nz-subspot-dot-only" title="${escapeHtml(sp.name)}"></div>`
    });
    const m = L.marker([sp.lat, sp.lng], { icon, zIndexOffset: 50 }).addTo(map);
    m.bindTooltip(`${sp.name}（Day ${sp.day}）`, {
      direction: 'top',
      offset: [0, -6],
      className: 'nz-subspot-tooltip'
    });
    m.on('click', () => updateSelectedHubInOverview(sp.hubId, false));
  });

  // 6 Main Hubs
  ROUTE_HUBS.forEach((hub) => {
    const isActive = hub.id === state.selectedHubId;
    const marker = L.marker([hub.lat, hub.lng], {
      icon: createHubMarkerIcon(hub, isActive),
      zIndexOffset: isActive ? 1000 : 100
    }).addTo(map);
    marker.on('click', () => updateSelectedHubInOverview(hub.id, false));
    nzHubMarkers.set(hub.id, marker);
  });

  // Fit bounds neatly to the full South Island route with comfortable margins for labels
  const allPts = [
    ...ROUTE_PATHS.mainLoop,
    ...ROUTE_PATHS.sideTrips.flat()
  ];
  nzRouteBounds = L.latLngBounds(allPts);
  map.fitBounds(nzRouteBounds, {
    paddingTopLeft: [44, 54],
    paddingBottomRight: [56, 46]
  });

  nzMapInstance = map;
  setTimeout(() => map.invalidateSize(), 120);
}

/* ---------- Interactive Daily Route Map (Leaflet inside expandable drawer) ---------- */
function mountDayRouteMap(day) {
  const mapEl = document.getElementById('day-route-map');
  const route = day?.driveRouteDetail;
  if (!mapEl || !route) return;

  if (!window.L) {
    mapEl.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;padding:18px;text-align:center;color:var(--ink-secondary);font-size:12.5px;">地図を読み込み中…（下のボタンからGoogleマップでも開けます）</div>`;
    return;
  }

  destroyDayRouteMap();

  const L = window.L;
  const map = L.map(mapEl, {
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: true
  });

  const topoLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 16,
      minZoom: 5
    }
  );
  const osmFallback = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 16,
      minZoom: 5
    }
  );
  let fallbackActivated = false;
  topoLayer.on('tileerror', () => {
    if (!fallbackActivated) {
      fallbackActivated = true;
      map.removeLayer(topoLayer);
      osmFallback.addTo(map);
    }
  });
  topoLayer.addTo(map);

  const linePts = route.path && route.path.length >= 2
    ? route.path
    : route.points.map((p) => [p.lat, p.lng]);

  const routeColor = route.mode === 'bus'
    ? '#185A43'
    : route.mode === 'bike'
    ? '#B56E2A'
    : '#0B6E75';

  if (linePts.length >= 2) {
    L.polyline(linePts, {
      color: '#FFFFFF',
      weight: 6.5,
      opacity: 0.92,
      lineJoin: 'round'
    }).addTo(map);
    const lineOpts = {
      color: routeColor,
      weight: 3.6,
      opacity: 0.96,
      lineJoin: 'round'
    };
    if (route.mode !== 'car') lineOpts.dashArray = '6 6';
    L.polyline(linePts, lineOpts).addTo(map);
  }

  route.points.forEach((pt, idx) => {
    const isStart = idx === 0;
    const isEnd = idx === route.points.length - 1 && route.points.length > 1;
    const pinClass = isStart ? 'is-start' : isEnd ? 'is-end' : '';
    const icon = L.divIcon({
      className: 'day-stop-pin-icon',
      iconSize: [0, 0],
      html: `<div class="day-stop-pin ${pinClass}" title="${escapeHtml(pt.name)}">${idx + 1}</div>`
    });
    const marker = L.marker([pt.lat, pt.lng], {
      icon,
      zIndexOffset: isStart || isEnd ? 500 : 200
    }).addTo(map);
    marker.bindTooltip(`${idx + 1}. ${pt.name}`, {
      direction: 'top',
      offset: [0, -12],
      className: 'nz-subspot-tooltip'
    });
    marker.bindPopup(`<strong>${idx + 1}. ${escapeHtml(pt.name)}</strong>`);
  });

  const allPts = [
    ...linePts,
    ...route.points.map((p) => [p.lat, p.lng])
  ];
  const bounds = L.latLngBounds(allPts);
  dayRouteBounds = bounds;
  map.fitBounds(bounds, { padding: [34, 34], maxZoom: 14 });

  dayMapInstance = map;
  setTimeout(() => {
    if (dayMapInstance === map) {
      map.invalidateSize();
      map.fitBounds(bounds, { padding: [34, 34], maxZoom: 14 });
    }
  }, 80);
}

/* ---------- Live Weather & Road Status Helpers ---------- */
let dayWeatherReqSeq = 0;

async function mountDayWeather(dayNum, forceRefresh = false) {
  const host = document.getElementById('day-weather-card');
  if (!host) return;
  const cfg = DAY_WEATHER_CONFIG[dayNum];
  if (!cfg) return;

  const reqId = ++dayWeatherReqSeq;
  const body = host.querySelector('.wx-live-body');
  if (body && forceRefresh) {
    body.innerHTML = '<span class="wx-loading">最新データを取得中…</span>';
  }

  try {
    const { data, fetchedAt } = await fetchLocationForecast(cfg.lat, cfg.lng, cfg.tz, forceRefresh);
    if (reqId !== dayWeatherReqSeq) return; // user switched days mid-flight
    const freshHost = document.getElementById('day-weather-card');
    if (!freshHost) return;
    const freshBody = freshHost.querySelector('.wx-live-body');
    if (!freshBody) return;

    const fc = extractDayForecast(data, cfg.isoDate);
    const cur = extractCurrentWeather(data);
    const updatedClock = new Date(fetchedAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });

    if (fc) {
      const uvText = fc.uvMax != null ? describeUvIndex(fc.uvMax) : '';
      freshBody.innerHTML = `
        <div class="wx-main-row">
          <div class="wx-cond-wrap">
            <span class="wx-icon" aria-hidden="true">${fc.icon}</span>
            <div>
              <div class="wx-cond-label">${escapeHtml(fc.label)}</div>
              <div class="wx-temp-range">
                <span class="wx-temp-hi">最高 ${fc.tempMax}°C</span>
                <span class="wx-temp-sep">/</span>
                <span class="wx-temp-lo">最低 ${fc.tempMin}°C</span>
              </div>
            </div>
          </div>
          <div class="wx-metrics-pills">
            ${fc.precipProb != null ? `<span class="wx-metric-pill ${fc.precipProb >= 50 ? 'is-rain' : ''}">☔ 降水 ${fc.precipProb}%</span>` : ''}
            ${fc.windMax != null ? `<span class="wx-metric-pill">💨 風 ${fc.windMax} km/h</span>` : ''}
            ${uvText ? `<span class="wx-metric-pill ${fc.uvMax >= 8 ? 'is-uv' : ''}">☀️ ${escapeHtml(uvText)}</span>` : ''}
            ${fc.sunrise && fc.sunset ? `<span class="wx-metric-pill">🌅 ${fc.sunrise} / 🌇 ${fc.sunset}</span>` : ''}
          </div>
        </div>
        <div class="wx-updated-note">
          ${cur ? `現在（${escapeHtml(cfg.location)}）：${cur.icon} ${cur.temp}°C · ` : ''}自動更新済（${updatedClock} 取得 · Open-Meteo）
        </div>
      `;
    } else {
      freshBody.innerHTML = `
        <div class="wx-fallback-msg">
          📅 予報対象日（${escapeHtml(cfg.isoDate)}）は現在16日予報の期間外です（日程が近づくと自動表示されます）。
          ${cur ? `現在の${escapeHtml(cfg.location)}：${cur.icon} ${cur.temp}°C（${escapeHtml(cur.label)}）` : ''}
        </div>
      `;
    }
  } catch (_) {
    if (reqId !== dayWeatherReqSeq) return;
    const freshBody = document.querySelector('#day-weather-card .wx-live-body');
    if (freshBody) {
      freshBody.innerHTML = '<div class="wx-fallback-msg">⚠️ 通信オフラインまたは取得エラーのため、下の公式リンクから最新天気をご確認ください。</div>';
    }
  }
}

async function mountOverviewWeather() {
  const el = document.getElementById('overview-live-wx');
  if (!el) return;
  try {
    const cfg = DAY_WEATHER_CONFIG[1]; // Christchurch
    const { data } = await fetchLocationForecast(cfg.lat, cfg.lng, cfg.tz, false);
    const freshEl = document.getElementById('overview-live-wx');
    if (!freshEl) return;
    const cur = extractCurrentWeather(data);
    const todayIso = data?.daily?.time?.[0];
    const todayFc = todayIso ? extractDayForecast(data, todayIso) : null;
    if (cur && todayFc) {
      freshEl.innerHTML = `${cur.icon} <strong>クライストチャーチ現在 ${cur.temp}°C</strong>（${escapeHtml(cur.label)} · 今日 ${todayFc.tempMax}°/${todayFc.tempMin}° · ☔${todayFc.precipProb ?? 0}%）`;
    } else if (cur) {
      freshEl.innerHTML = `${cur.icon} <strong>クライストチャーチ現在 ${cur.temp}°C</strong>（${escapeHtml(cur.label)}）`;
    }
  } catch (_) {
    const freshEl = document.getElementById('overview-live-wx');
    if (freshEl) freshEl.textContent = '各日のしおりを開くと最新天気予報が自動表示されます';
  }
}

/* ---------- View 1: Overview & Interactive Map ---------- */
function renderOverview() {
  const hub = ROUTE_HUBS.find(h => h.id === state.selectedHubId) || ROUTE_HUBS[0];

  return `
    <section class="hero-banner">
      <img src="assets/hero-alpine.jpg" alt="プカキ湖と雪を頂いたアオラキ・マウントクック、岸辺のルピナス" class="hero-img" />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <p class="hero-kicker">${TRIP_SUMMARY.subtitle} · ${TRIP_SUMMARY.dates}</p>
        <h1 class="hero-title">${TRIP_SUMMARY.title}</h1>
        <p class="hero-lead">南極の風から始まり、モエラキ奇岩、世界遺産ミルフォード、苔の森、満開ラベンダー、氷河ハイク、そして新月前の満天の天の川まで——家族5人で巡る15日間のしおり。</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <span class="hero-stat-label">日程</span>
            <span class="hero-stat-value">${TRIP_SUMMARY.nights}</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">総走行距離</span>
            <span class="hero-stat-value">${TRIP_SUMMARY.totalKm}</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">滞在拠点</span>
            <span class="hero-stat-value">${TRIP_SUMMARY.areas} エリア</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-label">星空コンディション</span>
            <span class="hero-stat-value">1/3–4 月明かり 10–17%</span>
          </div>
        </div>
        <div class="hero-actions">
          <button type="button" class="btn btn-light" data-go-day="0">🛫 出発日（12/23）から見る</button>
          <button type="button" class="btn btn-ghost-white" data-tab="votes">🗳️ みんなの投票まとめ</button>
        </div>
      </div>
    </section>

    <!-- Live NZ Weather & Official Road/Alert Quick Bar -->
    <section class="live-status-bar" aria-label="現地リアルタイム天気・道路状況">
      <div class="live-status-left">
        <span class="live-badge">LIVE</span>
        <span class="live-wx-text" id="overview-live-wx">🌤️ 現地最新天気を取得中…</span>
      </div>
      <div class="live-status-links">
        <a class="map-chip map-chip-road" href="${NZTA_JOURNEY_PLANNER_URL}" target="_blank" rel="noopener noreferrer">🚦 NZTA 道路・通行止め ↗</a>
        <a class="map-chip map-chip-wx" href="${METSERVICE_WARNINGS_URL}" target="_blank" rel="noopener noreferrer">⚠️ MetService 気象警報 ↗</a>
        <a class="map-chip" href="${GEONET_URL}" target="_blank" rel="noopener noreferrer">🌋 GeoNet 地震 ↗</a>
      </div>
    </section>

    <!-- Interactive Route Map -->
    <section class="section-block" style="margin-top: 20px;">
      <div class="section-header">
        <div>
          <p class="section-kicker">INTERACTIVE ROUTE MAP</p>
          <h2 class="section-title">南島グルッと1周ルートマップ</h2>
          <p class="section-sub">本物の南島マップで拡大・移動OK！番号ピンをタップすると、各エリアの見どころ＆該当日のしおりへジャンプできます。</p>
        </div>
      </div>

      <div class="map-layout">
        <div class="map-canvas-card">
          <div class="nz-leaflet-wrap">
            <div id="nz-leaflet-map" class="nz-leaflet-map" aria-label="ニュージーランド南島ロードトリップ・インタラクティブ地図"></div>
            <button type="button" class="map-reset-btn" id="reset-map-view-btn">🗺️ 全体表示に戻す</button>
          </div>
          <div class="map-legend-row">
            <span>① CHC → ② ダニーデン → ③ テアナウ → ④ アロータウン → ⑤ アオラキ/テカポ → ⑥ アカロア → CHC</span>
            <span class="map-legend-keys">
              <span><span class="legend-line" style="background:#0B6E75;"></span>周回ルート</span>
              <span><span class="legend-line" style="border-top:2.5px dashed #185A43;height:0;"></span>日帰り寄り道</span>
              <span><span class="legend-line" style="border-top:2.5px dashed #C85A32;height:0;"></span>最終日帰路</span>
            </span>
          </div>
        </div>

        <div class="map-detail-card" id="map-detail-card">
          ${renderHubDetailInner(hub)}
        </div>
      </div>
    </section>

    <!-- Public Accommodations Directory (All 6 Stays, Visible to Everyone) -->
    <section class="section-block" id="stays-directory">
      <div class="section-header">
        <div>
          <p class="section-kicker">ACCOMMODATIONS</p>
          <h2 class="section-title">🏨 泊まるホテル・コテージ一覧（全6拠点・14泊）</h2>
          <p class="section-sub">みんなで場所やお部屋の写真をチェックできるよう、全6拠点の宿情報とリンクをまとめています（※予約番号のみ右上の🔒親モード内）。</p>
        </div>
      </div>

      <div class="stays-grid">
        ${ACCOMMODATIONS.map((st) => `
          <article class="stay-card" style="--stay-color:${st.color};">
            <div class="stay-card-top">
              <span class="stay-card-area">
                <span class="schedule-stay-dot" aria-hidden="true"></span>
                <span>${st.order}. ${escapeHtml(st.areaLabel)} · ${escapeHtml(st.nights)}（${escapeHtml(st.dates)}）</span>
              </span>
              <span class="stay-type-pill">${escapeHtml(st.type)}</span>
            </div>
            <h3 class="stay-card-name">${escapeHtml(st.name)}</h3>
            <p class="stay-card-addr">📍 ${escapeHtml(st.address)}</p>
            <p class="stay-card-desc">${escapeHtml(st.desc)}</p>
            <div class="stay-card-actions">
              <a class="map-chip map-chip-web" href="${st.webUrl}" target="_blank" rel="noopener noreferrer">🌐 ${escapeHtml(st.webLabel)}</a>
              ${renderMapChips(st.mapUrl)}
              <button type="button" class="btn btn-outline btn-sm" data-go-day="${st.firstDay}">DAY ${st.firstDay}〜 →</button>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <!-- Master Overview Schedule (Grouped by Stay Location, incl. Departure Day) -->
    <section class="section-block">
      <div class="section-header">
        <div>
          <p class="section-kicker">MASTER SCHEDULE</p>
          <h2 class="section-title">出発日＋宿泊拠点ごとの全体スケジュール</h2>
          <p class="section-sub">出発日（成田P1駐車・フライト）から宿泊エリアごとにまとめています。気になる日をタップすると、タイムライン・ルート地図・移動時間・投票が開きます。</p>
        </div>
      </div>

      <div class="schedule-stay-groups">
        ${STAY_GROUPS.map((sg) => `
          <div class="schedule-stay-group" style="--stay-color:${sg.color};">
            <div class="schedule-stay-head">
              <span class="schedule-stay-title">
                <span class="schedule-stay-dot" aria-hidden="true"></span>
                <span>${sg.id === 'departure' ? '🛫' : sg.id === 'return' ? '✈️' : '🏡'} ${escapeHtml(sg.overviewLabel)}</span>
              </span>
              <span class="schedule-stay-dates">${escapeHtml(sg.dates)}</span>
              ${sg.stay ? `
                <div class="schedule-stay-hotel-bar">
                  <span>🏨 <span class="schedule-stay-hotel-name">${escapeHtml(sg.stay.name)}</span>（${escapeHtml(sg.stay.address)}）</span>
                  <span class="schedule-stay-hotel-links">
                    <a class="map-chip map-chip-web" href="${sg.stay.webUrl}" target="_blank" rel="noopener noreferrer">🌐 ${escapeHtml(sg.stay.webLabel)}</a>
                    ${renderMapChips(sg.stay.mapUrl)}
                  </span>
                </div>
              ` : ''}
            </div>
            <div class="schedule-grid">
              ${sg.days.map((dNum) => {
                const d = getDayByNumber(dNum);
                const voteCount = (d.voteGroups || []).reduce((acc, g) => acc + g.options.length, 0);
                return `
                  <button type="button" class="schedule-card" data-go-day="${d.day}">
                    <div class="schedule-day-badge">
                      <span class="schedule-day-num">${formatDayLabel(d.day)}</span>
                      <span class="schedule-day-date">${d.dateShort}</span>
                    </div>
                    <div style="min-width:0;">
                      <div class="schedule-meta-row">
                        <span class="area-tag">${d.areaShort}</span>
                        ${voteCount > 0 ? `<span class="vote-pending-tag">🗳️ 投票枠 ${d.voteGroups.length}件</span>` : ''}
                      </div>
                      <p class="schedule-card-title">${escapeHtml(d.title)}</p>
                      <p class="schedule-card-sub">🚗 ${escapeHtml(d.driveInfo)}</p>
                    </div>
                    <span class="schedule-arrow" aria-hidden="true">›</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Stargazing Feature Banner -->
    <section class="section-block">
      <div class="starlight-banner">
        <img src="assets/tekapo-stars.jpg" alt="アオラキ・マッケンジー星空保護区の満天の天の川" />
        <div class="starlight-overlay"></div>
        <div class="starlight-content">
          <p class="hero-kicker" style="margin-bottom:2px;">AORAKI MACKENZIE DARK SKY RESERVE</p>
          <h3>1/3・1/4は月明かり10〜17%！奇跡の「自力・天の川」ナイト</h3>
          <p>ツアーに入らなくても、暗い夜道を運転しなくても、フェアリーの宿の裏庭が世界最高峰の星空特等席！22:15頃になったらライトダウンを着て外へ出よう。</p>
          <button type="button" class="btn btn-light btn-sm" data-go-day="11">🌌 Day 11・12 の星空ガイドを見る</button>
        </div>
      </div>
    </section>
  `;
}

/* ---------- Helper: Vote Groups Renderer ---------- */
function renderVoteGroup(group) {
  const activeM = getMember(store.activeMember);
  return `
    <div class="vote-group-card">
      <div class="vote-group-head">
        <h3 class="vote-group-title">🗳️ ${escapeHtml(group.title)}</h3>
        <div class="vote-member-switcher" role="group" aria-label="投票する人を選択">
          <span class="vote-member-label">投票者：</span>
          ${FAMILY_MEMBERS.map((m) => `
            <button type="button" class="member-text-chip ${m.id === store.activeMember ? 'is-selected' : ''}" data-pick-member="${m.id}">${m.shortName}</button>
          `).join('')}
        </div>
      </div>
      ${group.note ? `<p class="vote-group-note">${escapeHtml(group.note)}</p>` : ''}

      <div class="vote-options-list">
        ${group.options.map((opt) => {
          const isVoted = store.hasVoted(opt.id);
          const voters = store.getVoters(opt.id);
          const myComment = store.getComment(opt.id);
          const allComments = store.getAllComments(opt.id);

          return `
            <div class="vote-option ${isVoted ? 'is-voted' : ''}">
              <div class="vote-option-top">
                <div class="vote-option-info">
                  ${opt.tag ? `<span class="vote-option-tag">${escapeHtml(opt.tag)}</span>` : ''}
                  <h4 class="vote-option-name">${escapeHtml(opt.name)}</h4>
                  <p class="vote-option-desc">${escapeHtml(opt.desc)}</p>
                  <div class="map-links-row">
                    ${opt.webUrl ? `<a class="map-chip map-chip-web" href="${opt.webUrl}" target="_blank" rel="noopener noreferrer">🌐 ${escapeHtml(opt.webLabel || 'お店・公式を見る')}</a>` : ''}
                    ${opt.mapUrl ? renderMapChips(opt.mapUrl) : ''}
                    ${(opt.links || []).map(lk => renderSpotLinkChip(lk)).join('')}
                  </div>
                </div>

                <button type="button" class="vote-btn ${isVoted ? 'is-active' : ''}" data-toggle-vote="${opt.id}">
                  <span>${isVoted ? '👍 行きたい！' : '👍 行きたい'}</span>
                </button>
              </div>

              <div class="vote-tally-bar">
                <div class="voter-badges">
                  ${voters.length
                    ? voters.map((vid) => {
                        const vm = getMember(vid);
                        return `<span class="voter-pill-mini">${vm.shortName}</span>`;
                      }).join('')
                    : `<span class="voter-empty">まだ投票なし（最初の1票をどうぞ！）</span>`
                  }
                </div>
                <span class="vote-count-label">${voters.length} / 5 票</span>
              </div>

              <div class="vote-comment-row">
                <input
                  type="text"
                  class="vote-comment-input"
                  data-comment-input="${opt.id}"
                  value="${escapeHtml(myComment)}"
                  placeholder="${activeM.shortName}の一言コメント（例：これ絶対食べたい！）"
                  maxlength="120"
                />
                <button type="button" class="btn btn-outline btn-sm" data-save-comment="${opt.id}">💬 保存</button>
              </div>

              ${allComments.length ? `
                <div class="vote-comments-list">
                  ${allComments.map((c) => {
                    const cm = getMember(c.memberId);
                    return `
                      <div class="vote-comment-bubble">
                        <span><strong>${cm.shortName}：</strong>${escapeHtml(c.text)}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/* ---------- View 2: Day Detail ---------- */
function renderDayDetail() {
  const dayIdx = TRIP_DAYS.findIndex((d) => d.day === state.day);
  const safeIdx = dayIdx >= 0 ? dayIdx : 0;
  const day = TRIP_DAYS[safeIdx];
  const side = AREA_SIDENOTES[day.areaId] || AREA_SIDENOTES.chc;
  const prevDayObj = safeIdx > 0 ? TRIP_DAYS[safeIdx - 1] : null;
  const nextDayObj = safeIdx < TRIP_DAYS.length - 1 ? TRIP_DAYS[safeIdx + 1] : null;
  const isDeparture = day.day === 0;
  const swipeClass = state.daySwipeDir === 'next'
    ? 'swipe-enter-next'
    : state.daySwipeDir === 'prev'
      ? 'swipe-enter-prev'
      : '';
  state.daySwipeDir = null;

  return `
    <!-- Sticky Day Strip (Grouped by Overnight Stay Location) -->
    <div class="day-switcher-wrap">
      <div class="day-strip" id="day-strip">
        ${STAY_GROUPS.map((sg) => {
          const isCurrentStay = sg.days.includes(day.day);
          const firstDay = sg.days[0];
          return `
            <div class="day-stay-group ${isCurrentStay ? 'is-current-stay' : ''}" style="--stay-color:${sg.color};">
              <button type="button" class="day-stay-head" data-go-day="${firstDay}" title="${escapeHtml(sg.overviewLabel)}">
                <span class="day-stay-name-wrap">
                  <span class="day-stay-dot" aria-hidden="true"></span>
                  <span class="day-stay-name">${escapeHtml(sg.label)}</span>
                </span>
                <span class="day-stay-nights">${escapeHtml(sg.nights)}</span>
              </button>
              <div class="day-stay-pills">
                ${sg.days.map((dNum) => {
                  const d = getDayByNumber(dNum);
                  return `
                    <button type="button" class="day-pill ${d.day === day.day ? 'is-active' : ''}" data-go-day="${d.day}" id="day-pill-${d.day}">
                      <span class="day-pill-num">${formatDayLabel(d.day)}</span>
                      <span class="day-pill-date">${d.dateShort}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="day-swipe-surface ${swipeClass}" id="day-swipe-surface">
      <div class="day-swipe-hint" aria-hidden="true">
        <span>${prevDayObj ? `← ${formatDayLabel(prevDayObj.day)}` : '最初の日'}</span>
        <span>· 左右スワイプで日程切替 ·</span>
        <span>${nextDayObj ? `${formatDayLabel(nextDayObj.day)} →` : '最終日'}</span>
      </div>

      <!-- Day Header Card -->
      <section class="day-hero-card">
      <div class="day-hero-top">
        <div class="day-badges">
          <span class="day-num-tag">${formatDayLabel(day.day)}</span>
          <span class="day-date-label">${day.date}</span>
          <span class="day-special-badge">${day.badge}</span>
        </div>
        <div class="day-nav-arrows">
          ${prevDayObj ? `<button type="button" class="btn btn-outline btn-sm" data-go-day="${prevDayObj.day}">← ${formatDayLabel(prevDayObj.day)}</button>` : ''}
          ${nextDayObj ? `<button type="button" class="btn btn-primary btn-sm" data-go-day="${nextDayObj.day}">${formatDayLabel(nextDayObj.day)} →</button>` : ''}
        </div>
      </div>

      <h1 class="day-title">${escapeHtml(day.title)}</h1>
      <div class="day-highlight-box">✨ <strong>今日のハイライト：</strong>${escapeHtml(day.highlight)}</div>

      <div class="day-meta-grid">
        <div class="day-meta-item">
          <span>🚗</span>
          <div><strong>移動・距離：</strong>${escapeHtml(day.driveInfo)}</div>
        </div>
        <div class="day-meta-item">
          <span>${isDeparture ? '✈️' : day.stayInfo ? '🏨' : '🏡'}</span>
          <div style="min-width:0;">
            ${day.stayInfo ? `
              <div>
                <strong>宿泊先（${day.stayInfo.nightIndex}/${day.stayInfo.totalNights}泊目）：</strong>
                <span class="day-stay-name">${escapeHtml(day.stayInfo.name)}</span>
                <span class="stay-type-pill" style="margin-left:4px;">${escapeHtml(day.stayInfo.type)}</span>
              </div>
              <div class="day-stay-addr">📍 ${escapeHtml(day.stayInfo.address)} <span style="font-size:11px; color:var(--ink-muted);">（※予約番号は🔒親モード内）</span></div>
              <div class="map-links-row">
                <a class="map-chip map-chip-web" href="${day.stayInfo.webUrl}" target="_blank" rel="noopener noreferrer">🌐 ${escapeHtml(day.stayInfo.webLabel)}</a>
                ${renderMapChips(day.stayInfo.mapUrl)}
              </div>
            ` : `
              <strong>${isDeparture ? 'フライト・宿泊：' : '帰国：'}</strong>
              <span>${escapeHtml(day.stayLabel)}</span>
              <span style="font-size:11.5px; color:var(--ink-muted);">（※駐車場・フライトの予約番号は🔒親モード内）</span>
              ${day.stayMapUrl ? `<div class="map-links-row" style="margin-top:4px;">${renderMapChips(day.stayMapUrl)}</div>` : ''}
            `}
          </div>
        </div>
      </div>

      ${(() => {
        const wx = DAY_WEATHER_CONFIG[day.day];
        if (!wx) return '';
        return `
          <div class="day-weather-card" id="day-weather-card" data-wx-day="${day.day}">
            <div class="wx-card-head">
              <div class="wx-head-title">
                <span class="live-badge">LIVE</span>
                <strong>${escapeHtml(wx.location)}の天気予報</strong>
                <span class="wx-head-date">（${escapeHtml(day.dateShort)}）</span>
              </div>
              <button type="button" class="wx-refresh-btn" data-refresh-wx="${day.day}" title="最新天気を再取得">🔄 更新</button>
            </div>
            <div class="wx-live-body">
              <span class="wx-loading">🌤️ 最新天気予報を取得中…</span>
            </div>
            <div class="wx-links-row">
              <a class="map-chip map-chip-wx" href="${wx.forecastUrl}" target="_blank" rel="noopener noreferrer">🌤️ ${escapeHtml(wx.forecastLabel)} ↗</a>
              <a class="map-chip map-chip-road" href="${wx.roadUrl}" target="_blank" rel="noopener noreferrer">🚦 ${escapeHtml(wx.roadLabel)} ↗</a>
              ${wx.isNZ ? `<a class="map-chip" href="${METSERVICE_WARNINGS_URL}" target="_blank" rel="noopener noreferrer">⚠️ NZ気象警報 ↗</a>` : ''}
            </div>
          </div>
        `;
      })()}

      ${day.driveRouteDetail ? (() => {
        const rt = day.driveRouteDetail;
        const wx = DAY_WEATHER_CONFIG[day.day];
        const isOpen = state.dayRouteOpen;
        return `
          <div class="day-route-card ${isOpen ? 'is-open' : ''}">
            <div class="day-route-header" data-toggle-day-route>
              <div class="day-route-summary">
                <div class="day-route-title-row">
                  <span class="day-route-mode">${escapeHtml(rt.modeLabel)}</span>
                  <span class="day-route-total-pill">⏱️ ${escapeHtml(rt.totalTime)}${rt.totalKm ? ` · ${escapeHtml(rt.totalKm)}` : ''}</span>
                </div>
                <div class="day-route-label">${escapeHtml(rt.label)}</div>
              </div>
              <button
                type="button"
                class="btn btn-primary btn-sm day-route-toggle-btn"
                id="toggle-day-route-btn"
                aria-expanded="${isOpen ? 'true' : 'false'}"
                aria-controls="day-route-drawer"
              >${isOpen ? '▲ 地図と移動時間を閉じる' : '🗺️ 地図と移動時間を見る ▼'}</button>
            </div>

            <div class="day-route-drawer" id="day-route-drawer" ${isOpen ? '' : 'hidden'}>
              <div class="day-route-grid">
                <div class="day-route-map-wrap">
                  <div id="day-route-map" class="day-route-map" aria-label="${formatDayLabel(day.day)} の移動ルート地図"></div>
                  <button type="button" class="map-reset-btn" id="reset-day-map-btn">🗺️ 全体</button>
                </div>

                <div class="day-route-legs-panel">
                  <div class="day-route-legs-head">
                    <span>⏱️ 区間ごとの移動時間目安</span>
                    <span>${escapeHtml(rt.totalTime)}</span>
                  </div>
                  <ol class="day-route-legs">
                    ${rt.legs.map((leg) => `
                      <li class="day-leg-item">
                        <div class="day-leg-top">
                          <span class="day-leg-path">${escapeHtml(leg.from)} → ${escapeHtml(leg.to)}</span>
                          <span class="day-leg-metrics">
                            <span class="day-leg-time">${escapeHtml(leg.duration)}</span>
                            ${leg.distance ? `<span class="day-leg-dist">${escapeHtml(leg.distance)}</span>` : ''}
                          </span>
                        </div>
                        ${leg.note ? `<div class="day-leg-note">${escapeHtml(leg.note)}</div>` : ''}
                      </li>
                    `).join('')}
                  </ol>
                </div>
              </div>

              <div class="day-route-footer">
                <span class="day-route-footer-hint">番号ピンをタップで地点名を表示・地図は拡大移動OK</span>
                <div class="day-route-footer-actions">
                  ${wx ? `<a class="btn btn-outline btn-sm" href="${wx.roadUrl}" target="_blank" rel="noopener noreferrer">🚦 ${escapeHtml(wx.roadLabel)} ↗</a>` : ''}
                  ${day.driveRouteUrl ? `<a class="btn btn-outline btn-sm" href="${day.driveRouteUrl}" target="_blank" rel="noopener noreferrer">🧭 Googleマップで全ルート ↗</a>` : ''}
                  ${day.appleDriveRouteUrl ? `<a class="btn btn-outline btn-sm" href="${day.appleDriveRouteUrl}" target="_blank" rel="noopener noreferrer">🍎 Appleマップでルート ↗</a>` : ''}
                </div>
              </div>
            </div>
          </div>
        `;
      })() : ''}
    </section>

    <div class="day-layout">
      <!-- Left Main Column -->
      <div class="day-main-col">
        <!-- Timeline Card -->
        ${(day.alternativePlan ? [day.alternativePlan, {title: 'A案｜元のハイキングプラン', timeline: day.timeline, note: '元の行程・投票を保存。フッカーバレーは夏の10〜16時が混雑のピークで、実際の所要時間と駐車状況を確認してください。'}] : [{title: '🕒 タイムライン（🌐公式／📍Google・🍎Appleマップ）', timeline: day.timeline}]).map(plan => `
        <section class="card">
          <h2 class="card-title">${escapeHtml(plan.title)}</h2>
          ${plan.note ? `<p class="timeline-desc">${escapeHtml(plan.note)}</p>` : ''}
          <div class="timeline-list">
            ${plan.timeline.map((item) => {
              const badgeHtml = item.type === 'booked'
                ? '<span class="timeline-badge badge-booked">予約済</span>'
                : item.type === 'important'
                ? '<span class="timeline-badge badge-important">重要・必須</span>'
                : item.type === 'vote'
                ? '<span class="timeline-badge badge-vote">家族投票</span>'
                : '';
              const primaryHref = item.webUrl || item.mapUrl || '';

              return `
                <article class="timeline-item type-${item.type}">
                  <div class="timeline-rail">
                    <span class="timeline-dot"></span>
                    <span class="timeline-line"></span>
                  </div>
                  <div class="timeline-body">
                    <div class="timeline-time-row">
                      <span class="timeline-time">${escapeHtml(item.time)}</span>
                      ${badgeHtml}
                    </div>
                    <h3 class="timeline-heading">
                      ${primaryHref
                        ? `<a href="${primaryHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>`
                        : escapeHtml(item.title)
                      }
                    </h3>
                    <p class="timeline-desc">${escapeHtml(item.desc)}</p>
                    <div class="map-links-row">
                      ${item.webUrl ? `<a class="map-chip map-chip-web" href="${item.webUrl}" target="_blank" rel="noopener noreferrer">🌐 ${escapeHtml(item.webLabel || 'お店・公式を見る')}</a>` : ''}
                      ${item.mapUrl ? renderMapChips(item.mapUrl) : ''}
                      ${(item.links || []).map(lk => renderSpotLinkChip(lk)).join('')}
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
        `).join('')}

        <!-- Day 9 Special: QT Bus Timetable & Car Alt -->
        ${day.transportGuide ? `
          <section class="card">
            <h2 class="card-title">${escapeHtml(day.transportGuide.title)}</h2>
            <div class="guide-grid">
              <div class="guide-box">
                <h4>${escapeHtml(day.transportGuide.bus.label)}</h4>
                <p><strong>運賃：</strong>${escapeHtml(day.transportGuide.bus.fare)}</p>
                <p><strong>ダイヤ：</strong>${escapeHtml(day.transportGuide.bus.scheduleNote)}</p>
                <div class="map-links-row" style="margin-bottom:10px;">
                  ${renderSpotLinkChip({ label: day.transportGuide.bus.boardStop, mapUrl: day.transportGuide.bus.boardMapUrl })}
                  ${renderSpotLinkChip({ label: day.transportGuide.bus.dropStop, mapUrl: day.transportGuide.bus.dropMapUrl })}
                </div>
                <p style="margin-bottom:4px;"><strong>往路（アロータウン発）：</strong></p>
                <div class="timetable-pills">
                  ${day.transportGuide.bus.outboundTimes.map(t => `<span class="time-pill">${escapeHtml(t)}</span>`).join('')}
                </div>
                <p style="margin-bottom:4px;"><strong>復路（${escapeHtml(day.transportGuide.bus.returnStop)}）：</strong></p>
                <div class="timetable-pills">
                  ${day.transportGuide.bus.returnTimes.map(t => `<span class="time-pill">${escapeHtml(t)}</span>`).join('')}
                </div>
              </div>

              <div class="guide-box">
                <h4>🚗 ${escapeHtml(day.transportGuide.carAlt.label)}</h4>
                <p><strong>メリット：</strong>${escapeHtml(day.transportGuide.carAlt.pros)}</p>
                <p><strong>注意点：</strong>${escapeHtml(day.transportGuide.carAlt.cons)}</p>
                <div class="map-links-row">
                  ${day.transportGuide.carAlt.links.map(lk => renderSpotLinkChip(lk)).join('')}
                </div>
              </div>
            </div>
          </section>
        ` : ''}

        <!-- Day 9 & Day 14 Special: Shopping Route -->
        ${day.shoppingRoute ? `
          <section class="card">
            <h2 class="card-title">${escapeHtml(day.shoppingRoute.title)}</h2>
            <p class="timeline-desc" style="background:var(--gold-soft); padding:10px 12px; border-radius:10px; color:var(--forest);">${escapeHtml(day.shoppingRoute.hoursNote)}</p>
            <div style="display:flex; flex-direction:column; gap:10px; margin-top:10px;">
              ${day.shoppingRoute.stops.map(s => `
                <div class="guide-box">
                  <h4>${escapeHtml(s.step)}</h4>
                  <p>${escapeHtml(s.desc)}</p>
                  <div class="map-links-row">
                    ${s.mapUrl ? renderMapChips(s.mapUrl, 'エリア') : ''}
                    ${(s.links || []).map(lk => renderSpotLinkChip(lk)).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Day 11 Special: Aoraki 6-Trail Comparison -->
        ${day.aorakiTrails ? `
          <section class="card">
            <h2 class="card-title">🥾 アオラキ 6大ハイキングコース比較（混雑＆天気で選べる！）</h2>
            <p class="timeline-desc">Hooker Valley が混雑していても安心！氷河ビュー・穴場絶景・強風時の森コースまで6つの選択肢を完全比較。</p>
            <div class="trail-cards">
              ${day.aorakiTrails.map(tr => `
                <div class="trail-card">
                  <div class="trail-card-head">
                    <span class="trail-name">${escapeHtml(tr.name)}</span>
                  </div>
                  <div class="trail-meta">
                    <span>⏱️ ${escapeHtml(tr.time)}</span>
                    <span>⛰️ ${escapeHtml(tr.level)}</span>
                    <span>👥 混雑：${escapeHtml(tr.crowd)}</span>
                    <span>🅿️ ${escapeHtml(tr.parking)}</span>
                  </div>
                  <p class="trail-desc">${escapeHtml(tr.desc)}</p>
                  <div class="map-links-row">
                    ${tr.webUrl ? `<a class="map-chip map-chip-web" href="${tr.webUrl}" target="_blank" rel="noopener noreferrer">🌐 DOC公式コース詳細</a>` : ''}
                    ${renderMapChips(tr.mapUrl, '登山口')}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Day Voting Groups -->
        ${(day.voteGroups || []).map(g => renderVoteGroup(g)).join('')}

        <!-- Culture & History Column -->
        ${day.cultureColumn ? `
          <section class="culture-card">
            <p class="culture-kicker">CULTURE &amp; STORY COLUMN</p>
            <h2 class="culture-title">📖 読んで面白い豆知識：${escapeHtml(day.cultureColumn.title)}</h2>
            <p class="culture-body">${escapeHtml(day.cultureColumn.body)}</p>
          </section>
        ` : ''}
      </div>

      <!-- Right Sidebar Column (Prep Checklist + Area Side Notes) -->
      <aside class="day-side-col">
        <!-- Next Day / Pre-departure Prep Checklist -->
        <section class="card">
          <h2 class="card-title">${isDeparture ? '✅ 出発前の最終チェック' : '✅ 次の日の準備チェック'}</h2>
          <ul class="prep-list">
            ${(day.nextDayPrep || []).map(p => {
              const checked = Boolean(store.prepChecks[p.id]);
              return `
                <li>
                  <label class="prep-item ${checked ? 'is-done' : ''}">
                    <input type="checkbox" class="prep-checkbox" data-toggle-prep="${p.id}" ${checked ? 'checked' : ''} />
                    <span>${escapeHtml(p.text)}</span>
                  </label>
                </li>
              `;
            }).join('')}
          </ul>
        </section>

        <!-- Area Side Notes -->
        <section class="card">
          <h2 class="card-title">📌 サイドノート：${escapeHtml(side.areaName)}</h2>

          <div class="sidenote-section">
            <h3 class="sidenote-subtitle">☀️ 天気・気温の目安＆おすすめ服装</h3>
            <p style="margin:0 0 6px; font-weight:700; font-size:13.5px; color:var(--forest);">${escapeHtml(side.weather)}</p>
            <p style="margin:0 0 8px; font-size:12.8px; color:var(--ink-secondary);">${escapeHtml(side.weatherNote)}</p>
            <ul class="sidenote-list">
              ${side.clothing.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
            </ul>
          </div>

          <div class="sidenote-section">
            <h3 class="sidenote-subtitle">${isDeparture ? '🛒 成田第1ターミナル内の売店・薬局' : '🛒 最寄りスーパー＆営業時間'}</h3>
            ${side.supermarkets.map(sp => `
              <div class="super-card">
                <strong>${escapeHtml(sp.name)}</strong>
                <div>🕒 ${escapeHtml(sp.hours)}</div>
                <div style="color:var(--ink-secondary); margin:3px 0 6px;">${escapeHtml(sp.note)}</div>
                <div class="map-links-row">
                  ${renderMapChips(sp.mapUrl)}
                </div>
              </div>
            `).join('')}
          </div>

          <div class="sidenote-section">
            <h3 class="sidenote-subtitle">${isDeparture ? '✈️ 出発前の便利スポット＆公式ガイド' : '☔ 雨・強風時の代替プラン'}</h3>
            ${side.rainyBackups.map(rb => `
              <div class="super-card">
                <strong>${escapeHtml(rb.name)}</strong>
                <div style="color:var(--ink-secondary); margin:2px 0 6px;">${escapeHtml(rb.note)}</div>
                <div class="map-links-row">
                  ${rb.webUrl ? `<a class="map-chip map-chip-web" href="${rb.webUrl}" target="_blank" rel="noopener noreferrer">🌐 公式・詳細</a>` : ''}
                  ${renderMapChips(rb.mapUrl)}
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      </aside>
    </div>
    </div>
  `;
}

/* ---------- View 3: Family Votes Summary & Cloud Sync ---------- */
function renderVotesSummary() {
  const apiUrl = store.getApiUrl();

  // Count total options & per-member votes
  const allGroups = [];
  let totalOptions = 0;
  for (const day of TRIP_DAYS) {
    for (const g of (day.voteGroups || [])) {
      allGroups.push({ day, group: g });
      totalOptions += g.options.length;
    }
  }

  const syncLabel = !apiUrl
    ? '💾 この端末に保存中（下のスプレッドシート設定で家族5人のスマホとリアルタイム同期できます）'
    : store.syncStatus === 'syncing'
    ? '🔄 Googleスプレッドシートと同期中…'
    : store.syncStatus === 'synced'
    ? `☁️ リアルタイム同期中（最終：${store.lastSyncAt ? store.lastSyncAt.toLocaleTimeString('ja-JP') : '完了'}）`
    : '⚠️ 同期エラー（URLとデプロイ権限「全員」を確認）';

  return `
    <section class="section-block" style="margin-top: 20px;">
      <div class="section-header">
        <div>
          <p class="section-kicker">FAMILY VOTING BOARD</p>
          <h1 class="section-title">🗳️ みんなの希望・投票まとめ</h1>
          <p class="section-sub">空き枠アクティビティとランチ・ディナー候補（全${allGroups.length}グループ / ${totalOptions}候補）の内容・公式リンクを見ながらそのまま投票できます。</p>
        </div>
      </div>

      <!-- Member Progress Strip (Text-only, icon-free) -->
      <div class="family-strip" style="margin-bottom: 18px;">
        <div class="family-strip-head">
          <h2 class="family-strip-title">投票する人を選ぶ（タップで切替）</h2>
          <span class="family-strip-hint">複数選択OK！気になるものは全部「👍」しよう</span>
        </div>
        <div class="vote-member-switcher" style="margin-top: 8px;">
          ${FAMILY_MEMBERS.map((m) => {
            let count = 0;
            for (const { group } of allGroups) {
              for (const opt of group.options) {
                if (store.hasVoted(opt.id, m.id)) count++;
              }
            }
            return `
              <button type="button" class="member-text-chip ${m.id === store.activeMember ? 'is-selected' : ''}" data-pick-member="${m.id}">
                <span>${m.shortName}</span>
                <span class="chip-count">${count}票</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Google Sheets Sync Panel -->
      <div class="sync-panel">
        <div class="sync-status-row">
          <span class="sync-badge ${store.syncStatus === 'synced' ? 'is-synced' : ''}">${syncLabel}</span>
          ${apiUrl ? `<button type="button" class="btn btn-outline btn-sm" id="sync-now-btn">🔄 今すぐ最新を取得</button>` : ''}
        </div>
        <details>
          <summary style="cursor:pointer; font-size:13px; font-weight:700; color:var(--primary);">⚙️ Googleスプレッドシートで家族5人のスマホをリアルタイム同期する設定（無料・3分）</summary>
          <p style="font-size:12.8px; color:var(--ink-secondary); margin:8px 0;">
            リポジトリの <code>google-apps-script/Code.gs</code> を Googleスプレッドシートの Apps Script に貼ってウェブアプリ公開し、発行されたURLを下に貼るだけで全員の票が自動集計されます！
          </p>
          <div class="sync-input-row">
            <input type="url" id="vote-api-url-input" class="text-input" value="${escapeHtml(apiUrl)}" placeholder="https://script.google.com/macros/s/.../exec" />
            <button type="button" class="btn btn-primary btn-sm" id="save-api-url-btn">保存して同期</button>
          </div>
        </details>
      </div>

      <!-- Ranked Summary per Group -->
      ${allGroups.map(({ day, group }) => {
        const sorted = [...group.options].sort((a, b) => store.getVoters(b.id).length - store.getVoters(a.id).length);
        const topVotes = store.getVoters(sorted[0].id).length;

        return `
          <div class="summary-day-block">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
              <div>
                <span class="area-tag">Day ${day.day}（${day.dateShort} · ${day.areaShort}）</span>
                <h3 style="margin:4px 0 0; font-family:var(--font-serif); font-size:17px; color:var(--forest);">${escapeHtml(group.title)}</h3>
                ${group.note ? `<p style="margin:4px 0 0; font-size:12.5px; color:var(--ink-muted);">${escapeHtml(group.note)}</p>` : ''}
              </div>
              <button type="button" class="btn btn-outline btn-sm" data-go-day="${day.day}">Day ${day.day} のしおりを見る →</button>
            </div>

            ${sorted.map((opt) => {
              const voters = store.getVoters(opt.id);
              const comments = store.getAllComments(opt.id);
              const isTop = topVotes > 0 && voters.length === topVotes;
              const titleHref = opt.webUrl || opt.mapUrl || '';
              return `
                <div class="summary-rank-row ${isTop ? 'is-top' : ''}">
                  <div class="summary-rank-info">
                    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                      ${opt.tag ? `<span class="vote-option-tag" style="margin-bottom:0;">${escapeHtml(opt.tag)}</span>` : ''}
                      <div style="font-weight:700; font-size:14.5px; color:var(--ink);">
                        ${isTop ? '👑 ' : ''}${titleHref
                          ? `<a href="${titleHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(opt.name)}</a>`
                          : escapeHtml(opt.name)
                        }
                      </div>
                    </div>
                    ${opt.desc ? `<p class="summary-rank-desc">${escapeHtml(opt.desc)}</p>` : ''}
                    <div class="map-links-row">
                      ${opt.webUrl ? `<a class="map-chip map-chip-web" href="${opt.webUrl}" target="_blank" rel="noopener noreferrer">🌐 ${escapeHtml(opt.webLabel || 'お店・公式を見る')}</a>` : ''}
                      ${opt.mapUrl ? renderMapChips(opt.mapUrl) : ''}
                    </div>
                    ${comments.length ? `
                      <div style="font-size:12px; color:var(--ink-secondary); margin-top:6px;">
                        ${comments.map(c => `💬${getMember(c.memberId).shortName}「${escapeHtml(c.text)}」`).join(' / ')}
                      </div>
                    ` : ''}
                  </div>
                  <div class="summary-rank-actions">
                    <div class="voter-badges">
                      ${voters.map(vid => `<span class="voter-pill-mini">${getMember(vid).shortName}</span>`).join('')}
                    </div>
                    <span class="vote-count-label">${voters.length}票</span>
                    <button type="button" class="btn btn-sm ${store.hasVoted(opt.id) ? 'btn-primary' : 'btn-outline'}" data-toggle-vote="${opt.id}">
                      ${store.hasVoted(opt.id) ? '👍済' : '👍'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }).join('')}
    </section>
  `;
}

/* ---------- View 4: Trip-Wide Missions & Gourmet Stamp Card ---------- */
function renderMissions() {
  const allItems = TRIP_MISSIONS.flatMap(c => c.items);
  const doneCount = allItems.filter(it => store.stamps[it.id]).length;
  const pct = Math.round((doneCount / allItems.length) * 100);

  return `
    <section class="section-block" style="margin-top: 20px;">
      <div class="section-header">
        <div>
          <p class="section-kicker">NZ TRIP-WIDE MISSIONS &amp; STAMP CARD</p>
          <h1 class="section-title">🏅 NZ旅全体ミッション＆グルメスタンプ帳</h1>
          <p class="section-sub">15日間のどこかで達成したらスタンプを押そう！お店やスポットの公式ページで事前に内容もチェックできます（ラム肉・アジア料理なしの厳選リスト）。</p>
        </div>
      </div>

      <div class="stamp-progress-card">
        <div>
          <div style="font-size:12px; letter-spacing:0.1em; color:#B4E6E8; font-weight:700;">FAMILY ACHIEVEMENT</div>
          <div style="font-family:var(--font-serif); font-size:24px; font-weight:700; margin-top:2px;">達成スタンプ：${doneCount} / ${allItems.length}（${pct}%）</div>
        </div>
        <div style="min-width:220px; flex:1; max-width:380px;">
          <div style="font-size:12.5px; color:rgba(255,255,255,0.85);">ホワイトベイト、フェアリーパイ、翡翠、天の川、イルカまで全制覇を目指そう！</div>
          <div class="stamp-bar-track"><div class="stamp-bar-fill" style="width:${pct}%;"></div></div>
        </div>
      </div>

      ${TRIP_MISSIONS.map(cat => `
        <div style="margin-bottom: 28px;">
          <h2 class="section-title" style="font-size:20px; margin-bottom:12px;">${escapeHtml(cat.catLabel)}</h2>
          <div class="mission-grid">
            ${cat.items.map(it => {
              const stamped = Boolean(store.stamps[it.id]);
              return `
                <article class="mission-card ${stamped ? 'is-stamped' : ''}">
                  <div>
                    <div class="mission-head">
                      <span class="mission-emoji" aria-hidden="true">${it.emoji}</span>
                      <button type="button" class="stamp-toggle-btn ${stamped ? 'is-stamped' : ''}" data-toggle-stamp="${it.id}">
                        ${stamped ? '✨ 達成スタンプ済！' : '○ 未達成'}
                      </button>
                    </div>
                    <h3 style="margin:8px 0 5px; font-size:15.5px; color:var(--forest);">
                      ${it.webUrl
                        ? `<a href="${it.webUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(it.title)}</a>`
                        : escapeHtml(it.title)
                      }
                    </h3>
                    <p style="margin:0 0 8px; font-size:13px; color:var(--ink-secondary); line-height:1.6;">${escapeHtml(it.desc)}</p>
                  </div>
                  <div style="display:flex; flex-direction:column; gap:7px; padding-top:8px; border-top:1px dashed var(--border);">
                    <span style="font-size:11.5px; color:var(--ink-muted);">📍 ${escapeHtml(it.where)}</span>
                    <div class="map-links-row">
                      ${it.webUrl ? `<a class="map-chip map-chip-web" href="${it.webUrl}" target="_blank" rel="noopener noreferrer">🌐 ${escapeHtml(it.webLabel || '公式サイトを見る')}</a>` : ''}
                      ${renderMapChips(it.mapUrl)}
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      `).join('')}
    </section>
  `;
}

/* ---------- View 5: NZ Trivia, History & 6 Area Guides ---------- */
function renderSurvival() {
  return `
    <section class="section-block" style="margin-top: 20px;">
      <div class="section-header">
        <div>
          <p class="section-kicker">NZ TRIVIA · HISTORY · DESTINATION GUIDE</p>
          <h1 class="section-title">💡 NZトリビア＆歴史・エリアガイド</h1>
          <p class="section-sub">飛行機の中やドライブ中に家族みんなで楽しめる、ニュージーランドの歴史・訪れる6エリアの物語・おもしろ雑学＆キウイ英語・運転ルール！</p>
        </div>
      </div>

      <!-- Quick Jump Pills -->
      <nav class="trivia-jump-bar" aria-label="トリビア内メニュー">
        <button type="button" class="trivia-jump-pill" data-scroll-to="trivia-history">📜 NZの歴史</button>
        <button type="button" class="trivia-jump-pill" data-scroll-to="trivia-areas">🗺️ 訪れる6エリア</button>
        <button type="button" class="trivia-jump-pill" data-scroll-to="trivia-facts">🤯 おもしろトリビア</button>
        <button type="button" class="trivia-jump-pill" data-scroll-to="trivia-kiwi">💬 キウイ英語</button>
        <button type="button" class="trivia-jump-pill" data-scroll-to="trivia-rules">🚗 1車線橋＆実用ルール</button>
      </nav>

      <!-- 1. NZ History Timeline -->
      <section class="trivia-section" id="trivia-history">
        <h2 class="trivia-section-title">📜 ざっくりわかる！ニュージーランドの歴史</h2>
        <p class="trivia-section-sub">マオリの航海からゴールドラッシュ、世界初の女性参政権、そして今回の旅先につながる物語まで7ステップでチェック！</p>
        <div class="history-timeline">
          ${NZ_TRIVIA_GUIDE.history.map((h) => `
            <article class="history-card">
              <div class="history-era-badge">
                <span aria-hidden="true">${h.emoji}</span>
                <span>${escapeHtml(h.era)}</span>
              </div>
              <div>
                <h3 class="history-title">${escapeHtml(h.title)}</h3>
                <p class="history-body">${formatBold(h.body)}</p>
                <div class="history-trip-link">${escapeHtml(h.tripLink)}</div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- 2. 6 Destination Area Guides -->
      <section class="trivia-section" id="trivia-areas">
        <h2 class="trivia-section-title">🗺️ 今回訪れる6つのエリア紹介</h2>
        <p class="trivia-section-sub">それぞれの街・大自然がどうやって生まれたのかを知っておくと、車窓や観光が何倍も面白くなります！</p>
        <div class="dest-guide-grid">
          ${NZ_TRIVIA_GUIDE.destinations.map((dest) => `
            <article class="dest-guide-card" style="--dest-color:${dest.color};">
              <div class="dest-guide-top">
                <span class="area-tag">${escapeHtml(dest.daysLabel)}</span>
                <span class="dest-guide-days">SOUTH ISLAND</span>
              </div>
              <h3 class="dest-guide-title">${escapeHtml(dest.title)}</h3>
              <p class="dest-guide-sub">${escapeHtml(dest.subtitle)}</p>
              <p class="dest-guide-body">${escapeHtml(dest.body)}</p>
              <ul class="dest-guide-points">
                ${dest.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
              </ul>
              <div class="dest-guide-footer">
                <button type="button" class="btn btn-primary btn-sm" data-go-day="${dest.firstDay}">DAY ${dest.firstDay}〜のしおり →</button>
                <div class="map-links-row">
                  ${renderMapChips(dest.mapUrl)}
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- 3. Fun NZ Trivia Collection -->
      <section class="trivia-section" id="trivia-facts">
        <h2 class="trivia-section-title">🤯 家族で盛り上がる！NZおもしろトリビア9選</h2>
        <p class="trivia-section-sub">ドライブ中のクイズや現地での話のネタにぴったりなニュージーランド雑学コレクション♪</p>
        <div class="trivia-grid">
          ${NZ_TRIVIA_GUIDE.trivia.map((t) => `
            <article class="trivia-card">
              <div class="trivia-card-head">
                <span class="trivia-emoji" aria-hidden="true">${t.emoji}</span>
                <span class="trivia-cat">${escapeHtml(t.category)}</span>
              </div>
              <h3 class="trivia-title">${escapeHtml(t.title)}</h3>
              <p class="trivia-body">${formatBold(t.body)}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <!-- 4. Kiwi English Mini-Dictionary -->
      <section class="trivia-section card" id="trivia-kiwi">
        <h2 class="card-title">💬 使ってみたくなる Kiwi English ミニ辞典</h2>
        <p class="timeline-desc">ニュージーランド英語は明るくてフレンドリー！カフェやお店でひとつ使ってみよう♪</p>
        <div class="kiwi-grid">
          ${SURVIVAL_DICTIONARY.kiwiEnglish.map(k => `
            <div class="kiwi-card">
              <div class="kiwi-word">${escapeHtml(k.kiwi)}</div>
              <div class="kiwi-meaning">${escapeHtml(k.meaning)}</div>
              <p class="kiwi-ex">${escapeHtml(k.example)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 5. One-Lane Bridge & Practical Road Rules -->
      <section class="trivia-section" id="trivia-rules">
        <section class="card" style="margin-bottom: 20px;">
          <h2 class="card-title">🌉 NZ名物「1車線橋（One-Lane Bridge）」優先ルール図解</h2>
          <p class="timeline-desc">南島の田舎道では車1台分の幅しかない橋が何度も登場します。助手席＆後部座席のみんなで看板を見て「大きい矢印＝優先！」「赤が小さい矢印＝待つ！」とコールすると安全で楽しい！</p>
          ${ONE_LANE_BRIDGE_SVG}
        </section>

        <h2 class="trivia-section-title" style="font-size:19px; margin-bottom:12px;">🚗 知っておくと安心！旅の実用ルール6選</h2>
        ${SURVIVAL_DICTIONARY.practicalRules.map(r => `
          <div class="rule-card">
            <span class="area-tag" style="margin-bottom:6px; display:inline-block;">${escapeHtml(r.badge)}</span>
            <h3 style="margin:0 0 6px; font-size:16px; color:var(--forest);">${escapeHtml(r.title)}</h3>
            <p style="margin:0; font-size:13.8px; color:var(--ink-secondary);">${formatBold(r.body)}</p>
          </div>
        `).join('')}
      </section>
    </section>
  `;
}

/* ---------- Modal: Encrypted Parent-Only Vault ---------- */
function renderParentModal() {
  const body = document.getElementById('parent-modal-body');
  if (!body) return;

  if (!state.parentData) {
    body.innerHTML = `
      <p class="modal-desc">
        ここには<strong>確定予約番号・宿泊先の詳細住所・保護者メモ・出発前ToDo</strong>が <strong>AES-256-GCM で暗号化</strong>されて入っています（ソースコード上にも平文はありません）。
      </p>
      <form id="parent-unlock-form" style="display:flex; flex-wrap:wrap; gap:8px;">
        <input type="password" id="parent-pass-input" class="text-input" placeholder="親専用パスコードを入力" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" required />
        <button type="submit" class="btn btn-primary">🔓 復号して開く</button>
      </form>
      <div id="parent-unlock-error" class="vault-error"></div>
    `;
    return;
  }

  const d = state.parentData;
  body.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
      <span class="sync-badge is-synced">🔓 AES-256 復号済み（更新：${escapeHtml(d.updatedAt)}）</span>
      <button type="button" class="btn btn-outline btn-sm" id="lock-parent-btn">🔒 再ロックして隠す</button>
    </div>

    <div class="vault-tabs">
      <button type="button" class="vault-tab-btn ${state.parentTab === 'horse' ? 'is-active' : ''}" data-vault-tab="horse">${escapeHtml(d.secretHorseTrekking.tabLabel || '🔒 非公開メモ')}</button>
      <button type="button" class="vault-tab-btn ${state.parentTab === 'bookings' ? 'is-active' : ''}" data-vault-tab="bookings">📋 確定予約マスター</button>
      <button type="button" class="vault-tab-btn ${state.parentTab === 'todos' ? 'is-active' : ''}" data-vault-tab="todos">✅ 親ToDo（${d.todos.filter(t => store.parentTodos[t.id]).length}/${d.todos.length}）</button>
    </div>

    ${state.parentTab === 'horse' ? `
      <div class="day-highlight-box" style="margin-bottom:12px;">
        🤫 <strong>${escapeHtml(d.secretHorseTrekking.date)}</strong><br/>
        ${escapeHtml(d.secretHorseTrekking.note)}
      </div>
      ${d.secretHorseTrekking.options.map(op => `
        <div class="vault-booking-item">
          <div style="font-weight:800; font-size:15px; color:var(--forest); margin-bottom:4px;">${escapeHtml(op.name)}</div>
          <div>🚗 宿から：${escapeHtml(op.driveFromCasaSol)} ／ ⏱️ ${escapeHtml(op.duration)}</div>
          <div>💰 目安価格：<strong>${escapeHtml(op.estimatedPrice)}</strong></div>
          <div style="color:var(--accent); font-weight:700; margin:4px 0;">📧 交渉状況：${escapeHtml(op.emailStatus)}</div>
          <p style="margin:4px 0 8px; color:var(--ink-secondary);">${escapeHtml(op.details)}</p>
          <div class="map-links-row">
            <a class="map-chip map-chip-web" href="${op.url}" target="_blank" rel="noopener noreferrer">🌐 公式サイト</a>
            ${renderMapChips(op.mapUrl)}
          </div>
        </div>
      `).join('')}
    ` : ''}

    ${state.parentTab === 'bookings' ? `
      ${d.bookings.map(cat => `
        <h3 style="font-family:var(--font-serif); font-size:16px; color:var(--forest); margin:14px 0 8px;">${escapeHtml(cat.category)}</h3>
        ${cat.items.map(it => {
          const cleanAddr = it.address && !it.address.includes('成田') ? `${it.address}, New Zealand` : it.address;
          const mapHref = cleanAddr ? gm(cleanAddr) : '';
          return `
            <div class="vault-booking-item">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; margin-bottom:4px;">
                <strong>${escapeHtml(it.date)}｜${escapeHtml(it.name)}</strong>
                <span class="vault-ref">Ref: ${escapeHtml(it.ref)}</span>
              </div>
              <div>🕒 ${escapeHtml(it.time)}</div>
              <div>📍 ${escapeHtml(it.address)} ／ 💳 ${escapeHtml(it.price)}</div>
              <div style="color:var(--ink-secondary); margin:3px 0 8px;">📝 ${escapeHtml(it.note)}</div>
              ${mapHref ? `
                <div class="map-links-row">
                  ${renderMapChips(mapHref, '正確な住所')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      `).join('')}
    ` : ''}

    ${state.parentTab === 'todos' ? `
      <ul class="prep-list">
        ${d.todos.map(t => {
          const done = Boolean(store.parentTodos[t.id]);
          return `
            <li>
              <label class="prep-item ${done ? 'is-done' : ''}">
                <input type="checkbox" class="prep-checkbox" data-toggle-parent-todo="${t.id}" ${done ? 'checked' : ''} />
                <span>${escapeHtml(t.text)}</span>
              </label>
            </li>
          `;
        }).join('')}
      </ul>
    ` : ''}
  `;
}

/* ---------- Master Render ---------- */
function renderApp() {
  updateNavActive();

  const main = document.getElementById('app-main');
  if (!main) return;

  destroySouthIslandMap();
  destroyDayRouteMap();

  if (state.tab === 'overview') {
    main.innerHTML = renderOverview();
    mountSouthIslandMap();
    mountOverviewWeather();
  } else if (state.tab === 'days') {
    main.innerHTML = renderDayDetail();
    mountDayWeather(state.day, false);
    if (state.dayRouteOpen) {
      mountDayRouteMap(getDayByNumber(state.day));
    }
    // Scroll active day pill into view smoothly
    const pill = document.getElementById(`day-pill-${state.day}`);
    if (pill) pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  } else if (state.tab === 'votes') {
    main.innerHTML = renderVotesSummary();
  } else if (state.tab === 'missions') {
    main.innerHTML = renderMissions();
  } else if (state.tab === 'survival') {
    main.innerHTML = renderSurvival();
  }

  // Keep open modals synchronized
  const parentModal = document.getElementById('parent-modal');
  if (parentModal && !parentModal.hidden) renderParentModal();
}

/* ---------- Event Delegation ---------- */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  if (id === 'parent-modal') {
    renderParentModal();
    setTimeout(() => document.getElementById('parent-pass-input')?.focus(), 50);
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = true;
}

document.addEventListener('click', async (e) => {
  const target = e.target;

  // Brand home
  if (target.closest('#brand-home-btn')) {
    navigateTo('overview');
    return;
  }

  // Manual weather refresh
  const refreshWxBtn = target.closest('[data-refresh-wx]');
  if (refreshWxBtn) {
    mountDayWeather(Number(refreshWxBtn.dataset.refreshWx), true);
    showToast('🌤️ 最新の天気予報を再取得しています…');
    return;
  }

  // Main tab buttons
  const tabBtn = target.closest('[data-tab]');
  if (tabBtn) {
    navigateTo(tabBtn.dataset.tab);
    return;
  }

  // Jump to specific day
  const goDayBtn = target.closest('[data-go-day]');
  if (goDayBtn) {
    navigateTo('days', Number(goDayBtn.dataset.goDay));
    return;
  }

  // Smooth scroll to section within Trivia view
  const scrollBtn = target.closest('[data-scroll-to]');
  if (scrollBtn) {
    const el = document.getElementById(scrollBtn.dataset.scrollTo);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  // Select map hub smoothly without destroying map
  const hubBtn = target.closest('[data-select-hub]');
  if (hubBtn) {
    updateSelectedHubInOverview(hubBtn.dataset.selectHub, true);
    return;
  }

  // Reset Leaflet map view to full South Island route
  if (target.closest('#reset-map-view-btn')) {
    if (nzMapInstance && nzRouteBounds) {
      nzMapInstance.fitBounds(nzRouteBounds, {
        paddingTopLeft: [44, 54],
        paddingBottomRight: [56, 46],
        animate: true
      });
    }
    return;
  }

  // Toggle expandable daily route map & travel time panel in place (no full page re-render)
  if (target.closest('[data-toggle-day-route]')) {
    state.dayRouteOpen = !state.dayRouteOpen;
    const card = target.closest('.day-route-card');
    const drawer = document.getElementById('day-route-drawer');
    const btn = document.getElementById('toggle-day-route-btn');
    if (card) card.classList.toggle('is-open', state.dayRouteOpen);
    if (drawer) drawer.hidden = !state.dayRouteOpen;
    if (btn) {
      btn.setAttribute('aria-expanded', state.dayRouteOpen ? 'true' : 'false');
      btn.textContent = state.dayRouteOpen ? '▲ 地図と移動時間を閉じる' : '🗺️ 地図と移動時間を見る ▼';
    }
    if (state.dayRouteOpen) {
      mountDayRouteMap(getDayByNumber(state.day));
    } else {
      destroyDayRouteMap();
    }
    return;
  }

  // Reset daily route Leaflet map view
  if (target.closest('#reset-day-map-btn')) {
    if (dayMapInstance && dayRouteBounds) {
      dayMapInstance.fitBounds(dayRouteBounds, {
        padding: [34, 34],
        maxZoom: 14,
        animate: true
      });
    }
    return;
  }

  // Pick voter name inline (inside voting cards)
  const pickInline = target.closest('[data-pick-member]');
  if (pickInline) {
    store.setActiveMember(pickInline.dataset.pickMember);
    const m = getMember(store.activeMember);
    showToast(`投票者を「${m.shortName}」に切り替えました`);
    return;
  }

  // Open parent-only lock modal
  if (target.closest('#open-parent-modal') || target.closest('#footer-parent-btn')) {
    openModal('parent-modal');
    return;
  }

  // Close modal buttons or backdrop click
  const closeBtn = target.closest('[data-close-modal]');
  if (closeBtn) {
    closeModal(closeBtn.dataset.closeModal);
    return;
  }
  if (target.classList.contains('modal-backdrop')) {
    target.hidden = true;
    return;
  }

  // Toggle vote
  const voteBtn = target.closest('[data-toggle-vote]');
  if (voteBtn) {
    const optId = voteBtn.dataset.toggleVote;
    await store.toggleVote(optId);
    const m = getMember(store.activeMember);
    showToast(store.hasVoted(optId) ? `👍 ${m.shortName}の票を入れました！` : `${m.shortName}の票を取り消しました`);
    return;
  }

  // Save comment
  const commentBtn = target.closest('[data-save-comment]');
  if (commentBtn) {
    const optId = commentBtn.dataset.saveComment;
    const input = document.querySelector(`[data-comment-input="${CSS.escape(optId)}"]`);
    if (input) {
      await store.saveComment(optId, input.value);
      showToast('💬 コメントを保存しました！');
    }
    return;
  }

  // Toggle mission stamp
  const stampBtn = target.closest('[data-toggle-stamp]');
  if (stampBtn) {
    const sid = stampBtn.dataset.toggleStamp;
    store.toggleStamp(sid);
    showToast(store.stamps[sid] ? '🏅 スタンプをゲット！' : 'スタンプを解除しました');
    return;
  }

  // Save Apps Script API URL
  if (target.closest('#save-api-url-btn')) {
    const inp = document.getElementById('vote-api-url-input');
    if (inp) {
      store.setApiUrl(inp.value);
      const ok = await store.syncFromCloud();
      showToast(ok ? '☁️ スプレッドシートと同期しました！' : 'URLを保存しました（接続を確認してね）');
    }
    return;
  }

  // Sync now button
  if (target.closest('#sync-now-btn')) {
    const ok = await store.syncFromCloud();
    showToast(ok ? '☁️ みんなの最新投票を読み込みました！' : '⚠️ 同期できませんでした');
    return;
  }

  // Parent vault inner tabs
  const vaultTabBtn = target.closest('[data-vault-tab]');
  if (vaultTabBtn) {
    state.parentTab = vaultTabBtn.dataset.vaultTab;
    renderParentModal();
    return;
  }

  // Lock parent vault
  if (target.closest('#lock-parent-btn')) {
    state.parentData = null;
    closeModal('parent-modal');
    showToast('🔒 親専用モードをロックしました');
    return;
  }
});

document.addEventListener('change', (e) => {
  const target = e.target;
  if (target.matches('[data-toggle-prep]')) {
    store.togglePrep(target.dataset.togglePrep);
  } else if (target.matches('[data-toggle-parent-todo]')) {
    store.toggleParentTodo(target.dataset.toggleParentTodo);
    renderParentModal();
  }
});

document.addEventListener('submit', async (e) => {
  if (e.target.id === 'parent-unlock-form') {
    e.preventDefault();
    const pass = document.getElementById('parent-pass-input')?.value || '';
    const errEl = document.getElementById('parent-unlock-error');
    try {
      const data = await decryptParentVault(pass);
      state.parentData = data;
      state.parentTab = 'horse';
      renderParentModal();
      showToast('🔓 親専用モードを解除しました');
    } catch {
      if (errEl) errEl.textContent = 'パスコードが違います。もう一度確認してください。';
    }
  }
});

function stepDayBy(delta) {
  if (state.tab !== 'days') return false;
  const idx = TRIP_DAYS.findIndex((d) => d.day === state.day);
  if (idx < 0) return false;
  const nextIdx = idx + delta;
  if (nextIdx < 0 || nextIdx >= TRIP_DAYS.length) return false;
  state.daySwipeDir = delta > 0 ? 'next' : 'prev';
  navigateTo('days', TRIP_DAYS[nextIdx].day, true);
  return true;
}

// Horizontal swipe on Day Detail body to move between days
let daySwipeStart = null;
document.addEventListener('touchstart', (e) => {
  if (state.tab !== 'days' || e.touches.length !== 1) {
    daySwipeStart = null;
    return;
  }
  const t = e.target;
  if (
    !t ||
    !t.closest('#day-swipe-surface') ||
    t.closest('.leaflet-container, .day-switcher-wrap, .table-scroll, input, textarea, select')
  ) {
    daySwipeStart = null;
    return;
  }
  const touch = e.touches[0];
  daySwipeStart = { x: touch.clientX, y: touch.clientY, time: Date.now() };
}, { passive: true });

document.addEventListener('touchend', (e) => {
  if (!daySwipeStart || state.tab !== 'days' || e.changedTouches.length !== 1) {
    daySwipeStart = null;
    return;
  }
  const touch = e.changedTouches[0];
  const dx = touch.clientX - daySwipeStart.x;
  const dy = touch.clientY - daySwipeStart.y;
  const dt = Date.now() - daySwipeStart.time;
  daySwipeStart = null;

  if (dt > 800) return;
  if (Math.abs(dx) >= 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    stepDayBy(dx < 0 ? 1 : -1);
  }
}, { passive: true });

document.addEventListener('touchcancel', () => {
  daySwipeStart = null;
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal('parent-modal');
  }
  if (e.key === 'Enter' && e.target.matches('[data-select-hub]')) {
    updateSelectedHubInOverview(e.target.dataset.selectHub, true);
  }
  const modalOpen = !document.getElementById('parent-modal')?.hidden;
  const typing = e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName);
  if (state.tab === 'days' && !modalOpen && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (e.key === 'ArrowRight') {
      stepDayBy(1);
    } else if (e.key === 'ArrowLeft') {
      stepDayBy(-1);
    }
  }
});

function parseHash() {
  const h = window.location.hash.replace(/^#/, '');
  if (h.startsWith('day-')) {
    const num = Number(h.slice(4));
    if (Number.isInteger(num) && TRIP_DAYS.some((d) => d.day === num)) {
      state.tab = 'days';
      state.day = num;
      return;
    }
  }
  if (h === 'trivia') {
    state.tab = 'survival';
    return;
  }
  if (['overview', 'days', 'votes', 'missions', 'survival'].includes(h)) {
    state.tab = h;
  }
}

window.addEventListener('hashchange', () => {
  state.dayRouteOpen = false;
  parseHash();
  renderApp();
});

window.addEventListener('load', () => {
  if (state.tab === 'overview' && !nzMapInstance && window.L) {
    mountSouthIslandMap();
  } else if (state.tab === 'days' && state.dayRouteOpen && !dayMapInstance && window.L) {
    mountDayRouteMap(getDayByNumber(state.day));
  }
});

store.subscribe(() => renderApp());

// Initialize
parseHash();
renderApp();
if (store.getApiUrl()) {
  store.syncFromCloud();
}
