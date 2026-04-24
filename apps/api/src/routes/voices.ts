import { Router, Request, Response } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listSharedVoices } from '../services/elevenlabs.js';

export const voicesRouter = Router();

voicesRouter.use(requireAuth);

// GET /api/voices?language=ta&search=muthu&page_size=50
voicesRouter.get('/', async (req: Request, res: Response) => {
  const language = typeof req.query.language === 'string' ? req.query.language : undefined;
  const search = typeof req.query.search === 'string' ? req.query.search : undefined;
  const pageSizeRaw = typeof req.query.page_size === 'string' ? req.query.page_size : undefined;
  const pageSize = pageSizeRaw ? Math.min(100, Math.max(1, Number(pageSizeRaw) || 50)) : 50;

  const voices = await listSharedVoices({ language, search, pageSize });
  res.json(voices);
});
