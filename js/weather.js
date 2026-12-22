// Live weather forecast (Open-Meteo, no API key required) & NZTA road status links
// Automatically refreshes when opened; cached in sessionStorage for 30 minutes per location.

export const NZTA_JOURNEY_PLANNER_URL = 'https://www.journeys.nzta.govt.nz/journey-planner';
export const NZTA_HIGHWAY_CONDITIONS_URL = 'https://www.journeys.nzta.govt.nz/highway-conditions';
export const METSERVICE_WARNINGS_URL = 'https://www.metservice.com/warnings/home';
export const GEONET_URL = 'https://www.geonet.org.nz/';

export const DAY_WEATHER_CONFIG = {
  0: {
    isoDate: '2026-12-23',
    location: '成田空港（東京）',
    lat: 35.7720,
    lng: 140.3929,
    tz: 'Asia/Tokyo',
    isNZ: false,
    forecastUrl: 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=120000',
    forecastLabel: '気象庁（千葉・成田）',
    roadUrl: 'https://www.jartic.or.jp/',
    roadLabel: 'JARTIC 首都高・高速渋滞情報'
  },
  1: {
    isoDate: '2026-12-24',
    location: 'クライストチャーチ',
    lat: -43.5321,
    lng: 172.6362,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/christchurch/locations/christchurch',
    forecastLabel: 'MetService（CHC）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路・通行止め情報'
  },
  2: {
    isoDate: '2026-12-25',
    location: 'クライストチャーチ',
    lat: -43.5321,
    lng: 172.6362,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/christchurch/locations/christchurch',
    forecastLabel: 'MetService（CHC）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路・通行止め情報'
  },
  3: {
    isoDate: '2026-12-26',
    location: 'クライストチャーチ',
    lat: -43.5321,
    lng: 172.6362,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/christchurch/locations/christchurch',
    forecastLabel: 'MetService（CHC）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路・通行止め情報'
  },
  4: {
    isoDate: '2026-12-27',
    location: 'ダニーデン',
    lat: -45.8788,
    lng: 170.5028,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/dunedin/locations/dunedin',
    forecastLabel: 'MetService（ダニーデン）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH1南下）'
  },
  5: {
    isoDate: '2026-12-28',
    location: 'テ・アナウ',
    lat: -45.4145,
    lng: 167.7180,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/southland/locations/te-anau',
    forecastLabel: 'MetService（テ・アナウ）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH1/SH94）'
  },
  6: {
    isoDate: '2026-12-29',
    location: 'ミルフォード・サウンド',
    lat: -44.6716,
    lng: 167.9256,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/southland/locations/milford-sound',
    forecastLabel: 'MetService（ミルフォード）',
    roadUrl: 'https://www.journeys.nzta.govt.nz/highway-conditions/southland',
    roadLabel: 'NZTA SH94 ミルフォード道路状況'
  },
  7: {
    isoDate: '2026-12-30',
    location: 'アロータウン／QT',
    lat: -44.9426,
    lng: 168.8358,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/southern-lakes/locations/queenstown',
    forecastLabel: 'MetService（QT）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH94/SH6）'
  },
  8: {
    isoDate: '2026-12-31',
    location: 'ギブストン／アロータウン',
    lat: -45.0167,
    lng: 168.9200,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/southern-lakes/locations/queenstown',
    forecastLabel: 'MetService（QT）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路・通行止め情報'
  },
  9: {
    isoDate: '2027-01-01',
    location: 'クイーンズタウン',
    lat: -45.0312,
    lng: 168.6626,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/southern-lakes/locations/queenstown',
    forecastLabel: 'MetService（QT）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路・通行止め情報'
  },
  10: {
    isoDate: '2027-01-02',
    location: 'ワナカ',
    lat: -44.7032,
    lng: 169.1321,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/southern-lakes/locations/wanaka',
    forecastLabel: 'MetService（ワナカ）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（クラウンレンジ/SH6）'
  },
  11: {
    isoDate: '2027-01-03',
    location: 'マウントクック（アオラキ）',
    lat: -43.7346,
    lng: 170.0964,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/mountains-and-parks/national-parks/aoraki-mt-cook',
    forecastLabel: 'MetService（Mt. Cook）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH8/SH80）'
  },
  12: {
    isoDate: '2027-01-04',
    location: 'テカポ湖／フェアリー',
    lat: -44.0047,
    lng: 170.4771,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/canterbury-high-country/locations/lake-tekapo',
    forecastLabel: 'MetService（テカポ）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH8）'
  },
  13: {
    isoDate: '2027-01-05',
    location: 'アカロア',
    lat: -43.8037,
    lng: 172.9682,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/christchurch/locations/akaroa',
    forecastLabel: 'MetService（アカロア）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH75）'
  },
  14: {
    isoDate: '2027-01-06',
    location: 'アカロア',
    lat: -43.8037,
    lng: 172.9682,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/christchurch/locations/akaroa',
    forecastLabel: 'MetService（アカロア）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH75）'
  },
  15: {
    isoDate: '2027-01-07',
    location: 'クライストチャーチ空港',
    lat: -43.4894,
    lng: 172.5322,
    tz: 'Pacific/Auckland',
    isNZ: true,
    forecastUrl: 'https://www.metservice.com/towns-cities/regions/christchurch/locations/christchurch',
    forecastLabel: 'MetService（CHC）',
    roadUrl: NZTA_JOURNEY_PLANNER_URL,
    roadLabel: 'NZTA 道路状況（SH75→空港）'
  }
};

