// Centralized Atmospheric Quality Index (AQI) Calculation & EPA Health Advisory Utilities
// Conforms to EPA US Air Quality Index standard breakpoints & WHO PM2.5 guidelines

export const AQI_LEVELS = {
  GOOD: {
    min: 0,
    max: 50,
    label: 'Good',
    colorHex: '#4ade80',
    colorClass: 'text-emerald-400',
    bgBadgeClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    dotClass: 'bg-emerald-400',
    advisory: 'Air quality is satisfactory, and air pollution poses little or no risk.',
    recommendation: 'Ideal conditions for outdoor recreation, exercise, and natural ventilation.'
  },
  MODERATE: {
    min: 51,
    max: 100,
    label: 'Moderate',
    colorHex: '#fbbf24',
    colorClass: 'text-amber-400',
    bgBadgeClass: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    dotClass: 'bg-amber-400',
    advisory: 'Air quality is acceptable; however, sensitive individuals may experience mild respiratory symptoms.',
    recommendation: 'Sensitive groups should consider reducing prolonged outdoor exertion during peak traffic hours.'
  },
  UNHEALTHY_SENSITIVE: {
    min: 101,
    max: 150,
    label: 'Unhealthy for Sensitive Groups',
    colorHex: '#fb923c',
    colorClass: 'text-orange-400',
    bgBadgeClass: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    dotClass: 'bg-orange-400',
    advisory: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.',
    recommendation: 'Children, older adults, and people with respiratory or heart conditions should limit outdoor exertion.'
  },
  UNHEALTHY: {
    min: 151,
    max: 200,
    label: 'Unhealthy',
    colorHex: '#f43f5e',
    colorClass: 'text-rose-400',
    bgBadgeClass: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    dotClass: 'bg-rose-400',
    advisory: 'Some members of the general public may experience health effects; sensitive groups may experience more serious effects.',
    recommendation: 'Avoid prolonged outdoor activities. Seal indoor envelopes and activate HEPA filtration.'
  },
  VERY_UNHEALTHY: {
    min: 201,
    max: 300,
    label: 'Very Unhealthy',
    colorHex: '#a855f7',
    colorClass: 'text-purple-400',
    bgBadgeClass: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    dotClass: 'bg-purple-400',
    advisory: 'Health alert: The risk of health effects is increased for everyone.',
    recommendation: 'Stay indoors with air purification active. Wear N95/FFP2 respirators if transit is necessary.'
  },
  HAZARDOUS: {
    min: 301,
    max: 500,
    label: 'Hazardous',
    colorHex: '#7f1d1d',
    colorClass: 'text-red-300',
    bgBadgeClass: 'bg-red-950/60 text-red-300 border-red-500/40',
    dotClass: 'bg-red-500',
    advisory: 'Health warning of emergency conditions: Everyone is more likely to be affected.',
    recommendation: 'Avoid all outdoor physical activity. Maintain strict indoor sanctuary isolation protocols.'
  }
};

/**
 * Returns the corresponding AQI Level object for a given numeric AQI score.
 * @param {number|string} aqi
 * @returns {typeof AQI_LEVELS.GOOD}
 */
export function getAqiDetails(aqi) {
  const numericAqi = Math.max(0, Math.round(Number(aqi) || 0));

  if (numericAqi <= 50) return AQI_LEVELS.GOOD;
  if (numericAqi <= 100) return AQI_LEVELS.MODERATE;
  if (numericAqi <= 150) return AQI_LEVELS.UNHEALTHY_SENSITIVE;
  if (numericAqi <= 200) return AQI_LEVELS.UNHEALTHY;
  if (numericAqi <= 300) return AQI_LEVELS.VERY_UNHEALTHY;
  return AQI_LEVELS.HAZARDOUS;
}

/**
 * Returns the hex color string for an AQI value.
 * @param {number|string} aqi
 * @returns {string} Hex color (e.g. '#4ade80')
 */
export function getAqiColor(aqi) {
  return getAqiDetails(aqi).colorHex;
}

/**
 * Returns Tailwind text color class for an AQI value.
 * @param {number|string} aqi
 * @returns {string}
 */
export function getAqiTextColorClass(aqi) {
  return getAqiDetails(aqi).colorClass;
}

/**
 * Returns Tailwind badge styling classes for an AQI badge.
 * @param {number|string} aqi
 * @returns {string}
 */
export function getAqiBadgeClass(aqi) {
  return getAqiDetails(aqi).bgBadgeClass;
}

