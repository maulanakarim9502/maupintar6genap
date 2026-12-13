import type {
  ChoiceKey,
  ContohItem,
  DifficultyLevel,
  GambarMeta,
  HafalanItem,
  KosakataItem,
  PenjelasanBagian,
  SoalPG,
  SoalUraian,
  SubBabData,
  SumberMeta,
  TabelMateri,
} from '../types/curriculum';

export interface HandcraftedPG {
  soal: string;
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

  // 1. Pengertian core concept question
  const kosArtiPool = seed.kosakata.map((k) => k.arti);
  const hafIsiPool = seed.hafalkan.map((h) => h.isi);
  const hafJudulPool = seed.hafalkan.map((h) => h.judul);

  pushUnique({
    soal: `Berdasarkan materi "${seed.subBabJudul}", pengertian yang paling tepat dari ${seed.pengertian.istilahUtama} adalah ....`,
    benar: seed.pengertian.definisi,
    salah: uniqueDistractors(
      seed.pengertian.definisi,
      [...kosArtiPool, ...hafIsiPool],
      [
        'Kegiatan yang dilakukan tanpa aturan atau tujuan yang jelas di luar lingkungan belajar.',
        'Peristiwa yang hanya terjadi di luar negeri dan tidak berkaitan dengan kehidupan sehari-hari.',
        'Aturan lama yang sudah tidak digunakan lagi dalam kehidupan bermasyarakat modern.',
      ],
      rand
    ),
    pembahasan: `${seed.pengertian.istilahUtama} berarti ${seed.pengertian.definisi}`,
    level: 'mudah',
    indikator: seed.atp[0] || `Menjelaskan pengertian ${seed.pengertian.istilahUtama}`,
  });

  // 2. Kosakata questions (up to 5 unique items)
  for (let i = 0; i < seed.kosakata.length && rawPG.length < 20; i++) {
    const k = seed.kosakata[i];
    const otherArti = seed.kosakata.filter((_, idx) => idx !== i).map((x) => x.arti);
    pushUnique({
      soal: `Istilah "${k.istilah}" dalam pembahasan ${seed.subBabJudul} memiliki arti ....`,
      benar: k.arti,
      salah: uniqueDistractors(
        k.arti,
        [...otherArti, ...hafIsiPool],
        [
          'Kebiasaan menunda pekerjaan sekolah sampai mendekati waktu ujian.',
          'Alat ukur panjang yang hanya dipakai untuk mengukur jalan raya.',
          'Nama kegiatan hiburan yang tidak berkaitan dengan topik pelajaran.',
        ],
        rand
      ),
      pembahasan: `Dalam tabel kosakata, "${k.istilah}" berarti ${k.arti}. Contohnya: ${k.contohKalimat}`,
      level: i < 2 ? 'mudah' : 'sedang',
      indikator: `Memahami kosakata penting pada ${seed.subBabJudul}`,
    });
  }

  // 3. Hafalkan concept matching questions
  for (let i = 0; i < seed.hafalkan.length && rawPG.length < 20; i++) {
    const h = seed.hafalkan[i];
    const otherJudul = seed.hafalkan.filter((_, idx) => idx !== i).map((x) => x.judul);
    pushUnique({
      soal: `Perhatikan pernyataan berikut: "${h.isi}". Poin inti tersebut menjelaskan tentang ....`,
      benar: h.judul,
      salah: uniqueDistractors(
        h.judul,
        [...otherJudul, ...seed.kosakata.map((k) => k.istilah)],
        [
          'Aturan lalu lintas umum',
          'Daftar piket harian kelas',
          'Jadwal libur akhir semester',
        ],
        rand
      ),
      pembahasan: `Pernyataan tersebut merupakan penjelasan langsung dari poin hafalan "${h.judul}".`,
      level: i % 2 === 0 ? 'sedang' : 'mudah',
      indikator: seed.atp[Math.min(i, seed.atp.length - 1)] || `Mengingat poin inti ${seed.subBabJudul}`,
    });
  }

