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
