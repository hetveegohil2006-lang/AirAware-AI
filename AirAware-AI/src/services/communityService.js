// Community Challenges & Leaderboard Service
export const CommunityService = {
  challenges: [
    {
      id: 1,
      title: 'District 04 Winter Inversion Zero-Idling Pact',
      category: 'Emissions Reduction',
      participants: 1420,
      target: 2000,
      daysLeft: 2,
      joined: true,
      reward: '500 Merit Pts + Inversion Scout Badge',
      description: 'Pledge to eliminate vehicle idling near school zones and morning bus depots during valley inversions.'
    },
    {
      id: 2,
      title: 'Subterranean Transit Week',
      category: 'Mobility Shift',
      participants: 890,
      target: 1200,
      daysLeft: 5,
      joined: false,
      reward: '350 Merit Pts + Commute Champion',
      description: 'Log at least 4 subterranean Metro trips instead of individual single-occupancy vehicle trips.'
    },
    {
      id: 3,
      title: 'HEPA & Clean Sanctuary Mesh Drive',
      category: 'Indoor Health',
      participants: 340,
      target: 500,
      daysLeft: 11,
      joined: false,
      reward: '600 Merit Pts + Mesh Guardian Badge',
      description: 'Calibrate your indoor sensors to feed anonymized air quality telemetry into the community mesh.'
    }
  ],

  leaderboard: [
    { rank: 1, name: 'Dr. Aris Vance (You)', points: 4820, actions: 94, tier: 'Tier 1 Steward', avatar: 'avatar.png' },
    { rank: 2, name: 'Maya Lin • EcoMetro', points: 4310, actions: 82, tier: 'Tier 1 Steward', avatar: '' },
    { rank: 3, name: 'Kaelen Thorne • Harbor Node', points: 3950, actions: 76, tier: 'Tier 2 Scout', avatar: '' },
    { rank: 4, name: 'Sora Tanaka • Ridge Sanctuary', points: 3780, actions: 71, tier: 'Tier 2 Scout', avatar: '' },
    { rank: 5, name: 'David Rossi • River District', points: 3420, actions: 65, tier: 'Tier 3 Active', avatar: '' }
  ],

  toggleJoin(challengeId) {
    const ch = this.challenges.find(c => c.id === challengeId);
    if (ch) {
      ch.joined = !ch.joined;
      ch.participants += ch.joined ? 1 : -1;
    }
    return ch;
  }
};
