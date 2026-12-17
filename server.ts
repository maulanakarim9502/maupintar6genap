import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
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

// Teacher session tokens: stateless HMAC-SHA256 signed (works across Vercel serverless instances) + revocation tracking
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const revokedTokens = new Set<string>();

function getSessionSigningKey(): Buffer {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length > 0) {
    return crypto.createHash('sha256').update(envSecret).digest();
  }
  return crypto
    .createHmac('sha256', DEFAULT_DIGEST_HEX)
    .update(process.env.TEACHER_PASSCODE || DEFAULT_SALT)
    .digest();
}

function loadFirebaseApiKey(): string {
  const candidates = [
    path.resolve(__dirname, 'firebase-applet-config.json'),
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as { apiKey?: string };
        if (parsed.apiKey) return parsed.apiKey.trim();
      }
    } catch {
      // try next path
    }
  }
  return (process.env.FIREBASE_WEB_API_KEY || '').trim();
}

const ALLOWED_TEACHER_EMAIL = (process.env.TEACHER_EMAIL || 'maulanakarim9502@gmail.com')
  .trim()
  .toLowerCase();

async function verifyTeacherGoogleIdToken(
  idToken: string
): Promise<{ ok: boolean; email?: string; error?: string; status?: number }> {
  if (typeof idToken !== 'string' || idToken.trim().length < 20) {
    return { ok: false, status: 400, error: 'Token login Google tidak valid.' };
  }
  const apiKey = loadFirebaseApiKey();
  if (!apiKey) {
    return { ok: false, status: 503, error: 'Konfigurasi Firebase Auth belum tersedia di server.' };
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: idToken.trim() }),
      }
    );
    const data = (await resp.json().catch(() => null)) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
      error?: { message?: string };
    } | null;

    if (!resp.ok || !data?.users?.length) {
      return {
        ok: false,
        status: 401,
        error: 'Sesi Google tidak valid atau kedaluwarsa. Silakan masuk ulang.',
      };
    }

    const user = data.users[0];
    const email = (user.email || '').trim().toLowerCase();
    if (!email || !user.emailVerified) {
      return {
        ok: false,
        status: 403,
        error: 'Email Google belum terverifikasi.',
      };
    }
    if (email !== ALLOWED_TEACHER_EMAIL) {
      return {
        ok: false,
        status: 403,
        error: `Akun Google (${email}) tidak memiliki izin Mode Guru. Gunakan akun guru terdaftar atau sandi guru.`,
      };
    }
    return { ok: true, email };
  } catch {
    return {
      ok: false,
      status: 502,
      error: 'Gagal memverifikasi akun Google dengan server autentikasi.',
    };
  }
}

function signTokenPayload(payloadB64: string): string {
  return crypto.createHmac('sha256', getSessionSigningKey()).update(payloadB64).digest('base64url');
}

function issueTeacherToken(meta?: { email?: string; method?: 'passcode' | 'google' }): string {
  const payload = {
    exp: Date.now() + SESSION_TTL_MS,
    jti: crypto.randomBytes(12).toString('hex'),
    email: meta?.email || undefined,
    method: meta?.method || 'passcode',
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = signTokenPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

function parseValidatedToken(
  authHeader?: string
): { token: string; email?: string; method?: string } | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  const expectedSig = signTokenPayload(payloadB64);
  const a = Buffer.from(sigB64);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      exp?: number;
      email?: string;
      method?: string;
    };
    if (typeof parsed.exp !== 'number' || Date.now() > parsed.exp) {
      return null;
    }
    return { token, email: parsed.email, method: parsed.method };
  } catch {
    return null;
  }
}

function validateBearerToken(authHeader?: string): string | null {
  return parseValidatedToken(authHeader)?.token || null;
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
  const token = issueTeacherToken({ method: 'passcode' });
  res.json({ ok: true, token, expiresInMs: SESSION_TTL_MS, authMethod: 'passcode' });
});

app.post('/api/teacher/google-login', async (req, res) => {
  const ip = req.ip || 'unknown';
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    res.status(429).json({
      error: `Terlalu banyak percobaan login. Tunggu ${rl.waitSec} detik sebelum mencoba lagi.`,
    });
    return;
  }
  const idToken = typeof req.body?.idToken === 'string' ? req.body.idToken : '';
  const check = await verifyTeacherGoogleIdToken(idToken);
  if (!check.ok) {
    recordFailedAttempt(ip);
    res.status(check.status || 401).json({ error: check.error || 'Login Google guru gagal.' });
    return;
  }
  clearAttempts(ip);
  const token = issueTeacherToken({ email: check.email, method: 'google' });
  res.json({
    ok: true,
    token,
    expiresInMs: SESSION_TTL_MS,
    email: check.email,
    authMethod: 'google',
  });
});

