import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BellOff,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Eye,
  Lock,
  Maximize2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import { LOGO_URL, STORAGE_KEYS } from '../config/appConfig';
import suaraData from '../data/suara.json';
import { signInTeacherWithGooglePopup } from '../lib/firebaseAuth';
import type {
  ActiveExamState,
  AIProctorAnalysis,
  AppSettings,
  ChoiceKey,
  ExamReportRecord,
  SoalPGPublic,
  SubBabData,
  ViolationEvent,
} from '../types/curriculum';
import {
  fetchPublicExamQuestions,
  requestAIProctorAnalysis,
  submitExamForGrading,
  verifyTeacherUnlock,
  verifyTeacherUnlockWithGoogle,
  type GradeResult,
} from '../utils/api';
import { playPixelSfx } from '../utils/sound';
import { AIExplainerModal } from './AIExplainerModal';
import { StimulusBox } from './StimulusBox';

const KEYS: ChoiceKey[] = ['A', 'B', 'C', 'D'];

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = Math.abs(seed) % 2147483647;
  if (s <= 0) s = 12345;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function buildShuffledOrders(questions: SoalPGPublic[], seed: number) {
  const questionOrder = seededShuffle(
    questions.map((q) => q.id),
    seed
  );
  const optionOrders: Record<string, ChoiceKey[]> = {};
  questions.forEach((q, idx) => {
    optionOrders[q.id] = seededShuffle(KEYS, seed + (idx + 1) * 97);
  });
  return { questionOrder, optionOrders };
}

