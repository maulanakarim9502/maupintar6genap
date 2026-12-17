import { getSubBabById, toPublicPG } from '../data';
import { signOutFirebaseTeacher } from '../lib/firebaseAuth';
import type { AIProctorAnalysis, ChoiceKey, SoalPGPublic, SoalStimulus } from '../types/curriculum';

// Keep teacher Bearer token strictly in JS memory (never localStorage/sessionStorage)
let inMemoryTeacherToken: string | null = null;
let inMemoryTeacherEmail: string | null = null;
let staticHostMode = false;

const ALLOWED_TEACHER_EMAIL = (
  import.meta.env.VITE_TEACHER_EMAIL || 'maulanakarim9502@gmail.com'
)
  .trim()
  .toLowerCase();

// One-way salted SHA-256 digest used ONLY when static hosting (e.g. Vercel without serverless API) serves 404/HTML for /api/*
const LOCAL_SALT = 'mp_k6g_vercel_sha256_salt_2026:';
const LOCAL_DEFAULT_SHA256 = '446bdf550622a370ef9a536a0f496ba560b9e60d9ddeed625b9a017dfeeb7d33';
let localOverrideSha256: string | null = null;

// Pure-JS SHA-256 fallback in case browser lacks crypto.subtle on non-HTTPS origins
function sha256FallbackHex(ascii: string): string {
  const rightRotate = (value: number, amount: number) => (value >>> amount) | (value << (32 - amount));
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;
  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;

  const isComposite: Record<number, number> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  let msg = ascii + '\x80';
  while ((msg.length % 64) - 56) msg += '\x00';
  for (let i = 0; i < msg.length; i++) {
    const j = msg.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash[7] = hash[6];
      hash[6] = hash[5];
      hash[5] = hash[4];
      hash[4] = (hash[3] + temp1) | 0;
      hash[3] = hash[2];
      hash[2] = hash[1];
      hash[1] = hash[0];
      hash[0] = (temp1 + temp2) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

async function computeSaltedSha256Hex(input: string): Promise<string> {
  const payload = LOCAL_SALT + input;
  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle) {
      const encoded = new TextEncoder().encode(payload);
      const buf = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // fallback below
  }
  const utf8Bytes = unescape(encodeURIComponent(payload));
  return sha256FallbackHex(utf8Bytes);
}

function timingSafeHexEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function verifyLocalPasscode(passcode: string): Promise<boolean> {
  const trimmed = passcode.trim();
  if (!trimmed || trimmed.length > 128) return false;
  const candidate = await computeSaltedSha256Hex(trimmed);
  const target = localOverrideSha256 || LOCAL_DEFAULT_SHA256;
  return timingSafeHexEqual(candidate, target);
}

async function safeApiFetch(
  url: string,
  init?: RequestInit
): Promise<{ unreachable: boolean; res?: Response; json?: Record<string, unknown> }> {
  try {
    const res = await fetch(url, init);
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) {
      return { unreachable: true, res };
    }
    const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!json || (res.status === 404 && !json.error)) {
      return { unreachable: true, res };
    }
    return { unreachable: false, res, json };
  } catch {
    return { unreachable: true };
  }
}

export function getTeacherToken(): string | null {
  return inMemoryTeacherToken;
}

export function getTeacherEmail(): string | null {
  return inMemoryTeacherEmail;
}

export function setTeacherToken(token: string | null) {
  inMemoryTeacherToken = token;
}

function authHeaders(): HeadersInit {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (inMemoryTeacherToken) {
    headers.Authorization = `Bearer ${inMemoryTeacherToken}`;
  }
  return headers;
}

