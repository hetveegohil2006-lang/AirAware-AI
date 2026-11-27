// Daily Planner & Atmospheric Routine Shifting Service
export const PlannerService = {
  activeProfile: 'all',
  
  profiles: [
    { id: 'all', name: 'All Household', icon: 'groups' },
    { id: 'elena', name: 'Elena (Solo)', icon: 'person' },
    { id: 'leo', name: 'Leo (Pediatric Asthma)', icon: 'child_care' },
    { id: 'mark', name: 'Mark (Transit)', icon: 'directions_bike' }
  ],

  events: [
    {
      id: 1,
      time: '07:00 - 08:00',
      title: 'Morning Aerobic Routine: Transferred to Indoor Home Gym',
      category: 'Fitness',
      profile: 'elena',
      status: 'Shifted',
      reason: 'Valley inversion particulate spike averted (AQI 64 -> 12)',
      completed: true,
      tag: 'Risk Averted'
    },
    {
      id: 2,
      time: '08:30 - 09:15',
      title: 'Low-Exposure Commute: Metro Line 4 Subterranean Transit',
      category: 'Commute',
      profile: 'mark',
      status: 'Scheduled',
      reason: '72% PM2.5 reduction compared to Highway 101 corridor',
      completed: false,
      tag: 'Optimal Route'
    },
    {
      id: 3,
      time: '11:30 - 12:30',
      title: 'School Recess Advisory: Indoor Physical Ed Protocol Dispatched',
      category: 'Pediatric Health',
      profile: 'leo',
      status: 'Protected',
      reason: 'Ground level ozone elevation anticipated (O3 > 35 ppb)',
      completed: false,
      tag: 'Sanctuary Enforced'
    },
    {
      id: 4,
      time: '13:00 - 14:00',
      title: 'Lunch Break: Enclosed Atrium Dining (North Wing)',
      category: 'Nutrition',
      profile: 'all',
      status: 'Protected',
      reason: 'Filtered HEPA HVAC envelope active',
      completed: false,
      tag: 'Indoor Sanctuary'
    },
    {
      id: 5,
      time: '16:30 - 17:15',
      title: 'Pre-Ventilation Building Envelope Purge',
      category: 'Sanctuary',
      profile: 'all',
      status: 'Clean Air Window',
      reason: 'Optimal daytime atmospheric dispersion window (AQI 19)',
      completed: false,
      tag: 'Prime Window'
    },
    {
      id: 6,
      time: '17:45 - 18:45',
      title: 'Botanical Reserve Walk & Family Outdoor Play',
      category: 'Family Recreation',
      profile: 'leo',
      status: 'Recommended',
      reason: 'Pristine canopy air pocket (AQI 18-22)',
      completed: false,
      tag: 'Safe Outdoor'
    },
    {
      id: 7,
      time: '20:00 - 20:30',
      title: 'Seal Building Envelope & Window Latches',
      category: 'Sanctuary',
      profile: 'all',
      status: 'Automated',
      reason: 'Nighttime valley atmospheric inversion settling',
      completed: false,
      tag: 'Shield Active'
    },
    {
      id: 8,
      time: '22:00 - 07:00',
      title: 'Pediatric Sleep Sanctuary: Whisper-Silent HEPA Engaged',
      category: 'Rest',
      profile: 'leo',
      status: 'Automated',
      reason: 'Targeting < 2.0 µg/m³ PM2.5 during 8-hour sleep cycle',
      completed: false,
      tag: 'Recovery'
    }
  ],

  toggleComplete(eventId) {
    const ev = this.events.find(e => e.id === eventId);
    if (ev) ev.completed = !ev.completed;
    return ev;
  }
};
