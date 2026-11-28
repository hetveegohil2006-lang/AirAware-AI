// Protected AI Advisor API Routes with Robust Error Classification & Input Validation
import express from 'express';
import { z } from 'zod';
import { GeminiService } from '../services/geminiService.js';
import { getDb } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { aiLimiter } from '../middleware/security.js';

export const aiRouter = express.Router();
aiRouter.use(requireAuth);

const chatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Please provide a non-empty message prompt.').max(1000, 'Message is too long (max 1000 characters).'),
  locationContext: z.object({
    city: z.string().max(80).optional(),
    country: z.string().max(80).optional(),
    station: z.string().max(120).optional(),
    aqi: z.number().optional(),
    pm25: z.number().optional(),
    temp: z.string().max(30).optional(),
    wind: z.string().max(40).optional(),
    isLive: z.boolean().optional()
  }).optional()
});

aiRouter.get('/chat/history', (req, res) => {
  const db = getDb();
  const messages = db.prepare('SELECT id, role, text, city_name, created_at FROM chat_messages WHERE user_id = ? ORDER BY id ASC LIMIT 50').all(req.user.id);
  return res.json({ success: true, messages });
});

aiRouter.delete('/chat', (req, res) => {
  const db = getDb();
  db.prepare('DELETE FROM chat_messages WHERE user_id = ?').run(req.user.id);
  return res.json({ success: true });
});

aiRouter.post('/chat', aiLimiter, async (req, res) => {
  try {
    const parsed = chatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: parsed.error.issues[0]?.message || 'Invalid chat request.'
      });
    }

    if (!GeminiService.hasApiKey()) {
      return res.status(503).json({
        success: false,
        error: 'Gemini API key is not configured on the server. Please set GEMINI_API_KEY in the backend .env file.'
      });
    }

    const { message, locationContext } = parsed.data;
    const db = getDb();

    // Load server-stored history & user preferences (lean window to keep response fast)
    const dbHistory = db.prepare('SELECT role, text FROM chat_messages WHERE user_id = ? ORDER BY id DESC LIMIT 8').all(req.user.id).reverse();
    const userProfile = db.prepare('SELECT * FROM user_preferences WHERE user_id = ?').get(req.user.id);

    const result = await GeminiService.generateAtmosphericAdvice({
      message,
      history: dbHistory,
      locationContext,
      userProfile
    });

    const cityName = locationContext?.city || '';
    const insertMsg = db.prepare('INSERT INTO chat_messages (user_id, role, text, city_name) VALUES (?, ?, ?, ?)');
    insertMsg.run(req.user.id, 'user', message, cityName);
    insertMsg.run(req.user.id, 'model', result.reply, cityName);

    return res.json({
      success: true,
      reply: result.reply,
      model: result.modelUsed
    });
  } catch (error) {
    console.error('Gemini API Error:', error.message || error);

    if (error.message === 'MISSING_API_KEY') {
      return res.status(503).json({
        success: false,
        error: 'Gemini API key is not configured on the server. Please check your .env file.'
      });
    }

    if (error.message === 'EMPTY_RESPONSE') {
      return res.status(502).json({
        success: false,
        error: "The AI didn't generate a response. Please try asking again."
      });
    }

    if (error.name === 'TimeoutError' || error.message === 'TIMEOUT' || (error.message || '').toLowerCase().includes('timeout')) {
      return res.status(504).json({
        success: false,
        error: 'The AI response is taking longer than expected. Please try again.'
      });
    }

    const errStr = (error.message || '').toLowerCase();
    let statusCode = 500;
    let userFriendlyError = 'Unable to connect to the Gemini service right now. Please check your internet connection and try again.';

    if (errStr.includes('403') || errStr.includes('401') || errStr.includes('api_key') || errStr.includes('invalid') || errStr.includes('unregistered')) {
      statusCode = 401;
      userFriendlyError = 'The configured Gemini API key is invalid or unauthorized. Please verify your GEMINI_API_KEY in the server .env file.';
    } else if (errStr.includes('quota') || errStr.includes('resource_exhausted') || errStr.includes('exceeded your current quota')) {
      statusCode = 429;
      userFriendlyError = 'The AI service has reached its current usage quota limit. Please try again later.';
    } else if (errStr.includes('429') || errStr.includes('too many requests') || errStr.includes('rate limit')) {
      statusCode = 429;
      userFriendlyError = 'The AI Advisor is receiving too many requests. Please wait a moment before trying again.';
    } else if (errStr.includes('503') || errStr.includes('service unavailable') || errStr.includes('high demand') || errStr.includes('overloaded')) {
      statusCode = 503;
      userFriendlyError = 'The AI service is temporarily experiencing high demand. Please try again in a moment.';
    } else if (errStr.includes('not found') || errStr.includes('404')) {
      statusCode = 404;
      userFriendlyError = 'The configured Gemini model was not found. Please verify GEMINI_MODEL in the .env file.';
    } else if (errStr.includes('fetch failed') || errStr.includes('econnrefused') || errStr.includes('enotfound')) {
      statusCode = 502;
      userFriendlyError = 'AirAware AI is temporarily unable to reach the Gemini servers. Please verify your connection.';
    }

    return res.status(statusCode).json({
      success: false,
      error: userFriendlyError
    });
  }
});
