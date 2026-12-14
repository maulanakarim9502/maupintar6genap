import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Heart,
  X,
  Loader2,
  Volume2,
} from 'lucide-react';
import { explainQuestionWithAI, type AIExplainQuestionData } from '../utils/api';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  subBabJudul: string;
  soal: string;
  pilihan: Record<string, string>;
  kunci: string;
  studentAnswer: string | null;
  pembahasanDasar: string;
  onSpeak?: (text: string, emotion?: 'ceria' | 'tenang' | 'tegas') => void;
}

export function AIExplainerModal({
  isOpen,
  onClose,
  subBabJudul,
  soal,
  pilihan,
  kunci,
  studentAnswer,
  pembahasanDasar,
  onSpeak,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AIExplainQuestionData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setData(null);
      setErrorMsg(null);
      return;
    }

    let active = true;
    setLoading(true);
    setErrorMsg(null);

    explainQuestionWithAI({
      subBabJudul,
      soal,
      pilihan,
      kunci,
      studentAnswer,
      pembahasanDasar,
    })
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err: unknown) => {
        if (active) {
          setErrorMsg(err instanceof Error ? err.message : 'Gagal menghubungi Guru Bedah Soal AI.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, subBabJudul, soal, pilihan, kunci, studentAnswer, pembahasanDasar]);

  if (!isOpen) return null;

  const isStudentCorrect = studentAnswer === kunci;

  const handleSpeakAnalysis = () => {
    if (!data || !onSpeak) return;
    const speech = `Penjelasan soal: ${data.analisisKunci}. Analisis jebakan: ${data.analisisPengecoh}. Trik cepatnya: ${data.trikCepat}. Pesan: ${data.kataPenyemangat}`;
    onSpeak(speech, 'ceria');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="panel-block bg-white dark:bg-slate-900 border-2 border-stone-800 dark:border-slate-700 max-w-2xl w-full max-h-[90vh] flex flex-col my-auto shadow-2xl">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b-2 border-stone-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-sky-50 dark:bg-sky-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-600 text-white flex items-center justify-center border-2 border-stone-900 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-pixel text-sm sm:text-base text-stone-900 dark:text-white">
                  Bedah Soal Cerdas AI MauPintar
                </h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 border ${
                    isStudentCorrect
                      ? 'bg-emerald-600 text-white border-emerald-900'
                      : 'bg-red-600 text-white border-red-900'
                  }`}
                >
                  {isStudentCorrect ? 'Jawabanmu Benar' : 'Perlu Diperbaiki'}
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-slate-400 truncate max-w-md">
                {subBabJudul}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-stone-500 hover:text-stone-900 dark:hover:text-white transition-colors"
            aria-label="Tutup"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Question Snapshot */}
        <div className="p-4 bg-stone-50 dark:bg-slate-800/60 border-b border-stone-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
          <p className="font-bold text-stone-900 dark:text-white leading-relaxed">
            {soal}
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-400">
              Kunci: {kunci}. {pilihan[kunci]}
            </span>
            <span
              className={`px-2 py-1 border font-bold ${
                isStudentCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 border-emerald-300'
                  : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 border-red-400'
              }`}
            >
              Pilihan Siswa: {studentAnswer ? `${studentAnswer}. ${pilihan[studentAnswer]}` : 'Tidak dijawab'}
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {loading && (
            <div className="p-8 text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-sky-600" />
              <p className="text-xs text-stone-600 dark:text-slate-400">
                Gemini sedang membedah logika jawaban dan trik memecahkan soal ini...
              </p>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-red-100 dark:bg-red-950/50 border border-red-500 text-red-800 dark:text-red-200 text-xs">
              <strong>Info:</strong> {errorMsg}
            </div>
          )}

          {!loading && data && (
            <div className="space-y-4 animate-fadeIn">
              {onSpeak && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleSpeakAnalysis}
                    className="btn-block bg-sky-100 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 border-sky-400 px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Dengarkan Pembahasan AI
                  </button>
                </div>
              )}

              {/* Kenapa Kunci Benar */}
              <div className="border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/20 p-4 space-y-1.5">
                <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Kenapa Jawaban ({kunci}) Paling Tepat?
                </h4>
                <p className="text-xs sm:text-sm text-stone-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                  {data.analisisKunci}
                </p>
              </div>

              {/* Analisis Pengecoh */}
              <div className="border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-1.5">
                <h4 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Waspada Jebakan Soal (Analisis Pengecoh)
                </h4>
                <p className="text-xs sm:text-sm text-stone-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                  {data.analisisPengecoh}
                </p>
              </div>

              {/* Trik Cepat */}
              <div className="border-2 border-stone-800 dark:border-slate-600 bg-white dark:bg-slate-900 p-4 space-y-1.5">
                <h4 className="text-xs font-bold text-stone-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  Trik Cepat &amp; Kata Kunci Jitu
                </h4>
                <p className="text-xs sm:text-sm text-stone-800 dark:text-slate-200 font-semibold leading-relaxed">
                  {data.trikCepat}
                </p>
              </div>

              {/* Kata Penyemangat */}
              <div className="p-3 bg-sky-50 dark:bg-sky-950/30 border border-sky-300 dark:border-sky-800 text-xs text-sky-900 dark:text-sky-200 flex items-center gap-2">
                <Heart className="w-4 h-4 text-pink-500 shrink-0" />
                <span className="italic">{data.kataPenyemangat}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
