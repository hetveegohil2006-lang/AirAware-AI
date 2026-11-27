// Atmospheric Mitigation Ledger & Impact Service
export const ImpactService = {
  activeTimeframe: 'This Week',

  stats: {
    co2AvoidedKg: 428.6,
    treesEquivalent: 19.4,
    particulateSparedMg: 142.4,
    highExposureHoursAverted: 64.5,
    cleanAirLitersInhaled: 48200,
    currentStreakDays: 28
  },

  ledgerRecords: [
    {
      id: 'LEDGER-0941',
      date: 'Today, 08:30',
      action: 'Subterranean Metro Line 4 Commute Shift',
      impact: '-4.8 kg CO₂ • -14.2 µg PM2.5',
      verification: 'Verified via Transit Geo-Fence & Telemetry Mesh',
      status: 'Certified'
    },
    {
      id: 'LEDGER-0940',
      date: 'Today, 07:15',
      action: 'Indoor Gym Shift (Valley Inversion Avoided)',
      impact: '-8.6 µg PM2.5 Inhalation Averted',
      verification: 'Verified via Sanctuary Core Sensor 04',
      status: 'Certified'
    },
    {
      id: 'LEDGER-0939',
      date: 'Yesterday, 16:30',
      action: 'Automated 15m Pre-Ventilation Purge',
      impact: '+1,200 L Pristine Air Cycled',
      verification: 'Smart Scrubber Mesh Telemetry',
      status: 'Certified'
    },
    {
      id: 'LEDGER-0938',
      date: 'Yesterday, 08:45',
      action: 'Zero Idling at North School District',
      impact: '-2.1 kg CO₂ • Local Soot Avoided',
      verification: 'Community Mesh Geopact Check-in',
      status: 'Certified'
    }
  ]
};
