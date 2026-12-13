import { Volume2, VolumeX, Play, Pause, RotateCcw, SkipForward, Gauge } from 'lucide-react';
import { LOGO_URL, NAMA_PEMANDU } from '../config/appConfig';

interface Props {
  currentText: string;
  isSpeaking: boolean;
  isPaused: boolean;
  voiceEnabled: boolean;
  voiceRate: 'lambat' | 'normal';
  visible: boolean;
  onTogglePlayPause: () => void;
  onReplay: () => void;
  onSkip: () => void;
  onToggleMute: () => void;
  onToggleRate: () => void;
}

export function VoiceGuideBar({
  currentText,
  isSpeaking,
  isPaused,
  voiceEnabled,
  voiceRate,
  visible,
  onTogglePlayPause,
  onReplay,
  onSkip,
  onToggleMute,
  onToggleRate,
}: Props) {
  if (!visible || !currentText) return null;

  return (
    <div className="no-print fixed bottom-0 left-0 right-0 z-30 border-t-3 border-stone-900 dark:border-slate-700 bg-amber-50/95 dark:bg-slate-900/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-3 py-2 flex items-center gap-3">
        <img
          src={LOGO_URL}
          alt={NAMA_PEMANDU}
          className="w-9 h-9 rounded-full border-2 border-stone-900 bg-white object-contain shrink-0 hidden sm:block"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[11px] font-bold text-amber-900 dark:text-amber-300">
            <span className="font-pixel">{NAMA_PEMANDU}</span>
            <span aria-hidden="true">·</span>
            <span className="text-stone-600 dark:text-slate-400">
              {!voiceEnabled ? 'Mode Teks (Suara Mati)' : isSpeaking ? (isPaused ? 'Dijeda' : 'Berbicara') : 'Siap'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-stone-900 dark:text-slate-100 line-clamp-2 leading-snug">
            {currentText}
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onTogglePlayPause}
            title={isSpeaking && !isPaused ? 'Jeda' : 'Putar'}
            aria-label={isSpeaking && !isPaused ? 'Jeda suara' : 'Putar suara'}
            className="w-9 h-9 flex items-center justify-center border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-stone-900 dark:text-white hover:bg-amber-100 dark:hover:bg-slate-700"
          >
            {isSpeaking && !isPaused ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onReplay}
            title="Ulangi"
            aria-label="Ulangi suara"
            className="w-9 h-9 flex items-center justify-center border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-stone-900 dark:text-white hover:bg-amber-100 dark:hover:bg-slate-700"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onToggleRate}
            title={`Kecepatan: ${voiceRate}`}
            aria-label="Ubah kecepatan suara"
            className="hidden sm:flex h-9 px-2 items-center gap-1 border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-stone-900 dark:text-white hover:bg-amber-100 dark:hover:bg-slate-700 text-xs font-bold whitespace-nowrap"
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{voiceRate === 'lambat' ? '0.85x' : '1x'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            title={voiceEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            aria-label={voiceEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            className="w-9 h-9 flex items-center justify-center border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-800 text-stone-900 dark:text-white hover:bg-amber-100 dark:hover:bg-slate-700"
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-red-600" />}
          </button>
          <button
            type="button"
            onClick={onSkip}
            title="Tutup gelembung"
            aria-label="Lewati dan tutup panduan"
            className="w-9 h-9 flex items-center justify-center border-2 border-stone-800 dark:border-slate-600 bg-stone-200 dark:bg-slate-700 text-stone-900 dark:text-white hover:bg-stone-300 dark:hover:bg-slate-600"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
