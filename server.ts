import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

// Audio TTS requires v1beta endpoint on @google/genai
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ALLOWED_LANGS = new Set(['es-MX', 'en-US']);
const MAX_CACHE_ENTRIES = 260;
const ttsCache = new Map<string, Buffer>();
const inFlightRequests = new Map<string, Promise<Buffer>>();

// Persistent disk cache so synthesized clips survive server restarts without re-using quota
const DISK_CACHE_DIR = path.resolve(__dirname, '.tts-cache');
try {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
} catch {
  // Proceed with in-memory cache only if disk is read-only
}

function getCacheFilePath(cacheKey: string): string {
  const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
  return path.join(DISK_CACHE_DIR, `${hash}.wav`);
}

function getCachedAudio(key: string): Buffer | undefined {
  const existing = ttsCache.get(key);
  if (existing) {
    ttsCache.delete(key);
    ttsCache.set(key, existing);
    return existing;
  }
  try {
    const filePath = getCacheFilePath(key);
    if (fs.existsSync(filePath)) {
      const buf = fs.readFileSync(filePath);
      if (buf.length > 0) {
        setCachedAudio(key, buf, false);
        return buf;
      }
    }
  } catch {
    // Ignore disk read errors
  }
  return undefined;
}

function setCachedAudio(key: string, audioBuffer: Buffer, persistToDisk = true): void {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, audioBuffer);
  if (persistToDisk) {
    try {
      fs.writeFileSync(getCacheFilePath(key), audioBuffer);
    } catch {
      // Ignore disk write errors
    }
  }
}

// Circuit breaker for Free Tier 429 limits (3 RPM / 10 RPD)
const COOLDOWN_FILE = path.join(DISK_CACHE_DIR, 'cooldown.json');
const currentKeyHash = crypto
  .createHash('sha256')
  .update(process.env.GEMINI_API_KEY || '')
  .digest('hex')
  .slice(0, 16);

let rateLimitUntil = 0;
let dailyLimitHit = false;

try {
  if (fs.existsSync(COOLDOWN_FILE)) {
    const saved = JSON.parse(fs.readFileSync(COOLDOWN_FILE, 'utf8')) as {
      until?: number;
      daily?: boolean;
      keyHash?: string;
    };
    if (saved.keyHash === currentKeyHash && typeof saved.until === 'number' && saved.until > Date.now()) {
      rateLimitUntil = saved.until;
      dailyLimitHit = Boolean(saved.daily);
    }
  }
} catch {
  // Ignore invalid cooldown file
}

function persistCooldown(until: number, daily: boolean): void {
  rateLimitUntil = until;
  dailyLimitHit = daily;
  try {
    fs.writeFileSync(
      COOLDOWN_FILE,
      JSON.stringify({ until, daily, keyHash: currentKeyHash }),
      'utf8'
    );
  } catch {
    // Ignore disk write errors
  }
}

function parseRetrySeconds(message: string): { seconds: number; isDaily: boolean } {
  const isDaily = /per day/i.test(message);
  if (isDaily) {
    const hMatch = message.match(/(\d+)\s*h/i);
    const mMatch = message.match(/(\d+)\s*m/i);
    const sMatch = message.match(/(\d+)\s*s/i);
    const total =
      (hMatch ? Number(hMatch[1]) * 3600 : 0) +
      (mMatch ? Number(mMatch[1]) * 60 : 0) +
      (sMatch ? Number(sMatch[1]) : 0);
    return { seconds: Math.max(total || 3600, 300), isDaily: true };
  }
  const secMatch = message.match(/retry in\s+(\d+)\s*s/i);
  return { seconds: secMatch ? Number(secMatch[1]) + 2 : 60, isDaily: false };
}

function isRateLimitError(err: unknown): { hit: boolean; message: string } {
  const message = err instanceof Error ? err.message : String(err ?? '');
  const status = (err as { status?: number })?.status;
  const hit = status === 429 || /\b429\b|rate limit|resource_exhausted/i.test(message);
  return { hit, message };
}

