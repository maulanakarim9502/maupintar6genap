export type ChoiceKey = 'A' | 'B' | 'C' | 'D';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface SumberMeta {
  jenis: 'buku' | 'kurikulum' | 'modul-lokal' | 'artikel';
  judul: string;
  penulis?: string;
  penerbit: string;
  tahun: number;
  halaman: string;
  url?: string;
}

export interface KosakataItem {
  istilah: string;
  arti: string;
  contohKalimat: string;
}

export interface ContohItem {
  konteks: 'Rumah' | 'Sekolah' | 'Sidoarjo / Porong' | 'Masyarakat' | 'Lingkungan' | 'Sehari-hari';
  judul: string;
  uraian: string;
}

export interface PenjelasanBagian {
  subjudul: string;
  paragraf: string[];
  poin?: string[];
}

export interface TabelMateri {
  judul: string;
  kolom: string[];
  baris: string[][];
}

export interface HafalanItem {
  judul: string;
  isi: string;
}

export interface GambarMeta {
  file: string;
  caption: string;
  alt: string;
  prompt: string;
  model: string;
  dibuatAI: boolean;
  statusCek: 'ok' | 'perlu-cek-guru';
  catatanCek?: string;
  svgKind?:
    | 'kubus-balok'
    | 'peta-grid'
    | 'peluang'
    | 'tata-surya'
    | 'rotasi-bumi'
    | 'gerhana'
    | 'tampak-spasial'
    | 'tajwid'
    | 'keseimbangan'
    | 'aksara-jawa'
    | 'kebugaran'
    | 'kalimat-future'
    | 'notasi-musik'
    | 'pola-lantai'
    | 'algoritma-blok'
    | 'rangkaian-listrik'
    | 'simetri-data';
}

export interface SoalStimulus {
  jenis: 'teks' | 'tabel' | 'gambar';
  judul?: string;
  paragraf?: string[];
  kolom?: string[];
  baris?: string[][];
  gambarFile?: string;
  svgKind?: GambarMeta['svgKind'];
  keterangan?: string;
}

export interface SoalPG {
  id: string;
  indikator: string;
  soal: string;
  stimulus?: SoalStimulus;
  pilihan: Record<ChoiceKey, string>;
  kunci: ChoiceKey;
  pembahasan: string;
  level: DifficultyLevel;
  hots?: boolean;
}

export interface SoalPGPublic {
  id: string;
  indikator: string;
  soal: string;
  stimulus?: SoalStimulus;
  pilihan: Record<ChoiceKey, string>;
  level: DifficultyLevel;
  hots?: boolean;
}

export interface SoalUraian {
  id: string;
  indikator: string;
  soal: string;
  stimulus?: SoalStimulus;
  tulisKembali: boolean;
  garisJawaban: number;
  skor: number;
  kunci: string;
  pedoman: string;
}

export interface SubBabData {
  id: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  babJudul: string;
  subBabNo: number;
  subBabJudul: string;
  verifikasi: boolean;
  catatanVerifikasi?: string;
  halamanBuku: string;
  modulPorong: string;
  cp: string[];
  atp: string[];
  sumber: SumberMeta[];
  pengantarSuara: string;
  pemantik: string[];
  pengertian: {
    istilahUtama: string;
    definisi: string;
    penekanan: string;
  };
  contoh: ContohItem[];
  kosakata: KosakataItem[];
  penjelasan: PenjelasanBagian[];
  tabel: TabelMateri;
  rumus?: { nama: string; ekspresi: string; keterangan: string }[];
  teksBacaan?: { judul: string; isi: string[]; sumber?: string };
  artikel?: { judul: string; isi: string[]; pesanInti?: string };
  hafalkan: HafalanItem[];
  latihanBerpikir: string[];
  tahukahKamu: string;
  persiapanSMP: string;
  rangkuman: string[];
  gambar: GambarMeta[];
  pilgan: SoalPG[];
  uraian: SoalUraian[];
}

export interface BabData {
  id: string;
  mapelId: string;
  babNo: number;
  judul: string;
  ringkasan: string;
  ikon: string;
  verifikasi: boolean;
  catatanVerifikasi?: string;
  halamanBuku: string;
  subBab: SubBabData[];
}

export type MapelKategori = 'umum' | 'agama' | 'seni' | 'mi' | 'mulok';

export interface MapelData {
  id: string;
  nama: string;
  singkatan: string;
  kategori?: MapelKategori;
  jenisSekolah?: string;
  opsional?: boolean;
  agama?: string;
  agamaTersedia?: string[];
  warnaBlok: string;
  warnaAksen: string;
  ikon: string;
  deskripsi: string;
  bukuUtama: SumberMeta;
  cpUtama: string;
  bab: BabData[];
}

export interface ViolationEvent {
  id: string;
  timestamp: string;
  jenis:
    | 'keluar-fullscreen'
    | 'pindah-tab'
    | 'kehilangan-fokus'
    | 'split-screen'
    | 'pintasan-terlarang'
    | 'salin-tempel'
    | 'klik-kanan'
    | 'screenshot-diduga'
    | 'tombol-kembali'
    | 'anomali-ai'
    | 'muat-ulang';
  deskripsi: string;
  tingkat: 'sedang' | 'berat';
}

export interface AIProctorAnalysis {
  timestamp: string;
  riskLevel: 'rendah' | 'sedang' | 'tinggi';
  riskScore: number;
  summary: string;
  signals: string[];
  recommendation: string;
  source: 'gemini' | 'error';
  errorMessage?: string;
}

export interface ActiveExamState {
  sessionId: string;
  studentName: string;
  studentClass: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  babJudul: string;
  subBabId: string;
  subBabJudul: string;
  startedAt: number;
  durationSec: number;
  shuffleSeed: number;
  questionOrder: string[];
  optionOrders: Record<string, ChoiceKey[]>;
  answers: Record<string, ChoiceKey>;
  questionTimingsSec: Record<string, number>;
  currentIndex: number;
  violations: ViolationEvent[];
  locked: boolean;
  lockReason: string;
  reshuffleCount: number;
  maxViolationsBeforeLock: number;
  aiAnalyses: AIProctorAnalysis[];
  suspiciousFastCount: number;
  pasteAttempts: number;
  focusLossCount: number;
  status: 'running' | 'locked' | 'submitted' | 'terminated';
}

export interface ExamReportRecord {
  sessionId: string;
  studentName: string;
  studentClass: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  subBabId: string;
  subBabJudul: string;
  startedAt: string;
  finishedAt: string;
  durationUsedSec: number;
  totalQuestions: number;
  correctCount: number;
  score: number;
  stars: number;
  violationCount: number;
  reshuffleCount: number;
  violations: ViolationEvent[];
  status: 'selesai' | 'dihentikan-pelanggaran' | 'dihentikan-guru';
  suspiciousNotes: string[];
  lastAiRisk?: {
    riskLevel: 'rendah' | 'sedang' | 'tinggi';
    riskScore: number;
    summary: string;
  };
}

export interface ProgressRecord {
  subBabId: string;
  bestScore: number;
  stars: number;
  attempts: number;
  materiDibaca: boolean;
  lastAttemptAt: string;
}

export interface AppSettings {
  darkMode: boolean;
  fontSize: 'kecil' | 'sedang' | 'besar';
  voiceEnabled: boolean;
  voiceRate: 'lambat' | 'normal';
  sfxEnabled: boolean;
  maxViolationsBeforeLock: number;
  examDurationMinutes: number;
  aiProctoringEnabled: boolean;
  studentNameDefault: string;
  studentClassDefault: string;
}
