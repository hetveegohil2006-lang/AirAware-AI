// Authentication & Session Routes (SQLite + bcryptjs + HTTP-only JWT cookies)
import express from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { getDb, seedUserDefaults } from '../db/database.js';
import { requireAuth, signToken } from '../middleware/auth.js';
import { authLimiter } from '../middleware/security.js';

export const authRouter = express.Router();

const signupSchema = z.object({
  name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please provide a valid email address').max(120),
  password: z.string().min(6, 'Password must be at least 6 characters').max(128),
  countryCode: z.string().trim().length(2).toUpperCase().default('IN'),
  cityId: z.string().trim().min(2).max(50).default('in-mumbai')
});

const loginSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address'),
  password: z.string().min(1, 'Please enter your password').max(128),
  rememberMe: z.boolean().optional().default(true)
});

const forgotSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address')
});

function setSessionCookie(res, token, rememberMe = true) {
  const options = {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/'
  };
  if (rememberMe) {
    options.maxAge = 7 * 24 * 60 * 60 * 1000;
  }
  res.cookie('airaware_token', token, options);
}

function formatUserResponse(db, userRow) {
  const prefs = db.prepare('SELECT * FROM user_preferences WHERE user_id = ?').get(userRow.id);
  return {
    id: userRow.id,
    name: userRow.name,
    email: userRow.email,
    countryCode: userRow.country_code,
    cityId: userRow.city_id,
    createdAt: userRow.created_at,
    preferences: prefs || {}
  };
}

authRouter.post('/signup', authLimiter, async (req, res) => {
  try {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: parsed.error.issues[0]?.message || 'Invalid registration data.'
      });
    }

    const { name, email, password, countryCode, cityId } = parsed.data;
    const cleanEmail = email.toLowerCase();
    const db = getDb();

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
    if (existing) {
      return res.status(409).json({
        success: false,
        error: 'An account with this email address already exists. Please sign in.'
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const info = db.prepare(`
      INSERT INTO users (name, email, password_hash, country_code, city_id)
      VALUES (?, ?, ?, ?, ?)
    `).run(name, cleanEmail, passwordHash, countryCode, cityId);

    const userId = Number(info.lastInsertRowid);
    seedUserDefaults(db, userId);

    const createdUser = db.prepare('SELECT id, name, email, country_code, city_id, created_at FROM users WHERE id = ?').get(userId);
    const token = signToken(createdUser);
    setSessionCookie(res, token, true);

    return res.status(201).json({
      success: true,
      user: formatUserResponse(db, createdUser)
    });
  } catch (err) {
    console.error('Signup error:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to create account.' });
  }
});

authRouter.post('/login', authLimiter, async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: parsed.error.issues[0]?.message || 'Invalid login credentials.'
      });
    }

    const { email, password, rememberMe } = parsed.data;
    const cleanEmail = email.toLowerCase();
    const db = getDb();

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.'
      });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.'
      });
    }

    const token = signToken(user);
    setSessionCookie(res, token, rememberMe);

    return res.json({
      success: true,
      user: formatUserResponse(db, user)
    });
  } catch (err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ success: false, error: 'Sign in failed. Please try again.' });
  }
});

authRouter.post('/logout', (req, res) => {
  res.clearCookie('airaware_token', { path: '/' });
  return res.json({ success: true });
});

authRouter.get('/me', requireAuth, (req, res) => {
  const db = getDb();
  const user = db.prepare('SELECT id, name, email, country_code, city_id, created_at FROM users WHERE id = ?').get(req.user.id);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User account not found.' });
  }
  return res.json({ success: true, user: formatUserResponse(db, user) });
});

authRouter.post('/forgot-password', authLimiter, (req, res) => {
  const parsed = forgotSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
  }

  return res.json({
    success: true,
    message: 'Password recovery email simulation: If an account matches this email, recovery instructions would be dispatched via an external SMTP provider (not connected in local mode).'
  });
});
