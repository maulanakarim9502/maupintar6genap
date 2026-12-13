import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { getSubBabById, toPublicPG } from './src/data/index.ts';
import type { ChoiceKey } from './src/types/curriculum.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.set('trust proxy', true);
app.use(express.json({ limit: '512kb' }));

// Security headers (iframe-compatible; do NOT set X-Frame-Options)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// One-way salted scrypt digest for the default teacher passcode (never sent to client, never displayed)
const DEFAULT_SALT = 'mp_k6g_2026_sidoarjo_porong_salt';
const DEFAULT_DIGEST_HEX =
  '1d70d7e492e86e07c887d657a7e6dc3decd76e5609763f83e5887873fb4e56414df248791fd36f624983b3ea8cb31387e161523d417e629c32aa760352d32f8f';

let runtimeCustomHash: { salt: string; digestHex: string } | null = null;

function hashPasscode(passcode: string, salt: string): Buffer {
  return crypto.scryptSync(passcode, salt, 64);
}

function verifyPasscode(input: string): boolean {
  if (typeof input !== 'string' || input.length === 0 || input.length > 128) {
    return false;
  }
  const envPass = process.env.TEACHER_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    const tempSalt = 'env_override_salt_k6g';
    const a = hashPasscode(input, tempSalt);
    const b = hashPasscode(envPass, tempSalt);
    return crypto.timingSafeEqual(a, b);
  }
  if (runtimeCustomHash) {
    const a = hashPasscode(input, runtimeCustomHash.salt);
    const b = Buffer.from(runtimeCustomHash.digestHex, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const a = hashPasscode(input, DEFAULT_SALT);
  const b = Buffer.from(DEFAULT_DIGEST_HEX, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// In-memory teacher session tokens (Bearer token held only in client React memory)
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const teacherSessions = new Map<string, { expiresAt: number }>();

function issueTeacherToken(): string {
  const token = crypto.randomBytes(32).toString('hex');
  teacherSessions.set(token, { expiresAt: Date.now() + SESSION_TTL_MS });
  return token;
}

function validateBearerToken(authHeader?: string): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const entry = teacherSessions.get(token);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    teacherSessions.delete(token);
    return null;
  }
  return token;
}

function requireTeacher(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = validateBearerToken(req.headers.authorization);
  if (!token) {
    res.status(401).json({ error: 'Akses ditolak. Masuk sebagai guru terlebih dahulu.' });
    return;
  }
  next();
}

// Simple brute-force rate limiter for passcode endpoints
const attemptMap = new Map<string, { count: number; blockedUntil: number }>();
const MAX_ATTEMPTS = 6;
const BLOCK_MS = 2 * 60 * 1000;

function checkRateLimit(ip: string): { allowed: boolean; waitSec: number } {
  const now = Date.now();
  const rec = attemptMap.get(ip);
  if (rec && now < rec.blockedUntil) {
    return { allowed: false, waitSec: Math.ceil((rec.blockedUntil - now) / 1000) };
  }
  if (rec && now >= rec.blockedUntil && rec.count >= MAX_ATTEMPTS) {
    attemptMap.delete(ip);
  }
  return { allowed: true, waitSec: 0 };
}

function recordFailedAttempt(ip: string) {
  const rec = attemptMap.get(ip) || { count: 0, blockedUntil: 0 };
  rec.count += 1;
  if (rec.count >= MAX_ATTEMPTS) {
    rec.blockedUntil = Date.now() + BLOCK_MS;
  }
  attemptMap.set(ip, rec);
}

function clearAttempts(ip: string) {
  attemptMap.delete(ip);
}

// Gemini client helper (server-side only)
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// --- TEACHER AUTH ROUTES ---
app.post('/api/teacher/login', (req, res) => {
  const ip = req.ip || 'unknown';
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    res.status(429).json({
      error: `Terlalu banyak percobaan salah. Tunggu ${rl.waitSec} detik sebelum mencoba lagi.`,
    });
    return;
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!verifyPasscode(passcode)) {
    recordFailedAttempt(ip);
    res.status(401).json({ error: 'Sandi guru tidak sesuai.' });
    return;
  }
  clearAttempts(ip);
  const token = issueTeacherToken();
  res.json({ ok: true, token, expiresInMs: SESSION_TTL_MS });
});

