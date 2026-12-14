export const NAMA_APLIKASI = 'Dunia Belajar Kotak';
export const SUBJUDUL_APLIKASI = 'SD/MI Kelas 6 Semester Genap · Kurikulum Merdeka (Fase C)';
export const NAMA_PEMANDU = 'MauPintar';
export const NAMA_LEMBAGA = 'Mau Pintar Bimbingan Belajar';
export const WILAYAH_KONTEKS = 'Kecamatan Porong, Kabupaten Sidoarjo, Jawa Timur';
export const ACUAN_CP = 'Keputusan Kepala BSKAP Kemendikbudristek No. 032/H/KR/2024 (Fase C, Kelas V–VI SD/MI)';
export const LOGO_URL = '/assets/aistudio/logo_maupintar_282e2273.png';

export const GENERATED_IMAGES = {
  tataSurya: '/src/assets/images/ilustrasi_tata_surya_1796653548748.jpg',
  energiTerbarukan: '/src/assets/images/ilustrasi_energi_terbarukan_1796653549730.jpg',
  gotongRoyong: '/src/assets/images/ilustrasi_gotong_royong_1796653552141.jpg',
  tambakSidoarjo: '/src/assets/images/ilustrasi_tambak_sidoarjo_1796653563288.jpg',
  gerhanaLangit: '/src/assets/images/ilustrasi_gerhana_langit_1797123592988.jpg',
  senamLantai: '/src/assets/images/ilustrasi_senam_lantai_1797123593274.jpg',
  kriyaDaurUlang: '/src/assets/images/ilustrasi_kriya_daur_ulang_1797123593837.jpg',
  literasiDigital: '/src/assets/images/ilustrasi_literasi_digital_1797123593425.jpg',
  candiPari: '/src/assets/images/candi_pari_sidoarjo_1797157745846.jpg',
  rangkaianListrik: '/src/assets/images/rangkaian_listrik_ipa_1797157745740.jpg',
  petaIndonesia: '/src/assets/images/peta_indonesia_provinsi_1797157747652.jpg',
  jaringJaringKubus: '/src/assets/images/jaring_jaring_kubus_1797157746673.jpg',
  budayaBatikRemo: '/src/assets/images/budaya_batik_remo_1797157748119.jpg',
  profesiCitaCita: '/src/assets/images/profesi_cita_cita_1797157747388.jpg',
} as const;

export const STORAGE_KEYS = {
  settings: 'dbk_k6g_settings_v1',
  progress: 'dbk_k6g_progress_v1',
  activeExam: 'dbk_k6g_active_exam_v1',
  examReports: 'dbk_k6g_exam_reports_v1',
  shuffleCounter: 'dbk_k6g_shuffle_seed_v1',
} as const;

export const DEFAULT_SETTINGS = {
  darkMode: false,
  fontSize: 'sedang' as const,
  voiceEnabled: true,
  voiceRate: 'normal' as const,
  sfxEnabled: true,
  maxViolationsBeforeLock: 1, // Ketat: 1 pelanggaran langsung kunci otomatis & acak ulang soal
  examDurationMinutes: 30,
  aiProctoringEnabled: true,
  studentNameDefault: '',
  studentClassDefault: 'VI-A',
};
