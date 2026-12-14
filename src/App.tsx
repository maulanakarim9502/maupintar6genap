import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  Info,
  Lock,
  Moon,
  Printer,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Volume2,
} from 'lucide-react';
import {
  ACUAN_CP,
  DEFAULT_SETTINGS,
  LOGO_URL,
  NAMA_APLIKASI,
  NAMA_LEMBAGA,
  NAMA_PEMANDU,
  STORAGE_KEYS,
  SUBJUDUL_APLIKASI,
  WILAYAH_KONTEKS,
} from './config/appConfig';
import {
  ALL_MAPEL,
  getAllSubBab,
  getBabById,
  getCurriculumStats,
  getMapelById,
  getSubBabById,
  searchCurriculum,
} from './data';
import suaraData from './data/suara.json';
import type {
  ActiveExamState,
  AppSettings,
  ExamReportRecord,
  MapelKategori,
  ProgressRecord,
} from './types/curriculum';
import { getTeacherToken } from './utils/api';
import {
  pauseMauPintarVoice,
  playPixelSfx,
  resumeMauPintarVoice,
  speakMauPintar,
  stopMauPintarVoice,
} from './utils/sound';
import { ChapterView } from './components/ChapterView';
import { PrintCenterView } from './components/PrintCenterView';
import { TeacherAuthModal } from './components/TeacherAuthModal';
import { TeacherPanelView } from './components/TeacherPanelView';
import { VoiceGuideBar } from './components/VoiceGuideBar';

