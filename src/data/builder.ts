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
  hots?: boolean;
  indikator?: string;
}

export interface HandcraftedUraian {
  soal: string;
  stimulus?: SoalStimulus;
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
const TOTAL_PG = 25;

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

function uniqueDistractors(
  correct: string,
  pool: string[],
  fallbacks: string[],
  rand: () => number
): [string, string, string] {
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

function extractFactSentence(paragraphs: string[]): string | null {
  // Prefer paragraph 2 or 3 (index 1+) for factual reading detail
  const candidates = paragraphs.length > 1 ? paragraphs.slice(1) : paragraphs;
  for (const para of candidates) {
    const sentences = para
      .split(/(?<=[.!?])\s+/)
      .map((s) => cleanText(s))
      .filter((s) => s.length >= 35 && s.length <= 185);
    if (sentences.length > 0) {
      return sentences[0];
    }
  }
  const first = cleanText(candidates[0] || paragraphs[0] || '');
  if (!first) return null;
  return first.length > 180 ? first.slice(0, 177).trim() + '...' : first;
}

export function buildSubBab(seed: SubBabSeed): SubBabData {
  const seedHash = hashString(seed.id + '_v2_25hots');
  const rand = seededRand(seedHash);

  const readingTitle = seed.teksBacaan?.judul || seed.artikel?.judul;
  const readingParagraphs = seed.teksBacaan?.isi?.length
    ? seed.teksBacaan.isi
    : seed.artikel?.isi || [];

  // Upgrade any handcrafted stimulus referencing teksBacaan to use the FULL multi-paragraph passage
  const rawPG: HandcraftedPG[] = seed.pilganKhusus.map((q) => {
    const updated = { ...q, hots: q.hots ?? q.level === 'sulit' };
    if (
      updated.stimulus?.jenis === 'teks' &&
      readingParagraphs.length >= 3 &&
      seed.teksBacaan?.judul &&
      (updated.stimulus.judul === seed.teksBacaan.judul ||
        updated.stimulus.judul?.toLowerCase().includes(seed.teksBacaan.judul.toLowerCase().slice(0, 14)))
    ) {
      updated.stimulus = {
        ...updated.stimulus,
        judul: seed.teksBacaan.judul,
        paragraf: readingParagraphs,
      };
    }
    return updated;
  });

  const usedStems = new Set(rawPG.map((q) => cleanText(q.soal).toLowerCase()));

  const pushUnique = (q: HandcraftedPG) => {
    if (rawPG.length >= TOTAL_PG) return;
    const key = cleanText(q.soal).toLowerCase();
    if (usedStems.has(key)) return;
    usedStems.add(key);
    rawPG.push({ ...q, hots: q.hots ?? q.level === 'sulit' });
  };

  const isEnglish = seed.mapelId === 'bing';
  const kosArtiPool = seed.kosakata.map((k) => k.arti);
  const hafIsiPool = seed.hafalkan.map((h) => h.isi);
  const hafJudulPool = seed.hafalkan.map((h) => h.judul);
  const hafFullPool = seed.hafalkan.map((h) => `${h.judul}: ${h.isi}`);
  const hasGambarStimulus = rawPG.some((q) => q.stimulus?.jenis === 'gambar');

  // 1. Stimulus Teks Bacaan Panjang (target minimal 3 soal berbasis bacaan panjang: gagasan pokok, fakta detail, HOTS simpulan & aplikasi)
  if (readingTitle && readingParagraphs.length > 0) {
    const fullReadingStimulus: SoalStimulus = {
      jenis: 'teks',
      judul: readingTitle,
      paragraf: readingParagraphs,
    };

    const existingTeksCount = rawPG.filter((q) => q.stimulus?.jenis === 'teks').length;
    const intiBacaan =
      seed.artikel?.pesanInti || seed.pengertian.penekanan || seed.rangkuman[0];

    if (existingTeksCount === 0) {
      pushUnique({
        soal: `Bacalah teks bacaan panjang "${readingTitle}" di atas dengan saksama! Gagasan utama yang paling tepat merangkum keseluruhan isi bacaan tersebut adalah ....`,
        stimulus: fullReadingStimulus,
        benar: intiBacaan,
        salah: uniqueDistractors(
          intiBacaan,
          [...kosArtiPool],
          [
            `Siswa tidak perlu memahami isi bacaan ${seed.subBabJudul} dalam kehidupan sehari-hari.`,
            `Bacaan tersebut hanya membahas jadwal olahraga tanpa kaitan dengan materi kelas 6.`,
            `Semua konsep pada bacaan hanya berlaku di luar negeri dan tidak relevan di Sidoarjo.`,
          ],
          rand
        ),
        pembahasan: `Berdasarkan bacaan panjang "${readingTitle}", gagasan utamanya adalah: ${intiBacaan}`,
        level: 'sedang',
        indikator: `Menemukan gagasan utama dari bacaan panjang ${seed.subBabJudul}`,
      });
    }

    // Soal Bacaan Panjang #2: Detail informasi tersurat dari paragraf lanjutan
    const detailFact = extractFactSentence(readingParagraphs);
    if (detailFact) {
      const enFalsePool = [
        `None of the students or teachers in "${readingTitle}" made any effort to learn or prepare well.`,
        `The passage states that Grade 6 students completely rejected school activities and community rules.`,
        `According to the text, everyone forgot all plans and refused to communicate with family or friends.`,
      ];
      const idFalsePool = [
        `Semua tokoh pada bacaan "${readingTitle}" menolak bekerja sama dan mengabaikan materi ${seed.subBabJudul}.`,
        `Isi bacaan menegaskan bahwa kegiatan pada "${readingTitle}" dilarang dilakukan oleh siswa kelas VI di Sidoarjo.`,
        `Dalam bacaan tersebut dinyatakan bahwa konsep ${seed.pengertian.istilahUtama} tidak memiliki manfaat apa pun.`,
      ];
      pushUnique({
        soal: `[Bacaan Panjang] Perhatikan kembali isi bacaan "${readingTitle}" di atas! Informasi tersurat yang BENAR dan sesuai dengan fakta dalam bacaan tersebut adalah ....`,
        stimulus: fullReadingStimulus,
        benar: detailFact,
        salah: uniqueDistractors(
          detailFact,
          [],
          isEnglish ? enFalsePool : idFalsePool,
          rand
        ),
        pembahasan: `Pernyataan "${detailFact}" tertulis langsung dalam paragraf bacaan panjang "${readingTitle}".`,
        level: 'sedang',
        indikator: `Mengidentifikasi fakta tersurat pada bacaan panjang ${seed.subBabJudul}`,
      });
    }

    // Soal Bacaan Panjang #3 (HOTS): Analisis simpulan / penalaran berbasis bacaan
    const hotsConclusion =
      cleanText(seed.rangkuman[0] || '') !== cleanText(intiBacaan)
        ? seed.rangkuman[0]
        : seed.pengertian.penekanan;
    pushUnique({
      soal: `[HOTS · Bacaan Panjang] Cermati keseluruhan bacaan "${readingTitle}" di atas dan hubungkan dengan konsep "${seed.pengertian.istilahUtama}"! Kesimpulan analitis yang paling logis dan tepat adalah ....`,
      stimulus: fullReadingStimulus,
      benar: hotsConclusion,
      salah: uniqueDistractors(
        hotsConclusion,
        [...kosArtiPool],
        [
          `Penerapan ${seed.pengertian.istilahUtama} cukup dihafalkan sesaat sebelum ulangan tanpa dipahami maknanya.`,
          `Kegiatan pada bacaan "${readingTitle}" membuktikan aturan dan ilmu pengetahuan tidak berpengaruh pada hasil belajar.`,
          `Kesimpulan bacaan tersebut adalah siswa sebaiknya menunda tugas dan bekerja tanpa perencanaan.`,
        ],
        rand
      ),
      pembahasan: `Analisis menyeluruh terhadap bacaan "${readingTitle}" mengarah pada kesimpulan: ${hotsConclusion}`,
      level: 'sulit',
      hots: true,
      indikator: `Menganalisis dan menyimpulkan isi bacaan panjang (HOTS)`,
    });

    // Soal Bacaan Panjang #4 (HOTS): Penerapan tindak lanjut berdasarkan bacaan
    const c0 = seed.contoh[0];
    if (c0) {
      const appAnswer = `${c0.judul}: ${c0.uraian}`;
      pushUnique({
        soal: `[HOTS · Bacaan Panjang] Berdasarkan pesan dan situasi dalam bacaan "${readingTitle}", tindakan nyata terbaik yang dapat diterapkan siswa di lingkungan ${c0.konteks} adalah ....`,
        stimulus: fullReadingStimulus,
        benar: appAnswer,
        salah: uniqueDistractors(
          appAnswer,
          [],
          [
            `Mengabaikan aturan yang telah disepakati bersama dan bertindak sesuka hati di ${c0.konteks}.`,
            `Menunggu orang lain menyelesaikan semua masalah tanpa ikut berkontribusi.`,
            `Menganggap isi bacaan "${readingTitle}" tidak berhubungan dengan kegiatan di ${c0.konteks}.`,
          ],
          rand
        ),
        pembahasan: `Penerapan yang paling sesuai dengan isi bacaan "${readingTitle}" di lingkungan ${c0.konteks} adalah ${appAnswer}`,
        level: 'sulit',
        hots: true,
        indikator: `Menerapkan nilai dan konsep dari bacaan panjang ke situasi nyata (HOTS)`,
      });
    }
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

  // 3. Stimulus Tabel (lookup + HOTS analisis perbandingan tabel)
  if (seed.tabel.baris.length >= 2 && seed.tabel.kolom.length >= 2) {
    const tableStimulus: SoalStimulus = {
      jenis: 'tabel',
      judul: seed.tabel.judul,
      kolom: seed.tabel.kolom,
      baris: seed.tabel.baris,
    };

    const existingTableQ = rawPG.filter((q) => q.stimulus?.jenis === 'tabel').length;
    const lookupLimit = existingTableQ > 0 ? 1 : 2;
    for (let i = 0; i < Math.min(lookupLimit, seed.tabel.baris.length) && rawPG.length < TOTAL_PG; i++) {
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
        level: i >= 1 ? 'sedang' : 'mudah',
        indikator: `Membaca dan mengidentifikasi isi tabel ${seed.tabel.judul}`,
      });
    }

    // Tambah 1 soal HOTS analisis tabel (memadukan beberapa kolom / membandingkan baris)
    const rowHots = seed.tabel.baris[Math.min(seed.tabel.baris.length - 1, 2)];
    const col0 = seed.tabel.kolom[0];
    const col1 = seed.tabel.kolom[1];
    const col2 = seed.tabel.kolom[2];
    const hotsTableAnswer = col2
      ? `${rowHots[0]} — ${rowHots[1]} — ${rowHots[2]}`
      : `${rowHots[0]} selalu berpasangan dengan ${rowHots[1]}`;
    const wrongTableCombos = seed.tabel.baris
      .filter((r) => r !== rowHots)
      .map((r, idx) => {
        const swap = seed.tabel.baris[(idx + 1) % seed.tabel.baris.length];
        return col2 ? `${r[0]} — ${swap[1]} — ${r[2]}` : `${r[0]} selalu berpasangan dengan ${swap[1]}`;
      });
    pushUnique({
      soal: `[HOTS · Analisis Tabel] Cermati seluruh informasi pada tabel "${seed.tabel.judul}" di atas! Padanan informasi ${col2 ? `${col0}, ${col1}, dan ${col2}` : `${col0} dan ${col1}`} yang PALING TEPAT dan konsisten adalah ....`,
      stimulus: tableStimulus,
      benar: hotsTableAnswer,
      salah: uniqueDistractors(
        hotsTableAnswer,
        wrongTableCombos,
        [
          `${seed.tabel.baris[0][0]} — tidak memiliki hubungan dengan materi kelas 6`,
          `${seed.tabel.baris[1][0]} — bertentangan dengan ${seed.tabel.baris[0][1]}`,
          'Semua data pada tabel bersifat acak dan tidak perlu diperhatikan',
        ],
        rand
      ),
      pembahasan: `Analisis baris pada tabel "${seed.tabel.judul}" menunjukkan padanan tepat adalah "${hotsTableAnswer}".`,
      level: 'sulit',
      hots: true,
      indikator: `Menganalisis dan memadukan data antar-kolom pada tabel (HOTS)`,
    });
  }

  // 4. HOTS Eksplisit (diprioritaskan agar setiap sub-bab selalu memiliki minimal 5-6 soal HOTS)
  if (rawPG.length < TOTAL_PG && seed.persiapanSMP) {
    pushUnique({
      soal: `[HOTS] Mengapa penguasaan materi "${seed.subBabJudul}" (${seed.pengertian.istilahUtama}) penting sebagai bekal siswa kelas 6 menuju SMP/MTs maupun kehidupan nyata?`,
      benar: seed.persiapanSMP,
      salah: uniqueDistractors(
        seed.persiapanSMP,
        [],
        [
          `Karena materi ${seed.subBabJudul} hanya perlu diingat selama satu hari ujian saja lalu dilupakan.`,
          `Agar siswa tidak perlu lagi belajar materi lanjutan saat duduk di bangku SMP/MTs.`,
          `Sebab aturan di sekolah menengah melarang penggunaan konsep ${seed.pengertian.istilahUtama}.`,
        ],
        rand
      ),
      pembahasan: `Keterkaitan jangka panjang materi ini: ${seed.persiapanSMP}`,
      level: 'sulit',
      hots: true,
      indikator: `Mengevaluasi manfaat jangka panjang materi menuju jenjang berikutnya (HOTS)`,
    });
  }

  if (rawPG.length < TOTAL_PG && hafFullPool.length >= 3) {
    const wrongStatement = `${seed.pengertian.istilahUtama} tidak memiliki aturan, konsep dasar, maupun manfaat sama sekali bagi siswa SD/MI.`;
    pushUnique({
      soal: `[HOTS] Perhatikan pernyataan-pernyataan tentang "${seed.subBabJudul}" berikut! Semua pernyataan di bawah ini BENAR sesuai kotak Hafalkan, KECUALI ....`,
      benar: wrongStatement,
      salah: [hafFullPool[0], hafFullPool[1], hafFullPool[2]],
      pembahasan: `Tiga pernyataan lainnya adalah poin hafalan yang benar, sedangkan pernyataan "${wrongStatement}" jelas keliru.`,
      level: 'sulit',
      hots: true,
      indikator: `Menganalisis kebenaran dan menemukan pernyataan yang keliru (HOTS)`,
    });
  }

  if (rawPG.length < TOTAL_PG && seed.tahukahKamu) {
    const factHighlight = seed.rangkuman[seed.rangkuman.length - 1] || seed.pengertian.penekanan;
    pushUnique({
      soal: `[HOTS] Perhatikan fakta pengayaan berikut: "${seed.tahukahKamu}". Prinsip belajar pada materi "${seed.subBabJudul}" yang paling selaras dengan fakta tersebut adalah ....`,
      benar: factHighlight,
      salah: uniqueDistractors(
        factHighlight,
        [],
        [
          `Fakta ilmiah tidak perlu dipelajari siswa SD karena hanya membingungkan.`,
          `Konsep ${seed.pengertian.istilahUtama} bertentangan dengan fakta pengayaan di atas.`,
          `Siswa sebaiknya menghafal tanpa mencari hubungan dengan fenomena sekitar.`,
        ],
        rand
      ),
      pembahasan: `Fakta pengayaan tersebut memperkuat prinsip utama: ${factHighlight}`,
      level: 'sulit',
      hots: true,
      indikator: `Menghubungkan fakta pengayaan dengan konsep inti materi (HOTS)`,
    });
  }

  // 5. Pengertian inti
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

  // 6. Kosakata penting
  for (let i = 0; i < seed.kosakata.length && rawPG.length < TOTAL_PG; i++) {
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

  // 7. Kotak Hafalkan
  for (let i = 0; i < seed.hafalkan.length && rawPG.length < TOTAL_PG; i++) {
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

  // 8. Penerapan / Contoh Nyata
  for (let i = 0; i < seed.contoh.length && rawPG.length < TOTAL_PG; i++) {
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

  // 9. Penalaran Istilah dalam Kalimat (HOTS) & Kesimpulan Rangkuman hingga tepat 25 soal
  for (let i = 0; i < seed.kosakata.length && rawPG.length < TOTAL_PG; i++) {
    const k = seed.kosakata[i];
    const otherTerms = seed.kosakata.filter((_, idx) => idx !== i).map((x) => x.istilah);
    pushUnique({
      soal: `[HOTS] Cermati kalimat berikut: "${k.contohKalimat}". Istilah kunci yang maknanya paling tepat menggambarkan "${k.arti}" adalah ....`,
      benar: k.istilah,
      salah: uniqueDistractors(
        k.istilah,
        [...otherTerms, ...hafJudulPool],
        ['Anekdot', 'Kronologi', 'Konveksi'],
        rand
      ),
      pembahasan: `Dalam konteks kalimat tersebut, kata kunci yang berarti "${k.arti}" adalah "${k.istilah}".`,
      level: 'sulit',
      hots: true,
      indikator: `Menerapkan dan menalar istilah kunci dalam konteks kalimat (HOTS)`,
    });
  }

  for (let i = 0; i < seed.rangkuman.length && rawPG.length < TOTAL_PG; i++) {
    const r = seed.rangkuman[i];
    pushUnique({
      soal: `[HOTS] Evaluasi kesimpulan manakah yang paling tepat mengenai "${seed.subBabJudul}" berdasarkan keseluruhan materi?`,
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
      pembahasan: `Kesimpulan yang paling tepat sesuai rangkuman adalah: ${r}`,
      level: 'sulit',
      hots: true,
      indikator: `Menyimpulkan dan mengevaluasi isi pokok ${seed.subBabJudul} (HOTS)`,
    });
  }

  // Safety extra slot from Hafalkan isi -> judul (if any sub-bab still < 25)
  for (let i = 0; i < seed.hafalkan.length && rawPG.length < TOTAL_PG; i++) {
    const h = seed.hafalkan[i];
    const otherIsi = seed.hafalkan.filter((_, idx) => idx !== i).map((x) => x.isi);
    pushUnique({
      soal: `Dalam poin hafalan "${h.judul}" pada bab ${seed.subBabJudul}, penjelasan inti yang harus diingat siswa adalah ....`,
      benar: h.isi,
      salah: uniqueDistractors(
        h.isi,
        [...otherIsi, ...kosArtiPool],
        [
          'Tidak ada aturan khusus yang harus diperhatikan siswa pada bagian ini.',
          'Materi ini tidak diujikan dan tidak perlu dipahami lebih lanjut.',
          'Hanya berlaku apabila kondisi cuaca sedang hujan lebat.',
        ],
        rand
      ),
      pembahasan: `Poin hafalan "${h.judul}" menegaskan bahwa ${h.isi}`,
      level: 'sedang',
      indikator: `Menjelaskan kembali isi poin hafalan ${h.judul}`,
    });
  }

  // Balance target answer keys evenly for 25 questions: 6, 6, 6, 7 (rotating extra slot deterministically)
  const extraKey = KEYS[seedHash % 4];
  const baseKeyPool: ChoiceKey[] = [
    'A', 'A', 'A', 'A', 'A', 'A',
    'B', 'B', 'B', 'B', 'B', 'B',
    'C', 'C', 'C', 'C', 'C', 'C',
    'D', 'D', 'D', 'D', 'D', 'D',
    extraKey,
  ];
  const targetKeys: ChoiceKey[] = shuffleWithRand(baseKeyPool, rand);

  const pilgan: SoalPG[] = rawPG.slice(0, TOTAL_PG).map((q, idx) => {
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
      hots: q.hots ?? q.level === 'sulit',
    };
  });

  // Build reusable Table & Image stimuli so both Pilgan & Uraian share accurate multimodal prompts
  const preferredImg = seed.gambar.find((g) => !g.file && g.svgKind) || seed.gambar[0];
  const imageStimulus: SoalStimulus | undefined =
    preferredImg && (preferredImg.file || preferredImg.svgKind)
      ? {
          jenis: 'gambar',
          judul: seed.subBabJudul,
          gambarFile: preferredImg.file || undefined,
          svgKind: preferredImg.file ? undefined : preferredImg.svgKind,
          keterangan: preferredImg.caption,
        }
      : undefined;

  const tableStimulus: SoalStimulus | undefined =
    seed.tabel.baris.length >= 2 && seed.tabel.kolom.length >= 2
      ? {
          jenis: 'tabel',
          judul: seed.tabel.judul,
          kolom: seed.tabel.kolom,
          baris: seed.tabel.baris,
        }
      : undefined;

  const fullReadingStimulusForUraian: SoalStimulus | undefined =
    readingTitle && readingParagraphs.length > 0
      ? {
          jenis: 'teks',
          judul: readingTitle,
          paragraf: readingParagraphs,
        }
      : undefined;

  // Build EXACTLY 10 Soal Uraian totaling EXACTLY 100 points, min 6 "tulis kembali",
  // AND guaranteed multimodal stimuli: gambar + tabel + teks cerita/bacaan!
  const scorePattern = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10];
  const firstTableRows = seed.tabel.baris.slice(0, 3).map((r) => `${r[0]} → ${r[1]}`).join('; ');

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
      soal: `Tuliskan kembali poin hafalan tentang "${seed.hafalkan[0]?.judul || seed.subBabJudul}" dan "${seed.hafalkan[1]?.judul || seed.subBabJudul}" beserta satu contoh penerapannya!`,
      kunci: `1) ${seed.hafalkan[0]?.judul}: ${seed.hafalkan[0]?.isi} 2) ${seed.hafalkan[1]?.judul}: ${seed.hafalkan[1]?.isi}. Penerapan: ${seed.contoh[0]?.uraian || 'diterapkan dalam kegiatan belajar sehari-hari'}.`,
      pedoman: 'Skor 6 untuk dua poin hafalan tepat, skor 4 untuk contoh penerapan yang sesuai.',
      tulisKembali: true,
      garisJawaban: 4,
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
      soal: `[Tabel · Literasi Data] Perhatikan tabel "${seed.tabel.judul}" di atas! Tuliskan kembali 3 baris informasi penting dari tabel tersebut beserta satu simpulan utama datanya!`,
      stimulus: tableStimulus,
      kunci: `Tiga baris tabel: ${firstTableRows}. Simpulan: tabel merangkum komponen penting ${seed.subBabJudul} secara terstruktur dan memudahkan perbandingan antardata.`,
      pedoman: 'Skor 7 jika 3 baris informasi tabel ditulis benar; skor 3 untuk simpulan perbandingan yang tepat.',
      tulisKembali: true,
      garisJawaban: 4,
      indikator: `Membaca dan merangkum data tabel ${seed.tabel.judul}`,
    },
    {
      soal: `[Gambar · Literasi Visual] Amati gambar/diagram "${seed.subBabJudul}" di atas! Jelaskan bagian atau konsep utama yang ditunjukkan ilustrasi tersebut dengan kata-katamu sendiri!`,
      stimulus: imageStimulus,
      kunci: `Ilustrasi menggambarkan "${preferredImg?.caption || seed.subBabJudul}". Konsep intinya berkaitan dengan ${seed.pengertian.istilahUtama}: ${seed.pengertian.penekanan}`,
      pedoman: 'Skor 10 jika pengamatan visual akurat dan terhubung langsung dengan konsep materi.',
      tulisKembali: true,
      garisJawaban: 4,
      indikator: `Menjelaskan konsep materi berdasarkan pengamatan gambar/diagram`,
    },
    {
      soal: `[Teks Bacaan · Literasi] Bacalah teks "${readingTitle || seed.subBabJudul}" di atas dengan saksama! Tuliskan gagasan pokok bacaan dan dua informasi fakta penting dari teks tersebut!`,
      stimulus: fullReadingStimulusForUraian,
      kunci: `Gagasan pokok: ${seed.artikel?.pesanInti || seed.pengertian.penekanan}. Fakta penting: ${extractFactSentence(readingParagraphs) || seed.rangkuman[0]}`,
      pedoman: 'Skor 5 untuk gagasan pokok tepat, skor 5 untuk dua fakta akurat dari bacaan.',
      tulisKembali: false,
      garisJawaban: 4,
      indikator: `Menemukan gagasan pokok dan fakta dari teks bacaan panjang`,
    },
    {
      soal: `[Tabel & Penalaran] Cermati kembali tabel "${seed.tabel.judul}" di atas! ${seed.latihanBerpikir[0] || `Mengapa perbedaan data pada tabel ${seed.tabel.judul} penting dipahami dalam praktik sehari-hari?`}`,
      stimulus: tableStimulus,
      kunci: `Berdasarkan tabel (${firstTableRows}), ${seed.pengertian.penekanan} Contoh penerapannya: ${seed.contoh[seed.contoh.length - 1]?.uraian || seed.contoh[0]?.uraian}.`,
      pedoman: 'Skor 10 jika alasan logis, mengaitkan data tabel dengan konsep materi, serta disertai contoh nyata.',
      tulisKembali: false,
      garisJawaban: 4,
      indikator: `Menganalisis data tabel dan menerapkannya pada masalah nyata`,
    },
    {
      soal: `[Teks Cerita & HOTS] Hubungkan isi bacaan "${readingTitle || seed.subBabJudul}" di atas dengan pertanyaan berikut: ${seed.latihanBerpikir[1] || `Bagaimana cara kamu menerapkan materi "${seed.subBabJudul}" di sekolah maupun lingkungan Porong/Sidoarjo?`}`,
      stimulus: fullReadingStimulusForUraian,
      kunci: `Penerapan selaras bacaan: membiasakan ${seed.hafalkan[Math.min(4, seed.hafalkan.length - 1)]?.judul?.toLowerCase() || seed.pengertian.istilahUtama.toLowerCase()}, misalnya ${seed.contoh.find((c) => c.konteks.includes('Sidoarjo'))?.uraian || seed.contoh[0]?.uraian}.`,
      pedoman: 'Skor 10 jika jawaban runtut, kontekstual, dan selaras pesan bacaan.',
      tulisKembali: false,
      garisJawaban: 4,
      indikator: `Menghubungkan teks bacaan dengan penerapan nyata di sekitar siswa`,
    },
  ];