const app = express();
app.use(express.json({ limit: '16kb' }));

app.get('/api/tts/status', (_req: Request, res: Response) => {
  const now = Date.now();
  const active = Boolean(process.env.GEMINI_API_KEY) && now >= rateLimitUntil;
  const retryAfterSec = active ? 0 : Math.max(0, Math.ceil((rateLimitUntil - now) / 1000));
  res.json({
    available: active,
    daily: dailyLimitHit && now < rateLimitUntil,
    retryAfterSec,
  });
});

app.post('/api/tts', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({ error: 'Voice service is not configured' });
      return;
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
    const text = rawText.replace(/\s+/g, ' ').trim();
    if (!text || text.length > 220) {
      res.status(400).json({ error: 'Invalid text parameter' });
      return;
    }

    const requestedLang = typeof req.body?.lang === 'string' ? req.body.lang : 'es-MX';
    const lang = ALLOWED_LANGS.has(requestedLang) ? requestedLang : 'es-MX';

    const cacheKey = `${lang}::${text.toLowerCase()}`;
    const cached = getCachedAudio(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Cache', 'HIT');
      res.send(cached);
      return;
    }

    // If currently in cooldown from a 429 response, short-circuit cleanly without hitting upstream
    const now = Date.now();
    if (now < rateLimitUntil) {
      const retryAfterSec = Math.max(1, Math.ceil((rateLimitUntil - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: 'rate_limited',
        daily: dailyLimitHit,
        retryAfterSec,
      });
      return;
    }

    // Deduplicate concurrent identical requests safely (no dangling .finally() rejection)
    let pending = inFlightRequests.get(cacheKey);
    const isOwner = !pending;
    if (!pending) {
      pending = (async () => {
        const stylePrompt =
          lang === 'en-US'
            ? 'Warm, gentle, cheerful kindergarten teacher speaking very clearly and naturally to a 3-year-old child.'
            : 'Maestra de jardín de niños muy cálida, alegre, dulce y natural hablando con claridad a un niño pequeño de 3 años.';

        const interaction = await audioAi.interactions.create({
          model: 'gemini-3.8-flash-lite-tts',
          input: [
            {
              type: 'text',
              text,
              annotations: [
                {
                  type: 'speech_metadata',
                  style: stylePrompt,
                },
              ],
            },
          ],
          response_format: { type: 'audio' },
          generation_config: {
            speech_config: [
              {
                language: lang,
                voice: 'Kore',
              },
            ],
          },
          store: false,
        });

        const audioData = interaction.output_audio?.data;
        if (!audioData) {
          throw new Error('Audio generation returned empty data');
        }
        const wavBuffer = Buffer.from(audioData, 'base64');
        setCachedAudio(cacheKey, wavBuffer, true);
        if (dailyLimitHit) persistCooldown(0, false);
        return wavBuffer;
      })();

      inFlightRequests.set(cacheKey, pending);
    }

    let wavBuffer: Buffer;
    try {
      wavBuffer = await pending;
    } finally {
      if (isOwner) {
        inFlightRequests.delete(cacheKey);
      }
    }

    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-TTS-Cache', 'MISS');
    res.send(wavBuffer);
  } catch (err: unknown) {
    const { hit, message } = isRateLimitError(err);
    if (hit) {
      const { seconds, isDaily } = parseRetrySeconds(message);
      persistCooldown(Date.now() + seconds * 1000, isDaily);
      res.setHeader('Retry-After', String(seconds));
      res.status(429).json({
        error: 'rate_limited',
        daily: isDaily,
        retryAfterSec: seconds,
      });
      return;
    }

    console.error('[api/tts] Error:', message);
    res.status(502).json({ error: 'Could not synthesize voice' });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Jardín de Sol server listening on http://localhost:${PORT}`);
  });
}

startServer();
