// Zero-Config SQLite Database Layer using Node.js built-in node:sqlite
import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let dbInstance = null;

export function getDb(customPath = null) {
  if (dbInstance) return dbInstance;

  const dbPath = customPath || process.env.DB_PATH || path.join(__dirname, '..', 'data', 'airaware.db');
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  dbInstance = new DatabaseSync(dbPath);
  dbInstance.exec('PRAGMA foreign_keys = ON;');
  initializeSchema(dbInstance);
  seedInitialData(dbInstance);
  return dbInstance;
}

export function closeDb() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

function initializeSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      country_code TEXT NOT NULL DEFAULT 'IN',
      city_id TEXT NOT NULL DEFAULT 'in-mumbai',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS user_preferences (
      user_id INTEGER PRIMARY KEY,
      pm25_threshold INTEGER NOT NULL DEFAULT 25,
      ozone_alerts INTEGER NOT NULL DEFAULT 1,
      cold_inversion_alerts INTEGER NOT NULL DEFAULT 1,
      pollen_allergies INTEGER NOT NULL DEFAULT 1,
      auto_purifier_boost INTEGER NOT NULL DEFAULT 1,
      night_sanctuary_seal INTEGER NOT NULL DEFAULT 1,
      copilot_autonomy TEXT NOT NULL DEFAULT 'Proactive',
      theme TEXT NOT NULL DEFAULT 'dark',
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS planner_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      time_range TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      profile_tag TEXT NOT NULL DEFAULT 'all',
      status TEXT NOT NULL DEFAULT 'Scheduled',
      reason TEXT NOT NULL DEFAULT '',
      completed INTEGER NOT NULL DEFAULT 0,
      is_custom INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS impact_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      action_type TEXT NOT NULL,
      action_title TEXT NOT NULL,
      co2_kg REAL NOT NULL DEFAULT 0,
      pm25_ug REAL NOT NULL DEFAULT 0,
      clean_air_liters INTEGER NOT NULL DEFAULT 0,
      points INTEGER NOT NULL DEFAULT 100,
      city_name TEXT NOT NULL DEFAULT 'Mumbai',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS challenges (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      target_count INTEGER NOT NULL DEFAULT 500,
      base_participants INTEGER NOT NULL DEFAULT 100,
      reward TEXT NOT NULL DEFAULT '250 Merit Pts',
      days_left INTEGER NOT NULL DEFAULT 7,
      district TEXT NOT NULL DEFAULT 'Global',
      created_by_user_id INTEGER
    );

    CREATE TABLE IF NOT EXISTS challenge_members (
      challenge_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      joined_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (challenge_id, user_id),
      FOREIGN KEY (challenge_id) REFERENCES challenges(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('user', 'model')),
      text TEXT NOT NULL,
      city_name TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS sanctuary_zones (
      user_id INTEGER NOT NULL,
      zone_id TEXT NOT NULL,
      name TEXT NOT NULL,
      icon TEXT NOT NULL,
      aqi INTEGER NOT NULL DEFAULT 14,
      status TEXT NOT NULL DEFAULT 'Good',
      pm25 REAL NOT NULL DEFAULT 3.2,
      co2 INTEGER NOT NULL DEFAULT 580,
      temp REAL NOT NULL DEFAULT 21.5,
      humidity INTEGER NOT NULL DEFAULT 48,
      purifier_mode TEXT NOT NULL DEFAULT 'Auto',
      fan_speed INTEGER NOT NULL DEFAULT 35,
      filter_life INTEGER NOT NULL DEFAULT 85,
      checklist_json TEXT NOT NULL DEFAULT '[]',
      PRIMARY KEY (user_id, zone_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
}

export function seedUserDefaults(db, userId) {
  db.prepare(`INSERT OR IGNORE INTO user_preferences (user_id) VALUES (?)`).run(userId);

  const existingPlanner = db.prepare(`SELECT COUNT(*) AS cnt FROM planner_events WHERE user_id = ?`).get(userId);
  if (existingPlanner.cnt === 0) {
    const insertEvent = db.prepare(`
      INSERT INTO planner_events (user_id, time_range, title, category, profile_tag, status, reason, completed)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertEvent.run(userId, '07:00 - 08:00', 'Morning Aerobic Routine (Indoor Gym Shift)', 'Fitness', 'elena', 'Shifted', 'Avoids morning rush boundary-layer particulate accumulation', 1);
    insertEvent.run(userId, '08:30 - 09:15', 'Low-Exposure Rapid Transit Commute', 'Commute', 'mark', 'Scheduled', 'Reduces roadside NO2 & PM2.5 inhalation compared to highway traffic', 0);
    insertEvent.run(userId, '11:30 - 12:30', 'Pediatric School Recess Air Check', 'Pediatric Health', 'leo', 'Protected', 'Monitors mid-day ground ozone threshold before outdoor play', 0);
    insertEvent.run(userId, '16:30 - 17:15', 'Pre-Ventilation Building Envelope Purge', 'Sanctuary', 'all', 'Clean Air Window', 'Optimal afternoon convective dispersion window for cross-ventilation', 0);
    insertEvent.run(userId, '17:45 - 18:45', 'Local Botanical Reserve Walk & Family Play', 'Family Recreation', 'leo', 'Recommended', 'Vegetative canopy buffers traffic particulates prior to evening settling', 0);
    insertEvent.run(userId, '22:00 - 07:00', 'Sleep Sanctuary Whisper-HEPA Schedule', 'Rest', 'leo', 'Automated', 'Maintains low particulate levels overnight at whisper noise level', 0);
  }

  const existingZones = db.prepare(`SELECT COUNT(*) AS cnt FROM sanctuary_zones WHERE user_id = ?`).get(userId);
  if (existingZones.cnt === 0) {
    const insertZone = db.prepare(`
      INSERT INTO sanctuary_zones (user_id, zone_id, name, icon, aqi, status, pm25, co2, temp, humidity, purifier_mode, fan_speed, filter_life, checklist_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertZone.run(userId, 'living-room', 'Living Room', 'weekend', 14, 'Pristine (Simulated)', 3.2, 620, 21.4, 46, 'Auto-Eco', 35, 82, JSON.stringify([
      { id: 'lr-1', label: 'South-facing sill foam seal inspected', done: true, category: 'routine' },
      { id: 'lr-2', label: 'HEPA unit intake grille vacuumed', done: true, category: 'routine' },
      { id: 'lr-3', label: 'Damp-cloth dust wipe down prior to workout', done: false, category: 'routine' }
    ]));
    insertZone.run(userId, 'kitchen', 'Kitchen & Dining', 'soup_kitchen', 28, 'Cooking Alert (Simulated)', 11.4, 780, 23.8, 52, 'Turbo Extract', 60, 91, JSON.stringify([
      { id: 'kt-1', label: 'Range hood exhaust activated before cooking', done: true, category: 'urgent' },
      { id: 'kt-2', label: 'Back burner lid seal placed during simmer', done: false, category: 'urgent' },
      { id: 'kt-3', label: 'Kitchen corridor pocket door latched', done: true, category: 'routine' }
    ]));
    insertZone.run(userId, 'primary-bedroom', 'Primary Bedroom', 'bed', 9, 'Asthma Guard (Simulated)', 2.1, 510, 19.8, 48, 'Whisper Silent', 20, 89, JSON.stringify([
      { id: 'pb-1', label: 'Bedroom airlock protocol active', done: true, category: 'asthma' },
      { id: 'pb-2', label: 'Pediatric night air threshold lock (< 5 µg/m³)', done: true, category: 'asthma' },
      { id: 'pb-3', label: 'Fresh linen tumble cycle before bed', done: false, category: 'asthma' }
    ]));
    insertZone.run(userId, 'home-office', 'Workspace & Home Lab', 'desktop_windows', 18, 'CO2 Advisory (Simulated)', 4.5, 810, 20.8, 45, 'Active Eco', 45, 78, JSON.stringify([
      { id: 'ho-1', label: 'Printer micro-filter trap engaged', done: true, category: 'routine' },
      { id: 'ho-2', label: 'Trigger 3-minute mechanical CO2 flush', done: false, category: 'urgent' },
      { id: 'ho-3', label: 'Monitor desk level VOC sensor', done: true, category: 'routine' }
    ]));
  }
}

function seedInitialData(db) {
  const challengeCount = db.prepare(`SELECT COUNT(*) AS cnt FROM challenges`).get();
  if (challengeCount.cnt === 0) {
    const insertCh = db.prepare(`
      INSERT INTO challenges (title, category, description, target_count, base_participants, reward, days_left, district)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertCh.run('Winter Inversion Zero-Idling Pact', 'Emissions Reduction', 'Eliminate cold-start vehicle idling near school zones during morning inversions.', 2000, 842, '500 Merit Pts + Inversion Guardian', 4, 'Metro District');
    insertCh.run('Public & Subterranean Transit Week', 'Mobility Shift', 'Shift 4 solo car commutes to low-exposure metro or rail transit this week.', 3000, 1120, '450 Merit Pts + Clean Corridor Lead', 2, 'Global');
    insertCh.run('Clean Sanctuary Ventilation Drive', 'Indoor Health', 'Flush indoor CO2 using clean-air afternoon windows to conserve grid power.', 650, 415, '600 Merit Pts + Mesh Synchronizer', 6, 'Global');
  }

  // Seed default demo user for easy onboarding (hash computed dynamically on server)
  const existingUser = db.prepare(`SELECT id FROM users WHERE email = ?`).get('aris.vance@deeporbital.org');
  if (!existingUser) {
    const hash = bcrypt.hashSync('Password123', 10);
    const info = db.prepare(`
      INSERT INTO users (name, email, password_hash, country_code, city_id)
      VALUES (?, ?, ?, ?, ?)
    `).run('Dr. Aris Vance', 'aris.vance@deeporbital.org', hash, 'IN', 'in-mumbai');
    const userId = Number(info.lastInsertRowid);
    seedUserDefaults(db, userId);

    // Seed starter impact logs for demo user
    const fmtOffset = (days) => new Date(Date.now() - days * 86400000).toISOString().replace('T', ' ').slice(0, 19);
    const insertImpact = db.prepare(`
      INSERT INTO impact_logs (user_id, action_type, action_title, co2_kg, pm25_ug, clean_air_liters, points, city_name, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertImpact.run(userId, 'commute', 'Rapid Transit Metro Commute Shift', 3.8, 84.0, 950, 150, 'Mumbai', fmtOffset(3));
    insertImpact.run(userId, 'purge', 'Afternoon Clean-Window Envelope Purge', 1.4, 42.5, 1200, 120, 'Mumbai', fmtOffset(2));
    insertImpact.run(userId, 'indoor', 'Indoor Aerobic Workout Shift', 0.9, 68.0, 800, 150, 'Mumbai', fmtOffset(1));
    insertImpact.run(userId, 'ev', 'Zero-Emission Carpool School Run', 5.1, 92.0, 1100, 200, 'Mumbai', fmtOffset(0));

    // Auto-join first challenge
    db.prepare(`INSERT OR IGNORE INTO challenge_members (challenge_id, user_id) VALUES (1, ?)`).run(userId);
  }
}
