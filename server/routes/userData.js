// Authenticated User Data Routes (Profile, Planner, Impact, Community, Sanctuary)
import express from 'express';
import { z } from 'zod';
import { getDb, seedUserDefaults } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';

export const userDataRouter = express.Router();
userDataRouter.use(requireAuth);

// 1. PROFILE & PREFERENCES
const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  countryCode: z.string().trim().length(2).toUpperCase().optional(),
  cityId: z.string().trim().min(2).max(50).optional(),
  preferences: z.object({
    pm25_threshold: z.coerce.number().min(5).max(150).optional(),
    ozone_alerts: z.boolean().optional(),
    cold_inversion_alerts: z.boolean().optional(),
    pollen_allergies: z.boolean().optional(),
    auto_purifier_boost: z.boolean().optional(),
    night_sanctuary_seal: z.boolean().optional(),
    copilot_autonomy: z.enum(['Conservative', 'Balanced', 'Proactive']).optional(),
    theme: z.enum(['dark', 'light']).optional()
  }).optional()
});

userDataRouter.put('/profile', (req, res) => {
  const parsed = profileUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.issues[0]?.message || 'Invalid profile data.' });
  }

  const db = getDb();
  const { name, countryCode, cityId, preferences } = parsed.data;
  const current = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!current) return res.status(404).json({ success: false, error: 'User not found.' });

  db.prepare(`
    UPDATE users
    SET name = ?, country_code = ?, city_id = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    name ?? current.name,
    countryCode ?? current.country_code,
    cityId ?? current.city_id,
    req.user.id
  );

  if (preferences) {
    const curPrefs = db.prepare('SELECT * FROM user_preferences WHERE user_id = ?').get(req.user.id) || {};
    db.prepare(`
      UPDATE user_preferences
      SET pm25_threshold = ?, ozone_alerts = ?, cold_inversion_alerts = ?, pollen_allergies = ?,
          auto_purifier_boost = ?, night_sanctuary_seal = ?, copilot_autonomy = ?, theme = ?
      WHERE user_id = ?
    `).run(
      preferences.pm25_threshold ?? curPrefs.pm25_threshold ?? 25,
      preferences.ozone_alerts !== undefined ? (preferences.ozone_alerts ? 1 : 0) : (curPrefs.ozone_alerts ?? 1),
      preferences.cold_inversion_alerts !== undefined ? (preferences.cold_inversion_alerts ? 1 : 0) : (curPrefs.cold_inversion_alerts ?? 1),
      preferences.pollen_allergies !== undefined ? (preferences.pollen_allergies ? 1 : 0) : (curPrefs.pollen_allergies ?? 1),
      preferences.auto_purifier_boost !== undefined ? (preferences.auto_purifier_boost ? 1 : 0) : (curPrefs.auto_purifier_boost ?? 1),
      preferences.night_sanctuary_seal !== undefined ? (preferences.night_sanctuary_seal ? 1 : 0) : (curPrefs.night_sanctuary_seal ?? 1),
      preferences.copilot_autonomy ?? curPrefs.copilot_autonomy ?? 'Proactive',
      preferences.theme ?? curPrefs.theme ?? 'dark',
      req.user.id
    );
  }

  const updated = db.prepare('SELECT id, name, email, country_code, city_id FROM users WHERE id = ?').get(req.user.id);
  const updatedPrefs = db.prepare('SELECT * FROM user_preferences WHERE user_id = ?').get(req.user.id);

  return res.json({
    success: true,
    user: {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      countryCode: updated.country_code,
      cityId: updated.city_id,
      preferences: updatedPrefs
    }
  });
});

// 2. DAILY PLANNER
const plannerCreateSchema = z.object({
  time_range: z.string().trim().min(3).max(40),
  title: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(40).default('Activity'),
  profile_tag: z.enum(['all', 'elena', 'leo', 'mark']).default('all'),
  reason: z.string().trim().max(240).default('Custom atmospheric schedule entry')
});

userDataRouter.get('/planner', (req, res) => {
  const db = getDb();
  seedUserDefaults(db, req.user.id);
  const events = db.prepare('SELECT * FROM planner_events WHERE user_id = ? ORDER BY time_range ASC, id ASC').all(req.user.id);
  return res.json({ success: true, events });
});

userDataRouter.post('/planner', (req, res) => {
  const parsed = plannerCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.issues[0]?.message || 'Invalid planner event.' });
  }
  const db = getDb();
  const { time_range, title, category, profile_tag, reason } = parsed.data;
  const info = db.prepare(`
    INSERT INTO planner_events (user_id, time_range, title, category, profile_tag, status, reason, completed, is_custom)
    VALUES (?, ?, ?, ?, ?, 'Scheduled', ?, 0, 1)
  `).run(req.user.id, time_range, title, category, profile_tag, reason);
  const created = db.prepare('SELECT * FROM planner_events WHERE id = ?').get(Number(info.lastInsertRowid));
  return res.status(201).json({ success: true, event: created });
});

userDataRouter.patch('/planner/:id/toggle', (req, res) => {
  const id = Number(req.params.id);
  const db = getDb();
  const row = db.prepare('SELECT * FROM planner_events WHERE id = ? AND user_id = ?').get(id, req.user.id);
  if (!row) return res.status(404).json({ success: false, error: 'Event not found.' });
  const nextVal = row.completed ? 0 : 1;
  db.prepare('UPDATE planner_events SET completed = ? WHERE id = ?').run(nextVal, id);
  return res.json({ success: true, completed: Boolean(nextVal) });
});

userDataRouter.delete('/planner/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = getDb();
  const row = db.prepare('SELECT * FROM planner_events WHERE id = ? AND user_id = ?').get(id, req.user.id);
  if (!row) return res.status(404).json({ success: false, error: 'Event not found.' });
  db.prepare('DELETE FROM planner_events WHERE id = ? AND user_id = ?').run(id, req.user.id);
  return res.json({ success: true, message: 'Event deleted successfully.' });
});

userDataRouter.post('/planner/auto-reschedule', (req, res) => {
  const db = getDb();
  const events = db.prepare('SELECT * FROM planner_events WHERE user_id = ?').all(req.user.id);
  let shiftedCount = 0;
  for (const ev of events) {
    if (ev.time_range.startsWith('07:') || ev.time_range.startsWith('08:')) {
      if (ev.status !== 'Protected' && ev.status !== 'Shifted') {
        db.prepare(`UPDATE planner_events SET status = 'Shifted', reason = ? WHERE id = ?`)
          .run('Rescheduled away from peak rush-hour particulate buildup', ev.id);
        shiftedCount++;
      }
    }
  }
  const updated = db.prepare('SELECT * FROM planner_events WHERE user_id = ? ORDER BY time_range ASC, id ASC').all(req.user.id);
  return res.json({ success: true, shiftedCount, events: updated });
});

// 3. IMPACT LEDGER
const impactCreateSchema = z.object({
  actionType: z.enum(['commute', 'indoor', 'purge', 'ev', 'walk']),
  actionTitle: z.string().trim().min(2).max(140),
  cityName: z.string().trim().min(1).max(80).default('Active City')
});

const IMPACT_WEIGHTS = {
  commute: { co2: 3.8, pm25: 84.0, liters: 950, pts: 150 },
  indoor:  { co2: 0.9, pm25: 68.0, liters: 800, pts: 150 },
  purge:   { co2: 1.4, pm25: 42.5, liters: 1200, pts: 120 },
  ev:      { co2: 5.1, pm25: 92.0, liters: 1100, pts: 200 },
  walk:    { co2: 2.2, pm25: 35.0, liters: 700, pts: 130 }
};

userDataRouter.get('/impact', (req, res) => {
  const db = getDb();
  const records = db.prepare('SELECT * FROM impact_logs WHERE user_id = ? ORDER BY created_at DESC, id DESC').all(req.user.id);
  const totals = records.reduce((acc, r) => {
    acc.co2AvoidedKg += Number(r.co2_kg || 0);
    acc.particulateSparedUg += Number(r.pm25_ug || 0);
    acc.cleanAirLiters += Number(r.clean_air_liters || 0);
    acc.points += Number(r.points || 0);
    return acc;
  }, { co2AvoidedKg: 0, particulateSparedUg: 0, cleanAirLiters: 0, points: 0 });

  return res.json({
    success: true,
    stats: {
      co2AvoidedKg: Number(totals.co2AvoidedKg.toFixed(1)),
      particulateSparedMg: Number((totals.particulateSparedUg / 1000).toFixed(2)),
      cleanAirLitersInhaled: totals.cleanAirLiters,
      points: totals.points,
      treesEquivalent: Number((totals.co2AvoidedKg / 21.7).toFixed(1)),
      actionsCount: records.length
    },
    records
  });
});

userDataRouter.post('/impact', (req, res) => {
  const parsed = impactCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: 'Invalid impact action.' });
  }
  const { actionType, actionTitle, cityName } = parsed.data;
  const w = IMPACT_WEIGHTS[actionType] || IMPACT_WEIGHTS.commute;
  const db = getDb();
  const info = db.prepare(`
    INSERT INTO impact_logs (user_id, action_type, action_title, co2_kg, pm25_ug, clean_air_liters, points, city_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(req.user.id, actionType, actionTitle, w.co2, w.pm25, w.liters, w.pts, cityName);

  const created = db.prepare('SELECT * FROM impact_logs WHERE id = ?').get(Number(info.lastInsertRowid));
  return res.status(201).json({ success: true, record: created });
});

