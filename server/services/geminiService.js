// Gemini AI Service Module with Sanitized Context, Fast Execution & High-Availability Fallback Chain
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const DEFAULT_PRIMARY = 'gemini-3.5-flash-lite';
const FALLBACK_CANDIDATES = ['gemini-flash-lite-latest', 'gemini-3.1-flash-lite'];
const ATTEMPT_TIMEOUT_MS = 9000; // 9s per candidate attempt

let cachedGenAI = null;
let lastApiKey = null;

function getGenAI() {
  const key = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '';
  if (!key) return null;
  if (!cachedGenAI || lastApiKey !== key) {
    cachedGenAI = new GoogleGenerativeAI(key);
    lastApiKey = key;
  }
  return cachedGenAI;
}

const SYSTEM_INSTRUCTION = `You are AirAware AI, an atmospheric intelligence assistant. Provide practical, accurate, and concise guidance on air quality, pollution exposure, microclimate conditions, and protective steps.
- Explain environmental data in simple, clear language.
- Keep advice actionable, direct, and under 250 words unless asked for detailed explanations.
- Never invent live sensor readings: only cite numerical data if explicitly provided in the verified context.
- When live data is absent or marked demo, offer general environmental advice.
- Do not diagnose medical conditions; advise consulting healthcare professionals for clinical symptoms.`;

function sanitizeContextField(val, maxLen = 60) {
  if (val === null || val === undefined) return '';
  return String(val).replace(/[\r\n<>`]/g, ' ').trim().slice(0, maxLen);
}

export const GeminiService = {
  getModelName() {
    return process.env.GEMINI_MODEL || DEFAULT_PRIMARY;
  },

  hasApiKey() {
    const key = process.env.GEMINI_API_KEY;
    return Boolean(key && key.trim().length > 0 && !key.includes('your_gemini_api_key'));
  },

  async executeAttempt(genAI, modelName, systemInstruction, formattedHistory, message) {
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction,
      generationConfig: {
        maxOutputTokens: 600,
        temperature: 0.7
      }
    });

    const chat = model.startChat({ history: formattedHistory });

    let timer = null;
    const timeoutPromise = new Promise((_, reject) => {
      timer = setTimeout(() => {
        const timeoutError = new Error('TIMEOUT');
        timeoutError.name = 'TimeoutError';
        reject(timeoutError);
      }, ATTEMPT_TIMEOUT_MS);
      if (timer.unref) timer.unref();
    });

    try {
      const responsePromise = chat.sendMessage(message);
      const result = await Promise.race([responsePromise, timeoutPromise]);
      clearTimeout(timer);

      const replyText = result.response?.text?.() || '';
      if (!replyText || !replyText.trim()) {
        throw new Error('EMPTY_RESPONSE');
      }

      return {
        reply: replyText.trim(),
        modelUsed: modelName
      };
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  },

  async generateAtmosphericAdvice({ message, history = [], locationContext = null, userProfile = null }) {
    if (!this.hasApiKey()) {
      throw new Error('MISSING_API_KEY');
    }

    const genAI = getGenAI();
    let contextualInstruction = SYSTEM_INSTRUCTION;

    if (locationContext && locationContext.city && locationContext.country) {
      const city = sanitizeContextField(locationContext.city, 60);
      const country = sanitizeContextField(locationContext.country, 60);
      const isLive = Boolean(locationContext.isLive);
      const aqi = Number.isFinite(Number(locationContext.aqi)) ? Number(locationContext.aqi) : null;
      const pm25 = Number.isFinite(Number(locationContext.pm25)) ? Number(locationContext.pm25) : null;
      const temp = sanitizeContextField(locationContext.temp, 20);
      const wind = sanitizeContextField(locationContext.wind, 30);

      contextualInstruction += `\n\nVerified User Telemetry (read-only):
- Location: ${city}, ${country}
- Status: ${isLive ? 'LIVE Open-Meteo Sensor Telemetry' : 'DEMO BASELINE DATA (No live sensor active)'}`;

      if (aqi !== null) contextualInstruction += ` | AQI: ${aqi}`;
      if (pm25 !== null) contextualInstruction += ` | PM2.5: ${pm25} ug/m3`;
      if (temp) contextualInstruction += ` | Temp: ${temp}`;
      if (wind) contextualInstruction += ` | Wind: ${wind}`;
    }

    if (userProfile) {
      const sensitivities = [];
      if (userProfile.ozone_alerts) sensitivities.push('Ozone sensitive');
      if (userProfile.pollen_allergies) sensitivities.push('Pollen allergy');
      if (userProfile.cold_inversion_alerts) sensitivities.push('Inversion alert');
      if (sensitivities.length > 0) {
        contextualInstruction += `\n- Sensitivities: ${sensitivities.join(', ')} (Alert at PM2.5 > ${Number(userProfile.pm25_threshold) || 25} ug/m3)`;
      }
    }

    // Keep history lean (last 6 turns, max 400 chars each) for speed & reliability
    const formattedHistory = [];
    if (Array.isArray(history)) {
      for (const turn of history.slice(-6)) {
        if (turn && typeof turn.text === 'string' && (turn.role === 'user' || turn.role === 'model')) {
          formattedHistory.push({
            role: turn.role,
            parts: [{ text: turn.text.slice(0, 400) }]
          });
        }
      }
    }

    const primaryModel = this.getModelName();
    const candidateChain = [primaryModel, ...FALLBACK_CANDIDATES.filter(m => m !== primaryModel)];

    let lastError = null;
    for (const modelToTry of candidateChain) {
      try {
        return await this.executeAttempt(genAI, modelToTry, contextualInstruction, formattedHistory, message);
      } catch (err) {
        lastError = err;
        console.warn(`[GeminiService] Model ${modelToTry} attempt failed: ${err.message}`);

        const errStr = (err.message || '').toLowerCase();
        // If authentication failed or request is invalid, do not retry other models
        const isNonRetryable = errStr.includes('403') ||
                               errStr.includes('401') ||
                               errStr.includes('unregistered') ||
                               errStr.includes('api_key not valid') ||
                               err.message === 'MISSING_API_KEY';

        if (isNonRetryable) {
          throw err;
        }

        // Brief delay before trying next fallback candidate in chain
        await new Promise(r => setTimeout(r, 350));
      }
    }

    throw lastError || new Error('All candidate models exhausted');
  }
};