  const uraianList: HandcraftedUraian[] = [];
  if (seed.uraianKhusus && seed.uraianKhusus.length > 0) {
    const custom = seed.uraianKhusus.slice(0, 10).map((c) => ({ ...c }));
    // Prioritize keeping at least 1 tabel, 1 gambar, 1 teks stimulus plus enough tulisKembali items (>=6)
    const priorityDefaults = [
      defaultUraian[5], // tabel (tulisKembali: true)
      defaultUraian[6], // gambar (tulisKembali: true)
      defaultUraian[7], // teks (tulisKembali: false)
      defaultUraian[0], // tulisKembali: true
      defaultUraian[1], // tulisKembali: true
      defaultUraian[2], // tulisKembali: true
      defaultUraian[3], // tulisKembali: true
      defaultUraian[4], // tulisKembali: true
      defaultUraian[8], // tabel analisis
      defaultUraian[9], // teks HOTS
    ];
    for (const c of custom) uraianList.push(c);
    for (const d of priorityDefaults) {
      if (uraianList.length >= 10) break;
      uraianList.push(d);
    }
    // Guarantee every required stimulus type exists even if custom filled all 10 slots
    const hasKinds = (kind: SoalStimulus['jenis']) => uraianList.some((u) => u.stimulus?.jenis === kind);
    if (!hasKinds('tabel') && tableStimulus) {
      uraianList[Math.min(5, uraianList.length - 1)].stimulus = tableStimulus;
    }
    if (!hasKinds('gambar') && imageStimulus) {
      uraianList[Math.min(6, uraianList.length - 1)].stimulus = imageStimulus;
    }
    if (!hasKinds('teks') && fullReadingStimulusForUraian) {
      uraianList[Math.min(7, uraianList.length - 1)].stimulus = fullReadingStimulusForUraian;
    }
  } else {
    uraianList.push(...defaultUraian);
  }

