// Live Global Air Quality, Weather & Geocoding Service (Open-Meteo + OSM Nominatim)
const aqCache = new Map();
const geoCache = new Map();
const AQ_TTL_MS = 15 * 60 * 1000; // 15 minutes
const GEO_TTL_MS = 60 * 60 * 1000; // 1 hour
let lastNominatimCall = 0;

function mapAqiStatus(aqi) {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Sensitive Risk';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

function degToCompass(deg) {
  if (typeof deg !== 'number' || Number.isNaN(deg)) return '';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

export const AirQualityService = {
  clearCache() {
    aqCache.clear();
    geoCache.clear();
  },

  async getLiveConditions(lat, lon) {
    const key = `${Number(lat).toFixed(2)},${Number(lon).toFixed(2)}`;
    const cached = aqCache.get(key);
    if (cached && Date.now() - cached.timestamp < AQ_TTL_MS) {
      return cached.data;
    }

    const aqUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&hourly=us_aqi,pm2_5&forecast_days=1&timezone=auto`;
    const wxUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,wind_direction_10m&timezone=auto`;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7000);

      const [aqRes, wxRes] = await Promise.all([
        fetch(aqUrl, { signal: controller.signal }),
        fetch(wxUrl, { signal: controller.signal })
      ]);
      clearTimeout(timeout);

      if (!aqRes.ok || !wxRes.ok) {
        throw new Error(`Upstream HTTP status: AQ=${aqRes.status} WX=${wxRes.status}`);
      }

      const [aqJson, wxJson] = await Promise.all([aqRes.json(), wxRes.json()]);
      const curAq = aqJson.current || {};
      const curWx = wxJson.current || {};

      const aqi = Math.round(curAq.us_aqi ?? 0);
      const hourlyTimes = aqJson.hourly?.time || [];
      const hourlyAqi = aqJson.hourly?.us_aqi || [];
      const hourlyPm25 = aqJson.hourly?.pm2_5 || [];

      const hourly = hourlyTimes.slice(0, 24).map((t, idx) => ({
        time: t.slice(11, 16),
        aqi: Math.round(hourlyAqi[idx] ?? aqi),
        pm25: Number((hourlyPm25[idx] ?? curAq.pm2_5 ?? 0).toFixed(1)),
        label: mapAqiStatus(hourlyAqi[idx] ?? aqi)
      }));

      const windDir = degToCompass(curWx.wind_direction_10m);
      const windSpeed = curWx.wind_speed_10m !== undefined ? `${curWx.wind_speed_10m.toFixed(1)} km/h ${windDir}`.trim() : 'N/A';

      const payload = {
        isLive: true,
        source: 'Open-Meteo Copernicus CAMS & Global Weather API',
        fetchedAt: new Date().toISOString(),
        current: {
          aqi,
          status: mapAqiStatus(aqi),
          pm25: Number((curAq.pm2_5 ?? 0).toFixed(1)),
          pm10: Number((curAq.pm10 ?? 0).toFixed(1)),
          no2: Number((curAq.nitrogen_dioxide ?? 0).toFixed(1)),
          o3: Number((curAq.ozone ?? 0).toFixed(1)),
          co: Number(((curAq.carbon_monoxide ?? 0) / 1000).toFixed(2)), // µg/m³ -> ~mg/m³ readable scale
          so2: Number((curAq.sulphur_dioxide ?? 0).toFixed(1)),
          temp: curWx.temperature_2m !== undefined ? `${curWx.temperature_2m.toFixed(1)}°C` : 'N/A',
          humidity: curWx.relative_humidity_2m !== undefined ? `${Math.round(curWx.relative_humidity_2m)}%` : 'N/A',
          pressure: curWx.surface_pressure !== undefined ? `${Math.round(curWx.surface_pressure)} hPa` : 'N/A',
          wind: windSpeed
        },
        hourly
      };

      aqCache.set(key, { timestamp: Date.now(), data: payload });
      return payload;
    } catch (err) {
      return {
        isLive: false,
        source: 'Simulated Demo Fallback (Live API Unreachable)',
        error: err.name === 'AbortError' ? 'Live weather service timed out' : err.message
      };
    }
  },

  async searchPlaces(query) {
    const normalized = query.trim().toLowerCase();
    const cached = geoCache.get(normalized);
    if (cached && Date.now() - cached.timestamp < GEO_TTL_MS) {
      return cached.results;
    }

    // Respect Nominatim usage policy: max 1 request/sec + clear User-Agent
    const now = Date.now();
    const waitMs = Math.max(0, 1100 - (now - lastNominatimCall));
    if (waitMs > 0) {
      await new Promise(r => setTimeout(r, waitMs));
    }
    lastNominatimCall = Date.now();

    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'AirAwareAI-AtmosphericIntelligence/2.4 (educational-environmental-app)'
        }
      });
      clearTimeout(timeout);

      if (!res.ok) return [];
      const raw = await res.json();
      const results = (Array.isArray(raw) ? raw : []).map(item => ({
        name: String(item.display_name || '').split(',').slice(0, 2).join(',').trim(),
        fullName: String(item.display_name || ''),
        lat: Number(item.lat),
        lon: Number(item.lon),
        countryCode: String(item.address?.country_code || '').toUpperCase()
      })).filter(r => !Number.isNaN(r.lat) && !Number.isNaN(r.lon));

      geoCache.set(normalized, { timestamp: Date.now(), results });
      return results;
    } catch (err) {
      clearTimeout(timeout);
      return [];
    }
  }
};