userDataRouter.get('/impact/export', (req, res) => {
  const db = getDb();
  const records = db.prepare('SELECT * FROM impact_logs WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  const header = 'ID,Timestamp,Action,Type,City,CO2_Avoided_kg,PM25_Spared_ug,Clean_Air_Liters,Points\n';
  const rows = records.map(r =>
    [r.id, `"${r.created_at}"`, `"${String(r.action_title).replace(/"/g, '""')}"`, r.action_type, `"${r.city_name}"`, r.co2_kg, r.pm25_ug, r.clean_air_liters, r.points].join(',')
  ).join('\n');

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="airaware-mitigation-ledger.csv"');
  return res.send(header + rows);
});

// 4. COMMUNITY CHALLENGES
const pactSchema = z.object({
  title: z.string().trim().min(3).max(120),
  category: z.string().trim().min(2).max(50).default('Community Pact'),
  description: z.string().trim().min(5).max(300),
  targetCount: z.coerce.number().min(10).max(100000).default(250),
  district: z.string().trim().min(2).max(80).default('Global')
});

userDataRouter.get('/community', (req, res) => {
  const db = getDb();
  const challenges = db.prepare(`
    SELECT c.*,
      (SELECT COUNT(*) FROM challenge_members cm WHERE cm.challenge_id = c.id) AS member_joins,
      EXISTS(SELECT 1 FROM challenge_members cm WHERE cm.challenge_id = c.id AND cm.user_id = ?) AS joined
    FROM challenges c
    ORDER BY c.id ASC
  `).all(req.user.id).map(c => {
    const participants = c.base_participants + c.member_joins;
    const progressPct = Math.min(100, Math.round((participants / c.target_count) * 100));
    return { ...c, participants, progressPct, joined: Boolean(c.joined) };
  });

  const userPtsRow = db.prepare('SELECT COALESCE(SUM(points), 0) AS pts, COUNT(*) AS actions FROM impact_logs WHERE user_id = ?').get(req.user.id);
  const currentUser = db.prepare('SELECT name FROM users WHERE id = ?').get(req.user.id);

  const leaderboard = [
    { name: `${currentUser?.name || 'You'} (You)`, points: Number(userPtsRow.pts) + 1200, actions: Number(userPtsRow.actions), isSelf: true },
    { name: 'Maya Lin • EcoMetro', points: 4310, actions: 28, isSelf: false },
    { name: 'Kaelen Thorne • Harbor Node', points: 3950, actions: 24, isSelf: false },
    { name: 'Sora Tanaka • Ridge Sanctuary', points: 3780, actions: 22, isSelf: false },
    { name: 'David Rossi • River District', points: 3420, actions: 19, isSelf: false }
  ].sort((a, b) => b.points - a.points).map((item, idx) => ({ ...item, rank: idx + 1 }));

  return res.json({ success: true, challenges, leaderboard });
});

userDataRouter.post('/community/join/:id', (req, res) => {
  const challengeId = Number(req.params.id);
  const db = getDb();
  const challenge = db.prepare('SELECT id FROM challenges WHERE id = ?').get(challengeId);
  if (!challenge) return res.status(404).json({ success: false, error: 'Challenge not found.' });

  const exists = db.prepare('SELECT 1 FROM challenge_members WHERE challenge_id = ? AND user_id = ?').get(challengeId, req.user.id);
  let joined = false;
  if (exists) {
    db.prepare('DELETE FROM challenge_members WHERE challenge_id = ? AND user_id = ?').run(challengeId, req.user.id);
    joined = false;
  } else {
    db.prepare('INSERT INTO challenge_members (challenge_id, user_id) VALUES (?, ?)').run(challengeId, req.user.id);
    joined = true;
  }
  return res.json({ success: true, joined });
});

userDataRouter.post('/community/pacts', (req, res) => {
  const parsed = pactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.issues[0]?.message || 'Invalid pact data.' });
  }
  const db = getDb();
  const { title, category, description, targetCount, district } = parsed.data;
  const info = db.prepare(`
    INSERT INTO challenges (title, category, description, target_count, base_participants, reward, days_left, district, created_by_user_id)
    VALUES (?, ?, ?, ?, 0, '400 Merit Pts + Pact Founder', 14, ?, ?)
  `).run(title, category, description, targetCount, district, req.user.id);

  const newId = Number(info.lastInsertRowid);
  db.prepare('INSERT INTO challenge_members (challenge_id, user_id) VALUES (?, ?)').run(newId, req.user.id);
  return res.status(201).json({ success: true, id: newId });
});

