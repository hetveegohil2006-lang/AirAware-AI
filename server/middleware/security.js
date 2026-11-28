// Security Headers, CORS & Rate Limiting Middleware
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

export function configureSecurity(app) {
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "blob:", "https://tile.openstreetmap.org", "https://*.tile.openstreetmap.org"],
          connectSrc: ["'self'", "https://nominatim.openstreetmap.org", "https://air-quality-api.open-meteo.com", "https://api.open-meteo.com"]
        }
      },
      crossOriginEmbedderPolicy: false
    })
  );

  const configuredOrigins = (process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map(o => o.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: (origin, cb) => {
        // Allow requests with no origin (like same-origin, curl, server-to-server)
        if (!origin) return cb(null, true);

        // Always allow localhost and 127.0.0.1 on any port for local development & production loopback
        try {
          const url = new URL(origin);
          if (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '0.0.0.0') {
            return cb(null, true);
          }
        } catch (e) {}

        if (configuredOrigins.length === 0 || configuredOrigins.includes(origin)) {
          return cb(null, true);
        }
        return cb(new Error('Not allowed by CORS policy'));
      },
      credentials: true
    })
  );
}

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  message: { success: false, error: 'Too many authentication attempts. Please wait a few minutes and try again.' }
});

export const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  message: { success: false, error: 'AI query rate limit reached. Please pause briefly before sending more messages.' }
});

export const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 180,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  message: { success: false, error: 'Too many requests. Please slow down.' }
});