export async function loginTeacher(passcode: string): Promise<{ ok: boolean; error?: string }> {
  const trimmed = passcode.trim();
  const attempt = await safeApiFetch('/api/teacher/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode: trimmed }),
  });

  if (attempt.unreachable) {
    staticHostMode = true;
    if (await verifyLocalPasscode(trimmed)) {
      inMemoryTeacherToken = `local_static_${Date.now()}`;
      inMemoryTeacherEmail = null;
      return { ok: true };
    }
    return { ok: false, error: 'Sandi guru tidak sesuai.' };
  }

  staticHostMode = false;
  const data = attempt.json || {};
  if (!attempt.res?.ok || typeof data.token !== 'string') {
    return { ok: false, error: (data.error as string) || 'Sandi guru tidak sesuai.' };
  }
  inMemoryTeacherToken = data.token;
  inMemoryTeacherEmail = null;
  return { ok: true };
}

export async function loginTeacherWithGoogle(
  idToken: string,
  email: string
): Promise<{ ok: boolean; error?: string; email?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const attempt = await safeApiFetch('/api/teacher/google-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  if (attempt.unreachable) {
    staticHostMode = true;
    if (normalizedEmail && normalizedEmail === ALLOWED_TEACHER_EMAIL) {
      inMemoryTeacherToken = `local_static_google_${Date.now()}`;
      inMemoryTeacherEmail = normalizedEmail;
      return { ok: true, email: normalizedEmail };
    }
    await signOutFirebaseTeacher();
    return {
      ok: false,
      error: `Akun Google (${normalizedEmail || 'tidak dikenal'}) tidak memiliki akses Mode Guru.`,
    };
  }

  staticHostMode = false;
  const data = attempt.json || {};
  if (!attempt.res?.ok || typeof data.token !== 'string') {
    await signOutFirebaseTeacher();
    return {
      ok: false,
      error: (data.error as string) || 'Akun Google ini tidak terdaftar sebagai guru pengelola.',
    };
  }
  inMemoryTeacherToken = data.token;
  inMemoryTeacherEmail = (data.email as string) || normalizedEmail;
  return { ok: true, email: inMemoryTeacherEmail };
}

export async function logoutTeacher(): Promise<void> {
  if (inMemoryTeacherToken && !staticHostMode && !inMemoryTeacherToken.startsWith('local_static_')) {
    await fetch('/api/teacher/logout', {
      method: 'POST',
      headers: authHeaders(),
    }).catch(() => {});
  }
  inMemoryTeacherToken = null;
  inMemoryTeacherEmail = null;
  await signOutFirebaseTeacher();
}

export async function verifyTeacherUnlock(passcode: string): Promise<{ ok: boolean; error?: string }> {
  const trimmed = passcode.trim();
  if (!staticHostMode) {
    const attempt = await safeApiFetch('/api/teacher/verify-unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode: trimmed }),
    });
    if (!attempt.unreachable) {
      const data = attempt.json || {};
      if (!attempt.res?.ok || !data.ok) {
        return { ok: false, error: (data.error as string) || 'Sandi guru tidak sesuai.' };
      }
      return { ok: true };
    }
    staticHostMode = true;
  }

  if (await verifyLocalPasscode(trimmed)) {
    return { ok: true };
  }
  return { ok: false, error: 'Sandi guru tidak sesuai. Layar tetap terkunci.' };
}

export async function verifyTeacherUnlockWithGoogle(
  idToken: string,
  email: string
): Promise<{ ok: boolean; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!staticHostMode) {
    const attempt = await safeApiFetch('/api/teacher/verify-unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    });
    if (!attempt.unreachable) {
      const data = attempt.json || {};
      if (!attempt.res?.ok || !data.ok) {
        return {
          ok: false,
          error: (data.error as string) || 'Akun Google tidak memiliki izin membuka kunci.',
        };
      }
      return { ok: true };
    }
    staticHostMode = true;
  }

  if (normalizedEmail && normalizedEmail === ALLOWED_TEACHER_EMAIL) {
    return { ok: true };
  }
  return {
    ok: false,
    error: `Akun Google (${normalizedEmail || 'tidak dikenal'}) bukan akun guru pengelola.`,
  };
}

