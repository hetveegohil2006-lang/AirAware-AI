// Indoor Sanctuary & Microclimate Diagnostics Service
export const SanctuaryService = {
  sanctuaryHealthIndex: 94,
  purgeActive: false,
  purgeTimeRemaining: 0,

  zones: [
    {
      id: 'living-room',
      name: 'Living Room',
      icon: 'weekend',
      aqi: 12,
      status: 'Pristine',
      pm25: 1.8,
      co2: 540,
      temp: 21.5,
      humidity: 46,
      purifierMode: 'Auto',
      fanSpeed: 35,
      filterLife: 82
    },
    {
      id: 'kitchen',
      name: 'Kitchen & Dining',
      icon: 'soup_kitchen',
      aqi: 28,
      status: 'Good',
      pm25: 5.4,
      co2: 680,
      temp: 22.1,
      humidity: 52,
      purifierMode: 'Standby',
      fanSpeed: 20,
      filterLife: 74
    },
    {
      id: 'primary-bedroom',
      name: 'Primary Bedroom',
      icon: 'bed',
      aqi: 8,
      status: 'Pristine Sanctuary',
      pm25: 1.1,
      co2: 480,
      temp: 19.8,
      humidity: 49,
      purifierMode: 'Whisper Silent',
      fanSpeed: 15,
      filterLife: 91
    },
    {
      id: 'home-office',
      name: 'Workspace & Home Lab',
      icon: 'desktop_windows',
      aqi: 15,
      status: 'Optimal',
      pm25: 2.2,
      co2: 610,
      temp: 21.0,
      humidity: 45,
      purifierMode: 'Auto',
      fanSpeed: 40,
      filterLife: 88
    }
  ],

  togglePurge() {
    this.purgeActive = !this.purgeActive;
    return this.purgeActive;
  },

  setZoneFanSpeed(zoneId, speed) {
    const zone = this.zones.find(z => z.id === zoneId);
    if (zone) zone.fanSpeed = speed;
    return zone;
  }
};
