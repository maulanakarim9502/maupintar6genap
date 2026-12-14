import React, { useState } from 'react';
import {
  Sparkles,
  Lightbulb,
  HelpCircle,
  X,
  Volume2,
  BookOpen,
  MapPin,
  Trophy,
  Send,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import type { SubBabData } from '../types/curriculum';
import {
  askAITutor,
  generateAIChallenge,
  type AIChallengeQuestion,
  type AITutorData,
} from '../utils/api';

interface Props {
  subBab: SubBabData;
  isOpen: boolean;
  onClose: () => void;
  onSpeak: (text: string, emotion?: 'ceria' | 'tenang' | 'tegas') => void;
}

export function AITutorModal({ subBab, isOpen, onClose, onSpeak }: Props) {
  const [activeTab, setActiveTab] = useState<'tutor' | 'tantangan'>('tutor');
  const [customQuery, setCustomQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [tutorData, setTutorData] = useState<AITutorData | null>(null);

  // Challenge state
  const [challenges, setChallenges] = useState<AIChallengeQuestion[]>([]);
  const [challengeAnswers, setChallengeAnswers] = useState<Record<string, string>>({});
  const [challengeRevealed, setChallengeRevealed] = useState<Record<string, boolean>>({});
  const [loadingChallenge, setLoadingChallenge] = useState(false);

  if (!isOpen) return null;

  const ringkasanText = [
    subBab.pengertian.definisi,
    ...subBab.hafalkan.map((h) => `${h.judul}: ${h.isi}`),
    ...subBab.rangkuman,
  ].join('; ');

  const handleFetchTutor = async (
    mode: 'trik' | 'contoh' | 'tanya' | 'ringkasan',
    promptText?: string
  ) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await askAITutor({
        subBabJudul: subBab.subBabJudul,
        mapelNama: subBab.mapelNama,
        babJudul: subBab.babJudul,
        mode,
        pertanyaan: promptText || customQuery,
        ringkasanMateri: ringkasanText,
      });
      setTutorData(data);
      if (promptText) setCustomQuery(promptText);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghubungi Kak MauPintar AI.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateChallenge = async () => {
    setLoadingChallenge(true);
    setErrorMsg(null);
    try {
      const items = await generateAIChallenge({
        subBabJudul: subBab.subBabJudul,
        mapelNama: subBab.mapelNama,
        ringkasanMateri: ringkasanText,
      });
      setChallenges(items);
      setChallengeAnswers({});
      setChallengeRevealed({});
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal membuat soal tantangan AI.';
      setErrorMsg(msg);
    } finally {
      setLoadingChallenge(false);
    }
  };

  const handleSpeakTutor = () => {
    if (!tutorData) return;
    const speech = `${tutorData.sapaan}. ${tutorData.intiJawaban}. Trik hafal cepatnya: ${tutorData.trikHafal}. Contohnya: ${tutorData.contohSidoarjo}. Tips ujian: ${tutorData.tipsUjian}`;
    onSpeak(speech, 'ceria');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="panel-block bg-white dark:bg-slate-900 border-2 border-stone-800 dark:border-slate-700 max-w-3xl w-full max-h-[92vh] flex flex-col my-auto shadow-2xl">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b-2 border-stone-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-amber-50 dark:bg-amber-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 text-stone-950 font-pixel font-bold flex items-center justify-center border-2 border-stone-900 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-pixel text-sm sm:text-base text-stone-900 dark:text-white">
                  Tanya Kak MauPintar AI
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-600 text-white border border-emerald-900">
                  Gaya Ruangguru &amp; Zenius
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-slate-400">
                {subBab.mapelNama} · {subBab.subBabJudul}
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

        {/* Navigation Tabs */}
        <div className="flex border-b-2 border-stone-200 dark:border-slate-800 px-4 bg-stone-50 dark:bg-slate-800/50">
          <button
            type="button"
            onClick={() => setActiveTab('tutor')}
            className={`py-2.5 px-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'tutor'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-stone-900'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            Penjelasan &amp; Trik Cepat
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('tantangan');
              if (challenges.length === 0) handleGenerateChallenge();
            }}
            className={`py-2.5 px-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'tantangan'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-stone-600 dark:text-slate-400 hover:text-stone-900'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Tantangan HOTS Baru (AI)
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-100 dark:bg-red-950/50 border border-red-500 text-red-800 dark:text-red-200 text-xs rounded">
              <strong>Info:</strong> {errorMsg}
            </div>
          )}

          {activeTab === 'tutor' && (
            <div className="space-y-4">
              {/* Quick Prompt Chips */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-stone-600 dark:text-slate-400">
                  Pilih Bantuan Cepat:
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleFetchTutor('trik', 'Berikan jembatan keledai dan mnemonik hafal cepat untuk bab ini!')}
                    className="btn-block bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-900 dark:text-amber-200 border-amber-600 px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                    Trik Mnemonik Cepat
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleFetchTutor('contoh', 'Jelaskan dengan contoh nyata di Sidoarjo atau Jawa Timur yang relevan!')}
                    className="btn-block bg-emerald-100 dark:bg-emerald-950/60 hover:bg-emerald-200 text-emerald-900 dark:text-emerald-200 border-emerald-600 px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    Contoh Nyata Sidoarjo/Jatim
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleFetchTutor('ringkasan', 'Jelaskan konsep inti bab ini dengan bahasa Ruangguru yang to the point!')}
                    className="btn-block bg-sky-100 dark:bg-sky-950/60 hover:bg-sky-200 text-sky-900 dark:text-sky-200 border-sky-600 px-3 py-1.5 text-xs font-bold flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                    Gaya Penjelasan Ruangguru
                  </button>
                </div>
              </div>

              {/* Custom Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && customQuery.trim() && handleFetchTutor('tanya')}
                  placeholder="Tanya hal yang belum dipahami tentang bab ini..."
                  className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm border-2 border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                />
                <button
                  type="button"
                  disabled={loading || !customQuery.trim()}
                  onClick={() => handleFetchTutor('tanya')}
                  className="btn-block bg-amber-500 text-stone-950 px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Tanya
                </button>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="p-8 text-center space-y-3">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-amber-500" />
                  <p className="text-xs text-stone-600 dark:text-slate-400">
                    Kak MauPintar sedang menyiapkan penjelasan asyik untukmu...
                  </p>
                </div>
              )}

              {/* Tutor Data Response */}
              {!loading && tutorData && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div className="flex items-center justify-between gap-2 bg-stone-100 dark:bg-slate-800 p-3 border-l-4 border-amber-500">
                    <p className="text-xs sm:text-sm font-semibold italic text-stone-800 dark:text-slate-200">
                      &quot;{tutorData.sapaan}&quot;
                    </p>
                    <button
                      type="button"
                      onClick={handleSpeakTutor}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Dengarkan
                    </button>
                  </div>

                  {/* Inti Materi */}
                  <div className="border border-stone-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-900 space-y-2">
                    <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                      Inti Konsep (To The Point)
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-800 dark:text-slate-200 whitespace-pre-line">
                      {tutorData.intiJawaban}
                    </p>
                  </div>

                  {/* Mnemonik / Trik Hafal Emas */}
                  <div className="border-2 border-amber-500 bg-amber-50/80 dark:bg-amber-950/30 p-4 space-y-1.5">
                    <h4 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-amber-600" />
                      Jembatan Keledai &amp; Trik Cepat Hafal
                    </h4>
                    <p className="text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-100 leading-relaxed">
                      {tutorData.trikHafal}
                    </p>
                  </div>

                  {/* Contoh Konteks Sidoarjo */}
                  <div className="border border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 space-y-1">
                    <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      Contoh Kehidupan Nyata (Sidoarjo/Jatim)
                    </h4>
                    <p className="text-xs text-stone-700 dark:text-slate-300 leading-relaxed">
                      {tutorData.contohSidoarjo}
                    </p>
                  </div>

                  {/* Tips Ujian */}
                  <div className="border border-stone-300 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/60 p-3.5 space-y-1">
                    <h4 className="text-xs font-bold text-stone-700 dark:text-slate-200 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-amber-500" />
                      Tips Ujian &amp; Soal Keluar
                    </h4>
                    <p className="text-xs text-stone-700 dark:text-slate-300 leading-relaxed">
                      {tutorData.tipsUjian}
                    </p>
                  </div>
                </div>
              )}

              {!loading && !tutorData && (
                <div className="p-6 text-center border-2 border-dashed border-stone-200 dark:border-slate-700 space-y-2">
                  <HelpCircle className="w-8 h-8 text-stone-400 mx-auto" />
                  <p className="text-xs text-stone-600 dark:text-slate-400">
                    Klik tombol trik cepat di atas atau ketik pertanyaanmu untuk mendapatkan penjelasan langsung dari Kak MauPintar AI!
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'tantangan' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 bg-amber-50 dark:bg-slate-800 p-3 border border-amber-300 dark:border-slate-700">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white">
                    3 Soal Tantangan HOTS Adaptif AI
                  </h4>
                  <p className="text-[11px] text-stone-600 dark:text-slate-400">
                    Dibuat otomatis oleh Gemini untuk menguji ketangkasan pemahamanmu.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={loadingChallenge}
                  onClick={handleGenerateChallenge}
                  className="btn-block bg-amber-500 text-stone-950 px-3 py-1.5 text-xs font-bold whitespace-nowrap"
                >
                  {loadingChallenge ? 'Membuat...' : 'Acak Soal Baru'}
                </button>
              </div>

              {loadingChallenge && (
                <div className="p-8 text-center space-y-3">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-amber-500" />
                  <p className="text-xs text-stone-600 dark:text-slate-400">
                    Gemini sedang meracik 3 soal tantangan HOTS berkualitas tinggi...
                  </p>
                </div>
              )}

              {!loadingChallenge && challenges.length > 0 && (
                <div className="space-y-4">
                  {challenges.map((c, idx) => {
                    const chosen = challengeAnswers[c.id];
                    const revealed = challengeRevealed[c.id];
                    const isCorrect = chosen === c.kunci;

                    return (
                      <div
                        key={c.id || idx}
                        className="border-2 border-stone-200 dark:border-slate-700 p-4 space-y-3 bg-white dark:bg-slate-900"
                      >
                        <div className="flex items-center justify-between text-xs text-stone-500">
                          <span className="font-bold">Soal Tantangan #{idx + 1}</span>
                          <span className="px-2 py-0.5 bg-sky-100 text-sky-800 text-[10px] font-bold">
                            {c.tingkatKesulitan}
                          </span>
                        </div>

                        {c.stimulus && (
                          <div className="p-3 bg-stone-50 dark:bg-slate-800 text-xs italic text-stone-700 dark:text-slate-300 border-l-2 border-stone-400">
                            {c.stimulus}
                          </div>
                        )}

                        <p className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white">
                          {c.pertanyaan}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {(['A', 'B', 'C', 'D'] as const).map((key) => {
                            const optText = c.pilihan[key];
                            const selected = chosen === key;
                            let btnStyle = 'border-stone-200 dark:border-slate-700 hover:border-amber-500';
                            if (revealed) {
                              if (key === c.kunci) {
                                btnStyle = 'border-emerald-600 bg-emerald-100 dark:bg-emerald-950 font-bold';
                              } else if (selected && !isCorrect) {
                                btnStyle = 'border-red-500 bg-red-100 dark:bg-red-950';
                              }
                            } else if (selected) {
                              btnStyle = 'border-amber-600 bg-amber-50 dark:bg-amber-950 font-bold';
                            }

                            return (
                              <button
                                key={key}
                                type="button"
                                disabled={revealed}
                                onClick={() => {
                                  setChallengeAnswers((prev) => ({ ...prev, [c.id]: key }));
                                  setChallengeRevealed((prev) => ({ ...prev, [c.id]: true }));
                                }}
                                className={`text-left p-2.5 border text-xs flex items-start gap-2 transition-colors ${btnStyle}`}
                              >
                                <span className="font-mono-num font-bold">{key}.</span>
                                <span className="flex-1">{optText}</span>
                              </button>
                            );
                          })}
                        </div>

                        {revealed && (
                          <div
                            className={`p-3 text-xs border ${
                              isCorrect
                                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-900 dark:text-emerald-200'
                                : 'bg-red-50 dark:bg-red-950/40 border-red-500 text-red-900 dark:text-red-200'
                            }`}
                          >
                            <p className="font-bold mb-1">
                              {isCorrect ? 'Hebat, Jawabanmu Benar!' : `Belum tepat, kunci jawaban: ${c.kunci}`}
                            </p>
                            <p className="text-stone-700 dark:text-slate-300">
                              <strong>Pembahasan:</strong> {c.pembahasan}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
