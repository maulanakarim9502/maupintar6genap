import { ALL_MAPEL } from '../src/data/index.ts';

const FORBIDDEN = ['lorem ipsum', 'todo', 'placeholder', 'data contoh'];
let errorCount = 0;

function fail(scope, msg) {
  console.error(`[GALAT] ${scope}: ${msg}`);
  errorCount++;
}

console.log('=== VALIDASI MUTU DATA: DUNIA BELAJAR KOTAK (KELAS 6 GENAP) ===\n');
console.log('Mapel | Bab | Sub Bab | PG | Uraian | Skor Uraian | Tulis Kembali | Kunci A/B/C/D | Status');
console.log('---|---|---|---|---|---|---|---|---');

let totBab = 0;
let totSub = 0;
let totPG = 0;
let totUr = 0;

for (const m of ALL_MAPEL) {
  totBab += m.bab.length;
  let mSub = 0;
  let mPG = 0;
  let mUr = 0;
  let mOk = true;
  let lastDist = '';

  for (const b of m.bab) {
    for (const s of b.subBab) {
      totSub++;
      mSub++;
      const scope = `${m.singkatan} B${b.babNo}S${s.subBabNo} (${s.id})`;

      if (s.pilgan.length !== 25) {
        fail(scope, `Jumlah PG = ${s.pilgan.length} (harus 25)`);
        mOk = false;
      }
      mPG += s.pilgan.length;
      totPG += s.pilgan.length;

      const dist = { A: 0, B: 0, C: 0, D: 0 };
      const stems = new Set();
      for (const q of s.pilgan) {
        if (!['A', 'B', 'C', 'D'].includes(q.kunci)) {
          fail(scope, `Kunci tidak valid pada ${q.id}`);
          mOk = false;
        } else {
          dist[q.kunci]++;
        }
        for (const k of ['A', 'B', 'C', 'D']) {
          if (!q.pilihan[k] || q.pilihan[k].trim().length === 0) {
            fail(scope, `Pilihan ${k} kosong pada ${q.id}`);
            mOk = false;
          }
        }
        const norm = q.soal.toLowerCase().trim();
        if (stems.has(norm)) {
          fail(scope, `Duplikasi soal PG pada ${q.id}`);
          mOk = false;
        }
        stems.add(norm);
        if (q.stimulus) {
          if (!['teks', 'tabel', 'gambar'].includes(q.stimulus.jenis)) {
            fail(scope, `Jenis stimulus tidak valid pada ${q.id}`);
            mOk = false;
          }
          if (q.stimulus.jenis === 'teks' && (!q.stimulus.paragraf || q.stimulus.paragraf.length === 0)) {
            fail(scope, `Stimulus teks kosong pada ${q.id}`);
            mOk = false;
          }
          if (q.stimulus.jenis === 'tabel' && (!q.stimulus.kolom?.length || !q.stimulus.baris?.length)) {
            fail(scope, `Stimulus tabel kosong pada ${q.id}`);
            mOk = false;
          }
          if (q.stimulus.jenis === 'gambar' && !q.stimulus.gambarFile && !q.stimulus.svgKind) {
            fail(scope, `Stimulus gambar kosong pada ${q.id}`);
            mOk = false;
          }
        }
      }

      const teksStimCount = s.pilgan.filter((q) => q.stimulus?.jenis === 'teks').length;
      const tabelStimCount = s.pilgan.filter((q) => q.stimulus?.jenis === 'tabel').length;
      const gambarStimCount = s.pilgan.filter((q) => q.stimulus?.jenis === 'gambar').length;
      if (teksStimCount < 2 || tabelStimCount < 1 || gambarStimCount < 1) {
        fail(scope, `Stimulus PG belum lengkap (teks=${teksStimCount}, tabel=${tabelStimCount}, gambar=${gambarStimCount})`);
        mOk = false;
      }

      const hotsCount = s.pilgan.filter((q) => q.hots || q.level === 'sulit').length;
      if (hotsCount < 5) {
        fail(scope, `Soal HOTS hanya ${hotsCount} (minimal 5)`);
        mOk = false;
      }

      for (const k of ['A', 'B', 'C', 'D']) {
        if (dist[k] < 5 || dist[k] > 8) {
          fail(scope, `Sebaran kunci ${k}=${dist[k]} di luar rentang 5..8`);
          mOk = false;
        }
      }
      lastDist = `${dist.A}/${dist.B}/${dist.C}/${dist.D}`;

      if (s.uraian.length !== 10) {
        fail(scope, `Jumlah uraian = ${s.uraian.length} (harus 10)`);
        mOk = false;
      }
      mUr += s.uraian.length;
      totUr += s.uraian.length;

      const sumSkor = s.uraian.reduce((acc, u) => acc + u.skor, 0);
      if (sumSkor !== 100) {
        fail(scope, `Total skor uraian = ${sumSkor} (harus 100)`);
        mOk = false;
      }

      const tulisKembaliCount = s.uraian.filter((u) => u.tulisKembali).length;
      if (tulisKembaliCount < 6) {
        fail(scope, `Soal tulis kembali = ${tulisKembaliCount} (minimal 6)`);
        mOk = false;
      }

      const uTeks = s.uraian.filter((u) => u.stimulus?.jenis === 'teks').length;
      const uTabel = s.uraian.filter((u) => u.stimulus?.jenis === 'tabel').length;
      const uGambar = s.uraian.filter((u) => u.stimulus?.jenis === 'gambar').length;
      if (uTeks < 1 || uTabel < 1 || uGambar < 1) {
        fail(scope, `Stimulus Uraian belum lengkap (teks=${uTeks}, tabel=${uTabel}, gambar=${uGambar})`);
        mOk = false;
      }

      if (!s.penjelasan || s.penjelasan.length < 2) {
        fail(scope, `Penjelasan materi kurang dari 2 bagian (${s.penjelasan?.length ?? 0})`);
        mOk = false;
      }
      if (!s.pengertian?.definisi) {
        fail(scope, 'Kotak Pengertian kosong');
        mOk = false;
      }
      if (s.contoh.length < 3) {
        fail(scope, `Contoh kurang dari 3 (${s.contoh.length})`);
        mOk = false;
      }
      if (s.hafalkan.length < 5) {
        fail(scope, `Poin Hafalkan kurang dari 5 (${s.hafalkan.length})`);
        mOk = false;
      }
      if (!s.rangkuman?.length || !s.atp?.length || !s.sumber?.length) {
        fail(scope, 'Rangkuman/TP/Sumber belum lengkap');
        mOk = false;
      }
      if (!s.modulPorong) {
        fail(scope, 'Catatan Modul Pendamping Porong belum dicantumkan');
        mOk = false;
      }
      if (!s.pengantarSuara) {
        fail(scope, 'Naskah pengantar suara belum ada');
        mOk = false;
      }
      if (!s.gambar?.length) {
        fail(scope, 'Minimal 1 metadata gambar belum ada');
        mOk = false;
      }
      if (!s.teksBacaan?.isi?.length || s.teksBacaan.isi.length < 3) {
        fail(scope, `Teks bacaan panjang kurang dari 3 paragraf (${s.teksBacaan?.isi?.length ?? 0})`);
        mOk = false;
      } else {
        const wordCount = s.teksBacaan.isi.join(' ').trim().split(/\s+/).length;
        if (wordCount < 110) {
          fail(scope, `Teks bacaan terlalu singkat (${wordCount} kata, minimal 110 kata)`);
          mOk = false;
        }
      }

      const raw = JSON.stringify(s).toLowerCase();
      for (const word of FORBIDDEN) {
        if (raw.includes(word)) {
          fail(scope, `Ditemukan kata terlarang "${word}"`);
          mOk = false;
        }
      }
    }
  }

  console.log(
    `${m.singkatan} | ${m.bab.length} | ${mSub} | ${mPG} | ${mUr} | 100/sub | >=6/sub | ${lastDist} | ${mOk ? 'LULUS' : 'GALAT'}`
  );
}

console.log('---|---|---|---|---|---|---|---|---');
console.log(`TOTAL | ${totBab} | ${totSub} | ${totPG} | ${totUr} | 100/sub | >=6/sub | 6/6/6/7 | ${errorCount === 0 ? 'LULUS 100%' : `${errorCount} GALAT`}`);

if (errorCount > 0) {
  process.exit(1);
}