type Screen = 'home' | 'mapel' | 'bab' | 'chapter' | 'progres' | 'settings' | 'tentang' | 'cetak' | 'guru';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedMapelId, setSelectedMapelId] = useState<string>(ALL_MAPEL[0].id);
  const [selectedBabId, setSelectedBabId] = useState<string>(ALL_MAPEL[0].bab[0].id);
  const [selectedSubBabId, setSelectedSubBabId] = useState<string | undefined>(undefined);
  const [printInitialSubId, setPrintInitialSubId] = useState<string | undefined>(undefined);

  const [settings, setSettings] = useState<AppSettings>(() => ({
    ...DEFAULT_SETTINGS,
    ...loadJson<Partial<AppSettings>>(STORAGE_KEYS.settings, {}),
  }));
  const [progress, setProgress] = useState<Record<string, ProgressRecord>>(() =>
    loadJson<Record<string, ProgressRecord>>(STORAGE_KEYS.progress, {})
  );
  const [reports, setReports] = useState<ExamReportRecord[]>(() =>
    loadJson<ExamReportRecord[]>(STORAGE_KEYS.examReports, [])
  );
  const [activeExam, setActiveExam] = useState<ActiveExamState | null>(() => {
    const saved = loadJson<ActiveExamState | null>(STORAGE_KEYS.activeExam, null);
    if (saved && (saved.status === 'running' || saved.status === 'locked')) {
      return saved;
    }
    return null;
  });

  // Category filter on Mapel screen & Search query
  const [selectedKategori, setSelectedKategori] = useState<'semua' | MapelKategori>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const searchHits = useMemo(() => searchCurriculum(searchQuery), [searchQuery]);
  const filteredMapel = useMemo(
    () =>
      selectedKategori === 'semua'
        ? ALL_MAPEL
        : ALL_MAPEL.filter((m) => (m.kategori || 'umum') === selectedKategori),
    [selectedKategori]
  );

  // Teacher auth state (token strictly in JS memory via api.ts)
  const [isTeacherAuth, setIsTeacherAuth] = useState<boolean>(() => Boolean(getTeacherToken()));
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    title?: string;
    after?: () => void;
  }>({ open: false });

  // Voice Guide state
  const [voiceText, setVoiceText] = useState('');
  const [voiceVisible, setVoiceVisible] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  // Strict lock on Print Mode outside authenticated teacher print screen
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if (activeExam) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        if (!(screen === 'cetak' && isTeacherAuth)) {
          e.preventDefault();
          requestTeacherAuth(() => {
            setPrintInitialSubId(undefined);
            setScreen('cetak');
          }, 'Pusat Cetak A4 Terkunci Sandi Guru');
        }
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [activeExam, isTeacherAuth, screen]);

  // If there is an unfinished/locked exam saved in localStorage, force student back immediately!
  useEffect(() => {
    if (activeExam) {
      const sub = getSubBabById(activeExam.subBabId);
      const mapel = sub ? getMapelById(sub.mapelId) : undefined;
      const bab = mapel?.bab.find((b) => b.subBab.some((s) => s.id === activeExam.subBabId));
      if (sub && mapel && bab) {
        setEntered(true);
        setSelectedMapelId(mapel.id);
        setSelectedBabId(bab.id);
        setSelectedSubBabId(sub.id);
        setScreen('chapter');
      }
    }
  }, [activeExam]);

  const handleSpeak = useCallback(
    (text: string, emotion: 'ceria' | 'tenang' | 'tegas' = 'ceria') => {
      setVoiceText(text);
      setVoiceVisible(true);
      setIsPaused(false);
      if (!settings.voiceEnabled) {
        setIsSpeaking(false);
        return;
      }
      speakMauPintar(
        text,
        { enabled: settings.voiceEnabled, rate: settings.voiceRate, emotion },
        {
          onStart: () => setIsSpeaking(true),
          onEnd: () => {
            setIsSpeaking(false);
            setIsPaused(false);
          },
        }
      );
    },
    [settings.voiceEnabled, settings.voiceRate]
  );

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const navigate = (next: Screen, voiceHint?: string) => {
    // Block navigating away if an exam is active/locked!
    if (activeExam) return;
    playPixelSfx('click', settings.sfxEnabled);
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (voiceHint) handleSpeak(voiceHint, 'ceria');
  };

  const requestTeacherAuth = (afterAction: () => void, title?: string) => {
    if (isTeacherAuth && getTeacherToken()) {
      afterAction();
      return;
    }
    setAuthModal({ open: true, title, after: afterAction });
  };

  const handleMarkRead = (subBabId: string) => {
    playPixelSfx('success', settings.sfxEnabled);
    setProgress((prev) => {
      const cur = prev[subBabId] || {
        subBabId,
        bestScore: 0,
        stars: 0,
        attempts: 0,
        materiDibaca: false,
        lastAttemptAt: new Date().toISOString(),
      };
      const next = {
        ...prev,
        [subBabId]: { ...cur, materiDibaca: true, lastAttemptAt: new Date().toISOString() },
      };
      localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(next));
      return next;
    });
  };

  const handleExamCompleted = (report: ExamReportRecord) => {
    setReports((prev) => {
      const next = [report, ...prev].slice(0, 200);
      localStorage.setItem(STORAGE_KEYS.examReports, JSON.stringify(next));
      return next;
    });
    setProgress((prev) => {
      const cur = prev[report.subBabId] || {
        subBabId: report.subBabId,
        bestScore: 0,
        stars: 0,
        attempts: 0,
        materiDibaca: true,
        lastAttemptAt: report.finishedAt,
      };
      const next = {
        ...prev,
        [report.subBabId]: {
          ...cur,
          bestScore: Math.max(cur.bestScore, report.score),
          stars: Math.max(cur.stars, report.stars),
          attempts: cur.attempts + 1,
          lastAttemptAt: report.finishedAt,
        },
      };
      localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(next));
      return next;
    });
  };

  const stats = useMemo(() => getCurriculumStats(), []);
  const allSubBabs = useMemo(() => getAllSubBab(), []);
  const totalStarsEarned = useMemo(
    () => Object.values(progress).reduce((acc, p) => acc + p.stars, 0),
    [progress]
  );
  const totalReadCount = useMemo(
    () => Object.values(progress).filter((p) => p.materiDibaca).length,
    [progress]
  );
  const totalXP = totalStarsEarned * 100 + totalReadCount * 40;

  const currentMapel = getMapelById(selectedMapelId) || ALL_MAPEL[0];
  const currentBab = getBabById(currentMapel.id, selectedBabId) || currentMapel.bab[0];

  // --- WELCOME SPLASH SCREEN (Unlocks browser audio on first tap per BAGIAN 16.1) ---
  if (!entered) {
    return (
      <div className="min-h-screen bg-voxel-sky flex flex-col justify-between overflow-hidden relative">
        {/* Decorative CSS Pixel Clouds */}
        <div className="pointer-events-none absolute top-10 left-8 w-28 h-10 bg-white/85 dark:bg-slate-700/40 border-b-4 border-sky-200 dark:border-slate-800 voxel-cloud" />
        <div className="pointer-events-none absolute top-20 right-12 w-36 h-12 bg-white/80 dark:bg-slate-700/40 border-b-4 border-sky-200 dark:border-slate-800 voxel-cloud" />

        <div className="flex-1 flex items-center justify-center p-5 relative z-10">
          <div className="panel-block bg-white/95 dark:bg-slate-900/95 max-w-xl w-full p-7 sm:p-10 text-center space-y-5">
            <img
              src={LOGO_URL}
              alt={NAMA_LEMBAGA}
              className="w-28 h-28 sm:w-32 sm:h-32 mx-auto object-contain"
            />
            <div className="space-y-2">
              <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
                {NAMA_LEMBAGA} · {WILAYAH_KONTEKS}
              </p>
              <h1 className="font-pixel text-2xl sm:text-4xl text-stone-900 dark:text-white leading-tight [text-wrap:balance]">
                {NAMA_APLIKASI}
              </h1>
              <p className="text-sm text-stone-600 dark:text-slate-300">
                {SUBJUDUL_APLIKASI}
              </p>
            </div>

            <div className="text-xs text-stone-600 dark:text-slate-400 border-y border-stone-200 dark:border-slate-800 py-3">
              {stats.totalMapel} Mata Pelajaran · {stats.totalBab} Bab Genap · {stats.totalPG} Soal PG ·{' '}
              {stats.totalUraian} Soal Uraian · Mode Ujian Lockdown + AI
            </div>

            <button
              type="button"
              onClick={() => {
                playPixelSfx('star', settings.sfxEnabled);
                setEntered(true);
                handleSpeak(suaraData.sambutan.join(' '), 'ceria');
              }}
              className="w-full btn-block bg-emerald-600 text-white py-4 px-6 font-pixel text-sm sm:text-base flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              Ketuk untuk Mulai Petualangan!
            </button>

            <p className="text-[11px] text-stone-500 dark:text-slate-400">
              Pemandu suara <strong>{NAMA_PEMANDU}</strong> akan aktif otomatis setelah ketukan pertama (aturan audio browser).
            </p>
          </div>
        </div>

        {/* Bottom Grass & Dirt Voxel Ground */}
        <div>
          <div className="voxel-grass-strip" />
          <div className="voxel-dirt-strip h-10" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-voxel-sky flex flex-col">
      {/* Clean 3-Zone Top Bar Contract (hidden on print & active exam) */}
      {!activeExam && (
        <header className="no-print sticky top-0 z-20 bg-stone-900 text-white border-b-4 border-lime-600">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-6">
            {/* Zone 1: Brand wordmark */}
            <button
              type="button"
              onClick={() => navigate('home', suaraData.layar.home)}
              className="font-pixel text-sm sm:text-base text-white whitespace-nowrap shrink-0 flex items-center gap-2.5 cursor-pointer"
            >
              <img src={LOGO_URL} alt="" className="w-8 h-8 rounded-full bg-white object-contain shrink-0" />
              <span>{NAMA_APLIKASI}</span>
            </button>

            {/* Zone 2: 4–5 concise single-line nav links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-stone-200">
              <button
                type="button"
                onClick={() => navigate('mapel', suaraData.layar.mapel)}
                className={`hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  screen === 'mapel' || screen === 'bab' || screen === 'chapter' ? 'text-amber-300 underline underline-offset-4' : ''
                }`}
              >
                Pelajaran
              </button>
              <button
                type="button"
                onClick={() => navigate('progres', suaraData.layar.progres)}
                className={`hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  screen === 'progres' ? 'text-amber-300 underline underline-offset-4' : ''
                }`}
              >
                Dunia Saya
              </button>
              <button
                type="button"
                onClick={() =>
                  requestTeacherAuth(
                    () => {
                      setPrintInitialSubId(undefined);
                      navigate('cetak', suaraData.layar.cetak);
                    },
                    'Akses Pusat Cetak A4 (Khusus Guru)'
                  )
                }
                className={`hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  screen === 'cetak' ? 'text-amber-300 underline underline-offset-4' : ''
                }`}
              >
                Cetak
              </button>
              <button
                type="button"
                onClick={() => navigate('settings')}
                className={`hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  screen === 'settings' ? 'text-amber-300 underline underline-offset-4' : ''
                }`}
              >
                Pengaturan
              </button>
              <button
                type="button"
                onClick={() => navigate('tentang', suaraData.layar.tentang)}
                className={`hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  screen === 'tentang' ? 'text-amber-300 underline underline-offset-4' : ''
                }`}
              >
                Tentang
              </button>
            </nav>

            {/* Zone 3: Single primary action (Mode Guru protected by passcode) */}
            <button
              type="button"
              onClick={() =>
                requestTeacherAuth(
                  () => navigate('guru'),
                  'Masuk Panel Guru'
                )
              }
              className="btn-block bg-amber-400 text-stone-950 px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              {isTeacherAuth ? 'Panel Guru' : 'Mode Guru'}
            </button>
          </div>
        </header>
      )}

      {/* Print Guard Banner (only visible if someone tries browser print outside authenticated Cetak Guru) */}
      {!(screen === 'cetak' && isTeacherAuth) && (
        <div className="print-guard-only p-8 text-center border-2 border-black m-8">
          <h1 className="text-lg font-bold">Mode Cetak A4 Terkunci Sandi Guru</h1>
          <p className="mt-2 text-sm">
            Silakan masuk melalui menu Cetak atau Mode Guru menggunakan kata sandi guru untuk mencetak modul, soal, maupun kunci jawaban.
          </p>
        </div>
      )}

      {/* Main Content Container */}
      <main className={`flex-1 max-w-6xl w-full mx-auto px-4 py-6 ${screen === 'cetak' && isTeacherAuth ? '' : 'no-print'}`}>
        {/* HOME SCREEN */}
        {screen === 'home' && (
          <div className="space-y-8 pb-20">
            <section className="panel-block bg-white/95 dark:bg-slate-900/95 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
              <div className="space-y-4">
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {NAMA_LEMBAGA} · {WILAYAH_KONTEKS}
                </p>
                <h1 className="font-pixel text-2xl sm:text-4xl leading-tight text-stone-900 dark:text-white [text-wrap:balance]">
                  Belajar, Hafalkan, Tulis Ulang, dan Jujur Berujian!
                </h1>
                <p className="text-sm sm:text-base text-stone-700 dark:text-slate-300 leading-relaxed max-w-xl">
                  Seluruh <strong>{stats.totalMapel} mata pelajaran</strong> untuk SD/MI Negeri, Swasta, Sekolah Keagamaan, &amp; Madrasah (<strong>{stats.totalBab} bab</strong> Kelas 6 Semester Genap) lengkap dengan bacaan SIBER, kotak Hafalkan, 10 soal uraian, dan 25 soal pilihan ganda (termasuk HOTS &amp; bacaan panjang) ber-lockdown ketat.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('mapel', suaraData.layar.mapel)}
                    className="btn-block bg-emerald-600 text-white px-6 py-3 font-pixel text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap"
                  >
                    <Compass className="w-4 h-4" />
                    Mulai Belajar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeak(suaraData.caraBelajar.join(' '), 'ceria')}
                    className="btn-block bg-amber-400 text-stone-950 px-5 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap"
                  >
                    <Volume2 className="w-4 h-4" />
                    Cara Belajar ({NAMA_PEMANDU})
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center gap-4 border-2 border-stone-200 dark:border-slate-700 bg-sky-50/70 dark:bg-slate-800/60 p-6">
                <img src={LOGO_URL} alt={NAMA_LEMBAGA} className="w-36 h-36 object-contain" />
                <div className="w-full space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Level Petualang</span>
                    <span className="font-mono-num">{totalXP} XP</span>
                  </div>
                  <div className="xp-track h-4 w-full">
                    <div
                      className="xp-fill h-full"
                      style={{
                        width: `${Math.min(100, Math.round((totalStarsEarned / Math.max(1, stats.totalSubBab * 3)) * 100))}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-stone-600 dark:text-slate-400 text-center">
                    {totalStarsEarned} / {stats.totalSubBab * 3} Bintang · {totalReadCount} / {stats.totalSubBab} Materi Dibaca
                  </p>
                </div>
              </div>
            </section>

            {/* Quick Block Menu (mobile friendly + game style) */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => navigate('mapel', suaraData.layar.mapel)}
                className="btn-block bg-emerald-700 text-white p-5 text-left space-y-1.5 cursor-pointer"
              >
                <BookOpen className="w-6 h-6" />
                <div className="font-pixel text-sm">Pilih Dunia ({stats.totalMapel} Mapel)</div>
                <p className="text-xs text-emerald-100">{stats.totalBab} bab · {stats.totalPG} PG · {stats.totalUraian} uraian</p>
              </button>

              <button
                type="button"
                onClick={() => navigate('progres', suaraData.layar.progres)}
                className="btn-block bg-sky-700 text-white p-5 text-left space-y-1.5 cursor-pointer"
              >
                <Trophy className="w-6 h-6" />
                <div className="font-pixel text-sm">Dunia Saya (Progres)</div>
                <p className="text-xs text-sky-100">{totalStarsEarned} bintang emas terkumpul</p>
              </button>

              <button
                type="button"
                onClick={() =>
                  requestTeacherAuth(
                    () => {
                      setPrintInitialSubId(undefined);
                      navigate('cetak', suaraData.layar.cetak);
                    },
                    'Akses Pusat Cetak A4 (Khusus Guru)'
                  )
                }
                className="btn-block bg-stone-700 text-white p-5 text-left space-y-1.5 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Printer className="w-6 h-6" />
                  <Lock className="w-4 h-4 text-amber-300" />
                </div>
                <div className="font-pixel text-sm">Pusat Cetak A4</div>
                <p className="text-xs text-stone-200">Terkunci sandi guru · TNR 11 pt</p>
              </button>

              <button
                type="button"
                onClick={() => navigate('tentang', suaraData.layar.tentang)}
                className="btn-block bg-amber-600 text-white p-5 text-left space-y-1.5 cursor-pointer"
              >
                <Info className="w-6 h-6" />
                <div className="font-pixel text-sm">Tentang &amp; Sumber</div>
                <p className="text-xs text-amber-100">Buku SIBI, gambar AI, batas ujian</p>
              </button>
            </section>

            {/* Search Materi & Kosakata */}
            <section className="panel-block bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-stone-500" />
                <h2 className="font-pixel text-sm sm:text-base">Cari Materi, Kosakata, atau Hafalan</h2>
              </div>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik kata kunci, misalnya: qalqalah, kubus, peluang, Candi Pari, Wali Songo, notasi musik, algoritma..."
                className="w-full px-4 py-2.5 border-2 border-stone-800 dark:border-slate-600 bg-stone-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {searchQuery.trim().length >= 2 && (
                <div className="divide-y divide-stone-200 dark:divide-slate-800 max-h-72 overflow-y-auto">
                  {searchHits.length === 0 ? (
                    <p className="text-xs text-stone-500 py-3">Tidak ditemukan hasil untuk &ldquo;{searchQuery}&rdquo;.</p>
                  ) : (
                    searchHits.map((hit, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setSelectedMapelId(hit.mapelId);
                          setSelectedBabId(hit.babId);
                          setSelectedSubBabId(hit.subBabId);
                          setScreen('chapter');
                        }}
                        className="w-full text-left py-2.5 px-2 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                          {hit.mapelNama} · Bab {hit.babNo}
                        </div>
                        <div className="text-sm font-bold">{hit.title}</div>
                        <p className="text-xs text-stone-600 dark:text-slate-400 line-clamp-1">{hit.snippet}</p>
                      </button>
                    ))
                  )}
                </div>
              )}
            </section>
          </div>
        )}

        {/* PILIH DUNIA (SEMUA MATA PELAJARAN) */}
        {screen === 'mapel' && (
          <div className="space-y-6 pb-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="font-pixel text-xl sm:text-2xl text-stone-900 dark:text-white">
                  Pilih Dunia ({stats.totalMapel} Mata Pelajaran)
                </h1>
                <p className="text-sm text-stone-700 dark:text-slate-300">
                  Lengkap untuk SD Negeri/Swasta, 6 Pendidikan Agama Resmi, 4 Cabang Seni Budaya, Madrasah Ibtidaiyah (MI/SDIT), &amp; Mulok/Pilihan
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="btn-block bg-white dark:bg-slate-800 px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                Beranda
              </button>
            </div>

            {/* Filter Kategori Sekolah & Mata Pelajaran */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori mata pelajaran">
              {(
                [
                  { id: 'semua', label: `Semua Mapel (${ALL_MAPEL.length})` },
                  {
                    id: 'umum',
                    label: `Umum SD/MI (${ALL_MAPEL.filter((m) => (m.kategori || 'umum') === 'umum').length})`,
                  },
                  {
                    id: 'agama',
                    label: `Pendidikan Agama (${ALL_MAPEL.filter((m) => m.kategori === 'agama').length})`,
                  },
                  {
                    id: 'mi',
                    label: `Madrasah / SDIT (${ALL_MAPEL.filter((m) => m.kategori === 'mi').length})`,
                  },
                  {
                    id: 'seni',
                    label: `Seni Budaya (${ALL_MAPEL.filter((m) => m.kategori === 'seni').length})`,
                  },
                  {
                    id: 'mulok',
                    label: `Mulok & Pilihan (${ALL_MAPEL.filter((m) => m.kategori === 'mulok').length})`,
                  },
                ] as const
              ).map((tab) => {
                const active = selectedKategori === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playPixelSfx('click', settings.sfxEnabled);
                      setSelectedKategori(tab.id);
                    }}
                    className={`btn-block px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredMapel.map((m) => {
                const subIds = m.bab.flatMap((b) => b.subBab.map((s) => s.id));
                const maxStars = subIds.length * 3;
                const earned = subIds.reduce((a, id) => a + (progress[id]?.stars || 0), 0);
                const pct = Math.round((earned / Math.max(1, maxStars)) * 100);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSelectedMapelId(m.id);
                      navigate('bab', `Ayo jelajahi peta bab ${m.nama}! ${suaraData.layar.bab}`);
                    }}
                    className="panel-block bg-white dark:bg-slate-900 text-left overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform cursor-pointer"
                  >
                    <div>
                      <div
                        className="h-3 w-full"
                        style={{ backgroundColor: m.warnaBlok }}
                      />
                      <div className="p-5 space-y-2">
                        <p className="text-xs font-bold text-stone-500 dark:text-slate-400">
                          {m.bab.length} Bab · {subIds.length * 25} PG · {subIds.length * 10} Uraian
                          {m.jenisSekolah ? ` · ${m.jenisSekolah}` : ''}
                        </p>
                        <h2 className="font-pixel text-base leading-snug text-stone-900 dark:text-white">
                          {m.nama}
                        </h2>
                        <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                          {m.deskripsi}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-4 pt-2 space-y-1.5">
                      <div className="flex justify-between text-xs font-bold">
                        <span>Progres Bintang</span>
                        <span className="font-mono-num">
                          {earned}/{maxStars} ({pct}%)
                        </span>
                      </div>
                      <div className="xp-track h-3 w-full">
                        <div className="xp-fill h-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* PILIH BAB (PETA LEVEL) */}
        {screen === 'bab' && (
          <div className="space-y-6 pb-20">
            <div className="panel-block bg-white dark:bg-slate-900 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => navigate('mapel')}
                className="btn-block bg-stone-200 dark:bg-slate-700 px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Semua Mata Pelajaran
              </button>
              <p className="text-xs font-bold text-stone-500 dark:text-slate-400">
                {currentMapel.bukuUtama.judul} ({currentMapel.bukuUtama.tahun})
              </p>
              <h1 className="font-pixel text-xl sm:text-2xl mt-1">{currentMapel.nama}</h1>
              <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">{currentMapel.cpUtama}</p>
              {currentMapel.agamaTersedia && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-2">
                  Struktur agama: {currentMapel.agamaTersedia.join(' · ')}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentMapel.bab.map((b) => {
                const subIds = b.subBab.map((s) => s.id);
                const maxStars = subIds.length * 3;
                const earned = subIds.reduce((a, id) => a + (progress[id]?.stars || 0), 0);
                const bestScore = Math.max(0, ...subIds.map((id) => progress[id]?.bestScore || 0));
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSelectedBabId(b.id);
                      setSelectedSubBabId(b.subBab[0].id);
                      navigate('chapter');
                    }}
                    className="panel-block bg-white dark:bg-slate-900 p-5 text-left space-y-3 hover:-translate-y-0.5 transition-transform cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-stone-500 dark:text-slate-400">
                          Bab {b.babNo} · {b.subBab.length} Sub Bab · {b.halamanBuku}
                        </p>
                        <h2 className="font-pixel text-base mt-1 leading-snug">{b.judul}</h2>
                      </div>
                      <div className="flex items-center gap-0.5 shrink-0">
                        {[1, 2, 3].map((st) => (
                          <Star
                            key={st}
                            className={`w-5 h-5 ${
                              st <= Math.round((earned / Math.max(1, maxStars)) * 3)
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-stone-300 dark:text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-stone-600 dark:text-slate-300">{b.ringkasan}</p>
                    <div className="text-xs font-mono-num text-stone-500 dark:text-slate-400 pt-2 border-t border-stone-200 dark:border-slate-800">
                      {b.subBab.length * 25} Soal PG · {b.subBab.length * 10} Uraian · Skor terbaik:{' '}
                      <strong>{bestScore > 0 ? bestScore : '-'}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* HALAMAN BAB (MATERI / URAIAN / UJIAN AMAN) */}
        {screen === 'chapter' && (
          <ChapterView
            mapel={currentMapel}
            bab={currentBab}
            initialSubBabId={selectedSubBabId}
            settings={settings}
            isTeacherAuth={isTeacherAuth}
            activeExam={activeExam}
            onSessionChange={setActiveExam}
            onExamCompleted={handleExamCompleted}
            onMarkRead={handleMarkRead}
            onRequestTeacherAuth={requestTeacherAuth}
            onOpenPrintForSubBab={(subId) => {
              setPrintInitialSubId(subId);
              navigate('cetak', suaraData.layar.cetak);
            }}
            onSpeak={handleSpeak}
            onBack={() => navigate('bab')}
          />
        )}

        {/* DUNIA SAYA (PROGRES SISWA) */}
        {screen === 'progres' && (
          <div className="space-y-6 pb-20">
            <div className="panel-block bg-white dark:bg-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-pixel text-xl sm:text-2xl">Dunia Saya — Progres Belajar</h1>
                <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">
                  Tersimpan lokal di perangkatmu (tanpa pengumpulan data pribadi ke luar).
                </p>
              </div>
              <div className="font-mono-num text-right">
                <div className="font-pixel text-2xl text-emerald-700 dark:text-emerald-400">{totalXP} XP</div>
                <div className="text-xs text-stone-500 dark:text-slate-400">
                  {totalStarsEarned}/{stats.totalSubBab * 3} Bintang · {totalReadCount}/{stats.totalSubBab} Dibaca
                </div>
              </div>
            </div>

            <div className="panel-block bg-white dark:bg-slate-900 p-5 overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-stone-100 dark:bg-slate-800 border-b-2 border-stone-300 dark:border-slate-700 text-left">
                    <th className="p-2.5">Mapel</th>
                    <th className="p-2.5">Bab &amp; Sub Bab</th>
                    <th className="p-2.5">Materi</th>
                    <th className="p-2.5">Skor Terbaik</th>
                    <th className="p-2.5">Bintang</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-slate-800">
                  {allSubBabs.map((s) => {
                    const pr = progress[s.id];
                    return (
                      <tr key={s.id}>
                        <td className="p-2.5 font-bold">{s.mapelNama}</td>
                        <td className="p-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              const m = getMapelById(s.mapelId);
                              const b = m?.bab.find((x) => x.babNo === s.babNo);
                              if (m && b) {
                                setSelectedMapelId(m.id);
                                setSelectedBabId(b.id);
                                setSelectedSubBabId(s.id);
                                setScreen('chapter');
                              }
                            }}
                            className="text-left hover:underline font-semibold text-sky-700 dark:text-sky-400"
                          >
                            Bab {s.babNo}.{s.subBabNo}: {s.subBabJudul}
                          </button>
                        </td>
                        <td className="p-2.5">{pr?.materiDibaca ? 'Sudah dibaca' : 'Belum'}</td>
                        <td className="p-2.5 font-mono-num font-bold">{pr?.bestScore ? pr.bestScore : '-'}</td>
                        <td className="p-2.5 font-mono-num">{pr?.stars || 0} / 3</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PENGATURAN */}
        {screen === 'settings' && (
          <div className="panel-block bg-white dark:bg-slate-900 p-6 max-w-2xl mx-auto space-y-6 pb-10">
            <div className="flex items-center gap-2.5 border-b-2 border-stone-200 dark:border-slate-800 pb-4">
              <Settings className="w-6 h-6" />
              <h1 className="font-pixel text-lg sm:text-xl">Pengaturan Tampilan &amp; Suara</h1>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold">Mode Gelap / Terang</div>
                  <div className="text-xs text-stone-500 dark:text-slate-400">Tidak memengaruhi tampilan cetak A4 (tetap putih polos).</div>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                  className="btn-block bg-stone-200 dark:bg-slate-700 px-4 py-2 text-xs font-bold flex items-center gap-1.5"
                >
                  {settings.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  {settings.darkMode ? 'Mode Terang' : 'Mode Gelap'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold">Ukuran Huruf Bacaan</div>
                  <div className="text-xs text-stone-500 dark:text-slate-400">Cetak A4 selalu tetap 11 pt Times New Roman.</div>
                </div>
                <div className="flex gap-1.5">
                  {(['kecil', 'sedang', 'besar'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateSettings({ fontSize: sz })}
                      className={`px-3 py-1.5 border-2 text-xs font-bold capitalize ${
                        settings.fontSize === sz
                          ? 'border-stone-900 bg-amber-400 text-stone-950'
                          : 'border-stone-300 dark:border-slate-700'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <div className="font-bold">Pemandu Suara {NAMA_PEMANDU}</div>
                  <div className="text-xs text-stone-500 dark:text-slate-400">Menyapa dan membacakan pengantar materi.</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.voiceEnabled}
                  onChange={(e) => {
                    updateSettings({ voiceEnabled: e.target.checked });
                    if (!e.target.checked) stopMauPintarVoice();
                  }}
                  className="w-5 h-5 accent-emerald-600"
                />
              </label>

              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <div>
                  <div className="font-bold">Efek Suara Tombol (Pixel SFX)</div>
                  <div className="text-xs text-stone-500 dark:text-slate-400">Bunyi klik &amp; peringatan Web Audio.</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.sfxEnabled}
                  onChange={(e) => updateSettings({ sfxEnabled: e.target.checked })}
                  className="w-5 h-5 accent-emerald-600"
                />
              </label>
            </div>
          </div>
        )}

        {/* TENTANG, SUMBER, GAMBAR AI & BATAS TEKNIS UJIAN */}
        {screen === 'tentang' && (
          <div className="space-y-6 pb-20">
            <div className="panel-block bg-white dark:bg-slate-900 p-6 space-y-3 text-sm">
              <h1 className="font-pixel text-lg sm:text-xl">Tentang Aplikasi &amp; Sumber Resmi</h1>
              <p>
                <strong>{NAMA_APLIKASI}</strong> dikembangkan untuk <strong>{NAMA_LEMBAGA}</strong> bagi siswa SD/MI Kelas 6 Semester Genap ({WILAYAH_KONTEKS}). Tema visual blok/pixel dibuat orisinal dengan CSS tanpa menggunakan merek, logo, karakter, atau aset pihak ketiga.
              </p>
              <p className="text-xs text-stone-600 dark:text-slate-400">
                Acuan CP: {ACUAN_CP}. Rujukan utama menggunakan buku resmi Kemendikbudristek (SIBI), buku KMA 183 Kemenag RI (Madrasah Ibtidaiyah), Panduan KKA Fase C, PLH Adiwiyata, dan Tantri Basa Jatim dengan artikel belajar bergaya modul pendamping siswa (SIBER).
              </p>
            </div>

            <div className="panel-block bg-white dark:bg-slate-900 p-6 space-y-3 text-sm">
              <h2 className="font-pixel text-sm sm:text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                Tentang Gambar Pendukung (Transparansi AI)
              </h2>
              <p className="text-xs sm:text-sm text-stone-700 dark:text-slate-300">
                Ilustrasi tematik ramah anak dibuat dengan model gambar Gemini Nano Banana pada waktu pengembangan (tidak memanggil API gambar saat dipakai siswa). Untuk akurasi tinggi pada topik Matematika (kubus/balok, peta berpetak, peluang), Tajwid huruf Arab, Aksara Jawa, dan urutan 8 planet, aplikasi menggunakan diagram skematik SVG/HTML presisi.
              </p>
              <ul className="list-disc pl-5 text-xs space-y-1 text-stone-600 dark:text-slate-300">
                <li><strong>Energi Terbarukan, Gotong Royong, Tambak Sidoarjo, Candi Pari Porong, Rangkaian Listrik, Jaring-Jaring Kubus, Budaya Batik-Tari Remo, Profesi Cita-Cita</strong> — Status cek: <strong>OK</strong>.</li>
                <li>
                  <strong>Ilustrasi Tata Surya</strong> — Status cek: <strong className="text-amber-700 dark:text-amber-300">Perlu cek guru</strong> (orbit luar menggambar planet duplikat; didampingi diagram SVG akurat tepat 8 planet).
                </li>
                <li>
                  <strong>Peta Provinsi Indonesia</strong> — Status cek: <strong className="text-amber-700 dark:text-amber-300">Perlu cek guru</strong> (gambar pulau besar akurat, namun ada label laut kecil yang salah eja; guru fokuskan pengamatan pada 5 pulau utama &amp; letak ibu kota provinsi).
                </li>
              </ul>
            </div>

            <div className="panel-block bg-white dark:bg-slate-900 p-6 space-y-3 text-sm">
              <h2 className="font-pixel text-sm sm:text-base flex items-center gap-2">
                <Shield className="w-4 h-4 text-red-700" />
                Tentang Mode Ujian Aman &amp; Batas Teknis Browser
              </h2>
              <p className="text-xs sm:text-sm text-stone-700 dark:text-slate-300">
                Aplikasi menerapkan pengamanan web berlapis: Fullscreen wajib, deteksi pindah tab/kehilangan fokus/split-screen, blokir salin/tempel/klik kanan/DevTools/Back, sesi tahan refresh, watermark nama siswa, penilaian kunci jawaban di server, analisis anomali perilaku layar real-time berbasis AI Gemini, serta <strong>kunci otomatis &amp; acak ulang soal</strong> saat pelanggaran terjadi.
              </p>
              <p className="text-xs text-stone-600 dark:text-slate-400">
                <strong>Keterbukaan teknis:</strong> Browser web tidak dapat memblokir tombol Home OS, notifikasi sistem operasi, atau perangkat fisik kedua. Gunakan juga Screen Pinning (Android), Guided Access (iPad/iPhone), atau Safe Exam Browser disertai pengawasan guru. Aplikasi ini tidak memasang pelacak tersembunyi dan tidak mengakses kamera/mikrofon/file siswa.
              </p>
            </div>
          </div>
        )}

        {/* PUSAT CETAK A4 (TERKUNCI SANDI GURU) */}
        {screen === 'cetak' && isTeacherAuth && (
          <PrintCenterView
            initialSubBabId={printInitialSubId}
            reports={reports}
            onBack={() => navigate('home')}
          />
        )}

        {/* PANEL GURU (TERKUNCI SANDI GURU) */}
        {screen === 'guru' && isTeacherAuth && (
          <TeacherPanelView
            reports={reports}
            settings={settings}
            onUpdateSettings={updateSettings}
            onClearReports={() => {
              setReports([]);
              localStorage.removeItem(STORAGE_KEYS.examReports);
            }}
            onOpenPrintReports={() => {
              setPrintInitialSubId(undefined);
              setScreen('cetak');
            }}
            onLoggedOut={() => {
              setIsTeacherAuth(false);
              setScreen('home');
            }}
            onBack={() => navigate('home')}
          />
        )}
      </main>

      {/* Bottom Voxel Ground Strip */}
      {!activeExam && (
        <footer className="no-print mt-auto">
          <div className="voxel-grass-strip" />
          <div className="voxel-dirt-strip py-4 px-4 text-center text-xs text-amber-100 pb-20">
            {NAMA_LEMBAGA} · {NAMA_APLIKASI} · Kelas VI Semester Genap ({WILAYAH_KONTEKS})
          </div>
        </footer>
      )}

      {/* MauPintar Voice Guide Bar (hidden during active exam to avoid reading questions or cluttering) */}
      {!activeExam && (
        <VoiceGuideBar
          currentText={voiceText}
          isSpeaking={isSpeaking}
          isPaused={isPaused}
          voiceEnabled={settings.voiceEnabled}
          voiceRate={settings.voiceRate}
          visible={voiceVisible}
          onTogglePlayPause={() => {
            if (isSpeaking && !isPaused) {
              pauseMauPintarVoice();
              setIsPaused(true);
            } else if (isSpeaking && isPaused) {
              resumeMauPintarVoice();
              setIsPaused(false);
            } else if (voiceText) {
              handleSpeak(voiceText, 'ceria');
            }
          }}
          onReplay={() => voiceText && handleSpeak(voiceText, 'ceria')}
          onSkip={() => {
            stopMauPintarVoice();
            setIsSpeaking(false);
            setIsPaused(false);
            setVoiceVisible(false);
          }}
          onToggleMute={() => {
            const next = !settings.voiceEnabled;
            updateSettings({ voiceEnabled: next });
            if (!next) {
              stopMauPintarVoice();
              setIsSpeaking(false);
            }
          }}
          onToggleRate={() =>
            updateSettings({ voiceRate: settings.voiceRate === 'normal' ? 'lambat' : 'normal' })
          }
        />
      )}

      {/* Teacher Passcode Modal (NEVER reveals passcode!) */}
      <TeacherAuthModal
        open={authModal.open}
        title={authModal.title}
        onClose={() => setAuthModal({ open: false })}
        onSuccess={() => {
          setIsTeacherAuth(true);
          const fn = authModal.after;
          setAuthModal({ open: false });
          fn?.();
        }}
      />
    </div>
  );
}
