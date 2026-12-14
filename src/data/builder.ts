import type {
  ChoiceKey,
  ContohItem,
  DifficultyLevel,
  GambarMeta,
  HafalanItem,
  KosakataItem,
  PenjelasanBagian,
  SoalPG,
  SoalStimulus,
  SoalUraian,
  SubBabData,
  SumberMeta,
  TabelMateri,
} from '../types/curriculum';

export interface HandcraftedPG {
  soal: string;
  stimulus?: SoalStimulus;
  benar: string;
  salah: [string, string, string];
  pembahasan: string;
  level: DifficultyLevel;
  indikator?: string;
}

export interface HandcraftedUraian {
  soal: string;
  kunci: string;
  pedoman?: string;
  tulisKembali?: boolean;
  garisJawaban?: number;
  skor?: number;
  indikator?: string;
}

export interface SubBabSeed {
  id: string;
  mapelId: string;
  mapelNama: string;
  babNo: number;
  babJudul: string;
  subBabNo: number;
  subBabJudul: string;
  verifikasi?: boolean;
  catatanVerifikasi?: string;
  halamanBuku: string;
  cp: string[];
  atp: string[];
  sumberBuku: SumberMeta;
  sumberTambahan?: SumberMeta[];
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
  pilganKhusus: HandcraftedPG[];
  uraianKhusus?: HandcraftedUraian[];
}

