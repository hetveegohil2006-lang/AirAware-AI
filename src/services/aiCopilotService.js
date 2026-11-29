// AI Advisor / Atmospheric Copilot Service (Backed by SQLite + Gemini)
import { LocationService } from './locationService.js';
import { AtmosphericService } from './atmosphericService.js';

export const AICopilotService = {
  getSuggestedPrompts() {
    const { city } = LocationService.getCurrentLocation();
    return [
      `How can I reduce my exposure to air pollution today?`,
      `How can I reduce particulate exposure in ${city.name}?`,
      `When is the best time to ventilate my home in ${city.name}?`,
      `What are the most common sources of urban pollution?`,
      `Practical tips for sensitive individuals during poor air days`
    ];
  },

  async loadHistory() {
    try {
      const res = await fetch('/api/chat/history', { credentials: 'include' });
      if (!res.ok) return [];
      const data = await res.json();
      return data.messages || [];
    } catch (e) {
      return [];
    }
  },

  async clearHistory() {
    try {
      await fetch('/api/chat', { method: 'DELETE', credentials: 'include' });
    } catch (e) {
      console.warn('Error clearing chat history:', e);
    }
  },

  async queryCopilot(userText, { signal = null } = {}) {
    const { city, country } = LocationService.getCurrentLocation();
    const station = await AtmosphericService.fetchLiveConditions(city);

    const locationContext = {
      city: city.name,
      country: country.name,
      station: city.station,
      aqi: station.aqi,
      pm25: station.metrics.pm25,
      temp: station.microclimate.temp,
      wind: station.microclimate.windSpeed,
      isLive: Boolean(station.isLive)
    };

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        signal,
        body: JSON.stringify({
          message: userText,
          locationContext
        })
      });

      let data = {};
      try {
        data = await response.json();
      } catch (parseErr) {
        data = { error: `Server responded with HTTP ${response.status}` };
      }

      if (!response.ok || !data.success) {
        return {
          reply: data.error || 'The AI Advisor encountered a problem. Please try again.',
          isError: true,
          canRetry: true,
          statusCode: response.status
        };
      }

      return {
        reply: data.reply,
        modelUsed: data.model || 'gemini-3.5-flash-lite',
        isError: false,
        canRetry: false
      };
    } catch (err) {
      if (err.name === 'AbortError') {
        return {
          reply: 'The request took too long or was cancelled. Please try again.',
          isError: true,
          canRetry: true
        };
      }
      return {
        reply: 'Unable to connect to the AirAware AI backend server. Please verify that the application server is running.',
        isError: true,
        canRetry: true
      };
    }
  }
};