app.post('/api/teacher/verify-unlock', (req, res) => {
  const ip = req.ip || 'unknown';
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    res.status(429).json({
      error: `Terlalu banyak percobaan salah. Tunggu ${rl.waitSec} detik.`,
    });
    return;
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!verifyPasscode(passcode)) {
    recordFailedAttempt(ip);
    res.status(401).json({ error: 'Sandi guru tidak sesuai. Layar tetap terkunci.' });
    return;
  }
  clearAttempts(ip);
  res.json({ ok: true });
});

app.get('/api/teacher/session', (req, res) => {
  const token = validateBearerToken(req.headers.authorization);
  res.json({ authenticated: Boolean(token) });
});

app.post('/api/teacher/logout', (req, res) => {
  const token = validateBearerToken(req.headers.authorization);
  if (token) teacherSessions.delete(token);
  res.json({ ok: true });
});

app.post('/api/teacher/change-password', requireTeacher, (req, res) => {
  const currentPasscode = typeof req.body?.currentPasscode === 'string' ? req.body.currentPasscode.trim() : '';
  const newPasscode = typeof req.body?.newPasscode === 'string' ? req.body.newPasscode.trim() : '';
  if (!verifyPasscode(currentPasscode)) {
    res.status(401).json({ error: 'Sandi lama tidak sesuai.' });
    return;
  }
  if (newPasscode.length < 6 || newPasscode.length > 64) {
    res.status(400).json({ error: 'Sandi baru harus terdiri atas 6 sampai 64 karakter.' });
    return;
  }
  if (process.env.TEACHER_PASSCODE?.trim()) {
    res.status(400).json({
      error: 'Sandi diatur melalui variabel lingkungan server (TEACHER_PASSCODE). Ubah lewat Settings → Secrets.',
    });
    return;
  }
  const newSalt = crypto.randomBytes(16).toString('hex');
  const newDigest = hashPasscode(newPasscode, newSalt).toString('hex');
  runtimeCustomHash = { salt: newSalt, digestHex: newDigest };
  res.json({ ok: true, message: 'Sandi guru berhasil diperbarui untuk sesi server ini.' });
});

// Protected: retrieve uraian & PG answer keys for printing / teacher review
app.get('/api/teacher/keys/:subBabId', requireTeacher, (req, res) => {
  const subBabId = String(req.params.subBabId || '').slice(0, 64);
  const sub = getSubBabById(subBabId);
  if (!sub) {
    res.status(404).json({ error: 'Sub bab tidak ditemukan.' });
    return;
  }
  res.json({
    subBabId: sub.id,
    pilganKeys: sub.pilgan.map((q) => ({ id: q.id, kunci: q.kunci, pembahasan: q.pembahasan })),
    uraianKeys: sub.uraian.map((u) => ({ id: u.id, skor: u.skor, kunci: u.kunci, pedoman: u.pedoman })),
  });
});

// --- PUBLIC EXAM ROUTES (No answer keys leaked during active exam!) ---
app.get('/api/exam/questions/:subBabId', (req, res) => {
  const subBabId = String(req.params.subBabId || '').slice(0, 64);
  const sub = getSubBabById(subBabId);
  if (!sub) {
    res.status(404).json({ error: 'Sub bab tidak ditemukan.' });
    return;
  }
  res.json({
    subBabId: sub.id,
    questions: toPublicPG(sub),
  });
});

app.post('/api/exam/grade', (req, res) => {
  const subBabId = typeof req.body?.subBabId === 'string' ? req.body.subBabId.slice(0, 64) : '';
  const answers = req.body?.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
  const sub = getSubBabById(subBabId);
  if (!sub) {
    res.status(404).json({ error: 'Sub bab tidak ditemukan.' });
    return;
  }

  let correctCount = 0;
  const details = sub.pilgan.map((q) => {
    const rawAns = answers[q.id];
    const studentAnswer: ChoiceKey | null =
      rawAns === 'A' || rawAns === 'B' || rawAns === 'C' || rawAns === 'D' ? rawAns : null;
    const isCorrect = studentAnswer === q.kunci;
    if (isCorrect) correctCount += 1;
    return {
      id: q.id,
      soal: q.soal,
      pilihan: q.pilihan,
      studentAnswer,
      kunci: q.kunci,
      isCorrect,
      pembahasan: q.pembahasan,
      level: q.level,
    };
  });

  const totalQuestions = sub.pilgan.length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const stars = score >= 85 ? 3 : score >= 70 ? 2 : score >= 50 ? 1 : 0;

  res.json({
    subBabId: sub.id,
    totalQuestions,
    correctCount,
    wrongCount: totalQuestions - correctCount,
    score,
    stars,
    details,
  });
});

