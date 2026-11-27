// AI Advisor / Atmospheric Copilot Service (Location-Aware)
import { LocationService } from './locationService.js';

export const AICopilotService = {
  getSuggestedPrompts() {
    const { city, country } = LocationService.getCurrentLocation();
    return [
      `Can my child play outside in ${city.name} today?`,
      `When should I ventilate my home in ${city.name}?`,
      `Optimal low-emission commute route in ${city.name}?`,
      `How does ${city.name}'s microclimate affect asthma?`,
      `Is ${city.recreationSpot} safe for outdoor exercise?`
    ];
  },

  async queryCopilot(userText, mode = 'Family Health Guard') {
    await new Promise(r => setTimeout(r, 600));

    const { city, country } = LocationService.getCurrentLocation();
    const lower = userText.toLowerCase();
    let reply = '';
    let followUps = [];

    if (lower.includes('child') || lower.includes('outside') || lower.includes('play')) {
      reply = `**Pediatric Advisory for ${city.name}, ${country.name}:**\n\nCurrent ambient AQI in ${city.name} is **${city.aqi} (${city.status})** with PM2.5 measured at **${city.pm25} µg/m³**.\n\n• **Topography & Inversion:** ${city.inversionRisk}.\n• **Safe Recreation Window:** 16:15 - 17:45 today, when solar thermal lift maximizes dispersion.\n• **Safe Green Zone:** **${city.recreationSpot}** exhibits significantly lower particulate saturation than road corridors.`;
      followUps = [`Set play alert for ${city.name}`, 'View Indoor Sanctuary Zones', 'Check pediatric asthma thresholds'];
    } else if (lower.includes('ventilate') || lower.includes('window') || lower.includes('fresh air')) {
      reply = `**Building Envelope & Ventilation Intelligence (${city.name}):**\n\n• **Current Microclimate:** Temperature ${city.temp}, Humidity ${city.humidity}, Wind ${city.wind}.\n• **Advisory:** ${city.advisory}\n• **Optimal Clean-Air Window:** Open windows between **16:30 - 17:15** when local AQI drops to ${Math.round(city.aqi * 0.7)}.\n• Auto-Sanctuary will trigger a 15-minute Pre-Purge flush automatically at 16:15.`;
      followUps = ['Arm Pre-Purge cycle', `AirMap ${city.name} heatmap`, 'Adjust ventilation alert'];
    } else if (lower.includes('commute') || lower.includes('route') || lower.includes('metro') || lower.includes('traffic')) {
      reply = `**Commute Exposure Analysis for ${city.name}:**\n\n• **Clean Recommendation:** **${city.commuteClean}** (Avg Exposure: AQI ${Math.round(city.aqi * 0.45)} | **-72% toxicity**).\n• **High-Risk Corridor:** Avoid **${city.commuteDirty}** where diesel soot and stagnant exhaust concentrate.\n\nRecommendation: Utilize subterranean / electric rapid transit during morning and evening rush hours.`;
      followUps = [`Open ${city.name} Commute Matrix`, 'Log transit mitigation', 'Sync schedule departure'];
    } else {
      reply = `**Atmospheric Synthesis for ${city.name}, ${country.flag} ${country.name} [Mode: ${mode}]:**\n\nDeepOrbital Array telemetry shows current air quality index at **AQI ${city.aqi} (${city.status})** with ${city.wind} wind vector.\n\n• **Microclimate Insight:** ${city.advisory}\n• **Recommended Transit:** ${city.commuteClean}.\n• **Recommended Outdoor Spot:** ${city.recreationSpot}.`;
      followUps = [`Inspect ${city.name} microclimate`, `View AirMap for ${country.name}`, 'Run Sanctuary audit'];
    }

    return { reply, followUps };
  }
};
