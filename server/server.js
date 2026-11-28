// Express Backend Server for AirAware AI
import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { getDb } from './db/database.js';
import { configureSecurity, generalLimiter } from './middleware/security.js';
import { GeminiService } from './services/geminiService.js';
import { authRouter } from './routes/auth.js';
import { airQualityRouter } from './routes/airQuality.js';
import { userDataRouter } from './routes/userData.js';
import { aiRouter } from './routes/ai.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

export function createApp() {
  getDb();

  const app = express();
  configureSecurity(app);
  app.use(express.json({ limit: '16kb' }));
  app.use(cookieParser());
  app.use('/api', generalLimiter);

  // Public Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'AirAware AI Atmospheric Intelligence API',
      model: GeminiService.getModelName(),
      hasApiKey: GeminiService.hasApiKey()
    });
  });

  // API Routes
  app.use('/api/auth', authRouter);
  app.use('/api', airQualityRouter);
  app.use('/api', userDataRouter);
  app.use('/api', aiRouter);

  // Serve compiled Vite bundle whenever dist/ exists (production-ready unified app)
  const distDir = path.join(ROOT_DIR, 'dist');
  if (fs.existsSync(distDir) && fs.existsSync(path.join(distDir, 'index.html'))) {
    app.use(express.static(distDir));
    // SPA Fallback for client-side routing
    app.use((req, res, next) => {
      if (req.method === 'GET' && !req.path.startsWith('/api')) {
        return res.sendFile(path.join(distDir, 'index.html'));
      }
      return next();
    });
  } else {
    app.get('/', (req, res) => {
      res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>AirAware AI Backend</title></head>
        <body style="font-family: system-ui, sans-serif; padding: 2rem; background: #0f172a; color: #f8fafc; line-height: 1.6;">
          <h1 style="color: #60a5fa;">AirAware AI — Atmospheric Intelligence API is Running</h1>
          <p>The backend API is active on port ${process.env.PORT || 3001}.</p>
          <p>To serve the full frontend web application from this server, build the production bundle:</p>
          <pre style="background: #1e293b; padding: 1rem; border-radius: 8px; width: fit-content;">npm run build</pre>
          <p>Or in development mode with hot-reloading:</p>
          <pre style="background: #1e293b; padding: 1rem; border-radius: 8px; width: fit-content;">npm run dev</pre>
        </body>
        </html>
      `);
    });
  }

  // Centralized Error Handler
  app.use((err, req, res, next) => {
    if (err.message === 'Not allowed by CORS policy') {
      return res.status(403).json({ success: false, error: 'Origin rejected by CORS policy.' });
    }
    console.error('Unhandled Server Error:', err.message);
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  });

  return app;
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const PORT = process.env.PORT || 3001;
  const app = createApp();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AirAware AI Backend] Running on http://localhost:${PORT}`);
    console.log(`[AirAware AI Backend] Model: ${GeminiService.getModelName()} | API Key configured: ${GeminiService.hasApiKey()}`);
  });
}