export async function changeTeacherPassword(
  currentPasscode: string,
  newPasscode: string
): Promise<{ ok: boolean; message?: string; error?: string }> {
  const cur = currentPasscode.trim();
  const next = newPasscode.trim();

  if (!staticHostMode && !inMemoryTeacherToken?.startsWith('local_static_')) {
    const attempt = await safeApiFetch('/api/teacher/change-password', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ currentPasscode: cur, newPasscode: next }),
    });
    if (!attempt.unreachable) {
      const data = attempt.json || {};
      if (!attempt.res?.ok) {
        return { ok: false, error: (data.error as string) || 'Gagal mengubah sandi guru.' };
      }
      return { ok: true, message: data.message as string };
    }
    staticHostMode = true;
  }

  if (!(await verifyLocalPasscode(cur))) {
    return { ok: false, error: 'Sandi lama tidak sesuai.' };
  }
  if (next.length < 6 || next.length > 64) {
    return { ok: false, error: 'Sandi baru harus terdiri atas 6 sampai 64 karakter.' };
  }
  localOverrideSha256 = await computeSaltedSha256Hex(next);
  return { ok: true, message: 'Sandi guru berhasil diperbarui untuk sesi ini.' };
}

export async function fetchTeacherKeys(subBabId: string): Promise<{
  pilganKeys: { id: string; kunci: ChoiceKey; pembahasan: string }[];
  uraianKeys: { id: string; skor: number; kunci: string; pedoman: string }[];
}> {
  if (!staticHostMode && !inMemoryTeacherToken?.startsWith('local_static_')) {
    const attempt = await safeApiFetch(`/api/teacher/keys/${encodeURIComponent(subBabId)}`, {
      headers: authHeaders(),
    });
    if (!attempt.unreachable) {
      const data = attempt.json || {};
      if (!attempt.res?.ok) {
        throw new Error((data.error as string) || 'Gagal memuat kunci jawaban guru.');
      }
      return data as {
        pilganKeys: { id: string; kunci: ChoiceKey; pembahasan: string }[];
        uraianKeys: { id: string; skor: number; kunci: string; pedoman: string }[];
      };
    }
    staticHostMode = true;
  }

  if (!inMemoryTeacherToken) {
    throw new Error('Akses ditolak. Masuk sebagai guru terlebih dahulu.');
  }
  const sub = getSubBabById(subBabId);
  if (!sub) {
    throw new Error('Sub bab tidak ditemukan.');
  }
  return {
    pilganKeys: sub.pilgan.map((q) => ({ id: q.id, kunci: q.kunci, pembahasan: q.pembahasan })),
    uraianKeys: sub.uraian.map((u) => ({ id: u.id, skor: u.skor, kunci: u.kunci, pedoman: u.pedoman })),
  };
}

export async function fetchPublicExamQuestions(subBabId: string): Promise<SoalPGPublic[]> {
  if (!staticHostMode) {
    const attempt = await safeApiFetch(`/api/exam/questions/${encodeURIComponent(subBabId)}`);
    if (!attempt.unreachable) {
      const data = attempt.json || {};
      if (!attempt.res?.ok) {
        throw new Error((data.error as string) || 'Gagal memuat soal ujian.');
      }
      return data.questions as SoalPGPublic[];
    }
    staticHostMode = true;
  }

  const sub = getSubBabById(subBabId);
  if (!sub) {
    throw new Error('Sub bab tidak ditemukan.');
  }
  return toPublicPG(sub);
}

export interface GradeResult {
  subBabId: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  stars: number;
  details: {
    id: string;
    soal: string;
    stimulus?: SoalStimulus;
    pilihan: Record<ChoiceKey, string>;
    studentAnswer: ChoiceKey | null;
    kunci: ChoiceKey;
    isCorrect: boolean;
    pembahasan: string;
    level: string;
    hots?: boolean;
  }[];
}