  const uraian: SoalUraian[] = uraianList.slice(0, 10).map((u, idx) => ({
    id: `${seed.id}-ur-${String(idx + 1).padStart(2, '0')}`,
    indikator: u.indikator || seed.atp[idx % Math.max(1, seed.atp.length)] || `Menuliskan kembali konsep ${seed.subBabJudul}`,
    soal: cleanText(u.soal),
    stimulus: u.stimulus,
    tulisKembali: u.tulisKembali ?? idx < 7,
    garisJawaban: u.garisJawaban ?? (idx >= 8 ? 4 : 3),
    skor: scorePattern[idx],
    kunci: cleanText(u.kunci),
    pedoman: u.pedoman || 'Skor penuh (10) jika jawaban tepat, lengkap, dan menggunakan bahasa yang jelas.',
  }));

  // Ensure broad yet concise >= 2 explanation sections across every sub-bab
  const enrichedPenjelasan = [...seed.penjelasan];
  if (enrichedPenjelasan.length < 2) {
    const contohRingkas = seed.contoh
      .slice(0, 3)
      .map((c) => `${c.konteks}: ${c.judul} — ${c.uraian}`);
    enrichedPenjelasan.push({
      subjudul: '2. Wawasan Luas, Penerapan & Trik Anti-Salah Paham',
      paragraf: [
        `Inti konsep yang perlu dikuasai: ${seed.pengertian.penekanan} ${seed.tahukahKamu ? `Fakta wawasan: ${seed.tahukahKamu}` : ''}`.trim(),
        `Bekal menuju SMP/MTs: ${seed.persiapanSMP}`,
      ],
      poin: contohRingkas,
    });
  }

