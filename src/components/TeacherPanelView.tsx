import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  KeyRound,
  LogOut,
  Printer,
  Shield,
  Smartphone,
  Trash2,
} from 'lucide-react';
import type { AppSettings, ExamReportRecord } from '../types/curriculum';
import { changeTeacherPassword, getTeacherEmail, logoutTeacher } from '../utils/api';

interface Props {
  reports: ExamReportRecord[];
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onClearReports: () => void;
  onOpenPrintReports: () => void;
  onLoggedOut: () => void;
  onBack: () => void;
}

export function TeacherPanelView({
  reports,
  settings,
  onUpdateSettings,
  onClearReports,
  onOpenPrintReports,
  onLoggedOut,
  onBack,
}: Props) {
  const [selectedSession, setSelectedSession] = useState<ExamReportRecord | null>(null);
  const [curPass, setCurPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState('');
  const [passErr, setPassErr] = useState('');
  const [savingPass, setSavingPass] = useState(false);

  const exportCsv = () => {
    const headers = [
      'ID Sesi',
      'Nama Siswa',
      'Kelas',
      'Mapel',
      'Bab',
      'Sub Bab',
      'Mulai',
      'Selesai',
      'Durasi (detik)',
      'Benar',
      'Total Soal',
      'Skor',
      'Bintang',
      'Pelanggaran',
      'Acak Ulang',
      'Status',
      'Risiko AI',
      'Catatan',
    ];
    const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = reports.map((r) => [
      r.sessionId,
      r.studentName,
      r.studentClass,
      r.mapelNama,
      r.babNo,
      r.subBabJudul,
      r.startedAt,
      r.finishedAt,
      r.durationUsedSec,
      r.correctCount,
      r.totalQuestions,
      r.score,
      r.stars,
      r.violationCount,
      r.reshuffleCount,
      r.status,
      r.lastAiRisk ? `${r.lastAiRisk.riskLevel} (${r.lastAiRisk.riskScore})` : 'normal',
      r.suspiciousNotes.join('; '),
    ]);
    const csv = [headers.map(escape).join(','), ...rows.map((row) => row.map(escape).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-ujian-maupintar-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleChangePass = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassErr('');
    setPassMsg('');
    setSavingPass(true);
    const res = await changeTeacherPassword(curPass.trim(), newPass.trim());
    setSavingPass(false);
    if (!res.ok) {
      setPassErr(res.error || 'Gagal mengganti sandi.');
      return;
    }
    setPassMsg(res.message || 'Sandi berhasil diperbarui.');
    setCurPass('');
    setNewPass('');
  };

  const handleLogout = async () => {
    await logoutTeacher();
    onLoggedOut();
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="panel-block bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3">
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
            <h1 className="font-pixel text-base sm:text-xl">Panel Guru &amp; Keamanan Ujian</h1>
            <p className="text-xs text-stone-500 dark:text-slate-400">
              {getTeacherEmail()
                ? `Masuk via Akun Google: ${getTeacherEmail()} · Token disimpan hanya di memori`
                : 'Sesi guru aktif · Token disimpan hanya di memori sementara'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="btn-block bg-red-600 text-white px-4 py-2 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
        >
          <LogOut className="w-4 h-4" />
          Keluar Mode Guru
        </button>
      </div>

      {/* Security Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="panel-block bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="font-pixel text-sm flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600" />
            Pengaturan Lockdown &amp; AI Proctor
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <label className="block font-bold mb-1">
                Batas Pelanggaran Sebelum Kunci Otomatis &amp; Acak Soal
              </label>
              <select
                value={settings.maxViolationsBeforeLock}
                onChange={(e) => onUpdateSettings({ maxViolationsBeforeLock: Number(e.target.value) })}
                className="w-full p-2.5 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800"
              >
                <option value={1}>1 Pelanggaran — Sangat Ketat (Langsung Kunci &amp; Acak Ulang)</option>
                <option value={2}>2 Pelanggaran — Ketat</option>
                <option value={3}>3 Pelanggaran — Standar</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">Durasi Ujian Pilihan Ganda (Menit)</label>
              <input
                type="number"
                min={5}
                max={120}
                value={settings.examDurationMinutes}
                onChange={(e) =>
                  onUpdateSettings({
                    examDurationMinutes: Math.max(5, Math.min(120, Number(e.target.value) || 30)),
                  })
                }
                className="w-full p-2.5 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 font-mono-num"
              />
            </div>
            <label className="flex items-start gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={settings.aiProctoringEnabled}
                onChange={(e) => onUpdateSettings({ aiProctoringEnabled: e.target.checked })}
                className="mt-1 w-4 h-4 accent-emerald-600"
              />
              <span>
                Aktifkan <strong>Deteksi Kecurangan AI Real-Time</strong> (menganalisis pola kecepatan jawab, fokus, dan pelanggaran lewat server Gemini)
              </span>
            </label>
          </div>
        </div>

        {/* Change Teacher Password */}
        <div className="panel-block bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="font-pixel text-sm flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-amber-600" />
            Ubah Sandi Guru (Sesi Server)
          </h2>
          <form onSubmit={handleChangePass} className="space-y-3 text-sm">
            <input
              type="password"
              required
              value={curPass}
              onChange={(e) => setCurPass(e.target.value)}
              placeholder="Sandi guru saat ini"
              autoComplete="off"
              className="w-full p-2.5 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 font-mono-num"
            />
            <input
              type="password"
              required
              minLength={6}
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Sandi baru (minimal 6 karakter)"
              autoComplete="off"
              className="w-full p-2.5 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 font-mono-num"
            />
            {passErr && <p className="text-xs text-red-600 font-bold">{passErr}</p>}
            {passMsg && <p className="text-xs text-emerald-600 font-bold">{passMsg}</p>}
            <button
              type="submit"
              disabled={savingPass}
              className="btn-block bg-amber-500 text-stone-950 px-4 py-2 text-xs font-bold"
            >
              {savingPass ? 'Menyimpan...' : 'Perbarui Sandi'}
            </button>
          </form>
        </div>
      </div>

      {/* Reports Table */}
      <div className="panel-block bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-pixel text-sm">Laporan Hasil &amp; Pelanggaran Ujian ({reports.length})</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportCsv}
              disabled={reports.length === 0}
              className="btn-block bg-sky-600 text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              Ekspor CSV
            </button>
            <button
              type="button"
              onClick={onOpenPrintReports}
              className="btn-block bg-emerald-600 text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              Pusat Cetak A4
            </button>
            {reports.length > 0 && (
              <button
                type="button"
                onClick={onClearReports}
                className="btn-block bg-stone-200 dark:bg-slate-700 px-3 py-2 text-xs font-bold flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Bersihkan
              </button>
            )}
          </div>
        </div>

        {reports.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-slate-400 py-6 text-center">
            Belum ada sesi ujian yang selesai di perangkat ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-stone-100 dark:bg-slate-800 border-b-2 border-stone-300 dark:border-slate-700 text-left">
                  <th className="p-2.5">Siswa</th>
                  <th className="p-2.5">Mapel / Bab</th>
                  <th className="p-2.5">Skor</th>
                  <th className="p-2.5">Pelanggaran</th>
                  <th className="p-2.5">Risiko AI</th>
                  <th className="p-2.5">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-slate-800">
                {reports.map((r) => (
                  <tr key={r.sessionId}>
                    <td className="p-2.5">
                      <div className="font-bold">{r.studentName}</div>
                      <div className="text-xs text-stone-500 dark:text-slate-400">
                        {r.studentClass} · {new Date(r.finishedAt).toLocaleString('id-ID')}
                      </div>
                    </td>
                    <td className="p-2.5">
                      {r.mapelNama} · Bab {r.babNo}
                      <div className="text-xs text-stone-500 dark:text-slate-400">{r.subBabJudul}</div>
                    </td>
                    <td className="p-2.5 font-mono-num font-bold">{r.score}</td>
                    <td className={`p-2.5 font-mono-num font-bold ${r.violationCount > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {r.violationCount} ({r.reshuffleCount}× acak)
                    </td>
                    <td className="p-2.5 capitalize">
                      {r.lastAiRisk ? `${r.lastAiRisk.riskLevel} (${r.lastAiRisk.riskScore})` : 'Normal'}
                    </td>
                    <td className="p-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedSession(r)}
                        className="underline text-sky-700 dark:text-sky-400 font-bold text-xs"
                      >
                        Lihat Log
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedSession && (
          <div className="border-2 border-stone-800 dark:border-slate-600 bg-stone-50 dark:bg-slate-800 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <strong>
                Detail Sesi: {selectedSession.studentName} ({selectedSession.sessionId})
              </strong>
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                className="underline font-bold"
              >
                Tutup
              </button>
            </div>
            {selectedSession.lastAiRisk && (
              <p>
                <strong>Ringkasan AI:</strong> {selectedSession.lastAiRisk.summary}
              </p>
            )}
            {selectedSession.violations.length === 0 ? (
              <p className="text-emerald-700 dark:text-emerald-400">Tidak ada pelanggaran tercatat.</p>
            ) : (
              <ul className="list-disc pl-5 space-y-1 font-mono-num">
                {selectedSession.violations.map((v) => (
                  <li key={v.id}>
                    [{new Date(v.timestamp).toLocaleTimeString('id-ID')}] {v.jenis}: {v.deskripsi}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Honest Device Lockdown Guide (BAGIAN 15.2) */}
      <div className="panel-block bg-amber-50 dark:bg-slate-900 p-5 space-y-3 text-sm">
        <h2 className="font-pixel text-sm flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-amber-700" />
          Panduan Kunci Perangkat OS (Pelengkap Lockdown Web)
        </h2>
        <p className="text-stone-700 dark:text-slate-300 text-xs leading-relaxed">
          Secara teknis, semua aplikasi berbasis browser web tidak diizinkan oleh sistem operasi (Android/iOS/Windows) untuk memblokir tombol Home, notifikasi sistem, atau perangkat kedua secara langsung. Untuk penguncian penuh di kelas, aktifkan fitur bawaan berikut sebelum siswa mulai ujian:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3">
            <strong>Android (Screen Pinning)</strong>
            <p className="mt-1 text-stone-600 dark:text-slate-300">
              Pengaturan → Keamanan → Sematkan Aplikasi (App Pinning) + aktifkan Mode Jangan Ganggu (DND). Buka browser lalu sematkan!
            </p>
          </div>
          <div className="border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3">
            <strong>iPhone / iPad (Guided Access)</strong>
            <p className="mt-1 text-stone-600 dark:text-slate-300">
              Settings → Accessibility → Guided Access → ON. Tekan tombol samping/Home 3× saat ujian terbuka agar siswa tidak bisa keluar.
            </p>
          </div>
          <div className="border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3">
            <strong>Laptop / Chromebook</strong>
            <p className="mt-1 text-stone-600 dark:text-slate-300">
              Gunakan Safe Exam Browser (SEB) atau Chrome Kiosk Mode dengan pengawasan langsung guru di kelas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
