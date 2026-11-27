// Profile, Personalization & Settings Service
export const ProfileService = {
  loadSettings() {
    const saved = localStorage.getItem('airaware_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing saved settings', e);
      }
    }
    return {
      theme: 'dark',
      respiratorySensitivities: {
        pm25Threshold: 25,
        ozoneAlerts: true,
        coldInversionAlerts: true,
        pollenAllergies: true
      },
      automatedActions: {
        autoPurifierBoost: true,
        nightSanctuarySeal: true,
        emergencySmsAlerts: false,
        copilotAutonomy: 'Proactive'
      },
      iotDevices: [
        { id: 'dev-01', name: 'Sanctuary Core Hub v4.2', status: 'Online', battery: '100% (Mains)', firmware: 'v4.2.1' },
        { id: 'dev-02', name: 'Smart Air Scrubber 01 (Living Room)', status: 'Active', battery: 'Mains', filter: '82%' },
        { id: 'dev-03', name: 'Pediatric Whisper HEPA (Leo)', status: 'Active', battery: 'Mains', filter: '94%' },
        { id: 'dev-04', name: 'Kitchen Ultra-Extractor Pro', status: 'Standby', battery: 'Mains', filter: '74%' },
        { id: 'dev-05', name: 'Personal Sniffer Badge 04 (Wearable)', status: 'Connected', battery: '78%', firmware: 'v2.1.0' }
      ]
    };
  },

  saveSettings(settings) {
    localStorage.setItem('airaware_settings', JSON.stringify(settings));
  }
};
