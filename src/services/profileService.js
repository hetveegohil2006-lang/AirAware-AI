// Profile & Preferences Service (Synced with SQLite Backend)
import { AuthService } from './authService.js';

export const ProfileService = {
  async updateProfile(payload) {
    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to update profile.');
    }
    AuthService.setCurrentUser(data.user);
    AuthService.syncUserContext(data.user);
    return data.user;
  }
};
