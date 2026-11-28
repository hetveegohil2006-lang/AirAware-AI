// JWT Cookie Authentication Middleware
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';

let runtimeFallbackSecret = null;

export function getJwtSecret() {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length >= 16) {
    return process.env.JWT_SECRET;
  }
  if (!runtimeFallbackSecret) {
    runtimeFallbackSecret = crypto.randomBytes(32).toString('hex');
    if (process.env.NODE_ENV !== 'test') {
      console.warn('[Security] JWT_SECRET not set in .env — using ephemeral dev secret.');
    }
  }
  return runtimeFallbackSecret;
}

export function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

export function requireAuth(req, res, next) {
  try {
    const cookieToken = req.cookies?.airaware_token;
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    const token = cookieToken || bearerToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. Please sign in.'
      });
    }

    const payload = jwt.verify(token, getJwtSecret());
    req.user = {
      id: Number(payload.sub),
      email: payload.email,
      name: payload.name
    };
    return next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: 'Your session has expired or is invalid. Please sign in again.'
    });
  }
}
