// Community Challenges & Leaderboard Service (Backed by SQLite)
export const CommunityService = {
  async getCommunityData() {
    const res = await fetch('/api/community', { credentials: 'include' });
    return await res.json();
  },

  async toggleJoin(challengeId) {
    const res = await fetch(`/api/community/join/${challengeId}`, { method: 'POST', credentials: 'include' });
    return await res.json();
  },

  async createPact(payload) {
    const res = await fetch('/api/community/pacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Failed to create pact.');
    return data;
  }
};
