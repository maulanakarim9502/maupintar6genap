import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Lock,
  Printer,
  ShieldAlert,
  Sparkles,
  Volume2,
} from 'lucide-react';
import suaraData from '../data/suara.json';
import type {
  ActiveExamState,
  AppSettings,
  BabData,
  ExamReportRecord,
  MapelData,
} from '../types/curriculum';
import { fetchTeacherKeys } from '../utils/api';
import { AITutorModal } from './AITutorModal';
import { SchematicDiagram } from './SchematicDiagram';
import { SecureExamView } from './SecureExamView';
import { StimulusBox } from './StimulusBox';

type TabKey = 'materi' | 'ujian' | 'uraian';

interface Props {
  mapel: MapelData;
  bab: BabData;
  initialSubBabId?: string;
  initialTab?: TabKey;
  settings: AppSettings;
  isTeacherAuth: boolean;
  activeExam: ActiveExamState | null;
  onSessionChange: (s: ActiveExamState | null) => void;
  onExamCompleted: (r: ExamReportRecord) => void;
  onMarkRead: (subBabId: string) => void;
  onRequestTeacherAuth: (afterAction: () => void, title?: string) => void;
  onOpenPrintForSubBab: (subBabId: string) => void;
  onSpeak: (text: string, emotion?: 'ceria' | 'tenang' | 'tegas') => void;
  onBack: () => void;
}