// 5. INDOOR SANCTUARY ZONES & CHECKLISTS
userDataRouter.get('/sanctuary', (req, res) => {
  const db = getDb();
  seedUserDefaults(db, req.user.id);
  const zones = db.prepare('SELECT * FROM sanctuary_zones WHERE user_id = ?').all(req.user.id).map(z => ({
    ...z,
    checklist: JSON.parse(z.checklist_json || '[]')
  }));
  return res.json({ success: true, zones });
});

userDataRouter.patch('/sanctuary/zone/:zoneId', (req, res) => {
  const { zoneId } = req.params;
  const db = getDb();
  const zone = db.prepare('SELECT * FROM sanctuary_zones WHERE user_id = ? AND zone_id = ?').get(req.user.id, zoneId);
  if (!zone) return res.status(404).json({ success: false, error: 'Zone not found.' });

  const fanSpeed = req.body.fanSpeed !== undefined ? Math.min(100, Math.max(0, Number(req.body.fanSpeed))) : zone.fan_speed;
  const purifierMode = typeof req.body.purifierMode === 'string' ? req.body.purifierMode.slice(0, 40) : zone.purifier_mode;
  let checklist = JSON.parse(zone.checklist_json || '[]');

  if (req.body.toggleTaskId) {
    checklist = checklist.map(t => t.id === req.body.toggleTaskId ? { ...t, done: !t.done } : t);
  }
  if (req.body.completeAll) {
    checklist = checklist.map(t => ({ ...t, done: true }));
  }

  db.prepare(`
    UPDATE sanctuary_zones
    SET fan_speed = ?, purifier_mode = ?, checklist_json = ?
    WHERE user_id = ? AND zone_id = ?
  `).run(fanSpeed, purifierMode, JSON.stringify(checklist), req.user.id, zoneId);

  return res.json({ success: true, zone: { ...zone, fan_speed: fanSpeed, purifier_mode: purifierMode, checklist } });
});

userDataRouter.post('/sanctuary/purge', (req, res) => {
  const db = getDb();
  const active = Boolean(req.body.active);
  const speed = active ? 100 : 35;
  const mode = active ? 'Purge 100%' : 'Auto-Eco';
  db.prepare('UPDATE sanctuary_zones SET fan_speed = ?, purifier_mode = ? WHERE user_id = ?').run(speed, mode, req.user.id);
  return res.json({ success: true, purgeActive: active });
});
