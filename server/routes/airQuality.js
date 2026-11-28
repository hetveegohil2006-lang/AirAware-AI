// Live Air Quality & Geocoding Routes
import express from 'express';
import { z } from 'zod';
import { AirQualityService } from '../services/airQualityService.js';

export const airQualityRouter = express.Router();

const coordsSchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lon: z.coerce.number().min(-180).max(180)
});

airQualityRouter.get('/air-quality', async (req, res) => {
  const parsed = coordsSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: 'Valid lat and lon query parameters are required.' });
  }

  const data = await AirQualityService.getLiveConditions(parsed.data.lat, parsed.data.lon);
  return res.json({ success: true, ...data });
});

airQualityRouter.get('/geocode', async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (q.length < 2 || q.length > 100) {
    return res.status(400).json({ success: false, error: 'Query q must be between 2 and 100 characters.' });
  }

  const results = await AirQualityService.searchPlaces(q);
  return res.json({ success: true, results });
});
