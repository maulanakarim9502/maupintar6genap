import { useEffect, useState } from 'react';
import { Printer, FileText, CheckSquare, Square, ArrowLeft, BookOpen } from 'lucide-react';
import { LOGO_URL, NAMA_APLIKASI, NAMA_LEMBAGA, WILAYAH_KONTEKS } from '../config/appConfig';
import { ALL_MAPEL, getSubBabById } from '../data';
import type { ChoiceKey, ExamReportRecord, SubBabData } from '../types/curriculum';
import { fetchTeacherKeys } from '../utils/api';
import { stopMauPintarVoice } from '../utils/sound';
import { SchematicDiagram } from './SchematicDiagram';
import { StimulusBox } from './StimulusBox';

type PrintKind = 'paket-hafalan' | 'materi' | 'pilgan' | 'uraian' | 'laporan-ujian';

interface KeyBundle {
  pilganKeys: Record<string, { kunci: ChoiceKey; pembahasan: string }>;
  uraianKeys: Record<string, { skor: number; kunci: string; pedoman: string }>;
}

interface Props {
  initialSubBabId?: string;
  reports: ExamReportRecord[];
  onBack: () => void;
}

export function PrintCenterView({ initialSubBabId, reports, onBack }: Props) {
  const [selectedMapelId, setSelectedMapelId] = useState<string>(() => {
    if (initialSubBabId) {
      return getSubBabById(initialSubBabId)?.mapelId || ALL_MAPEL[0].id;
    }
    return ALL_MAPEL[0].id;
  });
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (initialSubBabId) return [initialSubBabId];
    return [ALL_MAPEL[0].bab[0].subBab[0].id];
  });
  const [kind, setKind] = useState<PrintKind>('paket-hafalan');
  const [includeKeys, setIncludeKeys] = useState(false);
  const [includeRewriteSheet, setIncludeRewriteSheet] = useState(true);
  const [keysMap, setKeysMap] = useState<Record<string, KeyBundle>>({});
  const [loadingKeys, setLoadingKeys] = useState(false);
  const [keyError, setKeyError] = useState('');

  const activeMapel = ALL_MAPEL.find((m) => m.id === selectedMapelId) || ALL_MAPEL[0];
  const selectedSubBabs: SubBabData[] = selectedIds
    .map((id) => getSubBabById(id))
    .filter((s): s is SubBabData => Boolean(s));

  // Fetch protected keys from server only when teacher checks "Sertakan Kunci Jawaban"
  useEffect(() => {
    if (!includeKeys || kind === 'materi' || kind === 'laporan-ujian') return;
    const missing = selectedIds.filter((id) => !keysMap[id]);
    if (missing.length === 0) return;

    let cancelled = false;
    setLoadingKeys(true);
    setKeyError('');
    Promise.all(
      missing.map(async (id) => {
        const res = await fetchTeacherKeys(id);
        const pilganKeys: KeyBundle['pilganKeys'] = {};
        const uraianKeys: KeyBundle['uraianKeys'] = {};
        res.pilganKeys.forEach((k) => (pilganKeys[k.id] = { kunci: k.kunci, pembahasan: k.pembahasan }));
        res.uraianKeys.forEach((u) => (uraianKeys[u.id] = { skor: u.skor, kunci: u.kunci, pedoman: u.pedoman }));
        return { id, bundle: { pilganKeys, uraianKeys } };
      })
    )
      .then((results) => {
        if (cancelled) return;
        setKeysMap((prev) => {
          const next = { ...prev };
          results.forEach((r) => (next[r.id] = r.bundle));
          return next;
        });
        setLoadingKeys(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setKeyError(err instanceof Error ? err.message : 'Gagal memuat kunci jawaban.');
        setLoadingKeys(false);
      });

    return () => {
      cancelled = true;
    };
  }, [includeKeys, keysMap, kind, selectedIds]);

  const toggleSubBab = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectAllInMapel = () => {
    const ids = activeMapel.bab.flatMap((b) => b.subBab.map((s) => s.id));
    setSelectedIds((prev) => Array.from(new Set([...prev, ...ids])));
  };

  const clearSelection = () => setSelectedIds([]);

  const handlePrint = () => {
    stopMauPintarVoice();
    window.print();
  };

  const todayStr = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Control Panel (Hidden on Print) */}
      <div className="no-print panel-block bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-stone-200 dark:border-slate-700 pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="btn-block bg-stone-200 dark:bg-slate-700 px-3 py-2 text-xs font-bold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </button>
            <div>
              <h1 className="font-pixel text-base sm:text-lg">Pusat Cetak A4 (Khusus Guru)</h1>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                Kertas A4 Portrait · Times New Roman 11 pt · Hemat tinta · Tema game dimatikan saat cetak
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            disabled={(kind !== 'laporan-ujian' && selectedSubBabs.length === 0) || loadingKeys}
            className="btn-block bg-emerald-600 text-white px-5 py-2.5 text-sm font-bold flex items-center gap-2 whitespace-nowrap disabled:opacity-50"
          >
            <Printer className="w-4 h-4" />
            {loadingKeys ? 'Memuat Kunci...' : 'Cetak / Simpan PDF'}
          </button>
        </div>

        {/* Document Type Selector */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'paket-hafalan', label: 'Paket Belajar Hafalan (Materi + Uraian)', icon: BookOpen },
              { id: 'materi', label: 'Materi Lengkap', icon: FileText },
              { id: 'pilgan', label: 'Soal Pilihan Ganda (25)', icon: FileText },
              { id: 'uraian', label: 'Soal Uraian (10)', icon: FileText },
              { id: 'laporan-ujian', label: `Laporan Ujian (${reports.length})`, icon: FileText },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setKind(item.id)}
              className={`px-3.5 py-2 border-2 text-xs font-bold whitespace-nowrap transition-colors ${
                kind === item.id
                  ? 'border-stone-900 bg-amber-400 text-stone-950'
                  : 'border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {kind !== 'laporan-ujian' && (
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
            <div className="space-y-2">
              <label htmlFor="print-mapel-select" className="block text-xs font-bold">
                Pilih Mata Pelajaran
              </label>
              <select
                id="print-mapel-select"
                value={selectedMapelId}
                onChange={(e) => setSelectedMapelId(e.target.value)}
                className="w-full p-2.5 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm font-semibold"
              >
                {ALL_MAPEL.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nama} ({m.bab.length} Bab)
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={selectAllInMapel}
                  className="flex-1 py-1.5 px-2 border border-stone-400 dark:border-slate-600 text-xs font-bold hover:bg-stone-100 dark:hover:bg-slate-800"
                >
                  Pilih Semua Bab
                </button>
                <button
                  type="button"
                  onClick={clearSelection}
                  className="py-1.5 px-2 border border-stone-400 dark:border-slate-600 text-xs font-bold hover:bg-stone-100 dark:hover:bg-slate-800"
                >
                  Kosongkan
                </button>
              </div>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                Terpilih: <strong>{selectedSubBabs.length}</strong> sub bab
              </p>
            </div>

            <div className="border-2 border-stone-200 dark:border-slate-700 p-3 max-h-48 overflow-y-auto space-y-1.5">
              {activeMapel.bab.map((b) =>
                b.subBab.map((s) => {
                  const checked = selectedIds.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSubBab(s.id)}
                      className={`w-full text-left px-2.5 py-1.5 text-xs flex items-center gap-2 hover:bg-stone-100 dark:hover:bg-slate-800 ${
                        checked ? 'font-bold text-emerald-800 dark:text-emerald-300' : ''
                      }`}
                    >
                      {checked ? <CheckSquare className="w-4 h-4 shrink-0" /> : <Square className="w-4 h-4 shrink-0" />}
                      <span>
                        Bab {b.babNo}.{s.subBabNo} — {b.judul}: {s.subBabJudul}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}

        {kind !== 'materi' && kind !== 'laporan-ujian' && (
          <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-stone-200 dark:border-slate-800 text-xs font-semibold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeKeys}
                onChange={(e) => setIncludeKeys(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
              <span>Sertakan Kunci Jawaban &amp; Pedoman Skor (halaman akhir terpisah — khusus guru)</span>
            </label>
            {kind === 'paket-hafalan' && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeRewriteSheet}
                  onChange={(e) => setIncludeRewriteSheet(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
                <span>Sertakan Lembar &ldquo;Tulis Ulang Materi&rdquo; bergaris + daftar kata kunci</span>
              </label>
            )}
          </div>
        )}

        {keyError && <p className="text-xs text-red-600 font-bold">{keyError}</p>}
      </div>

      {/* PRINTABLE A4 PREVIEW AREA */}
      <div className="print-only-full print-document max-w-[210mm] mx-auto bg-white text-black border border-stone-400 shadow-md p-[15mm] sm:p-[18mm]">
        {/* Anti-Plagiarism Repeating Logo Watermark Layer (Repeats on every printed page) */}
        <div className="print-watermark-overlay" aria-hidden="true">
          <div className="print-watermark-tile">
            {Array.from({ length: 24 }).map((_, wi) => (
              <div key={wi} className="print-watermark-stamp">
                <img src={LOGO_URL} alt="" />
                <span>{NAMA_LEMBAGA} · PORONG SIDOARJO</span>
                <span style={{ fontSize: '7pt' }}>DOKUMEN RESMI · DILARANG MENGGANDAKAN</span>
              </div>
            ))}
          </div>
        </div>
        <div className="print-content-layer">
        {kind === 'laporan-ujian' ? (
          <div>
            <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-4">
              <div className="flex items-center gap-3">
                <img src={LOGO_URL} alt="Logo" className="w-12 h-12 object-contain" />
                <div>
                  <h1>LAPORAN HASIL &amp; INTEGRITAS UJIAN AMAN</h1>
                  <div style={{ fontSize: '9.5pt' }}>
                    {NAMA_LEMBAGA} · {NAMA_APLIKASI} · Kelas VI Semester Genap ({WILAYAH_KONTEKS})
                  </div>
                </div>
              </div>
              <div style={{ fontSize: '9pt', textAlign: 'right' }}>Dicetak: {todayStr}</div>
            </div>

            {reports.length === 0 ? (
              <p>Belum ada riwayat ujian siswa yang tersimpan di perangkat ini.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama / Kelas</th>
                    <th>Mapel &amp; Sub Bab</th>
                    <th>Skor</th>
                    <th>Pelanggaran</th>
                    <th>Acak Ulang</th>
                    <th>Risiko AI</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((r, i) => (
                    <tr key={r.sessionId}>
                      <td>{i + 1}</td>
                      <td>
                        <strong>{r.studentName}</strong>
                        <br />
                        {r.studentClass}
                      </td>
                      <td>
                        {r.mapelNama} (Bab {r.babNo})<br />
                        {r.subBabJudul}
                      </td>
                      <td>
                        <strong>{r.score}</strong> ({r.correctCount}/{r.totalQuestions})
                      </td>
                      <td>{r.violationCount}</td>
                      <td>{r.reshuffleCount}×</td>
                      <td>
                        {r.lastAiRisk ? `${r.lastAiRisk.riskLevel} (${r.lastAiRisk.riskScore})` : '-'}
                      </td>
                      <td>{r.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div className="print-copyright-footer">
              <div className="flex items-center gap-2">
                <img src={LOGO_URL} alt="Logo" className="w-5 h-5 object-contain" />
                <span>© {new Date().getFullYear()} {NAMA_LEMBAGA} · {WILAYAH_KONTEKS}</span>
              </div>
              <span>Arsip Resmi Guru — Dilarang Menggandakan Tanpa Izin</span>
            </div>
          </div>
        ) : selectedSubBabs.length === 0 ? (
          <p className="text-center py-12">Pilih minimal satu sub bab di atas untuk melihat pratinjau cetak A4.</p>
        ) : (
          selectedSubBabs.map((sub, sIdx) => {
            const bundle = keysMap[sub.id];
            return (
              <div key={sub.id} className={sIdx > 0 ? 'print-page-break' : ''}>
                {/* Print Header */}
                <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
                  <div className="flex items-center gap-3">
                    <img src={LOGO_URL} alt="Logo MauPintar" className="w-11 h-11 object-contain" />
                    <div>
                      <div style={{ fontSize: '9.5pt', fontWeight: 'bold' }}>
                        {NAMA_LEMBAGA.toUpperCase()} — {NAMA_APLIKASI.toUpperCase()}
                      </div>
                      <h1>
                        {sub.mapelNama} · Bab {sub.babNo}: {sub.babJudul}
                      </h1>
                      <div style={{ fontSize: '9.5pt' }}>
                        Sub Bab {sub.subBabNo}: {sub.subBabJudul} · Kelas VI Semester Genap
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '8.5pt', textAlign: 'right' }}>
                    {kind === 'paket-hafalan'
                      ? 'PAKET BELAJAR HAFALAN'
                      : kind === 'materi'
                      ? 'MATERI LENGKAP'
                      : kind === 'pilgan'
                      ? 'SOAL PILIHAN GANDA'
                      : 'SOAL URAIAN'}
                    <br />
                    {todayStr}
                  </div>
                </div>

                {/* Student Identity Box */}
                <table style={{ marginBottom: '10pt' }}>
                  <tbody>
                    <tr>
                      <td style={{ width: '50%' }}>Nama Siswa: ......................................................</td>
                      <td style={{ width: '25%' }}>Kelas: VI - ........</td>
                      <td style={{ width: '25%' }}>Tanggal: ....../....../20....</td>
                    </tr>
                  </tbody>
                </table>

                {/* MATERI SECTION (for materi & paket-hafalan) — hanya TP dan Materi */}
                {(kind === 'materi' || kind === 'paket-hafalan') && (
                  <div>
                    <div className="print-keep" style={{ border: '1px solid #000', padding: '5pt 6pt', marginBottom: '7pt' }}>
                      <h2>Tujuan Pembelajaran (TP)</h2>
                      <ul style={{ paddingLeft: '16pt', marginBottom: 0 }}>
                        {sub.atp.map((tp, tpi) => (
                          <li key={tpi}>{tp}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="print-keep" style={{ border: '1px solid #000', padding: '6pt', marginBottom: '8pt', background: '#f7f7f7' }}>
                      <h2>A. Pengertian: {sub.pengertian.istilahUtama}</h2>
                      <p>{sub.pengertian.definisi}</p>
                      <p><em>Inti Penting: {sub.pengertian.penekanan}</em></p>
                    </div>

                    <h2>B. Contoh Nyata (Rumah, Sekolah &amp; Sidoarjo/Porong)</h2>
                    <ol style={{ paddingLeft: '16pt', marginBottom: '8pt' }}>
                      {sub.contoh.map((c, ci) => (
                        <li key={ci} style={{ marginBottom: '3pt' }}>
                          <strong>{c.judul} ({c.konteks}):</strong> {c.uraian}
                        </li>
                      ))}
                    </ol>

                    {sub.teksBacaan && (
                      <div className="print-keep" style={{ border: '1px solid #000', padding: '6pt', marginBottom: '8pt' }}>
                        <h3>Bacaan: {sub.teksBacaan.judul}</h3>
                        {sub.teksBacaan.isi.map((p, pi) => (
                          <p key={pi}>{p}</p>
                        ))}
                      </div>
                    )}

                    {sub.artikel && (
                      <div className="print-keep" style={{ border: '1px solid #000', padding: '6pt', marginBottom: '8pt', background: '#f9f9f9' }}>
                        <h3>Artikel Pemahaman Cepat (Modul SIBER): {sub.artikel.judul}</h3>
                        {sub.artikel.isi.map((p, pi) => (
                          <p key={pi}>{p}</p>
                        ))}
                        {sub.artikel.pesanInti && (
                          <p style={{ marginTop: '3pt' }}>
                            <strong>Pesan Inti:</strong> {sub.artikel.pesanInti}
                          </p>
                        )}
                      </div>
                    )}

                    <h2>C. Penjelasan Materi</h2>
                    {sub.penjelasan.map((bag, bi) => (
                      <div key={bi} style={{ marginBottom: '6pt' }}>
                        <h3>{bag.subjudul}</h3>
                        {bag.paragraf.map((p, pi) => (
                          <p key={pi}>{p}</p>
                        ))}
                        {bag.poin && (
                          <ul style={{ paddingLeft: '16pt' }}>
                            {bag.poin.map((pt, pti) => (
                              <li key={pti}>{pt}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}

                    {sub.rumus && sub.rumus.length > 0 && (
                      <div className="print-keep">
                        <h3>Rumus / Pola Penting</h3>
                        <table>
                          <thead>
                            <tr>
                              <th>Nama</th>
                              <th>Rumus / Pola</th>
                              <th>Keterangan</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sub.rumus.map((r, ri) => (
                              <tr key={ri}>
                                <td>{r.nama}</td>
                                <td><strong>{r.ekspresi}</strong></td>
                                <td>{r.keterangan}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div className="print-keep">
                      <h3>Tabel: {sub.tabel.judul}</h3>
                      <table>
                        <thead>
                          <tr>
                            {sub.tabel.kolom.map((k, ki) => (
                              <th key={ki}>{k}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sub.tabel.baris.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="print-keep">
                      <h3>Kosakata Kunci</h3>
                      <table>
                        <thead>
                          <tr>
                            <th>Istilah</th>
                            <th>Arti Sederhana</th>
                            <th>Contoh Kalimat</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sub.kosakata.map((k, ki) => (
                            <tr key={ki}>
                              <td><strong>{k.istilah}</strong></td>
                              <td>{k.arti}</td>
                              <td>{k.contohKalimat}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {sub.gambar.map((g, gi) => (
                      <figure key={gi} style={{ margin: '8pt 0', textAlign: 'center' }}>
                        {g.file ? (
                          <img
                            src={g.file}
                            alt={g.alt}
                            style={{ maxWidth: '56%', maxHeight: '44mm', objectFit: 'contain', margin: '0 auto', border: '1px solid #000' }}
                          />
                        ) : (
                          <SchematicDiagram kind={g.svgKind} />
                        )}
                        <figcaption style={{ fontSize: '9pt', fontStyle: 'italic', marginTop: '3pt' }}>
                          {g.caption}
                        </figcaption>
                      </figure>
                    ))}

                    <div className="print-keep" style={{ border: '1.5px solid #000', padding: '7pt', margin: '8pt 0' }}>
                      <h2>D. KOTAK HAFALKAN (Inti Materi)</h2>
                      <ol style={{ paddingLeft: '16pt' }}>
                        {sub.hafalkan.map((h, hi) => (
                          <li key={hi} style={{ marginBottom: '2pt' }}>
                            <strong>{h.judul}:</strong> {h.isi}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="print-keep">
                      <h2>E. Rangkuman</h2>
                      <ul style={{ paddingLeft: '16pt' }}>
                        {sub.rangkuman.map((r, ri) => (
                          <li key={ri}>{r}</li>
                        ))}
                      </ul>
                    </div>

                    <p style={{ fontSize: '9pt', marginTop: '6pt', borderTop: '1px solid #000', paddingTop: '3pt' }}>
                      <strong>Rujukan:</strong>{' '}
                      {sub.sumber
                        .filter((sm) => sm.jenis !== 'kurikulum')
                        .map((sm) => `${sm.judul} (${sm.penerbit}, ${sm.tahun})`)
                        .join(' · ')}{' '}
                      — {sub.modulPorong}
                    </p>
                  </div>
                )}

                {/* LEMBAR TULIS ULANG MATERI (Paket Hafalan) */}
                {kind === 'paket-hafalan' && includeRewriteSheet && (
                  <div className="print-page-break">
                    <h2>LEMBAR TULIS ULANG MATERI (LATIHAN HAFALAN)</h2>
                    <p style={{ fontSize: '10pt' }}>
                      Tutup halaman materi di depan, lalu tuliskan kembali pengertian, contoh, dan poin hafalan <strong>{sub.subBabJudul}</strong> dengan kata-katamu sendiri!
                    </p>
                    <p style={{ fontSize: '9.5pt', border: '1px solid #000', padding: '4pt 6pt', marginBottom: '8pt' }}>
                      <strong>Kata Kunci Bantu:</strong>{' '}
                      {sub.kosakata.map((k) => k.istilah).join(' · ')}
                    </p>
                    {Array.from({ length: 18 }).map((_, li) => (
                      <div key={li} className="answer-line" />
                    ))}
                  </div>
                )}

                {/* SOAL URAIAN SECTION */}
                {(kind === 'uraian' || kind === 'paket-hafalan') && (
                  <div className={kind === 'paket-hafalan' ? 'print-page-break' : ''}>
                    <h2>SOAL URAIAN — {sub.subBabJudul} (10 Soal · Total Skor 100)</h2>
                    <p style={{ fontSize: '10pt', fontStyle: 'italic' }}>
                      Petunjuk: Jawablah dengan kalimat lengkap, rapi, dan jelas sesuai materi yang telah dihafalkan.
                    </p>
                    <div style={{ marginTop: '6pt' }}>
                      {sub.uraian.map((u, ui) => (
                        <div key={u.id} className="print-keep" style={{ marginBottom: '10pt' }}>
                          {u.stimulus && <StimulusBox stimulus={u.stimulus} mode="print" />}
                          <p style={{ marginBottom: '2pt' }}>
                            <strong>{ui + 1}.</strong> {u.soal}{' '}
                            <span style={{ fontSize: '9pt' }}>(Skor: {u.skor})</span>
                          </p>
                          {Array.from({ length: u.garisJawaban }).map((_, li) => (
                            <div key={li} className="answer-line" />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SOAL PILIHAN GANDA SECTION */}
                {kind === 'pilgan' && (
                  <div>
                    <h2>SOAL PILIHAN GANDA — {sub.subBabJudul} ({sub.pilgan.length} Soal)</h2>
                    <p style={{ fontSize: '10pt', fontStyle: 'italic' }}>
                      Petunjuk: Berilah tanda silang (X) pada huruf A, B, C, atau D untuk jawaban yang paling benar!
                    </p>
                    <div style={{ marginTop: '6pt' }}>
                      {sub.pilgan.map((q, qi) => (
                        <div key={q.id} className="print-keep" style={{ marginBottom: '7pt' }}>
                          {q.stimulus && <StimulusBox stimulus={q.stimulus} mode="print" />}
                          <p style={{ marginBottom: '2pt' }}>
                            <strong>{qi + 1}.</strong>{' '}
                            {(q.hots || q.level === 'sulit') && (
                              <span style={{ fontWeight: 'bold', fontSize: '9pt' }}>[HOTS] </span>
                            )}
                            {q.soal}
                          </p>
                          <div style={{ paddingLeft: '14pt', fontSize: '10.5pt' }}>
                            <div>A. {q.pilihan.A}</div>
                            <div>B. {q.pilihan.B}</div>
                            <div>C. {q.pilihan.C}</div>
                            <div>D. {q.pilihan.D}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* KUNCI JAWABAN (TERPISAH DI AKHIR, KHUSUS GURU) */}
                {includeKeys && bundle && (kind === 'pilgan' || kind === 'uraian' || kind === 'paket-hafalan') && (
                  <div className="print-page-break">
                    <h2>KUNCI JAWABAN &amp; PEDOMAN PENSKORAN (KHUSUS GURU)</h2>
                    <p style={{ fontSize: '9.5pt' }}>
                      {sub.mapelNama} · Bab {sub.babNo}.{sub.subBabNo}: {sub.subBabJudul}
                    </p>
                    {kind === 'pilgan' ? (
                      <table>
                        <thead>
                          <tr>
                            <th style={{ width: '8%' }}>No</th>
                            <th style={{ width: '10%' }}>Kunci</th>
                            <th>Pembahasan Singkat</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sub.pilgan.map((q, qi) => {
                            const k = bundle.pilganKeys[q.id];
                            return (
                              <tr key={q.id}>
                                <td>{qi + 1}</td>
                                <td><strong>{k?.kunci}</strong></td>
                                <td>{k?.pembahasan}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    ) : (
                      <table>
                        <thead>
                          <tr>
                            <th style={{ width: '6%' }}>No</th>
                            <th style={{ width: '8%' }}>Skor</th>
                            <th style={{ width: '48%' }}>Kunci Jawaban</th>
                            <th>Pedoman Penskoran</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sub.uraian.map((u, ui) => {
                            const uk = bundle.uraianKeys[u.id];
                            return (
                              <tr key={u.id}>
                                <td>{ui + 1}</td>
                                <td>{uk?.skor ?? u.skor}</td>
                                <td>{uk?.kunci}</td>
                                <td>{uk?.pedoman}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
                <div className="print-copyright-footer">
                  <div className="flex items-center gap-2">
                    <img src={LOGO_URL} alt="Logo MauPintar" className="w-5 h-5 object-contain" />
                    <span>
                      © {new Date().getFullYear()} {NAMA_LEMBAGA} · {WILAYAH_KONTEKS}
                    </span>
                  </div>
                  <span>Dokumen Modul Asli — Dilarang Memplagiasi / Menggandakan Tanpa Izin</span>
                </div>
              </div>
            );
          })
        )}
        </div>
      </div>
    </div>
  );
}