// --- REAL-TIME AI PROCTORING ANOMALY DETECTION (Server-side Gemini) ---
app.post('/api/proctor/analyze', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY belum tersedia di server. Tambahkan melalui Settings → Secrets untuk analisis AI real-time.',
    });
    return;
  }

  const body = req.body || {};
  const telemetry = {
    answeredCount: Number(body.answeredCount) || 0,
    totalQuestions: Number(body.totalQuestions) || 20,
    elapsedSec: Number(body.elapsedSec) || 0,
    avgSecPerQuestion: Number(body.avgSecPerQuestion) || 0,
    fastAnswersUnder3Sec: Number(body.fastAnswersUnder3Sec) || 0,
    violationCount: Number(body.violationCount) || 0,
    focusLossCount: Number(body.focusLossCount) || 0,
    pasteAttempts: Number(body.pasteAttempts) || 0,
    resizeCount: Number(body.resizeCount) || 0,
    reshuffleCount: Number(body.reshuffleCount) || 0,
    recentEvents: Array.isArray(body.recentEvents)
      ? body.recentEvents.slice(-8).map((e: unknown) => String(e).slice(0, 120))
      : [],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Analisis telemetri perilaku layar ujian SD kelas 6 (bahasa Indonesia, objektif, tidak menuduh langsung, ramah untuk laporan guru). Data anonim: ${JSON.stringify(telemetry)}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'Kamu adalah sistem analisis integritas ujian sekolah dasar. Tugasmu menilai tingkat risiko anomali perilaku layar berdasarkan data telemetri numerik (perpindahan tab, keluar fullscreen, split-screen, percobaan salin/tempel, kecepatan jawab terlalu cepat). Jangan pernah menuduh siswa secara kasar; gunakan bahasa objektif seperti "terdeteksi indikasi..." untuk membantu guru melakukan verifikasi. Ringkas dan jelas dalam Bahasa Indonesia.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: {
              type: Type.STRING,
              description: 'Harus salah satu dari: rendah, sedang, tinggi',
            },
            riskScore: {
              type: Type.INTEGER,
              description: 'Skor risiko 0 sampai 100',
            },
            summary: {
              type: Type.STRING,
              description: 'Ringkasan singkat 1-2 kalimat untuk laporan guru.',
            },
            signals: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Maksimal 3 poin sinyal perilaku utama yang teramati.',
            },
            recommendation: {
              type: Type.STRING,
              description: 'Saran tindakan singkat untuk guru.',
            },
          },
          required: ['riskLevel', 'riskScore', 'summary', 'signals', 'recommendation'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    const levelRaw = String(parsed.riskLevel || 'rendah').toLowerCase();
    const riskLevel =
      levelRaw === 'tinggi' ? 'tinggi' : levelRaw === 'sedang' ? 'sedang' : 'rendah';
    const riskScore = Math.max(0, Math.min(100, Math.round(Number(parsed.riskScore) || 0)));

    res.json({
      timestamp: new Date().toISOString(),
      riskLevel,
      riskScore,
      summary: String(parsed.summary || 'Aktivitas ujian terpantau normal.'),
      signals: Array.isArray(parsed.signals) ? parsed.signals.slice(0, 4).map(String) : [],
      recommendation: String(parsed.recommendation || 'Lanjutkan pemantauan standar.'),
      source: 'gemini',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gagal menghubungi layanan Gemini AI.';
    console.error('Proctor analyze error:', message);
    res.status(502).json({ error: `Analisis AI sementara gagal: ${message}` });
  }
});

// --- STATIC / VITE SETUP ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Dunia Belajar Kotak berjalan di http://localhost:${PORT}`);
  });
}

startServer();
