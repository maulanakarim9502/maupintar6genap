import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ShieldAlert, X } from 'lucide-react';
import { signInTeacherWithGooglePopup } from '../lib/firebaseAuth';
import { loginTeacher, loginTeacherWithGoogle } from '../utils/api';

interface Props {
  open: boolean;
  title?: string;
  subtitle?: string;
  onClose: () => void;
  onSuccess: () => void;
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.25 0-6-2.19-6.98-5.14H1.02v3.14C3.05 21.2 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.02 14.01c-.25-.73-.39-1.51-.39-2.31s.14-1.58.39-2.31V6.25H1.02C.37 7.55 0 9.03 0 11.7s.37 4.15 1.02 5.45l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.09 15.3 0 12 0 7.21 0 3.05 2.8 1.02 6.85l4 3.14c.98-2.95 3.73-5.24 6.98-5.24Z"
      />
    </svg>
  );
}

export function TeacherAuthModal({
  open,
  title = 'Akses Khusus Guru',
  subtitle = 'Masuk menggunakan akun Google guru terdaftar atau kata sandi guru untuk membuka panel kunci jawaban, laporan ujian, dan pusat cetak.',
  onClose,
  onSuccess,
}: Props) {
  const [passcode, setPasscode] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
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

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      const signed = await signInTeacherWithGooglePopup();
      const verified = await loginTeacherWithGoogle(signed.idToken, signed.email);
      setGoogleLoading(false);
      if (!verified.ok) {
        setError(verified.error || 'Akun Google tidak memiliki izin Mode Guru.');
        return;
      }
      setPasscode('');
      onSuccess();
    } catch (err: unknown) {
      setGoogleLoading(false);
      const code = typeof err === 'object' && err && 'code' in err ? String((err as { code: string }).code) : '';
      if (code === 'auth/popup-closed-by-user') {
        setError('Login Google dibatalkan. Silakan pilih akun Google guru atau masukkan sandi.');
      } else if (code === 'auth/popup-blocked') {
        setError('Popup login Google diblokir browser. Izinkan popup atau gunakan kata sandi guru di bawah.');
      } else if (code === 'auth/unauthorized-domain') {
        setError('Domain ini belum terdaftar di Firebase Authorized Domains. Gunakan kata sandi guru di bawah.');
      } else {
        setError('Gagal masuk dengan akun Google. Silakan coba lagi atau gunakan kata sandi guru.');
      }
    }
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
              Verifikasi sandi guru atau akun Google terotorisasi
            </p>
          </div>
        </div>

        <p className="text-sm text-stone-700 dark:text-slate-300 mb-4 leading-relaxed">
          {subtitle}
        </p>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={googleLoading || loading}
          className="w-full btn-block bg-white dark:bg-slate-800 text-stone-900 dark:text-white py-2.5 px-4 text-sm font-bold flex items-center justify-center gap-2.5 mb-4 disabled:opacity-60 cursor-pointer"
        >
          <GoogleIcon />
          <span>{googleLoading ? 'Menghubungkan Akun Google...' : 'Masuk dengan Akun Google Guru'}</span>
        </button>

        <div className="relative flex items-center justify-center my-3">
          <div className="border-t border-stone-300 dark:border-slate-700 w-full" />
          <span className="bg-stone-50 dark:bg-slate-900 px-3 text-xs font-bold text-stone-500 dark:text-slate-400 whitespace-nowrap">
            atau gunakan sandi guru
          </span>
          <div className="border-t border-stone-300 dark:border-slate-700 w-full" />
        </div>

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
              disabled={loading || googleLoading}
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
