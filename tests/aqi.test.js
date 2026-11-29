import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getAqiDetails, getAqiColor, getAqiTextColorClass, getAqiBadgeClass, pm25ToAqi, AQI_LEVELS, POLLUTANT_PROFILES, getPollutantInfo } from '../src/utils/aqiUtils.js';

describe('EPA AQI Breakpoints & Utility Suite', () => {
  it('correctly maps standard EPA AQI score boundaries to health categories', () => {
    // 0-50: Good
    assert.strictEqual(getAqiDetails(0).label, AQI_LEVELS.GOOD.label);
    assert.strictEqual(getAqiDetails(25).label, AQI_LEVELS.GOOD.label);
    assert.strictEqual(getAqiDetails(50).label, AQI_LEVELS.GOOD.label);

    // 51-100: Moderate
    assert.strictEqual(getAqiDetails(51).label, AQI_LEVELS.MODERATE.label);
    assert.strictEqual(getAqiDetails(75).label, AQI_LEVELS.MODERATE.label);
    assert.strictEqual(getAqiDetails(100).label, AQI_LEVELS.MODERATE.label);

    // 101-150: Unhealthy for Sensitive Groups
    assert.strictEqual(getAqiDetails(101).label, AQI_LEVELS.UNHEALTHY_SENSITIVE.label);
    assert.strictEqual(getAqiDetails(130).label, AQI_LEVELS.UNHEALTHY_SENSITIVE.label);
    assert.strictEqual(getAqiDetails(150).label, AQI_LEVELS.UNHEALTHY_SENSITIVE.label);

    // 151-200: Unhealthy
    assert.strictEqual(getAqiDetails(151).label, AQI_LEVELS.UNHEALTHY.label);
    assert.strictEqual(getAqiDetails(180).label, AQI_LEVELS.UNHEALTHY.label);
    assert.strictEqual(getAqiDetails(200).label, AQI_LEVELS.UNHEALTHY.label);

    // 201-300: Very Unhealthy
    assert.strictEqual(getAqiDetails(201).label, AQI_LEVELS.VERY_UNHEALTHY.label);
    assert.strictEqual(getAqiDetails(260).label, AQI_LEVELS.VERY_UNHEALTHY.label);
    assert.strictEqual(getAqiDetails(300).label, AQI_LEVELS.VERY_UNHEALTHY.label);

    // 301+: Hazardous
    assert.strictEqual(getAqiDetails(301).label, AQI_LEVELS.HAZARDOUS.label);
    assert.strictEqual(getAqiDetails(450).label, AQI_LEVELS.HAZARDOUS.label);
    assert.strictEqual(getAqiDetails(600).label, AQI_LEVELS.HAZARDOUS.label);
  });

  it('provides accessible health advisories and actionable recommendations', () => {
    const good = getAqiDetails(30);
    assert.ok(good.recommendation.toLowerCase().includes('outdoor'));
    assert.ok(good.advisory.length > 10);

    const unhealthy = getAqiDetails(175);
    assert.ok(unhealthy.recommendation.toLowerCase().includes('hepa') || unhealthy.recommendation.toLowerCase().includes('avoid'));
  });

  it('returns valid color hex codes and CSS styling classes for each bracket', () => {
    assert.strictEqual(getAqiColor(35), '#4ade80');
    assert.strictEqual(getAqiColor(85), '#fbbf24');
    assert.strictEqual(getAqiColor(140), '#fb923c');
    assert.strictEqual(getAqiColor(190), '#f43f5e');
    assert.strictEqual(getAqiColor(250), '#a855f7');
    assert.strictEqual(getAqiColor(400), '#7f1d1d');

    assert.ok(getAqiBadgeClass(25).includes('emerald'));
    assert.ok(getAqiTextColorClass(25).includes('emerald'));
    assert.ok(getAqiBadgeClass(180).includes('rose'));
  });

  it('converts PM2.5 concentrations to US EPA AQI using piecewise linear interpolation', () => {
    // 0 µg/m³ -> 0 AQI
    assert.strictEqual(pm25ToAqi(0), 0);

    // 12.0 µg/m³ -> 50 AQI
    assert.strictEqual(pm25ToAqi(12.0), 50);

    // 35.4 µg/m³ -> 100 AQI
    assert.strictEqual(pm25ToAqi(35.4), 100);

    // 55.4 µg/m³ -> 150 AQI
    assert.strictEqual(pm25ToAqi(55.4), 150);

    // 150.4 µg/m³ -> 200 AQI
    assert.strictEqual(pm25ToAqi(150.4), 200);

    // 250.4 µg/m³ -> 300 AQI
    assert.strictEqual(pm25ToAqi(250.4), 300);

    // Extreme concentrations cap safely at 500 AQI
    assert.strictEqual(pm25ToAqi(600), 500);

    // Negative or NaN values handle gracefully
    assert.strictEqual(pm25ToAqi(-5), 0);
    assert.strictEqual(pm25ToAqi('invalid'), 0);
  });

  it('provides structured pollutant profiles with health risks and WHO guidelines', () => {
    const pm25 = getPollutantInfo('pm25');
    assert.ok(pm25 !== null);
    assert.strictEqual(pm25.particleSize, '< 2.5 µm');
    assert.ok(pm25.healthImpact.toLowerCase().includes('bloodstream') || pm25.healthImpact.toLowerCase().includes('lung'));
    assert.ok(pm25.protection.includes('N95') || pm25.protection.includes('HEPA'));

    const ozone = getPollutantInfo('o3');
    assert.ok(ozone !== null);
    assert.ok(ozone.sources.toLowerCase().includes('sunlight') || ozone.sources.toLowerCase().includes('voc'));

    assert.strictEqual(getPollutantInfo('unknown_pollutant'), null);
  });
});
