import type { AIProctorAnalysis, ChoiceKey, SoalPGPublic, SoalStimulus } from '../types/curriculum';

// Keep teacher Bearer token strictly in JS memory (never localStorage/sessionStorage)
let inMemoryTeacherToken: string | null = null;

export function getTeacherToken(): string | null {
  return inMemoryTeacherToken;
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
  const res = await fetch('/api/teacher/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.token) {
    return { ok: false, error: data.error || 'Sandi guru tidak sesuai.' };
  }
  inMemoryTeacherToken = data.token;
  return { ok: true };
}

export async function logoutTeacher(): Promise<void> {
  if (inMemoryTeacherToken) {
    await fetch('/api/teacher/logout', {
      method: 'POST',
      headers: authHeaders(),
    }).catch(() => {});
  }
  inMemoryTeacherToken = null;
}

export async function verifyTeacherUnlock(passcode: string): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch('/api/teacher/verify-unlock', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    return { ok: false, error: data.error || 'Sandi guru tidak sesuai.' };
  }
  return { ok: true };
}

export async function changeTeacherPassword(
  currentPasscode: string,
  newPasscode: string
): Promise<{ ok: boolean; message?: string; error?: string }> {
  const res = await fetch('/api/teacher/change-password', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ currentPasscode, newPasscode }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { ok: false, error: data.error || 'Gagal mengubah sandi guru.' };
  }
  return { ok: true, message: data.message };
}

export async function fetchTeacherKeys(subBabId: string): Promise<{
  pilganKeys: { id: string; kunci: ChoiceKey; pembahasan: string }[];
  uraianKeys: { id: string; skor: number; kunci: string; pedoman: string }[];
}> {
  const res = await fetch(`/api/teacher/keys/${encodeURIComponent(subBabId)}`, {
    headers: authHeaders(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Gagal memuat kunci jawaban guru.');
  }
  return data;
}

export async function fetchPublicExamQuestions(subBabId: string): Promise<SoalPGPublic[]> {
  const res = await fetch(`/api/exam/questions/${encodeURIComponent(subBabId)}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Gagal memuat soal ujian.');
  }
  return data.questions;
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
  }[];
}

export async function submitExamForGrading(
  subBabId: string,
  answers: Record<string, ChoiceKey>
): Promise<GradeResult> {
  const res = await fetch('/api/exam/grade', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subBabId, answers }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Gagal menilai jawaban ujian.');
  }
  return data;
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
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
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