app.post('/api/teacher/verify-unlock', async (req, res) => {
  const ip = req.ip || 'unknown';
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    res.status(429).json({
      error: `Terlalu banyak percobaan salah. Tunggu ${rl.waitSec} detik.`,
    });
    return;
  }
  const idToken = typeof req.body?.idToken === 'string' ? req.body.idToken : '';
  if (idToken) {
    const check = await verifyTeacherGoogleIdToken(idToken);
    if (!check.ok) {
      recordFailedAttempt(ip);
      res.status(check.status || 401).json({ error: check.error || 'Akun Google tidak diizinkan.' });
      return;
    }
    clearAttempts(ip);
    res.json({ ok: true, email: check.email });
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
  const parsed = parseValidatedToken(req.headers.authorization);
  res.json({
    authenticated: Boolean(parsed),
    email: parsed?.email || null,
    authMethod: parsed?.method || null,
  });
});

app.post('/api/teacher/logout', (req, res) => {
  const token = validateBearerToken(req.headers.authorization);
  if (token) revokedTokens.add(token);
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
      stimulus: q.stimulus,
      pilihan: q.pilihan,
      studentAnswer,
      kunci: q.kunci,
      isCorrect,
      pembahasan: q.pembahasan,
      level: q.level,
      hots: q.hots,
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
    totalQuestions: Number(body.totalQuestions) || 25,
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

// --- GEMINI AI TUTOR (Kak MauPintar - Gaya Ruangguru & Zenius) ---
app.post('/api/ai/ask-tutor', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY belum tersedia di server. Tambahkan melalui Settings → Secrets untuk mengaktifkan Kak MauPintar AI.',
    });
    return;
  }

  const {
    subBabJudul = '',
    mapelNama = '',
    babJudul = '',
    mode = 'tanya',
    pertanyaan = '',
    ringkasanMateri = '',
  } = req.body || {};

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Mapel: ${mapelNama}
Bab: ${babJudul} - ${subBabJudul}
Mode: ${mode}
Pertanyaan Siswa: "${pertanyaan || 'Jelaskan konsep inti bab ini dengan trik cepat!'}"
Konteks Materi Singkat:
${String(ringkasanMateri).slice(0, 1500)}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'Kamu adalah Kak MauPintar, tutor dan pemandu belajar bimbel MauPintar untuk siswa kelas 6 SD/MI di Porong, Sidoarjo. Gaya komunikasimu seperti pengajar Ruangguru dan Zenius: ramah, to-the-point, cerdas, tidak bertele-tele, kaya analogi sederhana dan mnemonik/jembatan keledai untuk membantu menghafal. Selipkan sentuhan konteks daerah Porong / Sidoarjo / Jawa Timur yang relevan. Format jawaban berupa JSON terstruktur.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sapaan: {
              type: Type.STRING,
              description: 'Sapaan ceria dan singkat khas bimbel (1 kalimat)',
            },
            intiJawaban: {
              type: Type.STRING,
              description: 'Penjelasan to-the-point konsep inti materi yang ditanyakan (2-3 paragraf ringkas)',
            },
            trikHafal: {
              type: Type.STRING,
              description: 'Jembatan keledai / rumus cepat / mnemonik kreatif untuk mengingat materi ini',
            },
            contohSidoarjo: {
              type: Type.STRING,
              description: 'Contoh nyata di kehidupan sehari-hari (relevan dengan siswa di Sidoarjo/Porong)',
            },
            tipsUjian: {
              type: Type.STRING,
              description: 'Poin penting yang sering keluar di ujian sekolah / seleksi SMP',
            },
          },
          required: ['sapaan', 'intiJawaban', 'trikHafal', 'contohSidoarjo', 'tipsUjian'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({
      ok: true,
      data: parsed,
      source: 'gemini',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gagal menghubungi Kak MauPintar AI.';
    console.error('Ask tutor error:', message);
    res.status(502).json({ error: `Kak MauPintar sedang istirahat sejenak: ${message}` });
  }
});