/**
 * Converts PM2.5 concentration (µg/m³) into US EPA AQI.
 * Follows EPA technical document for AQI reporting (2024 update).
 * @param {number} pm25
 * @returns {number} Calculated AQI between 0 and 500
 */
export function pm25ToAqi(pm25) {
  const c = Math.max(0, Number(pm25) || 0);

  // Breakpoints: [C_low, C_high, I_low, I_high]
  const breakpoints = [
    [0.0, 12.0, 0, 50],
    [12.1, 35.4, 51, 100],
    [35.5, 55.4, 101, 150],
    [55.5, 150.4, 151, 200],
    [150.5, 250.4, 201, 300],
    [250.5, 500.4, 301, 500]
  ];

  for (const [cLow, cHigh, iLow, iHigh] of breakpoints) {
    if (c >= cLow && c <= cHigh) {
      return Math.round(((iHigh - iLow) / (cHigh - cLow)) * (c - cLow) + iLow);
    }
  }

  if (c > 500.4) return 500;
  return 0;
}

/**
 * Standardized Pollutant Profiles with biological health impacts & WHO benchmarks
 */
export const POLLUTANT_PROFILES = {
  pm25: {
    name: 'PM2.5 (Fine Particulate Matter)',
    particleSize: '< 2.5 µm',
    sources: 'Vehicle combustion, industrial emissions, wood burning, crop burning',
    healthImpact: 'Can penetrate deep into the alveolar sacs of lungs and enter the bloodstream, elevating risks of asthma, strokes, and cardiovascular distress.',
    whoTarget: '5 µg/m³ annual mean, 15 µg/m³ 24-hour mean',
    protection: 'Wear certified N95/FFP2 respirators during high exposure; run true HEPA filtration indoors.'
  },
  pm10: {
    name: 'PM10 (Inhalable Coarse Particles)',
    particleSize: '< 10 µm',
    sources: 'Road dust, construction sites, windblown soil, pollen and mold fragments',
    healthImpact: 'Irritates eyes, nose, throat and upper airways; exacerbates allergic rhinitis, coughing, and chronic bronchitis.',
    whoTarget: '15 µg/m³ annual mean, 45 µg/m³ 24-hour mean',
    protection: 'Use fine-mesh window screens, wet-wipe indoor surfaces, and avoid dusty unpaved transit corridors.'
  },
  no2: {
    name: 'NO₂ (Nitrogen Dioxide)',
    particleSize: 'Gaseous',
    sources: 'Internal combustion engines (especially diesel), thermal power generation, gas stoves',
    healthImpact: 'Causes airway inflammation and significantly increases susceptibility to respiratory infections and pediatric asthma.',
    whoTarget: '10 µg/m³ annual mean, 25 µg/m³ 24-hour mean',
    protection: 'Use rapid rail transit rather than highway congestion; run kitchen range hoods when cooking.'
  },
  o3: {
    name: 'O₃ (Ground-Level Ozone / Smog)',
    particleSize: 'Photochemical Gas',
    sources: 'Photochemical reaction between VOCs and NOx in the presence of intense sunlight and heat',
    healthImpact: 'Potent lung irritant; triggers chest tightness, shortness of breath, coughing, and reduced lung capacity during outdoor exercise.',
    whoTarget: '100 µg/m³ 8-hour daily maximum',
    protection: 'Schedule aerobic workouts for early morning before peak solar intensity triggers photochemical ozone buildup.'
  },
  so2: {
    name: 'SO₂ (Sulfur Dioxide)',
    particleSize: 'Gaseous',
    sources: 'Combustion of fossil fuels containing sulfur (coal, diesel, industrial smelters)',
    healthImpact: 'Triggers acute bronchoconstriction in individuals with asthma within minutes of exposure.',
    whoTarget: '40 µg/m³ 24-hour mean',
    protection: 'Stay in sealed indoor environments with activated carbon filters during industrial inversion alerts.'
  },
  co: {
    name: 'CO (Carbon Monoxide)',
    particleSize: 'Gaseous',
    sources: 'Incomplete combustion of carbonaceous fuels (idling vehicles, biomass, malfunctioning boilers)',
    healthImpact: 'Binds to hemoglobin with 200x affinity of oxygen, depriving vital organs of oxygen.',
    whoTarget: '4 mg/m³ 24-hour mean',
    protection: 'Install certified CO alarms; eliminate engine idling in garages and enclosed spaces.'
  }
};

/**
 * Returns pollutant profile data for a specific pollutant key
 * @param {'pm25'|'pm10'|'no2'|'o3'|'so2'|'co'} key
 */
export function getPollutantInfo(key) {
  return POLLUTANT_PROFILES[key] || null;
}

