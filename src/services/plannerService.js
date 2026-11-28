// Daily Planner Service (Backed by SQLite)
export const PlannerService = {
  async getEvents() {
    const res = await fetch('/api/planner', { credentials: 'include' });
    const data = await res.json();
    return data.events || [];
  },

  async createEvent(payload) {
    const res = await fetch('/api/planner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Failed to add event.');
    return data.event;
  },

  async toggleComplete(id) {
    const res = await fetch(`/api/planner/${id}/toggle`, { method: 'PATCH', credentials: 'include' });
    const data = await res.json();
    return Boolean(data.completed);
  },

  async autoReschedule() {
    const res = await fetch('/api/planner/auto-reschedule', { method: 'POST', credentials: 'include' });
    return await res.json();
  }
};