const KEYS: ChoiceKey[] = ['A', 'B', 'C', 'D'];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function shuffleWithRand<T>(arr: T[], rand: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function cleanText(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function uniqueDistractors(correct: string, pool: string[], fallbacks: string[], rand: () => number): [string, string, string] {
  const normCorrect = cleanText(correct).toLowerCase();
  const seen = new Set<string>([normCorrect]);
  const picked: string[] = [];

  for (const item of shuffleWithRand(pool, rand)) {
    const c = cleanText(item);
    const n = c.toLowerCase();
    if (c.length >= 3 && !seen.has(n)) {
      seen.add(n);
      picked.push(c);
      if (picked.length === 3) break;
    }
  }
  for (const fb of fallbacks) {
    if (picked.length === 3) break;
    const c = cleanText(fb);
    const n = c.toLowerCase();
    if (!seen.has(n)) {
      seen.add(n);
      picked.push(c);
    }
  }
  return [picked[0], picked[1], picked[2]];
}

export function buildSubBab(seed: SubBabSeed): SubBabData {
  const rand = seededRand(hashString(seed.id + '_v1'));
  const rawPG: HandcraftedPG[] = [...seed.pilganKhusus];
  const usedStems = new Set(rawPG.map((q) => cleanText(q.soal).toLowerCase()));

  const pushUnique = (q: HandcraftedPG) => {
    if (rawPG.length >= 20) return;
    const key = cleanText(q.soal).toLowerCase();
    if (usedStems.has(key)) return;
    usedStems.add(key);
    rawPG.push(q);
  };

  const kosArtiPool = seed.kosakata.map((k) => k.arti);
  const hafIsiPool = seed.hafalkan.map((h) => h.isi);
  const hafJudulPool = seed.hafalkan.map((h) => h.judul);
  const hasTeksStimulus = rawPG.some((q) => q.stimulus?.jenis === 'teks');
  const hasTabelStimulus = rawPG.some((q) => q.stimulus?.jenis === 'tabel');
  const hasGambarStimulus = rawPG.some((q) => q.stimulus?.jenis === 'gambar');

  // 1. Stimulus Teks Bacaan / Artikel (literasi membaca)
  const readingTitle = seed.teksBacaan?.judul || seed.artikel?.judul;
  const readingParagraphs =
    seed.teksBacaan?.isi?.slice(0, 3) || seed.artikel?.isi?.slice(0, 3);
  if (!hasTeksStimulus && readingTitle && readingParagraphs && readingParagraphs.length > 0) {
    const intiBacaan =
      seed.artikel?.pesanInti || seed.pengertian.penekanan || seed.rangkuman[0];
    pushUnique({
      soal: `Perhatikan teks bacaan di atas! Gagasan utama yang paling sesuai dengan isi bacaan "${readingTitle}" adalah ....`,
      stimulus: {
        jenis: 'teks',
        judul: readingTitle,
        paragraf: readingParagraphs,
      },
      benar: intiBacaan,
      salah: uniqueDistractors(
        intiBacaan,
        [...kosArtiPool],
        [
          `Siswa tidak perlu memahami isi bacaan ${seed.subBabJudul} untuk kehidupan sehari-hari.`,
          `Bacaan tersebut hanya membahas peraturan lalu lintas tanpa kaitan dengan materi kelas 6.`,
          `Semua konsep pada bacaan ini hanya berlaku di luar negeri dan tidak relevan di Sidoarjo.`,
        ],
        rand
      ),
      pembahasan: `Berdasarkan bacaan "${readingTitle}", gagasan utamanya adalah: ${intiBacaan}`,
      level: 'sedang',
      indikator: `Menemukan gagasan utama dari teks bacaan ${seed.subBabJudul}`,
    });
  }

  // 2. Stimulus Gambar / Diagram (literasi visual)
  const primaryImg =
    seed.gambar.find((g) => !g.file && g.svgKind) || seed.gambar[0];
  if (!hasGambarStimulus && primaryImg && (primaryImg.file || primaryImg.svgKind)) {
    const imgAnswer = seed.hafalkan[0]
      ? `${seed.hafalkan[0].judul}: ${seed.hafalkan[0].isi}`
      : seed.pengertian.definisi;
    pushUnique({
      soal: `Amati gambar/diagram di atas! Konsep penting pada materi "${seed.subBabJudul}" yang dijelaskan melalui ilustrasi tersebut adalah ....`,
      stimulus: {
        jenis: 'gambar',
        judul: seed.subBabJudul,
        gambarFile: primaryImg.file || undefined,
        svgKind: primaryImg.file ? undefined : primaryImg.svgKind,
        keterangan: primaryImg.caption,
      },
      benar: imgAnswer,
      salah: uniqueDistractors(
        imgAnswer,
        [...kosArtiPool],
        [
          'Urutan jadwal piket kelas dan kegiatan ekstrakurikuler mingguan sekolah.',
          'Daftar peralatan memasak tradisional yang tidak berkaitan dengan topik pelajaran.',
          'Aturan permainan bebas tanpa tujuan pembelajaran yang jelas.',
        ],
        rand
      ),
      pembahasan: `Ilustrasi/diagram tersebut menampilkan konsep utama: ${imgAnswer}`,
      level: 'sedang',
      indikator: `Menganalisis konsep materi melalui gambar atau diagram ${seed.subBabJudul}`,
    });
  }

  // 3. Stimulus Tabel (2-3 soal analisis data berstimulus tabel utuh)
  if (seed.tabel.baris.length >= 2 && seed.tabel.kolom.length >= 2) {
    const maxTableQ = hasTabelStimulus ? 2 : 3;
    const tableStimulus: SoalStimulus = {
      jenis: 'tabel',
      judul: seed.tabel.judul,
      kolom: seed.tabel.kolom,
      baris: seed.tabel.baris,
    };
    for (let i = 0; i < Math.min(maxTableQ, seed.tabel.baris.length) && rawPG.length < 20; i++) {
      const row = seed.tabel.baris[i];
      const col0 = seed.tabel.kolom[0];
      const col1 = seed.tabel.kolom[1];
      const otherCol1 = seed.tabel.baris.filter((_, idx) => idx !== i).map((r) => r[1]);
      pushUnique({
        soal: `Perhatikan tabel di atas! Berdasarkan tabel tersebut, ${col1.toLowerCase()} untuk ${col0.toLowerCase()} "${row[0]}" adalah ....`,
        stimulus: tableStimulus,
        benar: row[1],
        salah: uniqueDistractors(
          row[1],
          [...otherCol1, ...hafIsiPool],
          [
            'Tidak berkaitan dengan topik yang dibahas pada bab ini.',
            'Hanya digunakan untuk tingkat sekolah menengah atas.',
            'Tidak memiliki fungsi dalam praktik pembelajaran.',
          ],
          rand
        ),
        pembahasan: `Sesuai tabel "${seed.tabel.judul}", data "${row[0]}" berpasangan dengan "${row[1]}".`,
        level: i >= 1 ? 'sulit' : 'sedang',
        indikator: `Membaca dan menganalisis tabel ${seed.tabel.judul}`,
      });
    }
  }

  // 4. Pengertian inti (gaya langsung to the point)
  pushUnique({
    soal: `Dalam materi "${seed.subBabJudul}", yang dimaksud dengan ${seed.pengertian.istilahUtama} adalah ....`,
    benar: seed.pengertian.definisi,
    salah: uniqueDistractors(
      seed.pengertian.definisi,
      [...kosArtiPool, ...hafIsiPool],
      [
        'Kegiatan tanpa aturan yang dilakukan di luar jam belajar siswa.',
        'Peristiwa yang tidak berhubungan dengan pengalaman belajar sehari-hari.',
        'Ketentuan lama yang sudah ditinggalkan dalam kurikulum sekolah dasar.',
      ],
      rand
    ),
    pembahasan: `${seed.pengertian.istilahUtama} berarti ${seed.pengertian.definisi}`,
    level: 'mudah',
    indikator: seed.atp[0] || `Menjelaskan pengertian ${seed.pengertian.istilahUtama}`,
  });

  // 5. Kosakata penting
  for (let i = 0; i < seed.kosakata.length && rawPG.length < 20; i++) {
    const k = seed.kosakata[i];
    const otherArti = seed.kosakata.filter((_, idx) => idx !== i).map((x) => x.arti);
    pushUnique({
      soal: `Pada pelajaran ${seed.subBabJudul}, istilah "${k.istilah}" artinya ....`,
      benar: k.arti,
      salah: uniqueDistractors(
        k.arti,
        [...otherArti, ...hafIsiPool],
        [
          'Kebiasaan menunda tugas sekolah hingga hari pengumpulan.',
          'Alat ukur panjang yang hanya dipakai pada pembangunan jalan.',
          'Kegiatan hiburan yang tidak berhubungan dengan pembelajaran.',
        ],
        rand
      ),
      pembahasan: `"${k.istilah}" berarti ${k.arti}. Contohnya: ${k.contohKalimat}`,
      level: i < 2 ? 'mudah' : 'sedang',
      indikator: `Memahami istilah kunci pada ${seed.subBabJudul}`,
    });
  }

  // 6. Kotak Hafalkan
  for (let i = 0; i < seed.hafalkan.length && rawPG.length < 20; i++) {
    const h = seed.hafalkan[i];
    const otherJudul = seed.hafalkan.filter((_, idx) => idx !== i).map((x) => x.judul);
    pushUnique({
      soal: `Pernyataan "${h.isi}" merupakan inti hafalan yang membahas tentang ....`,
      benar: h.judul,
      salah: uniqueDistractors(
        h.judul,
        [...otherJudul, ...seed.kosakata.map((k) => k.istilah)],
        [
          'Jadwal piket kebersihan kelas',
          'Aturan antrean kantin sekolah',
          'Kalender libur semester gasal',
        ],
        rand
      ),
      pembahasan: `Pernyataan tersebut menjelaskan poin hafalan "${h.judul}".`,
      level: i % 2 === 0 ? 'sedang' : 'mudah',
      indikator: seed.atp[Math.min(i, seed.atp.length - 1)] || `Mengingat inti materi ${seed.subBabJudul}`,
    });
  }

  // 7. Penerapan / Contoh Nyata
  for (let i = 0; i < seed.contoh.length && rawPG.length < 20; i++) {
    const c = seed.contoh[i];
    const otherContoh = seed.contoh.filter((_, idx) => idx !== i).map((x) => x.judul);
    pushUnique({
      soal: `Peristiwa di ${c.konteks}: "${c.uraian}". Sikap atau penerapan tersebut menunjukkan contoh ....`,
      benar: c.judul,
      salah: uniqueDistractors(
        c.judul,
        [...otherContoh, ...hafJudulPool],
        [
          'Sikap mengabaikan tanggung jawab bersama',
          'Tindakan yang merugikan lingkungan sekitar',
          'Kebiasaan tidak tertib saat kegiatan belajar',
        ],
        rand
      ),
      pembahasan: `Contoh tersebut adalah "${c.judul}" di lingkungan ${c.konteks}.`,
      level: 'sedang',
      indikator: `Mengidentifikasi penerapan ${seed.pengertian.istilahUtama}`,
    });
  }

  // 8. Penalaran Istilah dalam Kalimat & Rangkuman bila belum 20
  for (let i = 0; i < seed.kosakata.length && rawPG.length < 20; i++) {
    const k = seed.kosakata[i];
    const otherTerms = seed.kosakata.filter((_, idx) => idx !== i).map((x) => x.istilah);
    pushUnique({
      soal: `Cermati kalimat: "${k.contohKalimat}". Kata kunci yang memiliki arti "${k.arti}" adalah ....`,
      benar: k.istilah,
      salah: uniqueDistractors(
        k.istilah,
        [...otherTerms, ...hafJudulPool],
        ['Anekdot', 'Kronologi', 'Konveksi'],
        rand
      ),
      pembahasan: `Kata kunci yang berarti "${k.arti}" adalah "${k.istilah}".`,
      level: 'sulit',
      indikator: `Menerapkan istilah kunci dalam konteks kalimat`,
    });
  }

  for (let i = 0; i < seed.rangkuman.length && rawPG.length < 20; i++) {
    const r = seed.rangkuman[i];
    pushUnique({
      soal: `Kesimpulan yang benar mengenai "${seed.subBabJudul}" berdasarkan materi yang dipelajari adalah ....`,
      benar: r,
      salah: uniqueDistractors(
        r,
        [
          `${seed.pengertian.istilahUtama} tidak perlu dipahami karena tidak bermanfaat dalam kehidupan sehari-hari.`,
          `Siswa kelas 6 sebaiknya menghindari penerapan ${seed.pengertian.istilahUtama} di sekolah.`,
          `Pembelajaran ${seed.subBabJudul} tidak memiliki hubungan dengan praktik kehidupan nyata.`,
          `Memahami ${seed.subBabJudul} membuat siswa mengabaikan kerja sama dengan teman.`,
        ],
        [
          'Konsep ini hanya berlaku pada malam hari saja.',
          'Materi ini tidak berkaitan dengan lingkungan sekitar.',
          'Aturan ini bertentangan dengan nilai gotong royong.',
        ],
        rand
      ),
      pembahasan: `Kesimpulan yang tepat sesuai rangkuman adalah: ${r}`,
      level: 'sulit',
      indikator: `Menyimpulkan isi pokok ${seed.subBabJudul}`,
    });
  }

  // Balance target answer keys strictly: 5 A, 5 B, 5 C, 5 D (shuffled deterministically)
  const targetKeys: ChoiceKey[] = shuffleWithRand(
    [
      'A', 'A', 'A', 'A', 'A',
      'B', 'B', 'B', 'B', 'B',
      'C', 'C', 'C', 'C', 'C',
      'D', 'D', 'D', 'D', 'D',
    ],
    rand
  );

  const pilgan: SoalPG[] = rawPG.slice(0, 20).map((q, idx) => {
    const kunci = targetKeys[idx];
    const wrongKeys = KEYS.filter((k) => k !== kunci);
    const shuffledWrong = shuffleWithRand([...q.salah], rand);
    const pilihan = {} as Record<ChoiceKey, string>;
    pilihan[kunci] = cleanText(q.benar);
    wrongKeys.forEach((wk, wi) => {
      pilihan[wk] = cleanText(shuffledWrong[wi]);
    });

    return {
      id: `${seed.id}-pg-${String(idx + 1).padStart(2, '0')}`,
      indikator: q.indikator || seed.atp[idx % Math.max(1, seed.atp.length)] || `Memahami ${seed.subBabJudul}`,
      soal: cleanText(q.soal),
      stimulus: q.stimulus,
      pilihan,
      kunci,
      pembahasan: cleanText(q.pembahasan),
      level: q.level,
    };
  });

  // Build EXACTLY 10 Soal Uraian totaling EXACTLY 100 points, min 6 "tulis kembali"
  const scorePattern = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10];
  const uraianList: HandcraftedUraian[] = [];

  // Default core "Tuliskan kembali" questions anchored on Pengertian, Contoh, Hafalkan
  const defaultUraian: HandcraftedUraian[] = [
    {
      soal: `Tuliskan kembali pengertian "${seed.pengertian.istilahUtama}" dengan bahasamu sendiri sesuai materi yang telah kamu hafalkan!`,
      kunci: `${seed.pengertian.istilahUtama} adalah ${seed.pengertian.definisi} (${seed.pengertian.penekanan})`,
      pedoman: 'Skor 10 jika definisi lengkap dan tepat; skor 6–8 jika inti benar tetapi kurang lengkap; skor 2–4 jika kurang tepat.',
      tulisKembali: true,
      garisJawaban: 3,
      indikator: `Menuliskan kembali pengertian ${seed.pengertian.istilahUtama}`,
    },
    {
      soal: `Sebutkan dan tuliskan kembali 3 contoh nyata "${seed.pengertian.istilahUtama}" yang ada di rumah, sekolah, atau lingkungan Sidoarjo/Porong!`,
      kunci: seed.contoh.slice(0, 3).map((c, i) => `${i + 1}. ${c.judul} (${c.konteks}): ${c.uraian}`).join(' '),
      pedoman: 'Skor 3 per contoh tepat dan jelas (+1 untuk kerapian konteks). Total 10.',
      tulisKembali: true,
      garisJawaban: 4,
      indikator: `Menyebutkan 3 contoh nyata ${seed.pengertian.istilahUtama}`,
    },
    {
      soal: `Tuliskan kembali poin hafalan tentang "${seed.hafalkan[0]?.judul || seed.subBabJudul}" beserta penjelasannya!`,
      kunci: `${seed.hafalkan[0]?.judul}: ${seed.hafalkan[0]?.isi}`,
      pedoman: 'Skor 10 jika judul dan isi hafalan sesuai materi; skor 5 jika hanya menyebut inti singkat.',
      tulisKembali: true,
      garisJawaban: 3,
    },
    {
      soal: `Tuliskan kembali poin hafalan tentang "${seed.hafalkan[1]?.judul || seed.subBabJudul}" dan berikan satu penerapannya!`,
      kunci: `${seed.hafalkan[1]?.judul}: ${seed.hafalkan[1]?.isi}. Penerapan: ${seed.contoh[0]?.uraian || 'diterapkan dalam kegiatan belajar sehari-hari'}.`,
      pedoman: 'Skor 6 untuk penjelasan tepat, skor 4 untuk contoh penerapan yang sesuai.',
      tulisKembali: true,
      garisJawaban: 3,
    },
    {
      soal: `Tuliskan kembali poin hafalan tentang "${seed.hafalkan[2]?.judul || seed.subBabJudul}" dan "${seed.hafalkan[3]?.judul || seed.subBabJudul}"!`,
      kunci: `1) ${seed.hafalkan[2]?.judul}: ${seed.hafalkan[2]?.isi} 2) ${seed.hafalkan[3]?.judul}: ${seed.hafalkan[3]?.isi}`,
      pedoman: 'Skor 5 untuk setiap poin hafalan yang ditulis lengkap dan benar.',
      tulisKembali: true,
      garisJawaban: 4,
    },
    {
      soal: `Tuliskan kembali arti dari 2 istilah penting berikut beserta contoh kalimatnya: "${seed.kosakata[0]?.istilah}" dan "${seed.kosakata[1]?.istilah}"!`,
      kunci: `1) ${seed.kosakata[0]?.istilah}: ${seed.kosakata[0]?.arti} (Contoh: ${seed.kosakata[0]?.contohKalimat}). 2) ${seed.kosakata[1]?.istilah}: ${seed.kosakata[1]?.arti} (Contoh: ${seed.kosakata[1]?.contohKalimat}).`,
      pedoman: 'Skor 5 per istilah (arti benar = 3, contoh kalimat tepat = 2).',
      tulisKembali: true,
      garisJawaban: 4,
    },
    {
      soal: `Tuliskan kembali 3 baris informasi penting dari tabel "${seed.tabel.judul}" dengan rapi!`,
      kunci: seed.tabel.baris.slice(0, 3).map((r) => `${r[0]} → ${r[1]}`).join('; '),
      pedoman: 'Skor 10 jika 3 baris informasi benar; skor 7 jika 2 baris; skor 4 jika 1 baris.',
      tulisKembali: true,
      garisJawaban: 4,
    },
    {
      soal: `Tuliskan kembali 2 poin penting dari rangkuman "${seed.subBabJudul}"!`,
      kunci: seed.rangkuman.slice(0, 2).map((r, i) => `${i + 1}. ${r}`).join(' '),
      pedoman: 'Skor 5 untuk setiap poin rangkuman yang tepat dan jelas.',
      tulisKembali: true,
      garisJawaban: 3,
    },
    {
      soal: seed.latihanBerpikir[0] || `Mengapa kita perlu memahami dan menerapkan ${seed.pengertian.istilahUtama} di lingkungan sekolah dan rumah? Jelaskan alasanmu!`,
      kunci: `Karena ${seed.pengertian.penekanan} Contoh penerapannya seperti ${seed.contoh[seed.contoh.length - 1]?.uraian || seed.contoh[0]?.uraian}.`,
      pedoman: 'Skor 10 jika alasan logis, relevan dengan materi, dan disertai contoh nyata.',
      tulisKembali: false,
      garisJawaban: 4,
    },
    {
      soal: seed.latihanBerpikir[1] || `Bagaimana cara kamu menerapkan materi "${seed.subBabJudul}" dalam kehidupan sehari-hari di Kecamatan Porong/Sidoarjo?`,
      kunci: `Dapat diterapkan dengan membiasakan ${seed.hafalkan[Math.min(4, seed.hafalkan.length - 1)]?.judul?.toLowerCase() || seed.pengertian.istilahUtama.toLowerCase()}, misalnya ${seed.contoh.find((c) => c.konteks.includes('Sidoarjo'))?.uraian || seed.contoh[0]?.uraian}.`,
      pedoman: 'Skor 10 jika jawaban runtut, kontekstual, dan mencerminkan pemahaman materi.',
      tulisKembali: false,
      garisJawaban: 4,
    },
  ];

  if (seed.uraianKhusus && seed.uraianKhusus.length > 0) {
    // Keep at least 6 tulisKembali from default/khusus, then append custom
    const custom = seed.uraianKhusus.slice(0, 10);
    for (const c of custom) uraianList.push(c);
    for (const d of defaultUraian) {
      if (uraianList.length >= 10) break;
      uraianList.push(d);
    }
  } else {
    uraianList.push(...defaultUraian);
  }

  const uraian: SoalUraian[] = uraianList.slice(0, 10).map((u, idx) => ({
    id: `${seed.id}-ur-${String(idx + 1).padStart(2, '0')}`,
    indikator: u.indikator || seed.atp[idx % Math.max(1, seed.atp.length)] || `Menuliskan kembali konsep ${seed.subBabJudul}`,
    soal: cleanText(u.soal),
    tulisKembali: u.tulisKembali ?? idx < 7,
    garisJawaban: u.garisJawaban ?? (idx >= 8 ? 4 : 3),
    skor: scorePattern[idx],
    kunci: cleanText(u.kunci),
    pedoman: u.pedoman || 'Skor penuh (10) jika jawaban tepat, lengkap, dan menggunakan bahasa yang jelas.',
  }));

  const sumber: SumberMeta[] = [
    seed.sumberBuku,
    {
      jenis: 'kurikulum',
      judul: 'Capaian Pembelajaran Fase C (SD/MI Kelas V–VI) Kurikulum Merdeka',
      penerbit: 'BSKAP Kemendikbudristek (No. 032/H/KR/2024)',
      tahun: 2024,
      halaman: 'Lampiran Fase C',
      url: 'https://kurikulum.kemdikbud.go.id',
    },
    ...(seed.sumberTambahan || []),
  ];

  return {
    id: seed.id,
    mapelId: seed.mapelId,
    mapelNama: seed.mapelNama,
    babNo: seed.babNo,
    babJudul: seed.babJudul,
    subBabNo: seed.subBabNo,
    subBabJudul: seed.subBabJudul,
    verifikasi: seed.verifikasi ?? true,
    catatanVerifikasi: seed.catatanVerifikasi,
    halamanBuku: seed.halamanBuku,
    modulPorong: 'Disusun selaras buku paket SIBI Kemendikbudristek, CP/ATP BSKAP No. 032/H/KR/2024, dan alur belajar modul pendamping ala Sigap Belajar (SIBER) Sidoarjo.',
    cp: seed.cp,
    atp: seed.atp,
    sumber,
    pengantarSuara: seed.pengantarSuara,
    pemantik: seed.pemantik,
    pengertian: seed.pengertian,
    contoh: seed.contoh,
    kosakata: seed.kosakata,
    penjelasan: seed.penjelasan,
    tabel: seed.tabel,
    rumus: seed.rumus,
    teksBacaan: seed.teksBacaan,
    artikel: seed.artikel,
    hafalkan: seed.hafalkan,
    latihanBerpikir: seed.latihanBerpikir,
    tahukahKamu: seed.tahukahKamu,
    persiapanSMP: seed.persiapanSMP,
    rangkuman: seed.rangkuman,
    gambar: seed.gambar,
    pilgan,
    uraian,
  };
}