const CACHE_PREFIX = 'nz2026_wx_v1_';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

export function decodeWmoWeather(code) {
  const c = Number(code);
  if (c === 0) return { icon: '☀️', label: '快晴' };
  if (c === 1) return { icon: '🌤️', label: 'おおむね晴れ' };
  if (c === 2) return { icon: '⛅', label: '晴れ時々くもり' };
  if (c === 3) return { icon: '☁️', label: 'くもり' };
  if (c === 45 || c === 48) return { icon: '🌫️', label: '霧' };
  if (c >= 51 && c <= 55) return { icon: '🌦️', label: '霧雨' };
  if (c >= 56 && c <= 57) return { icon: '🌧️', label: '冷たい霧雨' };
  if (c === 61) return { icon: '🌦️', label: '弱い雨' };
  if (c === 63) return { icon: '🌧️', label: '雨' };
  if (c === 65) return { icon: '🌧️', label: '強い雨' };
  if (c >= 66 && c <= 67) return { icon: '🌧️', label: '雨' };
  if (c >= 71 && c <= 77) return { icon: '🌨️', label: '雪' };
  if (c >= 80 && c <= 82) return { icon: '🌦️', label: 'にわか雨' };
  if (c >= 85 && c <= 86) return { icon: '🌨️', label: 'にわか雪' };
  if (c >= 95) return { icon: '⛈️', label: '雷雨' };
  return { icon: '🌤️', label: '予報取得済' };
}

export function describeUvIndex(uv) {
  const n = Math.round(Number(uv));
  if (!Number.isFinite(n)) return '';
  if (n >= 11) return `UV ${n}（極端に強い）`;
  if (n >= 8) return `UV ${n}（非常に強い）`;
  if (n >= 6) return `UV ${n}（強い）`;
  if (n >= 3) return `UV ${n}（中程度）`;
  return `UV ${n}（弱め）`;
}

function formatIsoClock(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') return '';
  const idx = isoStr.indexOf('T');
  return idx >= 0 ? isoStr.slice(idx + 1, idx + 6) : '';
}

function getCacheKey(lat, lng, tz) {
  return `${CACHE_PREFIX}${lat.toFixed(2)}_${lng.toFixed(2)}_${tz}`;
}

export async function fetchLocationForecast(lat, lng, tz, forceRefresh = false) {
  const key = getCacheKey(lat, lng, tz);
  if (!forceRefresh) {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.fetchedAt < CACHE_TTL_MS && parsed.data) {
          return { data: parsed.data, fetchedAt: parsed.fetchedAt, fromCache: true };
        }
      }
    } catch (_) {
      // ignore storage errors
    }
  }

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lng)}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset,uv_index_max` +
    `&current=temperature_2m,weather_code` +
    `&timezone=${encodeURIComponent(tz)}` +
    `&forecast_days=16`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const fetchedAt = Date.now();
  try {
    sessionStorage.setItem(key, JSON.stringify({ fetchedAt, data }));
  } catch (_) {
    // ignore storage errors
  }
  return { data, fetchedAt, fromCache: false };
}

export function extractDayForecast(apiData, isoDate) {
  const daily = apiData?.daily;
  if (!daily || !Array.isArray(daily.time)) return null;
  const idx = daily.time.indexOf(isoDate);
  if (idx < 0) return null;

  const wmo = decodeWmoWeather(daily.weather_code?.[idx]);
  return {
    isoDate,
    icon: wmo.icon,
    label: wmo.label,
    tempMax: Math.round(daily.temperature_2m_max?.[idx]),
    tempMin: Math.round(daily.temperature_2m_min?.[idx]),
    precipProb: daily.precipitation_probability_max?.[idx] != null
      ? Math.round(daily.precipitation_probability_max[idx])
      : null,
    windMax: daily.wind_speed_10m_max?.[idx] != null
      ? Math.round(daily.wind_speed_10m_max[idx])
      : null,
    uvMax: daily.uv_index_max?.[idx] != null
      ? Math.round(daily.uv_index_max[idx])
      : null,
    sunrise: formatIsoClock(daily.sunrise?.[idx]),
    sunset: formatIsoClock(daily.sunset?.[idx])
  };
}

export function extractCurrentWeather(apiData) {
  const cur = apiData?.current;
  if (!cur || cur.temperature_2m == null) return null;
  const wmo = decodeWmoWeather(cur.weather_code);
  return {
    icon: wmo.icon,
    label: wmo.label,
    temp: Math.round(cur.temperature_2m)
  };
}