function formatTimer(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface Props {
  subBab: SubBabData;
  settings: AppSettings;
  resumedSession: ActiveExamState | null;
  onSessionChange: (session: ActiveExamState | null) => void;
  onExamCompleted: (report: ExamReportRecord) => void;
  onExitToChapter: () => void;
  onSpeak: (text: string, emotion?: 'ceria' | 'tenang' | 'tegas') => void;
}

export function SecureExamView({
  subBab,
  settings,
  resumedSession,
  onSessionChange,
  onExamCompleted,
  onExitToChapter,
  onSpeak,
}: Props) {
  const [questions, setQuestions] = useState<SoalPGPublic[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [loadError, setLoadError] = useState('');

  // Pre-exam form
  const [studentName, setStudentName] = useState(
    resumedSession?.studentName || settings.studentNameDefault || ''
  );
  const [studentClass, setStudentClass] = useState(
    resumedSession?.studentClass || settings.studentClassDefault || 'VI-A'
  );
  const [agreedRules, setAgreedRules] = useState(false);

  // Active exam state (persisted to localStorage)
  const [exam, setExam] = useState<ActiveExamState | null>(resumedSession);
  const [remainingSec, setRemainingSec] = useState<number>(settings.examDurationMinutes * 60);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [privacyBlur, setPrivacyBlur] = useState(false);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [completedReport, setCompletedReport] = useState<ExamReportRecord | null>(null);
  const [selectedExplainingQ, setSelectedExplainingQ] = useState<GradeResult['details'][0] | null>(null);

  // Teacher unlock modal state inside locked overlay
  const [unlockPass, setUnlockPass] = useState('');
  const [unlockError, setUnlockError] = useState('');
  const [unlockVerified, setUnlockVerified] = useState(false);
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [googleUnlockLoading, setGoogleUnlockLoading] = useState(false);

  // AI proctoring state
  const [aiStatusText, setAiStatusText] = useState('Siap memantau');
  const [aiChecking, setAiChecking] = useState(false);

  const examRef = useRef<ActiveExamState | null>(exam);
  examRef.current = exam;
  const questionEnteredAtRef = useRef<number>(Date.now());
  const baselineSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 0,
    h: typeof window !== 'undefined' ? window.innerHeight : 0,
  });
  const resizeCountRef = useRef(0);
  const lastViolationTsRef = useRef(0);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const graceUntilRef = useRef<number>(0);

  // Load public questions (NO answer keys!) from server
  useEffect(() => {
    let active = true;
    setLoadingQuestions(true);
    setLoadError('');
    fetchPublicExamQuestions(subBab.id)
      .then((qs) => {
        if (!active) return;
        setQuestions(qs);
        setLoadingQuestions(false);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Gagal memuat soal ujian.');
        setLoadingQuestions(false);
      });
    return () => {
      active = false;
    };
  }, [subBab.id]);

  // Speak intro rules on pre-exam screen
  useEffect(() => {
    if (!exam && !gradeResult) {
      onSpeak(suaraData.layar.ujianPembuka, 'tegas');
    }
  }, [exam, gradeResult, onSpeak]);

  // Persist active exam to localStorage continuously
  const updateExam = useCallback(
    (updater: (prev: ActiveExamState) => ActiveExamState) => {
      setExam((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        examRef.current = next;
        try {
          localStorage.setItem(STORAGE_KEYS.activeExam, JSON.stringify(next));
        } catch {
          // ignore quota error
        }
        onSessionChange(next);
        return next;
      });
    },
    [onSessionChange]
  );

  // Acquire Wake Lock to prevent phone screen sleep during exam
  const requestWakeLock = useCallback(async () => {
    try {
      const nav = navigator as unknown as {
        wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      if (nav.wakeLock) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
      }
    } catch {
      // ignore unsupported browsers
    }
  }, []);

  const releaseWakeLock = useCallback(() => {
    wakeLockRef.current?.release().catch(() => {});
    wakeLockRef.current = null;
  }, []);

  const enterFullscreen = useCallback(async () => {
    graceUntilRef.current = Date.now() + 1400;
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
      setIsFullscreen(Boolean(document.fullscreenElement));
      baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
    } catch {
      // Some embedded preview iframes disallow fullscreen; handled gracefully
      setIsFullscreen(Boolean(document.fullscreenElement));
      baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
    }
  }, []);

  // Run server-side Gemini AI behavioral proctoring analysis
  const runAIAnalysis = useCallback(
    async (stateSnapshot: ActiveExamState, triggerLabel: string) => {
      if (!settings.aiProctoringEnabled) return;
      setAiChecking(true);
      setAiStatusText('Menganalisis pola aktivitas...');
      const answeredCount = Object.keys(stateSnapshot.answers).length;
      const elapsedSec = Math.max(1, Math.round((Date.now() - stateSnapshot.startedAt) / 1000));
      const timings = Object.values(stateSnapshot.questionTimingsSec);
      const avgSec =
        timings.length > 0 ? Math.round(timings.reduce((a, b) => a + b, 0) / timings.length) : 0;

      const result: AIProctorAnalysis = await requestAIProctorAnalysis({
        answeredCount,
        totalQuestions: stateSnapshot.questionOrder.length || 25,
        elapsedSec,
        avgSecPerQuestion: avgSec,
        fastAnswersUnder3Sec: stateSnapshot.suspiciousFastCount,
        violationCount: stateSnapshot.violations.length,
        focusLossCount: stateSnapshot.focusLossCount,
        pasteAttempts: stateSnapshot.pasteAttempts,
        resizeCount: resizeCountRef.current,
        reshuffleCount: stateSnapshot.reshuffleCount,
        recentEvents: [
          ...stateSnapshot.violations.slice(-6).map((v) => `${v.jenis}: ${v.deskripsi}`),
          `pemicu: ${triggerLabel}`,
        ],
      });

      setAiChecking(false);
      if (result.source === 'error') {
        setAiStatusText('AI offline (log lokal aktif)');
      } else {
        setAiStatusText(`Terpantau AI · Risiko ${result.riskLevel}`);
      }

      updateExam((prev) => {
        const nextAnalyses = [...prev.aiAnalyses.slice(-9), result];
        // Auto-lock on HIGH AI risk while running
        if (
          result.source === 'gemini' &&
          result.riskLevel === 'tinggi' &&
          result.riskScore >= 75 &&
          !prev.locked &&
          prev.status === 'running'
        ) {
          const newSeed = Date.now() + Math.floor(Math.random() * 10000);
          const shuffled = buildShuffledOrders(questions, newSeed);
          const ev: ViolationEvent = {
            id: `v-${Date.now()}`,
            timestamp: new Date().toISOString(),
            jenis: 'anomali-ai',
            deskripsi: `Deteksi AI risiko tinggi (${result.riskScore}/100): ${result.summary}`,
            tingkat: 'berat',
          };
          playPixelSfx('lock', settings.sfxEnabled);
          onSpeak(suaraData.peringatanPelanggaran, 'tegas');
          return {
            ...prev,
            aiAnalyses: nextAnalyses,
            violations: [...prev.violations, ev],
            locked: true,
            status: 'locked',
            lockReason: `Sistem AI mendeteksi aktivitas berisiko tinggi (${result.riskScore}/100). Soal telah diacak ulang secara otomatis.`,
            shuffleSeed: newSeed,
            reshuffleCount: prev.reshuffleCount + 1,
            questionOrder: shuffled.questionOrder,
            optionOrders: shuffled.optionOrders,
            currentIndex: 0,
          };
        }
        return { ...prev, aiAnalyses: nextAnalyses };
      });
    },
    [onSpeak, questions, settings.aiProctoringEnabled, settings.sfxEnabled, updateExam]
  );

  // Record a violation -> IMMEDIATELY reshuffle & lock if threshold reached
  const triggerViolation = useCallback(
    (
      jenis: ViolationEvent['jenis'],
      deskripsi: string,
      tingkat: 'sedang' | 'berat' = 'berat',
      bypassCooldown = false
    ) => {
      const cur = examRef.current;
      if (!cur || cur.status === 'submitted' || cur.status === 'terminated') return;
      if (cur.locked) return; // Already locked waiting for teacher
      const now = Date.now();
      if (!bypassCooldown && now < graceUntilRef.current) return;
      if (!bypassCooldown && now - lastViolationTsRef.current < 900) return;
      lastViolationTsRef.current = now;

      const event: ViolationEvent = {
        id: `v-${now}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toISOString(),
        jenis,
        deskripsi,
        tingkat,
      };

      let updatedSnapshot: ActiveExamState | null = null;
      updateExam((prev) => {
        const nextViolations = [...prev.violations, event];
        const isFocus =
          jenis === 'pindah-tab' || jenis === 'kehilangan-fokus' || jenis === 'keluar-fullscreen';
        const isPaste = jenis === 'salin-tempel';
        const shouldLock = nextViolations.length >= prev.maxViolationsBeforeLock || tingkat === 'berat';

        // Always reshuffle question & option orders on violation so next attempt / continuation is randomized
        const newSeed = now + nextViolations.length * 7919;
        const shuffled =
          questions.length > 0
            ? buildShuffledOrders(questions, newSeed)
            : { questionOrder: prev.questionOrder, optionOrders: prev.optionOrders };

        const nextState: ActiveExamState = {
          ...prev,
          violations: nextViolations,
          focusLossCount: prev.focusLossCount + (isFocus ? 1 : 0),
          pasteAttempts: prev.pasteAttempts + (isPaste ? 1 : 0),
          locked: shouldLock ? true : prev.locked,
          status: shouldLock ? 'locked' : prev.status,
          lockReason: shouldLock
            ? `Pelanggaran terdeteksi (${deskripsi}). Akses perangkat dikunci otomatis dan urutan soal telah diacak ulang!`
            : prev.lockReason,
          shuffleSeed: newSeed,
          reshuffleCount: prev.reshuffleCount + 1,
          questionOrder: shuffled.questionOrder,
          optionOrders: shuffled.optionOrders,
          currentIndex: 0,
        };
        updatedSnapshot = nextState;
        return nextState;
      });

      playPixelSfx('lock', settings.sfxEnabled);
      onSpeak(suaraData.peringatanPelanggaran, 'tegas');

      if (updatedSnapshot && settings.aiProctoringEnabled) {
        runAIAnalysis(updatedSnapshot, jenis);
      }
    },
    [onSpeak, questions, runAIAnalysis, settings.aiProctoringEnabled, settings.sfxEnabled, updateExam]
  );

  // If resumed after page refresh while exam was running, log refresh violation & auto-lock
  const handledResumeRef = useRef(false);
  useEffect(() => {
    if (resumedSession && !handledResumeRef.current && questions.length > 0) {
      handledResumeRef.current = true;
      if (resumedSession.status === 'running') {
        triggerViolation(
          'muat-ulang',
          'Halaman dimuat ulang atau ditutup sebelum ujian selesai.',
          'berat',
          true
        );
      }
    }
  }, [questions.length, resumedSession, triggerViolation]);

  // Countdown timer (never resets on refresh because anchored on startedAt)
  useEffect(() => {
    if (!exam || exam.status === 'submitted' || exam.status === 'terminated') return;
    const tick = () => {
      const elapsed = Math.floor((Date.now() - exam.startedAt) / 1000);
      const left = Math.max(0, exam.durationSec - elapsed);
      setRemainingSec(left);
      if (left <= 0 && !submitting && !gradeResult) {
        handleFinalizeExam('selesai');
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exam?.startedAt, exam?.durationSec, exam?.status]);

  // Strict browser lockdown event listeners
  useEffect(() => {
    if (!exam || exam.status === 'submitted' || exam.status === 'terminated') return;

    // Trap Back button with history stack
    window.history.pushState({ examLock: true }, '', window.location.href);
    const onPopState = () => {
      window.history.pushState({ examLock: true }, '', window.location.href);
      triggerViolation('tombol-kembali', 'Mencoba menekan tombol Kembali (Back) saat ujian.');
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = 'Ujian masih berlangsung dan akan terkunci jika keluar!';
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        setPrivacyBlur(true);
        triggerViolation('pindah-tab', 'Berpindah tab, meminimalkan browser, atau membuka aplikasi lain.');
      } else {
        setPrivacyBlur(false);
      }
    };

    const onBlur = () => {
      setPrivacyBlur(true);
      triggerViolation('kehilangan-fokus', 'Jendela ujian kehilangan fokus (notifikasi/aplikasi lain dibuka).');
    };

    const onFocus = () => {
      setPrivacyBlur(false);
    };

    const onFullscreenChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs && Date.now() > graceUntilRef.current) {
        triggerViolation('keluar-fullscreen', 'Keluar dari mode layar penuh (Fullscreen).');
      }
    };

    const onResize = () => {
      if (Date.now() < graceUntilRef.current) {
        baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
        return;
      }
      const bw = baselineSizeRef.current.w || window.innerWidth;
      const bh = baselineSizeRef.current.h || window.innerHeight;
      const wDiff = Math.abs(window.innerWidth - bw) / Math.max(1, bw);
      const hDiff = Math.abs(window.innerHeight - bh) / Math.max(1, bh);
      if (wDiff > 0.16 || hDiff > 0.22) {
        resizeCountRef.current += 1;
        triggerViolation(
          'split-screen',
          'Perubahan ukuran layar drastis (terindikasi split-screen atau floating window).'
        );
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      triggerViolation('klik-kanan', 'Mencoba membuka menu klik kanan / tekan lama.', 'sedang');
    };

    const onClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
      triggerViolation('salin-tempel', `Mencoba melakukan aksi ${e.type} pada halaman ujian.`);
    };

    const onDragStart = (e: DragEvent) => e.preventDefault();

    const onKeyDown = (e: KeyboardEvent) => {
      // Allow typing inside teacher unlock password input when locked
      if (examRef.current?.locked) return;

      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      if (e.key === 'PrintScreen') {
        e.preventDefault();
        setPrivacyBlur(true);
        setTimeout(() => setPrivacyBlur(false), 1800);
        triggerViolation('screenshot-diduga', 'Menekan tombol PrintScreen (tangkapan layar).');
        return;
      }
      if (e.key === 'F12' || e.key === 'F5' || e.key === 'F11') {
        e.preventDefault();
        triggerViolation('pintasan-terlarang', `Menekan tombol terlarang (${e.key}).`);
        return;
      }
      if (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c', 's'].includes(key)) {
        e.preventDefault();
        triggerViolation('pintasan-terlarang', `Mencoba membuka DevTools / screenshot (Ctrl+Shift+${key.toUpperCase()}).`);
        return;
      }
      if (ctrlOrMeta && ['c', 'v', 'x', 'a', 'p', 's', 'u', 'f', 'r', 'w', 't', 'n'].includes(key)) {
        e.preventDefault();
        triggerViolation(
          ['c', 'v', 'x'].includes(key) ? 'salin-tempel' : 'pintasan-terlarang',
          `Menekan pintasan terlarang (Ctrl/Cmd+${key.toUpperCase()}).`
        );
        return;
      }
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        triggerViolation('pindah-tab', 'Mencoba berpindah aplikasi (Alt+Tab).');
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('copy', onClipboard);
    document.addEventListener('cut', onClipboard);
    document.addEventListener('paste', onClipboard);
    document.addEventListener('dragstart', onDragStart);
    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('copy', onClipboard);
      document.removeEventListener('cut', onClipboard);
      document.removeEventListener('paste', onClipboard);
      document.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [exam, triggerViolation]);

  // Start exam
  const handleStartExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !agreedRules || questions.length === 0) return;
    playPixelSfx('click', settings.sfxEnabled);

    await enterFullscreen();
    await requestWakeLock();

    const prevCounter = Number(localStorage.getItem(STORAGE_KEYS.shuffleCounter) || '1');
    const nextSeed = Date.now() + prevCounter * 1009;
    localStorage.setItem(STORAGE_KEYS.shuffleCounter, String(prevCounter + 1));

    const { questionOrder, optionOrders } = buildShuffledOrders(questions, nextSeed);
    const newSession: ActiveExamState = {
      sessionId: `MP-${Date.now().toString(36).toUpperCase()}`,
      studentName: studentName.trim(),
      studentClass: studentClass.trim() || 'VI',
      mapelId: subBab.mapelId,
      mapelNama: subBab.mapelNama,
      babNo: subBab.babNo,
      babJudul: subBab.babJudul,
      subBabId: subBab.id,
      subBabJudul: subBab.subBabJudul,
      startedAt: Date.now(),
      durationSec: settings.examDurationMinutes * 60,
      shuffleSeed: nextSeed,
      questionOrder,
      optionOrders,
      answers: {},
      questionTimingsSec: {},
      currentIndex: 0,
      violations: [],
      locked: false,
      lockReason: '',
      reshuffleCount: 0,
      maxViolationsBeforeLock: settings.maxViolationsBeforeLock,
      aiAnalyses: [],
      suspiciousFastCount: 0,
      pasteAttempts: 0,
      focusLossCount: 0,
      status: 'running',
    };

    questionEnteredAtRef.current = Date.now();
    baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
    localStorage.setItem(STORAGE_KEYS.activeExam, JSON.stringify(newSession));
    setExam(newSession);
    examRef.current = newSession;
    onSessionChange(newSession);
    // Note: MauPintar must NOT read exam questions aloud (BAGIAN 16.4)
    onSpeak('Ujian aman dimulai! Kerjakan dengan teliti dan jujur ya. Semangat!', 'ceria');
  };

  // Select answer
  const handleSelectOption = (questionId: string, originalKey: ChoiceKey) => {
    if (!exam || exam.locked) return;
    playPixelSfx('click', settings.sfxEnabled);

    const spentSec = Math.max(1, Math.round((Date.now() - questionEnteredAtRef.current) / 1000));
    const isFirstTime = !exam.answers[questionId];
    const isTooFast = isFirstTime && spentSec < 3;

    let snapshotForAI: ActiveExamState | null = null;
    updateExam((prev) => {
      const nextAnswers = { ...prev.answers, [questionId]: originalKey };
      const nextTimings = {
        ...prev.questionTimingsSec,
        [questionId]: (prev.questionTimingsSec[questionId] || 0) + spentSec,
      };
      const nextFast = prev.suspiciousFastCount + (isTooFast ? 1 : 0);
      const nextState: ActiveExamState = {
        ...prev,
        answers: nextAnswers,
        questionTimingsSec: nextTimings,
        suspiciousFastCount: nextFast,
      };
      const totalAns = Object.keys(nextAnswers).length;
      if (isFirstTime && (totalAns % 5 === 0 || (isTooFast && nextFast >= 4))) {
        snapshotForAI = nextState;
      }
      return nextState;
    });
    questionEnteredAtRef.current = Date.now();

    if (snapshotForAI && settings.aiProctoringEnabled) {
      runAIAnalysis(snapshotForAI, 'cek-berkala');
    }
  };

  const goToIndex = (nextIdx: number) => {
    if (!exam || exam.locked) return;
    const clamped = Math.max(0, Math.min(exam.questionOrder.length - 1, nextIdx));
    questionEnteredAtRef.current = Date.now();
    updateExam((prev) => ({ ...prev, currentIndex: clamped }));
  };

  // Finalize & grade on server
  const handleFinalizeExam = async (
    finalStatus: 'selesai' | 'dihentikan-pelanggaran' | 'dihentikan-guru'
  ) => {
    const cur = examRef.current;
    if (!cur || submitting) return;
    setSubmitting(true);
    setShowConfirmFinish(false);

    try {
      const graded = await submitExamForGrading(cur.subBabId, cur.answers);
      const durationUsedSec = Math.max(1, Math.round((Date.now() - cur.startedAt) / 1000));
      const suspiciousNotes: string[] = [];
      if (cur.suspiciousFastCount >= 5) {
        suspiciousNotes.push(`${cur.suspiciousFastCount} soal dijawab sangat cepat (< 3 detik).`);
      }
      if (cur.pasteAttempts > 0) {
        suspiciousNotes.push(`${cur.pasteAttempts} percobaan salin/tempel terblokir.`);
      }
      if (cur.focusLossCount > 0) {
        suspiciousNotes.push(`${cur.focusLossCount} kali kehilangan fokus / keluar fullscreen.`);
      }
      if (cur.reshuffleCount > 0) {
        suspiciousNotes.push(`Soal diacak ulang ${cur.reshuffleCount} kali karena pelanggaran.`);
      }

      const lastAi = [...cur.aiAnalyses].reverse().find((a) => a.source === 'gemini');
      const report: ExamReportRecord = {
        sessionId: cur.sessionId,
        studentName: cur.studentName,
        studentClass: cur.studentClass,
        mapelId: cur.mapelId,
        mapelNama: cur.mapelNama,
        babNo: cur.babNo,
        subBabId: cur.subBabId,
        subBabJudul: cur.subBabJudul,
        startedAt: new Date(cur.startedAt).toISOString(),
        finishedAt: new Date().toISOString(),
        durationUsedSec,
        totalQuestions: graded.totalQuestions,
        correctCount: graded.correctCount,
        score: graded.score,
        stars: graded.stars,
        violationCount: cur.violations.length,
        reshuffleCount: cur.reshuffleCount,
        violations: cur.violations,
        status: finalStatus,
        suspiciousNotes,
        lastAiRisk: lastAi
          ? { riskLevel: lastAi.riskLevel, riskScore: lastAi.riskScore, summary: lastAi.summary }
          : undefined,
      };

      localStorage.removeItem(STORAGE_KEYS.activeExam);
      onSessionChange(null);
      setExam(null);
      setGradeResult(graded);
      setCompletedReport(report);
      onExamCompleted(report);
      releaseWakeLock();

      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }

      playPixelSfx(graded.score >= 70 ? 'star' : 'click', settings.sfxEnabled);
      if (graded.score >= 85) onSpeak(suaraData.hasil.sangatBaik, 'ceria');
      else if (graded.score >= 70) onSpeak(suaraData.hasil.baik, 'ceria');
      else if (graded.score >= 50) onSpeak(suaraData.hasil.cukup, 'tenang');
      else onSpeak(suaraData.hasil.perluBelajar, 'tenang');
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Gagal mengirim jawaban ujian.');
    } finally {
      setSubmitting(false);
    }
  };

  // Teacher unlock flow
  const handleVerifyTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unlockPass.trim()) return;
    setUnlockLoading(true);
    setUnlockError('');
    const res = await verifyTeacherUnlock(unlockPass.trim());
    setUnlockLoading(false);
    if (!res.ok) {
      setUnlockError(res.error || 'Sandi guru salah.');
      setUnlockPass('');
      return;
    }
    setUnlockVerified(true);
    setUnlockPass('');
  };

  const handleVerifyGoogleTeacher = async () => {
    setGoogleUnlockLoading(true);
    setUnlockError('');
    try {
      const signed = await signInTeacherWithGooglePopup();
      const res = await verifyTeacherUnlockWithGoogle(signed.idToken, signed.email);
      setGoogleUnlockLoading(false);
      if (!res.ok) {
        setUnlockError(res.error || 'Akun Google tidak memiliki izin membuka kunci.');
        return;
      }
      setUnlockVerified(true);
      setUnlockPass('');
    } catch {
      setGoogleUnlockLoading(false);
      setUnlockError('Login Google dibatalkan atau gagal. Gunakan kata sandi guru di atas.');
    }
  };

  const handleTeacherResumeReshuffled = async () => {
    await enterFullscreen();
    setUnlockVerified(false);
    questionEnteredAtRef.current = Date.now();
    updateExam((prev) => ({
      ...prev,
      locked: false,
      status: 'running',
      lockReason: '',
    }));
  };

  const handleTeacherResetFresh = async () => {
    await enterFullscreen();
    setUnlockVerified(false);
    const newSeed = Date.now() + Math.floor(Math.random() * 99999);
    const { questionOrder, optionOrders } = buildShuffledOrders(questions, newSeed);
    questionEnteredAtRef.current = Date.now();
    updateExam((prev) => ({
      ...prev,
      locked: false,
      status: 'running',
      lockReason: '',
      answers: {},
      questionTimingsSec: {},
      currentIndex: 0,
      shuffleSeed: newSeed,
      reshuffleCount: prev.reshuffleCount + 1,
      questionOrder,
      optionOrders,
    }));
  };

  const handleTeacherForceSubmit = () => {
    setUnlockVerified(false);
    handleFinalizeExam('dihentikan-pelanggaran');
  };

  const questionMap = useMemo(() => {
    const map = new Map<string, SoalPGPublic>();
    questions.forEach((q) => map.set(q.id, q));
    return map;
  }, [questions]);

  if (loadingQuestions) {
    return (
      <div className="panel-block bg-white dark:bg-slate-900 p-8 text-center">
        <p className="font-pixel text-sm">Memuat 25 soal ujian aman (termasuk HOTS &amp; bacaan)...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="panel-block bg-red-50 dark:bg-red-950/50 border-red-800 p-6 text-center space-y-3">
        <p className="text-red-800 dark:text-red-200 font-bold">{loadError}</p>
        <button
          type="button"
          onClick={onExitToChapter}
          className="btn-block bg-stone-200 dark:bg-slate-800 px-4 py-2 text-sm font-bold"
        >
          Kembali ke Materi
        </button>
      </div>
    );
  }

  // --- RESULT SCREEN ---
  if (gradeResult && completedReport) {
    return (
      <div className="space-y-6 pb-20">
        <div className="panel-block bg-white dark:bg-slate-900 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-stone-200 dark:border-slate-700 pb-6">
            <div>
              <p className="text-xs font-bold text-stone-500 dark:text-slate-400">
                {subBab.mapelNama} · Bab {subBab.babNo} · ID {completedReport.sessionId}
              </p>
              <h2 className="font-pixel text-xl sm:text-2xl mt-1">Hasil Ujian Selesai</h2>
              <p className="text-sm text-stone-700 dark:text-slate-300 mt-1">
                {completedReport.studentName} ({completedReport.studentClass}) · Waktu{' '}
                {formatTimer(completedReport.durationUsedSec)}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="font-pixel text-4xl text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {gradeResult.score}
                </div>
                <div className="text-xs font-bold text-stone-500 dark:text-slate-400">
                  Benar {gradeResult.correctCount}/{gradeResult.totalQuestions}
                </div>
              </div>
              <div className="flex items-center gap-1" aria-label={`${gradeResult.stars} dari 3 bintang`}>
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`w-8 h-8 ${
                      s <= gradeResult.stars
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-stone-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5 text-sm">
            <div className="border-2 border-stone-200 dark:border-slate-700 p-3">
              <div className="text-xs text-stone-500 dark:text-slate-400">Status Sesi</div>
              <div className="font-bold mt-0.5 capitalize">{completedReport.status.replace('-', ' ')}</div>
            </div>
            <div className="border-2 border-stone-200 dark:border-slate-700 p-3">
              <div className="text-xs text-stone-500 dark:text-slate-400">Pelanggaran</div>
              <div
                className={`font-bold font-mono-num mt-0.5 ${
                  completedReport.violationCount > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {completedReport.violationCount} kali
              </div>
            </div>
            <div className="border-2 border-stone-200 dark:border-slate-700 p-3">
              <div className="text-xs text-stone-500 dark:text-slate-400">Soal Diacak Ulang</div>
              <div className="font-bold font-mono-num mt-0.5">{completedReport.reshuffleCount} kali</div>
            </div>
            <div className="border-2 border-stone-200 dark:border-slate-700 p-3">
              <div className="text-xs text-stone-500 dark:text-slate-400">Analisis AI</div>
              <div className="font-bold mt-0.5 capitalize">
                {completedReport.lastAiRisk
                  ? `Risiko ${completedReport.lastAiRisk.riskLevel} (${completedReport.lastAiRisk.riskScore})`
                  : 'Normal / Lokal'}
              </div>
            </div>
          </div>

          {completedReport.suspiciousNotes.length > 0 && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-600 text-xs text-amber-950 dark:text-amber-200 mb-5">
              <p className="font-bold mb-1">Catatan Integritas untuk Guru:</p>
              <ul className="list-disc pl-5 space-y-0.5">
                {completedReport.suspiciousNotes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setGradeResult(null);
                setCompletedReport(null);
                setAgreedRules(false);
              }}
              className="btn-block bg-amber-500 text-stone-950 px-5 py-2.5 text-sm font-bold flex items-center gap-2 whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Ulangi &amp; Acak Soal Baru
            </button>
            <button
              type="button"
              onClick={onExitToChapter}
              className="btn-block bg-emerald-600 text-white px-5 py-2.5 text-sm font-bold whitespace-nowrap"
            >
              Kembali ke Halaman Bab
            </button>
          </div>
        </div>

        {/* Pembahasan (only shown AFTER submission!) */}
        <div className="panel-block bg-white dark:bg-slate-900 p-6 space-y-4">
          <h3 className="font-pixel text-base">Pembahasan {gradeResult.totalQuestions} Soal Pilihan Ganda</h3>
          <div className="divide-y divide-stone-200 dark:divide-slate-800">
            {gradeResult.details.map((d, idx) => (
              <div key={d.id} className="py-4 space-y-2">
                <div className="flex items-start gap-2.5">
                  {d.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <StimulusBox stimulus={d.stimulus} mode="screen" />
                    <p className="text-sm font-bold">
                      {idx + 1}.{' '}
                      {d.hots && (
                        <span className="inline-block mr-1.5 px-1.5 py-0.5 text-[10px] font-bold bg-purple-700 text-white align-middle">
                          HOTS
                        </span>
                      )}
                      {d.soal}
                    </p>
                    <p className="text-xs text-stone-600 dark:text-slate-400 mt-1">
                      Jawabanmu:{' '}
                      <strong className={d.isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
                        {d.studentAnswer ? `${d.studentAnswer}. ${d.pilihan[d.studentAnswer]}` : 'Tidak dijawab'}
                      </strong>
                      {!d.isCorrect && (
                        <>
                          {' '}· Kunci:{' '}
                          <strong className="text-emerald-700 dark:text-emerald-400">
                            {d.kunci}. {d.pilihan[d.kunci]}
                          </strong>
                        </>
                      )}
                    </p>
                    <p className="text-xs text-stone-700 dark:text-slate-300 bg-stone-100 dark:bg-slate-800 p-2.5 mt-2">
                      <strong>Pembahasan:</strong> {d.pembahasan}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedExplainingQ(d)}
                        className="btn-block bg-sky-100 hover:bg-sky-200 dark:bg-sky-950/70 text-sky-900 dark:text-sky-200 border-sky-400 px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                        Bedah Soal Cerdas AI MauPintar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedExplainingQ && (
          <AIExplainerModal
            isOpen={Boolean(selectedExplainingQ)}
            onClose={() => setSelectedExplainingQ(null)}
            subBabJudul={subBab.subBabJudul}
            soal={selectedExplainingQ.soal}
            pilihan={selectedExplainingQ.pilihan}
            kunci={selectedExplainingQ.kunci}
            studentAnswer={selectedExplainingQ.studentAnswer}
            pembahasanDasar={selectedExplainingQ.pembahasan}
            onSpeak={onSpeak}
          />
        )}
      </div>
    );
  }

  // --- PRE-EXAM INTRO SCREEN ---
  if (!exam) {
    return (
      <div className="panel-block bg-white dark:bg-slate-900 p-6 sm:p-8 max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-red-700 text-white border-2 border-stone-900 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-bold text-red-700 dark:text-red-400">
              Mode Ujian Aman &amp; Lockdown Ketat
            </p>
            <h2 className="font-pixel text-lg sm:text-xl leading-tight">{subBab.subBabJudul}</h2>
          </div>
        </div>

        <p className="text-sm text-stone-600 dark:text-slate-300 mb-5">
          {subBab.mapelNama} · Bab {subBab.babNo} · {questions.length || 25} Soal Pilihan Ganda (HOTS &amp; Bacaan) · Durasi{' '}
          {settings.examDurationMinutes} menit · Batas kunci otomatis:{' '}
          <strong>{settings.maxViolationsBeforeLock} pelanggaran</strong>
        </p>

        <div className="bg-amber-50 dark:bg-slate-800 border-2 border-stone-800 dark:border-slate-600 p-4 mb-6 space-y-2 text-sm">
          <h3 className="font-bold text-stone-900 dark:text-white">Aturan Lockdown &amp; Pengamanan Ujian:</h3>
          <ul className="list-disc pl-5 space-y-1 text-stone-800 dark:text-slate-200">
            <li>Layar wajib masuk <strong>Fullscreen (Layar Penuh)</strong> dan tidak boleh keluar sebelum selesai.</li>
            <li>Mode lockdown meredam notifikasi aplikasi, mengaktifkan Wake Lock, dan memblokir klik kanan, salin/tempel, tombol Kembali, serta pintasan keyboard.</li>
            <li>Berpindah tab, membuka aplikasi lain, split-screen, atau memuat ulang halaman langsung dihitung <strong>pelanggaran</strong>.</li>
            <li>
              <strong>Jika terjadi pelanggaran:</strong> layar langsung <strong>terkunci otomatis</strong> dan seluruh soal + pilihan jawaban <strong>diacak ulang</strong> untuk pengerjaan selanjutnya. Hanya <strong>sandi guru</strong> yang bisa membuka kunci.
            </li>
            <li>Sistem deteksi kecurangan berbasis AI memantau pola aktivitas layar (kecepatan jawab, fokus, resize) secara transparan dan real-time untuk laporan guru.</li>
            <li>Kunci jawaban tidak dimuat di browser selama ujian berlangsung (dinilai di server setelah dikumpulkan).</li>
          </ul>
          <button
            type="button"
            onClick={() => onSpeak(suaraData.ujianAturan, 'tegas')}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300 underline"
          >
            Dengarkan aturan dibacakan MauPintar
          </button>
        </div>

        <form onSubmit={handleStartExam} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="exam-student-name" className="block text-sm font-bold mb-1">
                Nama Lengkap Siswa
              </label>
              <input
                id="exam-student-name"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Contoh: Nadia Putri"
                className="w-full px-3.5 py-2.5 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label htmlFor="exam-student-class" className="block text-sm font-bold mb-1">
                Kelas
              </label>
              <input
                id="exam-student-class"
                type="text"
                required
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                placeholder="Contoh: VI-A"
                className="w-full px-3.5 py-2.5 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 p-3 border-2 border-stone-300 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={agreedRules}
              onChange={(e) => setAgreedRules(e.target.checked)}
              className="mt-1 w-4 h-4 accent-emerald-600"
            />
            <span className="text-sm text-stone-800 dark:text-slate-200">
              Saya berjanji mengerjakan ujian ini dengan <strong>jujur</strong>, tanpa membuka buku, aplikasi lain, atau bantuan AI, serta menyetujui pemantauan aktivitas layar selama ujian.
            </span>
          </label>

          <p className="text-xs text-stone-500 dark:text-slate-400">
            Catatan untuk guru/orang tua: Untuk mengunci tombol Home &amp; notifikasi sistem operasi HP/tablet, aktifkan juga <strong>Screen Pinning (Android)</strong> atau <strong>Guided Access (iPad/iPhone)</strong> sebelum memulai.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onExitToChapter}
              className="btn-block bg-stone-200 dark:bg-slate-700 text-stone-900 dark:text-white px-4 py-2.5 text-sm font-bold whitespace-nowrap"
            >
              Kembali ke Materi
            </button>
            <button
              type="submit"
              disabled={!studentName.trim() || !agreedRules}
              className="btn-block bg-emerald-600 text-white px-6 py-2.5 text-sm font-bold flex items-center gap-2 whitespace-nowrap disabled:opacity-50"
            >
              <Maximize2 className="w-4 h-4" />
              Saya Siap · Mulai Lockdown
            </button>
          </div>
        </form>
      </div>
    );
  }

  // --- ACTIVE LOCKDOWN EXAM SCREEN ---
  const currentQId = exam.questionOrder[exam.currentIndex];
  const currentQ = questionMap.get(currentQId);
  const optionOrder = exam.optionOrders[currentQId] || KEYS;
  const answeredCount = Object.keys(exam.answers).length;
  const watermarkText = `${exam.studentName} · ${exam.studentClass} · ${exam.sessionId}`;

  return (
    <div className="exam-lockdown-surface fixed inset-0 z-40 bg-stone-100 dark:bg-slate-950 text-stone-900 dark:text-slate-100 flex flex-col overflow-hidden">
      {/* Anti-screenshot subtle diagonal watermark */}
      <div className="exam-watermark-grid" aria-hidden="true">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="exam-watermark-item">
            {watermarkText}
          </div>
        ))}
      </div>

      {/* Privacy blackout if blur / screenshot attempted */}
      {privacyBlur && !exam.locked && (
        <div className="fixed inset-0 z-50 bg-slate-950 text-white flex items-center justify-center p-6 text-center">
          <div>
            <Eye className="w-12 h-12 mx-auto text-amber-400 mb-3" />
            <p className="font-pixel text-lg">Layar Disembunyikan</p>
            <p className="text-sm text-slate-300 mt-1">Kembali fokus ke halaman ujian.</p>
          </div>
        </div>
      )}

      {/* Top Lockdown Bar */}
      <header className="relative z-10 bg-stone-900 text-white border-b-3 border-black px-3 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src={LOGO_URL} alt="MauPintar" className="w-8 h-8 rounded-full bg-white object-contain shrink-0" />
          <div className="min-w-0">
            <div className="font-pixel text-xs sm:text-sm truncate">{exam.mapelNama} · Bab {exam.babNo}</div>
            <div className="text-[11px] text-stone-300 truncate">
              {exam.studentName} ({exam.studentClass}) · Terjawab {answeredCount}/{exam.questionOrder.length}
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-xs text-stone-300">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
            <BellOff className="w-3.5 h-3.5" />
            Lockdown Aktif
          </span>
          {settings.aiProctoringEnabled && (
            <span className="inline-flex items-center gap-1.5 text-sky-300 font-semibold">
              <Cpu className="w-3.5 h-3.5" />
              {aiChecking ? 'Cek AI...' : aiStatusText}
            </span>
          )}
          <span className={exam.violations.length > 0 ? 'text-red-400 font-bold' : 'text-stone-300'}>
            Pelanggaran: {exam.violations.length}/{exam.maxViolationsBeforeLock}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isFullscreen && (
            <button
              type="button"
              onClick={enterFullscreen}
              className="px-2.5 py-1.5 bg-amber-500 text-stone-950 text-xs font-bold border border-black whitespace-nowrap"
            >
              Layar Penuh
            </button>
          )}
          <div
            className={`px-3 py-1.5 border-2 border-black font-mono-num text-sm font-bold flex items-center gap-1.5 ${
              remainingSec <= 300 ? 'bg-red-600 text-white' : 'bg-stone-800 text-amber-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTimer(remainingSec)}
          </div>
        </div>
      </header>

      {/* Main Exam Area */}
      <main className="relative z-10 flex-1 overflow-y-auto px-3 sm:px-6 py-5">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-5">
          {/* Question Card */}
          {currentQ && (
            <div className="panel-block bg-white dark:bg-slate-900 p-5 sm:p-7 flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400 mb-3 pb-2 border-b border-stone-200 dark:border-slate-800">
                  <span className="font-pixel text-stone-900 dark:text-white">
                    Soal {exam.currentIndex + 1} / {exam.questionOrder.length}
                  </span>
                  <span className="flex items-center gap-2 flex-wrap justify-end">
                    {(currentQ.hots || currentQ.level === 'sulit') && (
                      <span className="px-1.5 py-0.5 bg-purple-700 text-white text-[10px] font-bold">
                        HOTS
                      </span>
                    )}
                    <span>
                      Tingkat: <strong className="capitalize">{currentQ.level}</strong>
                      {exam.reshuffleCount > 0 && ` · Diacak #${exam.reshuffleCount}`}
                    </span>
                  </span>
                </div>

                <StimulusBox stimulus={currentQ.stimulus} mode="screen" />

                <p className="text-base sm:text-lg font-bold leading-relaxed text-stone-900 dark:text-slate-100 mb-6">
                  {currentQ.soal}
                </p>

                <div className="space-y-3">
                  {optionOrder.map((origKey, displayIdx) => {
                    const displayLabel = KEYS[displayIdx];
                    const selected = exam.answers[currentQ.id] === origKey;
                    return (
                      <button
                        key={origKey}
                        type="button"
                        onClick={() => handleSelectOption(currentQ.id, origKey)}
                        className={`w-full text-left p-3.5 sm:p-4 border-2 flex items-start gap-3 transition-colors min-h-[52px] ${
                          selected
                            ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-stone-900 dark:text-white font-bold'
                            : 'border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/70 hover:border-stone-700 dark:hover:border-slate-400'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 shrink-0 flex items-center justify-center border-2 font-mono-num text-xs font-bold ${
                            selected
                              ? 'bg-emerald-600 text-white border-emerald-900'
                              : 'bg-white dark:bg-slate-900 border-stone-500'
                          }`}
                        >
                          {displayLabel}
                        </span>
                        <span className="text-sm sm:text-base leading-snug pt-0.5">
                          {currentQ.pilihan[origKey]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-6 mt-6 border-t border-stone-200 dark:border-slate-800">
                <button
                  type="button"
                  disabled={exam.currentIndex === 0}
                  onClick={() => goToIndex(exam.currentIndex - 1)}
                  className="btn-block bg-stone-200 dark:bg-slate-700 text-stone-900 dark:text-white px-4 py-2.5 text-sm font-bold flex items-center gap-1.5 disabled:opacity-40 whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Sebelumnya
                </button>

                {exam.currentIndex < exam.questionOrder.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToIndex(exam.currentIndex + 1)}
                    className="btn-block bg-sky-600 text-white px-5 py-2.5 text-sm font-bold flex items-center gap-1.5 whitespace-nowrap"
                  >
                    Berikutnya
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowConfirmFinish(true)}
                    className="btn-block bg-emerald-600 text-white px-5 py-2.5 text-sm font-bold whitespace-nowrap"
                  >
                    Selesai &amp; Kumpulkan
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Question Navigator Grid */}
          <aside className="panel-block bg-white dark:bg-slate-900 p-4 h-fit space-y-4">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Nomor Soal</span>
              <span className="font-mono-num">{answeredCount}/{exam.questionOrder.length}</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {exam.questionOrder.map((qId, idx) => {
                const isDone = Boolean(exam.answers[qId]);
                const isCur = idx === exam.currentIndex;
                return (
                  <button
                    key={qId}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`h-9 border-2 font-mono-num text-xs font-bold transition-colors ${
                      isCur
                        ? 'border-stone-900 dark:border-white bg-amber-400 text-stone-950'
                        : isDone
                        ? 'border-emerald-800 bg-emerald-600 text-white'
                        : 'border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-800'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmFinish(true)}
              className="w-full btn-block bg-emerald-600 text-white py-2.5 text-xs font-bold whitespace-nowrap"
            >
              Selesai Ujian
            </button>

            <div className="text-[11px] text-stone-500 dark:text-slate-400 space-y-1 pt-2 border-t border-stone-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Tidak ada tombol keluar sebelum selesai</span>
              </div>
              <p>Keluar layar / pindah tab akan mengunci akses dan mengacak ulang soal.</p>
            </div>
          </aside>
        </div>
      </main>

      {/* Confirm Submit Modal */}
      {showConfirmFinish && !exam.locked && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="panel-block bg-white dark:bg-slate-900 max-w-md w-full p-6 space-y-4">
            <h3 className="font-pixel text-base">Kumpulkan Jawaban?</h3>
            <p className="text-sm text-stone-700 dark:text-slate-300">
              Kamu sudah menjawab <strong>{answeredCount} dari {exam.questionOrder.length} soal</strong>.
              {answeredCount < exam.questionOrder.length && (
                <span className="block text-red-600 dark:text-red-400 font-semibold mt-1">
                  Masih ada {exam.questionOrder.length - answeredCount} soal yang belum diisi!
                </span>
              )}
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmFinish(false)}
                className="btn-block bg-stone-200 dark:bg-slate-700 px-4 py-2 text-sm font-bold"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleFinalizeExam('selesai')}
                className="btn-block bg-emerald-600 text-white px-5 py-2 text-sm font-bold"
              >
                {submitting ? 'Menilai...' : 'Ya, Kumpulkan'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HARD AUTO-LOCK OVERLAY (Only Teacher Passcode can unlock!) */}
      {exam.locked && (
        <div className="fixed inset-0 z-50 bg-red-950/95 text-white flex items-center justify-center p-4 overflow-y-auto">
          <div className="panel-block bg-stone-900 border-red-500 max-w-lg w-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-600 border-2 border-white flex items-center justify-center shrink-0">
                <Lock className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-bold text-red-300">Akses Perangkat Dikunci Otomatis</p>
                <h2 className="font-pixel text-lg leading-tight">Pelanggaran Terdeteksi!</h2>
              </div>
            </div>

            <div className="bg-red-900/50 border border-red-500 p-3.5 text-sm text-red-100 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {exam.lockReason}
              </p>
              <p className="text-xs text-red-200">
                Total pelanggaran: <strong>{exam.violations.length}</strong> · Soal telah diacak ulang{' '}
                <strong>{exam.reshuffleCount} kali</strong>. Memuat ulang halaman tidak dapat membuka kunci ini.
              </p>
            </div>

            {!unlockVerified ? (
              <form onSubmit={handleVerifyTeacher} className="space-y-3">
                <p className="text-xs text-stone-300">
                  Siswa silakan melapor kepada guru pengawas. Masukkan kata sandi guru atau login akun Google guru untuk membuka kunci:
                </p>
                <input
                  type="password"
                  value={unlockPass}
                  onChange={(e) => setUnlockPass(e.target.value)}
                  placeholder="Kata sandi guru"
                  autoComplete="off"
                  className="w-full px-3.5 py-2.5 bg-stone-950 border-2 border-stone-600 text-white font-mono-num text-sm focus:outline-none focus:border-amber-400"
                />
                {unlockError && <p className="text-xs text-red-300 font-semibold">{unlockError}</p>}
                <button
                  type="submit"
                  disabled={unlockLoading || googleUnlockLoading}
                  className="w-full btn-block bg-amber-500 text-stone-950 py-2.5 text-sm font-bold disabled:opacity-60"
                >
                  {unlockLoading ? 'Memverifikasi...' : 'Verifikasi Sandi Guru'}
                </button>
                <button
                  type="button"
                  onClick={handleVerifyGoogleTeacher}
                  disabled={unlockLoading || googleUnlockLoading}
                  className="w-full btn-block bg-white text-stone-900 py-2 text-xs font-bold disabled:opacity-60"
                >
                  {googleUnlockLoading ? 'Menghubungkan Akun Google...' : 'Atau Buka Kunci dengan Akun Google Guru'}
                </button>
              </form>
            ) : (
              <div className="space-y-3 border-t border-stone-700 pt-4">
                <p className="text-xs font-bold text-emerald-300">
                  Sandi guru terverifikasi. Pilih tindakan untuk {exam.studentName}:
                </p>
                <div className="max-h-28 overflow-y-auto bg-stone-950 p-2.5 text-[11px] font-mono-num text-stone-300 space-y-1">
                  {exam.violations.map((v, i) => (
                    <div key={v.id}>
                      {i + 1}. [{new Date(v.timestamp).toLocaleTimeString('id-ID')}] {v.jenis} — {v.deskripsi}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleTeacherResumeReshuffled}
                  className="w-full btn-block bg-emerald-600 text-white py-2.5 text-sm font-bold flex items-center justify-center gap-2"
                >
                  <Shuffle className="w-4 h-4" />
                  Lanjutkan Ujian (Soal Sudah Diacak Ulang)
                </button>
                <button
                  type="button"
                  onClick={handleTeacherResetFresh}
                  className="w-full btn-block bg-amber-500 text-stone-950 py-2.5 text-sm font-bold flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Jawaban &amp; Acak Soal dari Awal
                </button>
                <button
                  type="button"
                  onClick={handleTeacherForceSubmit}
                  className="w-full btn-block bg-red-600 text-white py-2.5 text-sm font-bold"
                >
                  Hentikan &amp; Kumpulkan Paksa
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