  // 4. Contoh penerapan (termasuk konteks Sidoarjo/Porong)
  for (let i = 0; i < seed.contoh.length && rawPG.length < 20; i++) {
    const c = seed.contoh[i];
    const otherContoh = seed.contoh.filter((_, idx) => idx !== i).map((x) => x.judul);
    pushUnique({
      soal: `Pada konteks ${c.konteks}, kegiatan "${c.uraian}" merupakan contoh nyata dari ....`,
      benar: c.judul,
      salah: uniqueDistractors(
        c.judul,
        [...otherContoh, ...hafJudulPool],
        [
          'Sikap mengabaikan tugas bersama',
          'Tindakan yang merugikan lingkungan sekitar',
          'Perilaku tidak disiplin saat belajar',
        ],
        rand
      ),
      pembahasan: `Contoh tersebut adalah "${c.judul}" yang dapat diamati langsung di lingkungan ${c.konteks}.`,
      level: 'sedang',
      indikator: `Mengidentifikasi contoh penerapan ${seed.pengertian.istilahUtama} di lingkungan sekitar`,
    });
  }

  // 5. Tabel analisis questions (HOTS / literasi data)
  if (seed.tabel.baris.length >= 2 && seed.tabel.kolom.length >= 2) {
    for (let i = 0; i < seed.tabel.baris.length && rawPG.length < 20; i++) {
      const row = seed.tabel.baris[i];
      const col0 = seed.tabel.kolom[0];
      const col1 = seed.tabel.kolom[1];
      const otherCol1 = seed.tabel.baris.filter((_, idx) => idx !== i).map((r) => r[1]);
      pushUnique({
        soal: `Berdasarkan tabel "${seed.tabel.judul}", ${col1.toLowerCase()} yang sesuai untuk ${col0.toLowerCase()} "${row[0]}" adalah ....`,
        benar: row[1],
        salah: uniqueDistractors(
          row[1],
          [...otherCol1, ...hafIsiPool],
          [
            'Tidak memiliki hubungan dengan materi yang dipelajari.',
            'Hanya berlaku untuk siswa sekolah menengah atas.',
            'Tidak perlu diperhatikan dalam kehidupan sehari-hari.',
          ],
          rand
        ),
        pembahasan: `Sesuai tabel "${seed.tabel.judul}", baris "${row[0]}" berpasangan dengan "${row[1]}".`,
        level: i >= 2 ? 'sulit' : 'sedang',
        indikator: `Menganalisis informasi dari tabel ${seed.tabel.judul}`,
      });
    }
  }

  // 6. Reverse kosakata & rangkuman questions (penalaran) if still < 20
  for (let i = 0; i < seed.kosakata.length && rawPG.length < 20; i++) {
    const k = seed.kosakata[i];
    const otherTerms = seed.kosakata.filter((_, idx) => idx !== i).map((x) => x.istilah);
    pushUnique({
      soal: `Perhatikan kalimat berikut: "${k.contohKalimat}". Istilah kunci yang tepat sesuai makna "${k.arti}" adalah ....`,
      benar: k.istilah,
      salah: uniqueDistractors(
        k.istilah,
        [...otherTerms, ...hafJudulPool],
        ['Anekdot', 'Kronologi', 'Konveksi'],
        rand
      ),
      pembahasan: `Istilah yang memiliki arti "${k.arti}" dalam kalimat tersebut adalah "${k.istilah}".`,
      level: 'sulit',
      indikator: `Menerapkan istilah kunci dalam konteks kalimat`,
    });
  }

  for (let i = 0; i < seed.rangkuman.length && rawPG.length < 20; i++) {
    const r = seed.rangkuman[i];
    pushUnique({
      soal: `Pernyataan di bawah ini yang paling sesuai dengan rangkuman materi "${seed.subBabJudul}" poin ke-${i + 1} adalah ....`,
      benar: r,
      salah: uniqueDistractors(
        r,
        [
          `${seed.pengertian.istilahUtama} tidak perlu dipelajari karena tidak ada manfaatnya di kehidupan sehari-hari.`,
          `Siswa kelas 6 tidak boleh menerapkan ${seed.pengertian.istilahUtama} saat berada di rumah maupun di sekolah.`,
          `Pembelajaran ${seed.subBabJudul} hanya berisi hafalan nama kota tanpa memahami konsep utamanya.`,
          `Memahami ${seed.subBabJudul} membuat seseorang mengabaikan aturan kerja sama di masyarakat.`,
        ],
        [
          'Semua konsep dalam bab ini hanya berlaku pada malam hari.',
          'Materi ini tidak berkaitan dengan kehidupan di Sidoarjo.',
          'Konsep ini bertentangan dengan nilai-nilai pelajar Pancasila.',
        ],
        rand
      ),
      pembahasan: `Pernyataan yang benar sesuai rangkuman adalah: ${r}`,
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