  // Tightly link Book (SIBI/Kemenag), SIBER Companion Module, Article & Curriculum metadata
  const siberSource: SumberMeta = {
    jenis: 'modul-lokal',
    judul: `Modul Pendamping Sigap Belajar (SIBER) Kelas VI Semester Genap — ${seed.subBabJudul}`,
    penerbit: 'Tim Pendamping Belajar SIBER Kabupaten Sidoarjo',
    tahun: 2025,
    halaman: seed.halamanBuku,
  };
  const articleSource: SumberMeta = {
    jenis: 'artikel',
    judul: seed.artikel?.judul || `Artikel Pemahaman Konsep: ${seed.subBabJudul}`,
    penerbit: 'Artikel Ringkas Gaya Ruangguru & Zenius — MauPintar',
    tahun: 2025,
    halaman: 'Inti Materi, Analogi & Contoh Nyata',
  };

  const extraSources = [...(seed.sumberTambahan || [])];
  const mergedPublicSources: SumberMeta[] = [seed.sumberBuku];
  const seenTitles = new Set([seed.sumberBuku.judul.toLowerCase()]);
  for (const candidate of [siberSource, articleSource, ...extraSources]) {
    const norm = candidate.judul.toLowerCase();
    if (!seenTitles.has(norm)) {
      seenTitles.add(norm);
      mergedPublicSources.push(candidate);
    }
  }

  const sumber: SumberMeta[] = [
    ...mergedPublicSources,
    {
      jenis: 'kurikulum',
      judul: 'Capaian Pembelajaran Fase C (SD/MI Kelas V–VI) Kurikulum Merdeka',
      penerbit: 'Kemendikbudristek',
      tahun: 2024,
      halaman: 'Lampiran Fase C',
      url: 'https://kurikulum.kemdikbud.go.id',
    },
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
    modulPorong: 'Selaras Tujuan Pembelajaran (TP), buku paket resmi SIBI/Kemenag, artikel pemahaman materi, dan modul pendamping Sigap Belajar (SIBER) Sidoarjo.',
    cp: seed.cp,
    atp: seed.atp,
    sumber,
    pengantarSuara: seed.pengantarSuara,
    pemantik: seed.pemantik,
    pengertian: seed.pengertian,
    contoh: seed.contoh,
    kosakata: seed.kosakata,
    penjelasan: enrichedPenjelasan,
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
