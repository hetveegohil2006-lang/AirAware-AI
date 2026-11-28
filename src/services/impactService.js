// Mitigation Ledger & Impact Service (Backed by SQLite)
export const ImpactService = {
  async getLedger() {
    const res = await fetch('/api/impact', { credentials: 'include' });
    return await res.json();
  },

  async logAction({ actionType, actionTitle, cityName }) {
    const res = await fetch('/api/impact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ actionType, actionTitle, cityName })
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Failed to log action.');
    return data.record;
  },

  downloadCsv() {
    window.location.href = '/api/impact/export';
  }
};