// --- GEMINI AI QUESTION EXPLAINER (Bedah Soal Cerdas & Analisis Pengecoh) ---
app.post('/api/ai/explain-question', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY belum tersedia di server. Tambahkan melalui Settings → Secrets untuk bedah soal AI.',
    });
    return;
  }

  const {
    subBabJudul = '',
    soal = '',
    pilihan = {},
    kunci = '',
    studentAnswer = null,
    pembahasanDasar = '',
  } = req.body || {};

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Sub Bab: ${subBabJudul}
Soal: ${soal}
Pilihan Jawaban: ${JSON.stringify(pilihan)}
Kunci Jawaban Benar: ${kunci} (${pilihan[kunci] || ''})
Jawaban Siswa: ${studentAnswer ? `${studentAnswer} (${pilihan[studentAnswer] || ''})` : 'Tidak dijawab'}
Pembahasan Awal: ${pembahasanDasar}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'Kamu adalah Guru Bedah Soal AI MauPintar untuk siswa kelas 6 SD. Berikan analisis edukatif: 1) Kenapa kunci jawaban itu benar (langkah logika step-by-step), 2) Analisis mengapa pilihan salah lainnya adalah jebakan (distractor), 3) Trik kilat cara membedakan atau rumus jitu, 4) Kalimat penyemangat singkat. Gunakan bahasa Indonesia to-the-point dan mudah dipahami anak usia 11-12 tahun.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analisisKunci: {
              type: Type.STRING,
              description: 'Langkah logika kenapa kunci jawaban itu benar',
            },
            analisisPengecoh: {
              type: Type.STRING,
              description: 'Mengapa opsi yang dipilih siswa atau opsi lain adalah jebakan yang mengecoh',
            },
            trikCepat: {
              type: Type.STRING,
              description: 'Trik kilat atau kata kunci pembeda agar tidak salah lagi di ujian',
            },
            kataPenyemangat: {
              type: Type.STRING,
              description: 'Satu kalimat penyemangat ramah untuk siswa',
            },
          },
          required: ['analisisKunci', 'analisisPengecoh', 'trikCepat', 'kataPenyemangat'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({
      ok: true,
      data: parsed,
      source: 'gemini',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gagal membedah soal dengan AI.';
    console.error('Explain question error:', message);
    res.status(502).json({ error: `Bedah soal AI sementara tidak tersedia: ${message}` });
  }
});

// --- GEMINI AI CHALLENGE GENERATOR (3 Soal Tantangan HOTS Adaptif) ---
app.post('/api/ai/generate-challenge', async (req, res) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY belum tersedia di server.',
    });
    return;
  }

  const { subBabJudul = '', ringkasanMateri = '', mapelNama = '' } = req.body || {};

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Buatkan 3 soal tantangan HOTS pilihan ganda (4 opsi: A, B, C, D) kelas 6 SD untuk:
Mata Pelajaran: ${mapelNama}
Materi: ${subBabJudul}
Rangkuman: ${String(ringkasanMateri).slice(0, 1200)}
Sertakan stimulus teks bacaan pendek atau data tabel sederhana yang kontekstual.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction:
          'Kamu adalah pembuat soal olimpiade dan asesmen standar kelas 6 SD. Buat 3 soal pilihan ganda berkualitas tinggi dengan stimulus bacaan/tabel, 4 opsi (A, B, C, D), kunci jawaban yang pasti, dan pembahasan mendalam.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            soalList: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  stimulus: { type: Type.STRING, description: 'Teks bacaan pendek atau narasi soal' },
                  pertanyaan: { type: Type.STRING },
                  pilihan: {
                    type: Type.OBJECT,
                    properties: {
                      A: { type: Type.STRING },
                      B: { type: Type.STRING },
                      C: { type: Type.STRING },
                      D: { type: Type.STRING },
                    },
                    required: ['A', 'B', 'C', 'D'],
                  },
                  kunci: { type: Type.STRING, description: 'A, B, C, atau D' },
                  pembahasan: { type: Type.STRING },
                  tingkatKesulitan: { type: Type.STRING, description: 'Sedang atau HOTS' },
                },
                required: ['id', 'pertanyaan', 'pilihan', 'kunci', 'pembahasan', 'tingkatKesulitan'],
              },
            },
          },
          required: ['soalList'],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({
      ok: true,
      data: parsed,
      source: 'gemini',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gagal membuat tantangan AI.';
    console.error('Generate challenge error:', message);
    res.status(502).json({ error: `Tantangan AI sementara tidak tersedia: ${message}` });
  }
});

// --- STATIC / VITE SETUP ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL && !process.env.VERCEL_ENV) {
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

if (!process.env.VERCEL && !process.env.VERCEL_ENV) {
  startServer();
}

export { app };
export default app;