export function ChapterView({
  mapel,
  bab,
  initialSubBabId,
  initialTab = 'materi',
  settings,
  isTeacherAuth,
  activeExam,
  onSessionChange,
  onExamCompleted,
  onMarkRead,
  onRequestTeacherAuth,
  onOpenPrintForSubBab,
  onSpeak,
  onBack,
}: Props) {
  const [activeSubId, setActiveSubId] = useState<string>(
    initialSubBabId && bab.subBab.some((s) => s.id === initialSubBabId)
      ? initialSubBabId
      : bab.subBab[0].id
  );
  const [tab, setTab] = useState<TabKey>(activeExam ? 'ujian' : initialTab);
  const [showUraianKeys, setShowUraianKeys] = useState(false);
  const [uraianKeys, setUraianKeys] = useState<
    Record<string, { skor: number; kunci: string; pedoman: string }>
  >({});
  const [loadingKeys, setLoadingKeys] = useState(false);
  const [readDone, setReadDone] = useState(false);
  const [isAITutorOpen, setIsAITutorOpen] = useState(false);

  const sub = bab.subBab.find((s) => s.id === activeSubId) || bab.subBab[0];

  useEffect(() => {
    if (activeExam && activeExam.subBabId === sub.id) {
      setTab('ujian');
    }
  }, [activeExam, sub.id]);

  useEffect(() => {
    if (tab === 'materi') {
      onSpeak(sub.pengantarSuara, 'ceria');
    } else if (tab === 'uraian') {
      onSpeak(suaraData.layar.uraian, 'tenang');
    }
    setReadDone(false);
  }, [sub.id, sub.pengantarSuara, tab, onSpeak]);

  const textSizeClass =
    settings.fontSize === 'besar'
      ? 'text-base sm:text-lg leading-relaxed'
      : settings.fontSize === 'kecil'
      ? 'text-xs sm:text-sm leading-relaxed'
      : 'text-sm sm:text-base leading-relaxed';

  const handleReadCoreAloud = () => {
    const contohText = sub.contoh
      .slice(0, 3)
      .map((c, i) => `Contoh ${i + 1}, ${c.judul}: ${c.uraian}`)
      .join(' ');
    const hafalText = sub.hafalkan
      .map((h, i) => `Poin ${i + 1}, ${h.judul}: ${h.isi}`)
      .join(' ');
    onSpeak(
      `Pengertian ${sub.pengertian.istilahUtama}: ${sub.pengertian.definisi} ${contohText} Sekarang ayo hafalkan poin penting berikut! ${hafalText}`,
      'tenang'
    );
  };

  const handleToggleUraianKeys = async () => {
    if (showUraianKeys) {
      setShowUraianKeys(false);
      return;
    }
    const loadNow = async () => {
      setLoadingKeys(true);
      try {
        const res = await fetchTeacherKeys(sub.id);
        const mapped: Record<string, { skor: number; kunci: string; pedoman: string }> = {};
        res.uraianKeys.forEach((u) => {
          mapped[u.id] = { skor: u.skor, kunci: u.kunci, pedoman: u.pedoman };
        });
        setUraianKeys(mapped);
        setShowUraianKeys(true);
      } catch {
        setShowUraianKeys(false);
      } finally {
        setLoadingKeys(false);
      }
    };

    if (!isTeacherAuth) {
      onRequestTeacherAuth(loadNow, 'Buka Kunci Jawaban Uraian (Guru)');
    } else {
      await loadNow();
    }
  };

  const handleClickPrint = () => {
    if (!isTeacherAuth) {
      onRequestTeacherAuth(() => onOpenPrintForSubBab(sub.id), 'Akses Pusat Cetak (Khusus Guru)');
    } else {
      onOpenPrintForSubBab(sub.id);
    }
  };

  return (
    <div className="space-y-5 pb-24">
      {/* Chapter Header */}
      <div className="panel-block bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={onBack}
            className="btn-block bg-stone-200 dark:bg-slate-700 text-stone-900 dark:text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Peta Bab {mapel.singkatan}
          </button>

          <button
            type="button"
            onClick={handleClickPrint}
            className="btn-block bg-stone-800 dark:bg-slate-700 text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
          >
            <Lock className="w-3.5 h-3.5 text-amber-300" />
            <Printer className="w-3.5 h-3.5" />
            Cetak A4 (Guru)
          </button>
        </div>

        <p className="text-xs font-bold text-stone-500 dark:text-slate-400">
          {mapel.nama} · Bab {bab.babNo} · {sub.halamanBuku}
        </p>
        <h1 className="font-pixel text-lg sm:text-2xl mt-1 leading-snug text-stone-900 dark:text-white">
          {bab.judul}
        </h1>
        <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">{bab.ringkasan}</p>

        {/* Sub-bab Hotbar */}
        {bab.subBab.length > 1 && (
          <div className="mt-4 pt-3 border-t border-stone-200 dark:border-slate-800">
            <div className="text-xs font-bold text-stone-500 dark:text-slate-400 mb-2">
              Pilih Sub Bab (Hotbar):
            </div>
            <div className="flex flex-wrap gap-2">
              {bab.subBab.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveSubId(s.id);
                    setShowUraianKeys(false);
                  }}
                  className={`px-3 py-2 border-2 text-xs font-bold transition-colors ${
                    s.id === sub.id
                      ? 'border-stone-900 bg-amber-400 text-stone-950'
                      : 'border-stone-300 dark:border-slate-700 bg-stone-100 dark:bg-slate-800'
                  }`}
                >
                  {bab.babNo}.{s.subBabNo} {s.subBabJudul}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Mode Tabs */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t-2 border-stone-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setTab('materi')}
            className={`btn-block px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap ${
              tab === 'materi'
                ? 'bg-emerald-600 text-white'
                : 'bg-stone-100 dark:bg-slate-800 text-stone-900 dark:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Materi Bacaan
          </button>
          <button
            type="button"
            onClick={() => setTab('uraian')}
            className={`btn-block px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap ${
              tab === 'uraian'
                ? 'bg-sky-600 text-white'
                : 'bg-stone-100 dark:bg-slate-800 text-stone-900 dark:text-white'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Soal Uraian (10)
          </button>
          <button
            type="button"
            onClick={() => setTab('ujian')}
            className={`btn-block px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap ${
              tab === 'ujian'
                ? 'bg-red-700 text-white'
                : 'bg-amber-400 text-stone-950'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            Ujian PG Aman (25)
          </button>

          <button
            type="button"
            onClick={() => setIsAITutorOpen(true)}
            className="btn-block bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-stone-950 px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm whitespace-nowrap sm:ml-auto"
          >
            <Sparkles className="w-4 h-4 text-stone-950" />
            Tanya Kak MauPintar AI
          </button>
        </div>
      </div>

      {/* TAB 1: MATERI LENGKAP */}
      {tab === 'materi' && (
        <article className={`space-y-6 ${textSizeClass}`}>
          {/* Audio Action + Peta Bab */}
          <div className="panel-block bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Sub Bab {bab.babNo}.{sub.subBabNo}
                </p>
                <h2 className="font-pixel text-base sm:text-xl mt-0.5">{sub.subBabJudul}</h2>
              </div>
              <button
                type="button"
                onClick={handleReadCoreAloud}
                className="btn-block bg-amber-400 text-stone-950 px-4 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                Bacakan Pengertian &amp; Hafalan
              </button>
            </div>

            {/* Tujuan Pembelajaran (TP) — tanpa CP / peraturan */}
            <div className="border-2 border-emerald-700/40 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-1.5">
              <h3 className="font-bold text-emerald-900 dark:text-emerald-300 text-sm">
                Tujuan Pembelajaran (TP)
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-stone-800 dark:text-slate-200">
                {sub.atp.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>

            {/* Pertanyaan Pemantik */}
            <div className="bg-sky-50 dark:bg-slate-800 border-2 border-sky-700/40 p-4 space-y-1.5">
              <h3 className="font-bold text-sky-900 dark:text-sky-300 text-sm">Pertanyaan Pemantik</h3>
              <ul className="list-disc pl-5 space-y-1">
                {sub.pemantik.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            {/* PENGERTIAN (WAJIB) */}
            <div className="bg-emerald-50 dark:bg-emerald-950/35 border-2 border-emerald-700 p-5 space-y-2">
              <p className="text-xs font-pixel text-emerald-800 dark:text-emerald-300">Pengertian</p>
              <h3 className="text-lg font-extrabold text-stone-900 dark:text-white">
                {sub.pengertian.istilahUtama}
              </h3>
              <p className="text-stone-800 dark:text-slate-100">{sub.pengertian.definisi}</p>
              <p className="text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200 pt-1">
                Inti penting: {sub.pengertian.penekanan}
              </p>
            </div>

            {/* CONTOH NYATA (min 3, konteks Sidoarjo/Porong) */}
            <div className="space-y-3">
              <h3 className="font-pixel text-sm sm:text-base">Contoh Nyata di Sekitar Kita</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sub.contoh.map((c, i) => (
                  <div
                    key={i}
                    className="border-2 border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/60 p-4"
                  >
                    <p className="text-xs font-bold text-stone-500 dark:text-slate-400">
                      {c.konteks} · Contoh {i + 1}
                    </p>
                    <h4 className="font-bold text-stone-900 dark:text-white mt-0.5">{c.judul}</h4>
                    <p className="text-sm text-stone-700 dark:text-slate-300 mt-1">{c.uraian}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Teks Bacaan bila ada */}
            {sub.teksBacaan && (
              <div className="border-2 border-stone-800 dark:border-slate-600 bg-amber-50/70 dark:bg-slate-800 p-5 space-y-2">
                <p className="text-xs font-bold text-amber-900 dark:text-amber-300">Teks Bacaan</p>
                <h3 className="text-base font-extrabold">{sub.teksBacaan.judul}</h3>
                {sub.teksBacaan.isi.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {sub.teksBacaan.sumber && (
                  <p className="text-xs italic text-stone-500 dark:text-slate-400">
                    {sub.teksBacaan.sumber}
                  </p>
                )}
              </div>
            )}

            {/* Artikel Pengayaan Mudah Dipahami (Gaya Modul SIBER) */}
            {sub.artikel && (
              <div className="border-2 border-indigo-700/70 dark:border-indigo-400/50 bg-indigo-50/70 dark:bg-indigo-950/30 p-5 space-y-2.5">
                <p className="text-xs font-pixel text-indigo-900 dark:text-indigo-300">
                  Artikel Pemahaman Cepat (Modul SIBER)
                </p>
                <h3 className="text-base font-extrabold text-stone-900 dark:text-white">
                  {sub.artikel.judul}
                </h3>
                {sub.artikel.isi.map((p, i) => (
                  <p key={i} className="text-stone-800 dark:text-slate-200">
                    {p}
                  </p>
                ))}
                {sub.artikel.pesanInti && (
                  <p className="text-xs sm:text-sm font-bold text-indigo-900 dark:text-indigo-200 pt-1 border-t border-indigo-300/60 dark:border-indigo-700/60">
                    Pesan Inti: {sub.artikel.pesanInti}
                  </p>
                )}
              </div>
            )}

            {/* Penjelasan Materi */}
            <div className="space-y-4">
              <h3 className="font-pixel text-sm sm:text-base">Penjelasan Materi Lengkap</h3>
              {sub.penjelasan.map((bag, i) => (
                <div key={i} className="space-y-2">
                  <h4 className="font-extrabold text-stone-900 dark:text-white">{bag.subjudul}</h4>
                  {bag.paragraf.map((p, pi) => (
                    <p key={pi} className="text-stone-800 dark:text-slate-200">
                      {p}
                    </p>
                  ))}
                  {bag.poin && (
                    <ul className="list-disc pl-6 space-y-1 text-stone-800 dark:text-slate-200">
                      {bag.poin.map((pt, pti) => (
                        <li key={pti}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Rumus (bila ada) */}
            {sub.rumus && sub.rumus.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-pixel text-sm">Rumus &amp; Pola Penting</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sub.rumus.map((r, i) => (
                    <div
                      key={i}
                      className="border-2 border-amber-600 bg-amber-50 dark:bg-amber-950/30 p-3.5"
                    >
                      <div className="text-xs font-bold text-amber-900 dark:text-amber-300">{r.nama}</div>
                      <div className="font-mono-num text-base font-bold mt-1">{r.ekspresi}</div>
                      <div className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">{r.keterangan}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tabel Materi */}
            <div className="space-y-2">
              <h3 className="font-pixel text-sm">Tabel: {sub.tabel.judul}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse border border-stone-400 dark:border-slate-700">
                  <thead>
                    <tr className="bg-stone-100 dark:bg-slate-800">
                      {sub.tabel.kolom.map((k, i) => (
                        <th key={i} className="border border-stone-300 dark:border-slate-700 p-2.5 text-left font-bold">
                          {k}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sub.tabel.baris.map((row, ri) => (
                      <tr key={ri} className="even:bg-stone-50/70 dark:even:bg-slate-800/40">
                        {row.map((cell, ci) => (
                          <td key={ci} className="border border-stone-300 dark:border-slate-700 p-2.5 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ilustrasi / Diagram */}
            <div className="space-y-4">
              {sub.gambar.map((g, gi) => (
                <figure
                  key={gi}
                  className="border-2 border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/50 p-4 text-center"
                >
                  {g.file ? (
                    <img
                      src={g.file}
                      alt={g.alt}
                      referrerPolicy="no-referrer"
                      className="max-h-56 max-w-md w-full mx-auto object-contain bg-white border border-stone-300"
                    />
                  ) : (
                    <SchematicDiagram kind={g.svgKind} />
                  )}
                  <figcaption className="text-xs text-stone-600 dark:text-slate-300 mt-2.5">
                    {g.caption}
                    {g.dibuatAI && ' · Ilustrasi AI'}
                    {g.statusCek === 'perlu-cek-guru' && (
                      <span className="text-amber-700 dark:text-amber-300 font-bold">
                        {' '}· Status: Perlu cek guru
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Kosakata */}
            <div className="space-y-2">
              <h3 className="font-pixel text-sm">Kata Kunci / Kosakata</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse border border-stone-300 dark:border-slate-700">
                  <thead>
                    <tr className="bg-stone-100 dark:bg-slate-800">
                      <th className="border border-stone-300 dark:border-slate-700 p-2.5 text-left">Istilah</th>
                      <th className="border border-stone-300 dark:border-slate-700 p-2.5 text-left">Arti Sederhana</th>
                      <th className="border border-stone-300 dark:border-slate-700 p-2.5 text-left">Contoh Kalimat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sub.kosakata.map((k, i) => (
                      <tr key={i}>
                        <td className="border border-stone-300 dark:border-slate-700 p-2.5 font-bold">{k.istilah}</td>
                        <td className="border border-stone-300 dark:border-slate-700 p-2.5">{k.arti}</td>
                        <td className="border border-stone-300 dark:border-slate-700 p-2.5 italic">{k.contohKalimat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Banner Tanya Kak MauPintar AI (Gaya Ruangguru) */}
            <div className="border-2 border-dashed border-amber-500 bg-amber-50/70 dark:bg-amber-950/25 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-amber-400 text-stone-950 font-pixel flex items-center justify-center border-2 border-stone-900 shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white">
                    Mau Trik Cepat Hafal atau Contoh Nyata Sidoarjo?
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-slate-400">
                    Tanya Kak MauPintar AI (gaya Ruangguru &amp; Zenius) untuk penjelasan to the point + kuis tantangan adaptif!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAITutorOpen(true)}
                className="btn-block bg-amber-500 hover:bg-amber-600 text-stone-950 px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Buka Pemandu AI
              </button>
            </div>

            {/* KOTAK HAFALKAN (WAJIB) */}
            <div className="bg-amber-50 dark:bg-amber-950/35 border-3 border-amber-700 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-pixel text-sm sm:text-base text-amber-950 dark:text-amber-200">
                  Kotak Hafalkan ({sub.hafalkan.length} Poin Inti)
                </h3>
                <span className="text-xs font-bold text-amber-900 dark:text-amber-300">
                  Tulis ulang di Soal Uraian
                </span>
              </div>
              <ol className="list-decimal pl-5 space-y-2">
                {sub.hafalkan.map((h, i) => (
                  <li key={i}>
                    <strong>{h.judul}:</strong> {h.isi}
                  </li>
                ))}
              </ol>
              <div className="pt-3 mt-2 border-t border-amber-700/30 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="bg-white/80 dark:bg-slate-900/70 border border-amber-700/40 p-2.5">
                  <strong className="text-amber-900 dark:text-amber-300">Cek Stimulus Gambar:</strong>
                  <p className="mt-0.5 text-stone-700 dark:text-slate-300">
                    Amati ilustrasi/diagram {sub.subBabJudul} di atas, lalu sebutkan kembali bagian utamanya tanpa melihat catatan.
                  </p>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/70 border border-amber-700/40 p-2.5">
                  <strong className="text-amber-900 dark:text-amber-300">Cek Stimulus Tabel:</strong>
                  <p className="mt-0.5 text-stone-700 dark:text-slate-300">
                    Bandingkan baris data pada tabel &ldquo;{sub.tabel.judul}&rdquo; (termasuk pasangan angka/ciri penting).
                  </p>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/70 border border-amber-700/40 p-2.5">
                  <strong className="text-amber-900 dark:text-amber-300">Cek Bacaan &amp; Literasi:</strong>
                  <p className="mt-0.5 text-stone-700 dark:text-slate-300">
                    Rangkum pesan inti dari bacaan &ldquo;{sub.teksBacaan?.judul || sub.artikel?.judul || sub.subBabJudul}&rdquo; dengan bahasamu sendiri.
                  </p>
                </div>
              </div>
            </div>

            {/* Latihan Berpikir, Tahukah Kamu, Persiapan SMP */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="border-2 border-stone-300 dark:border-slate-700 p-4 space-y-1.5">
                <h4 className="font-bold">Latihan Berpikir (Bacaan, Tabel &amp; Gambar)</h4>
                <ul className="list-disc pl-4 space-y-1 text-stone-700 dark:text-slate-300">
                  {sub.latihanBerpikir.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </div>
              <div className="border-2 border-stone-300 dark:border-slate-700 p-4 space-y-1.5">
                <h4 className="font-bold">Tahukah Kamu?</h4>
                <p className="text-stone-700 dark:text-slate-300">{sub.tahukahKamu}</p>
              </div>
              <div className="border-2 border-stone-300 dark:border-slate-700 p-4 space-y-1.5">
                <h4 className="font-bold">Persiapan Menuju SMP/MTs</h4>
                <p className="text-stone-700 dark:text-slate-300">{sub.persiapanSMP}</p>
              </div>
            </div>

            {/* Rangkuman */}
            <div className="border-2 border-stone-800 dark:border-slate-600 bg-stone-50 dark:bg-slate-800 p-4 space-y-2">
              <h3 className="font-pixel text-sm">Rangkuman</h3>
              <ul className="list-disc pl-5 space-y-1">
                {sub.rangkuman.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            {/* Sumber & Rujukan Materi (Buku Paket, Modul SIBER & Artikel — tanpa CP/peraturan) */}
            <div className="text-xs text-stone-600 dark:text-slate-400 border-t border-stone-200 dark:border-slate-800 pt-4 space-y-1">
              <p className="font-bold text-stone-800 dark:text-slate-200">Rujukan Buku, Modul SIBER &amp; Artikel Pendukung:</p>
              {sub.sumber
                .filter((sm) => sm.jenis !== 'kurikulum')
                .map((sm, i) => (
                  <p key={i}>
                    • {sm.judul} ({sm.penulis ? `${sm.penulis}, ` : ''}{sm.penerbit}, {sm.tahun}, {sm.halaman})
                  </p>
                ))}
              <p>• {sub.modulPorong}</p>
            </div>

            {/* Next Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-stone-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  onMarkRead(sub.id);
                  setReadDone(true);
                }}
                className="btn-block bg-stone-200 dark:bg-slate-700 text-stone-900 dark:text-white px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                {readDone ? 'Ditandai Sudah Dibaca!' : 'Tandai Sudah Dibaca (+XP)'}
              </button>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setTab('uraian')}
                  className="btn-block bg-sky-600 text-white px-4 py-2.5 text-xs sm:text-sm font-bold"
                >
                  Lanjut: Soal Uraian
                </button>
                <button
                  type="button"
                  onClick={() => setTab('ujian')}
                  className="btn-block bg-emerald-600 text-white px-4 py-2.5 text-xs sm:text-sm font-bold"
                >
                  Mulai Ujian PG Aman
                </button>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* TAB 2: SOAL URAIAN (10 soal) */}
      {tab === 'uraian' && (
        <div className="panel-block bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-stone-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="font-pixel text-base sm:text-lg">10 Soal Uraian — {sub.subBabJudul}</h2>
              <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                Total skor 100 · Metode hafalkan lalu tulis ulang di buku tulis / lembar cetak A4
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleToggleUraianKeys}
                disabled={loadingKeys}
                className="btn-block bg-amber-400 text-stone-950 px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5" />
                {loadingKeys
                  ? 'Memuat...'
                  : showUraianKeys
                  ? 'Sembunyikan Kunci'
                  : 'Kunci & Skor (Guru)'}
              </button>
              <button
                type="button"
                onClick={handleClickPrint}
                className="btn-block bg-emerald-600 text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                Cetak A4 (Guru)
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {sub.uraian.map((u, idx) => {
              const keyItem = uraianKeys[u.id];
              return (
                <div
                  key={u.id}
                  className="border-2 border-stone-200 dark:border-slate-700 p-4 space-y-2.5"
                >
                  {u.stimulus && <StimulusBox stimulus={u.stimulus} mode="screen" />}
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm sm:text-base font-bold">
                      {idx + 1}. {u.soal}
                    </p>
                    <span className="font-mono-num text-xs font-bold text-stone-500 dark:text-slate-400 shrink-0">
                      Skor {u.skor}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    {u.tulisKembali ? 'Latihan Tulis Kembali Hafalan' : 'Penalaran / Literasi & Numerasi'} · {u.indikator}
                  </p>
                  {showUraianKeys && keyItem && (
                    <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-700 p-3 text-xs space-y-1 mt-2">
                      <p>
                        <strong>Kunci Jawaban:</strong> {keyItem.kunci}
                      </p>
                      <p className="text-stone-600 dark:text-slate-300">
                        <strong>Pedoman Skor:</strong> {keyItem.pedoman}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: UJIAN PILIHAN GANDA AMAN */}
      {tab === 'ujian' && (
        <SecureExamView
          subBab={sub}
          settings={settings}
          resumedSession={activeExam && activeExam.subBabId === sub.id ? activeExam : null}
          onSessionChange={onSessionChange}
          onExamCompleted={onExamCompleted}
          onExitToChapter={() => setTab('materi')}
          onSpeak={onSpeak}
        />
      )}

      {/* GEMINI AI TUTOR MODAL */}
      <AITutorModal
        subBab={sub}
        isOpen={isAITutorOpen}
        onClose={() => setIsAITutorOpen(false)}
        onSpeak={onSpeak}
      />
    </div>
  );
}
