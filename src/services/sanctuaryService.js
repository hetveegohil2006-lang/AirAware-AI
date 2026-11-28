// Indoor Sanctuary Service (Persisted State + Transparently Labeled Simulated Sensor Readings)
export const SanctuaryService = {
  async getZones() {
    const res = await fetch('/api/sanctuary', { credentials: 'include' });
    const data = await res.json();
    return data.zones || [];
  },

  async updateZone(zoneId, payload) {
    const res = await fetch(`/api/sanctuary/zone/${encodeURIComponent(zoneId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    return await res.json();
  },

  async setPurge(active) {
    const res = await fetch('/api/sanctuary/purge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ active })
    });
    return await res.json();
  }
};