export async function submitExamForGrading(
  subBabId: string,
  answers: Record<string, ChoiceKey>
): Promise<GradeResult> {
  if (!staticHostMode) {
    const attempt = await safeApiFetch('/api/exam/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subBabId, answers }),
    });
    if (!attempt.unreachable) {
      const data = attempt.json || {};
      if (!attempt.res?.ok) {
        throw new Error((data.error as string) || 'Gagal menilai jawaban ujian.');
      }
      return data as unknown as GradeResult;
    }
    staticHostMode = true;
  }

  const sub = getSubBabById(subBabId);
  if (!sub) {
    throw new Error('Sub bab tidak ditemukan.');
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
  return {
    subBabId: sub.id,
    totalQuestions,
    correctCount,
    wrongCount: totalQuestions - correctCount,
    score,
    stars,
    details,
  };
}

export async function requestAIProctorAnalysis(telemetry: {
  answeredCount: number;
  totalQuestions: number;
  elapsedSec: number;
  avgSecPerQuestion: number;
  fastAnswersUnder3Sec: number;
  violationCount: number;
  focusLossCount: number;
  pasteAttempts: number;
  resizeCount: number;
  reshuffleCount: number;
  recentEvents: string[];
}): Promise<AIProctorAnalysis> {
  const res = await fetch('/api/proctor/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(telemetry),
  }).catch(() => null);
  const data = res ? await res.json().catch(() => ({})) : {};
  if (!res || !res.ok) {
    return {
      timestamp: new Date().toISOString(),
      riskLevel: telemetry.violationCount >= 2 ? 'tinggi' : telemetry.violationCount === 1 ? 'sedang' : 'rendah',
      riskScore: Math.min(100, telemetry.violationCount * 35 + telemetry.pasteAttempts * 20),
      summary: data.error || 'Layanan analisis Gemini AI tidak tersedia.',
      signals: [],
      recommendation: 'Periksa log pelanggaran secara manual atau pastikan GEMINI_API_KEY aktif.',
      source: 'error',
      errorMessage: data.error || 'Gagal menghubungi server AI.',
    };
  }
  return data as AIProctorAnalysis;
}

export interface AITutorData {
  sapaan: string;
  intiJawaban: string;
  trikHafal: string;
  contohSidoarjo: string;
  tipsUjian: string;
}

export async function askAITutor(params: {
  subBabJudul: string;
  mapelNama: string;
  babJudul: string;
  mode: 'trik' | 'contoh' | 'tanya' | 'ringkasan';
  pertanyaan?: string;
  ringkasanMateri?: string;
}): Promise<AITutorData> {
  const res = await fetch('/api/ai/ask-tutor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.data) {
    throw new Error(json.error || 'Gagal menghubungi Kak MauPintar AI.');
  }
  return json.data as AITutorData;
}

export interface AIExplainQuestionData {
  analisisKunci: string;
  analisisPengecoh: string;
  trikCepat: string;
  kataPenyemangat: string;
}

export async function explainQuestionWithAI(params: {
  subBabJudul: string;
  soal: string;
  pilihan: Record<string, string>;
  kunci: string;
  studentAnswer: string | null;
  pembahasanDasar?: string;
}): Promise<AIExplainQuestionData> {
  const res = await fetch('/api/ai/explain-question', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.data) {
    throw new Error(json.error || 'Gagal meminta bedah soal AI.');
  }
  return json.data as AIExplainQuestionData;
}

export interface AIChallengeQuestion {
  id: string;
  stimulus: string;
  pertanyaan: string;
  pilihan: Record<'A' | 'B' | 'C' | 'D', string>;
  kunci: 'A' | 'B' | 'C' | 'D';
  pembahasan: string;
  tingkatKesulitan: string;
}

export async function generateAIChallenge(params: {
  subBabJudul: string;
  mapelNama: string;
  ringkasanMateri: string;
}): Promise<AIChallengeQuestion[]> {
  const res = await fetch('/api/ai/generate-challenge', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.data?.soalList) {
    throw new Error(json.error || 'Gagal membuat soal tantangan AI.');
  }
  return json.data.soalList as AIChallengeQuestion[];
}
