import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ShieldAlert, X } from 'lucide-react';
import { loginTeacher } from '../utils/api';

interface Props {
  open: boolean;
  title?: string;
  subtitle?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function TeacherAuthModal({
  open,
  title = 'Akses Khusus Guru',
  subtitle = 'Masukkan kata sandi guru untuk membuka panel kunci jawaban, laporan ujian, dan pusat cetak.',
  onClose,
  onSuccess,
}: Props) {
  const [passcode, setPasscode] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('Masukkan kata sandi terlebih dahulu.');
      return;
    }
    setLoading(true);
    setError('');
    const result = await loginTeacher(passcode.trim());
    setLoading(false);
    if (!result.ok) {
      setError(result.error || 'Sandi guru tidak sesuai.');
      setPasscode('');
      return;
    }
    setPasscode('');
    onSuccess();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-auth-title"
    >
      <div className="panel-block bg-stone-50 dark:bg-slate-900 text-stone-900 dark:text-slate-100 w-full max-w-md p-6 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 p-2 text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
          aria-label="Tutup dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 bg-amber-600 text-white border-2 border-stone-900 flex items-center justify-center shrink-0">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 id="teacher-auth-title" className="font-pixel text-base leading-tight">
              {title}
            </h2>
            <p className="text-xs text-stone-600 dark:text-slate-400 mt-0.5">
              Verifikasi server terenkripsi
            </p>
          </div>
        </div>

        <p className="text-sm text-stone-700 dark:text-slate-300 mb-4 leading-relaxed">
          {subtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="teacher-pass-input" className="block text-sm font-bold mb-1.5">
              Kata Sandi Guru
            </label>
            <div className="relative">
              <input
                id="teacher-pass-input"
                type={show ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                autoComplete="off"
                autoFocus
                placeholder="Masukkan sandi rahasia guru"
                className="w-full px-3.5 py-2.5 pr-11 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-stone-900 dark:text-white font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white"
                aria-label={show ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
              >
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950/60 border-2 border-red-700 text-red-800 dark:text-red-200 text-xs font-semibold">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="btn-block bg-stone-200 dark:bg-slate-700 text-stone-900 dark:text-white px-4 py-2 text-sm font-bold whitespace-nowrap"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-block bg-emerald-600 text-white px-5 py-2 text-sm font-bold whitespace-nowrap disabled:opacity-60"
            >
              {loading ? 'Memeriksa...' : 'Buka Akses'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
