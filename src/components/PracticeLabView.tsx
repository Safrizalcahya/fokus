import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Loader2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import {
  QUIZ_PACKS,
  QuizPack,
  WRITING_PROMPTS,
  WritingPrompt,
} from '../data/questionBank';
import {
  countWords,
  PracticeLinkType,
  PracticeTrackType,
  WritingDraft,
} from '../types/models';

interface PracticeLabViewProps {
  initialTab?: PracticeLinkType;
  writings: WritingDraft[];
  onRecordSession: (input: {
    track: PracticeTrackType;
    category: string;
    score: number;
    maxScore: number;
    correctCount: number;
    totalCount: number;
    durationSeconds: number;
  }) => Promise<void>;
  onSaveWriting: (input: {
    id?: string;
    kind: WritingPrompt['kind'];
    promptTitle: string;
    content: string;
    wordCount: number;
    rubricChecks: number;
    estimatedBand: number;
  }) => Promise<string>;
  onDeleteWriting: (id: string) => void;
}

type LabFilter = 'all' | 'ielts' | 'cpns' | 'tbs' | 'writing';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function PracticeLabView({
  initialTab = 'none',
  writings,
  onRecordSession,
  onSaveWriting,
  onDeleteWriting,
}: PracticeLabViewProps) {
  const resolveTab = (t: PracticeLinkType): LabFilter => {
    if (t === 'ielts' || t === 'cpns' || t === 'tbs' || t === 'writing') return t;
    return 'all';
  };

  const [tab, setTab] = useState<LabFilter>(resolveTab(initialTab));
  const [activePack, setActivePack] = useState<QuizPack | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [savingResult, setSavingResult] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [customPacks, setCustomPacks] = useState<QuizPack[]>([]);

  // Generator state
  const [showGenerator, setShowGenerator] = useState(false);
  const [genMode, setGenMode] = useState('cpns_twk');
  const [genStyle, setGenStyle] = useState('terbaru');
  const [genCount, setGenCount] = useState(6);
  const [genTopic, setGenTopic] = useState('');
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  // Writing Studio state
  const [activePrompt, setActivePrompt] = useState<WritingPrompt>(WRITING_PROMPTS[0]);
  const [draftId, setDraftId] = useState<string | undefined>(undefined);
  const [draftText, setDraftText] = useState('');
  const [checkedRubric, setCheckedRubric] = useState<number[]>([]);
  const [writeTimerLeft, setWriteTimerLeft] = useState(WRITING_PROMPTS[0].timeMinutes * 60);
  const [writeTimerRunning, setWriteTimerRunning] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [draftNotice, setDraftNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialTab !== 'none') {
      setTab(resolveTab(initialTab));
      setActivePack(null);
      setSubmitted(false);
    }
  }, [initialTab]);

  // Quiz timer
  useEffect(() => {
    if (!activePack || submitted) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activePack, submitted]);

  // Writing timer
  useEffect(() => {
    if (!writeTimerRunning || tab !== 'writing') return;
    const interval = window.setInterval(() => {
      setWriteTimerLeft((s) => {
        if (s <= 1) {
          setWriteTimerRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [writeTimerRunning, tab]);

  function startPack(pack: QuizPack) {
    setActivePack(pack);
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted(false);
    setElapsedSeconds(0);
    setSavedNotice(false);
  }

  async function handleGeneratePack() {
    setGenerating(true);
    setGenError(null);
    try {
      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: genMode,
          style: genStyle,
          count: genCount,
          topic: genTopic.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setGenError(data?.error || 'Gagal membuat paket soal baru. Silakan coba lagi.');
        return;
      }
      const newPack = data as QuizPack;
      setCustomPacks((prev) => [newPack, ...prev]);
      setShowGenerator(false);
      setGenTopic('');
      startPack(newPack);
    } catch {
      setGenError('Koneksi ke server gagal. Pastikan koneksi internet aktif lalu coba lagi.');
    } finally {
      setGenerating(false);
    }
  }

  async function finishPack() {
    if (!activePack || submitted) return;
    setSubmitted(true);

    let score = 0;
    let maxScore = 0;
    let correctCount = 0;

    activePack.questions.forEach((q, idx) => {
      const picked = answers[idx];
      if (q.isWeightedTkp) {
        maxScore += 5;
        if (picked !== undefined) {
          const pts = q.options[picked]?.tkpScore ?? 0;
          score += pts;
          if (pts === 5) correctCount += 1;
        }
      } else {
        const ptsPerQ = activePack.track === 'cpns' ? 5 : 1;
        maxScore += ptsPerQ;
        if (picked === q.correctIndex) {
          score += ptsPerQ;
          correctCount += 1;
        }
      }
    });

    setSavingResult(true);
    try {
      await onRecordSession({
        track: activePack.track,
        category: activePack.title,
        score,
        maxScore,
        correctCount,
        totalCount: activePack.questions.length,
        durationSeconds: elapsedSeconds,
      });
      setSavedNotice(true);
    } finally {
      setSavingResult(false);
    }
  }

  function selectPrompt(prompt: WritingPrompt) {
    setActivePrompt(prompt);
    setDraftId(undefined);
    setDraftText('');
    setCheckedRubric([]);
    setWriteTimerRunning(false);
    setWriteTimerLeft(prompt.timeMinutes * 60);
    setDraftNotice(null);
  }

  function loadDraft(draft: WritingDraft) {
    const matched =
      WRITING_PROMPTS.find((p) => p.kind === draft.kind && p.title === draft.promptTitle) ||
      WRITING_PROMPTS.find((p) => p.kind === draft.kind) ||
      WRITING_PROMPTS[0];
    setActivePrompt(matched);
    setDraftId(draft.id);
    setDraftText(draft.content);
    setCheckedRubric(Array.from({ length: Math.min(draft.rubricChecks, matched.rubric.length) }, (_, i) => i));
    setWriteTimerRunning(false);
    setWriteTimerLeft(matched.timeMinutes * 60);
    setDraftNotice('Draf dimuat dari akunmu.');
  }

  async function handleSaveDraft() {
    setSavingDraft(true);
    setDraftNotice(null);
    const words = countWords(draftText);
    const rubricRatio =
      activePrompt.rubric.length > 0 ? checkedRubric.length / activePrompt.rubric.length : 0;
    const meetsLength = words >= activePrompt.minWords ? 0.5 : 0;
    const estBand =
      activePrompt.kind === 'lpdp_essay'
        ? 0
        : Math.min(8.5, Math.round((4.5 + rubricRatio * 3.0 + meetsLength) * 2) / 2);

    try {
      const id = await onSaveWriting({
        id: draftId,
        kind: activePrompt.kind,
        promptTitle: activePrompt.title,
        content: draftText,
        wordCount: words,
        rubricChecks: checkedRubric.length,
        estimatedBand: estBand,
      });
      setDraftId(id);
      setDraftNotice('Draf berhasil disimpan ke akun.');
    } finally {
      setSavingDraft(false);
    }
  }

  // Active Quiz Session Screen
  if (activePack) {
    const question = activePack.questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const totalQ = activePack.questions.length;

    let totalScore = 0;
    let maxScore = 0;
    let totalCorrect = 0;
    activePack.questions.forEach((q, idx) => {
      const picked = answers[idx];
      if (q.isWeightedTkp) {
        maxScore += 5;
        if (picked !== undefined) {
          const pts = q.options[picked]?.tkpScore ?? 0;
          totalScore += pts;
          if (pts === 5) totalCorrect += 1;
        }
      } else {
        const weight = activePack.track === 'cpns' ? 5 : 1;
        maxScore += weight;
        if (picked === q.correctIndex) {
          totalScore += weight;
          totalCorrect += 1;
        }
      }
    });

    if (submitted) {
      const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
      return (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setActivePack(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Daftar Latihan</span>
            </button>
            <button
              type="button"
              onClick={() => startPack(activePack)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-lg hover:bg-[#DBEAFE]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Paket Ini</span>
            </button>
          </div>

          <section className="bg-white border border-[#E2E8F0] rounded-xl p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#64748B] mb-1">
                  Hasil Latihan · {activePack.title}
                </p>
                <h1 className="text-2xl font-bold text-[#0F172A] mb-1">
                  Skor Anda: <span className="font-mono tabular-nums">{totalScore}/{maxScore}</span> ({pct}%)
                </h1>
                <p className="text-sm text-[#475569]">
                  {totalCorrect} dari {totalQ} jawaban optimal · Waktu pengerjaan{' '}
                  <span className="font-mono tabular-nums">{formatTimer(elapsedSeconds)}</span>
                  {savingResult
                    ? ' · Menyimpan ke riwayat...'
                    : savedNotice
                    ? ' · Tersimpan di riwayat'
                    : ''}
                </p>
              </div>
              <div className="text-xs text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3.5 max-w-xs">
                {activePack.passingInfo}
              </div>
            </div>
          </section>

          {/* Detailed Rationale Review */}
          <section className="space-y-4">
            <h2 className="text-base font-semibold text-[#0F172A]">Pembahasan Lengkap</h2>
            {activePack.questions.map((q, idx) => {
              const picked = answers[idx];
              const isOptimal = q.isWeightedTkp
                ? picked !== undefined && (q.options[picked]?.tkpScore ?? 0) === 5
                : picked === q.correctIndex;
              const gotScore = q.isWeightedTkp
                ? picked !== undefined
                  ? q.options[picked]?.tkpScore ?? 0
                  : 0
                : picked === q.correctIndex
                ? activePack.track === 'cpns'
                  ? 5
                  : 1
                : 0;

              return (
                <article
                  key={q.id}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#64748B]">
                      Soal {idx + 1} · {q.subCategory}
                    </span>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isOptimal ? 'text-[#047857]' : 'text-[#B45309]'
                      }`}
                    >
                      {q.isWeightedTkp
                        ? `Skor ${gotScore}/5`
                        : isOptimal
                        ? 'Benar'
                        : 'Perlu Review'}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#0F172A]">{q.prompt}</p>
                  <div className="space-y-1.5 text-sm">
                    {q.options.map((opt, optIdx) => {
                      const isCorrectOpt = q.isWeightedTkp
                        ? opt.tkpScore === 5
                        : optIdx === q.correctIndex;
                      const isPicked = picked === optIdx;
                      return (
                        <div
                          key={opt.label}
                          className={`px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-start justify-between gap-3 ${
                            isCorrectOpt
                              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                              : isPicked
                              ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                              : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569]'
                          }`}
                        >
                          <span>
                            <strong className="mr-1.5">{opt.label}.</strong>
                            {opt.text}
                          </span>
                          <span className="shrink-0 font-mono text-xs tabular-nums">
                            {q.isWeightedTkp
                              ? `${opt.tkpScore} pts`
                              : isCorrectOpt
                              ? 'Kunci'
                              : isPicked
                              ? 'Pilihanmu'
                              : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="text-xs sm:text-sm text-[#334155] bg-[#F8FAFC] rounded-lg p-3.5 leading-relaxed">
                    <strong className="text-[#0F172A]">Pembahasan: </strong>
                    {q.explanation}
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActivePack(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Keluar dari Sesi</span>
          </button>

          <div className="flex items-center gap-4 text-xs text-[#475569]">
            <span className="font-mono tabular-nums">
              Terjawab {answeredCount}/{totalQ}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0F172A] tabular-nums">
              <Clock className="w-3.5 h-3.5" />
              {formatTimer(elapsedSeconds)}
            </span>
          </div>
        </div>

        {/* Question Jump Bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          {activePack.questions.map((q, idx) => {
            const isActive = idx === currentIdx;
            const isAnswered = answers[idx] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`w-9 h-9 rounded-lg text-xs font-mono font-medium transition-colors tabular-nums ${
                  isActive
                    ? 'bg-[#1E3A5F] text-white'
                    : isAnswered
                    ? 'bg-[#DBEAFE] text-[#1E3A5F]'
                    : 'bg-white border border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Two-zone stage when reading passage exists */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            question.passage ? 'lg:grid-cols-12 items-start' : ''
          }`}
        >
          {question.passage && (
            <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6">
              <p className="text-xs font-medium text-[#64748B] mb-2">
                Academic Passage · {question.subCategory}
              </p>
              <p className="text-sm leading-7 text-[#1E293B]">{question.passage}</p>
            </div>
          )}

          <div
            className={`${
              question.passage ? 'lg:col-span-6' : 'max-w-3xl'
            } bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5`}
          >
            <div>
              <p className="text-xs font-medium text-[#64748B] mb-1">
                {activePack.title} · Soal {currentIdx + 1} dari {totalQ} · {question.subCategory}
              </p>
              <h2 className="text-base sm:text-lg font-semibold text-[#0F172A] leading-snug">
                {question.prompt}
              </h2>
            </div>

            <div className="space-y-2.5">
              {question.options.map((opt, optIdx) => {
                const selected = answers[currentIdx] === optIdx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentIdx]: optIdx,
                      }))
                    }
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${
                      selected
                        ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#0F172A]'
                        : 'bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span
                      className={`font-mono font-semibold text-xs mt-0.5 shrink-0 w-6 h-6 rounded flex items-center justify-center ${
                        selected ? 'bg-[#1D4ED8] text-white' : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className="leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 text-xs font-medium text-[#334155] bg-[#F1F5F9] rounded-lg hover:bg-[#E2E8F0] disabled:opacity-40 whitespace-nowrap"
              >
                Sebelumnya
              </button>

              {currentIdx < totalQ - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(totalQ - 1, i + 1))}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] whitespace-nowrap"
                >
                  Soal Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void finishPack()}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#047857] rounded-lg hover:bg-[#065F46] whitespace-nowrap"
                >
                  Selesai & Lihat Pembahasan
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const allPacks = [...customPacks, ...QUIZ_PACKS];
  const visiblePacks = allPacks.filter((p) => (tab === 'all' ? true : p.track === tab));
  const totalCuratedQuestions = QUIZ_PACKS.reduce((sum, p) => sum + p.questions.length, 0);

  const words = countWords(draftText);
  const rubricRatio =
    activePrompt.rubric.length > 0 ? checkedRubric.length / activePrompt.rubric.length : 0;
  const estBand = Math.min(
    8.5,
    Math.round((4.5 + rubricRatio * 3.0 + (words >= activePrompt.minWords ? 0.5 : 0)) * 2) / 2
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Lab Latihan Terpadu
          </h1>
          <p className="text-sm text-[#475569] mt-0.5 tabular-nums">
            {totalCuratedQuestions} soal siap pakai berbasis pola 2024–2026 ({QUIZ_PACKS.length} paket) · {WRITING_PROMPTS.length} prompt menulis · bisa buat paket soal segar tanpa batas.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setGenError(null);
            setShowGenerator((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Buat Paket Soal Baru</span>
        </button>
      </div>

      {showGenerator && (
        <section className="bg-white border border-[#CBD5E1] rounded-xl p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Buat Paket Latihan Baru
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Susun soal orisinal baru mengikuti kisi-kisi terbaru lengkap dengan pembahasan langkah demi langkah.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Jenis Tes</span>
              <select
                value={genMode}
                onChange={(e) => setGenMode(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              >
                <option value="ielts_reading">IELTS Reading Academic</option>
                <option value="ielts_language">IELTS Grammar & Listening Trap</option>
                <option value="cpns_twk">CPNS SKD · TWK</option>
                <option value="cpns_tiu">CPNS SKD · TIU (Cross-Training)</option>
                <option value="cpns_tkp">CPNS SKD · TKP (Skor 1–5)</option>
                <option value="tbs_lpdp">TBS LPDP (Verbal & Kuantitatif)</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Gaya & Pola Soal</span>
              <select
                value={genStyle}
                onChange={(e) => setGenStyle(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              >
                <option value="terbaru">Pola Terbaru (2025–2026)</option>
                <option value="2024">Pola Tahun Lalu (2024–2025)</option>
                <option value="hots">HOTS & Studi Kasus Sulit</option>
                <option value="dasar">Penguatan Konsep Inti</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Jumlah Soal</span>
              <select
                value={genCount}
                onChange={(e) => setGenCount(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white font-mono tabular-nums"
              >
                <option value={5}>5 soal</option>
                <option value={6}>6 soal</option>
                <option value={8}>8 soal</option>
                <option value={10}>10 soal</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Topik Fokus (Opsional)</span>
              <input
                type="text"
                maxLength={140}
                value={genTopic}
                onChange={(e) => setGenTopic(e.target.value)}
                placeholder="Misal: Silogisme / EYD V / Climate"
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              />
            </label>
          </div>

          {genError && (
            <p className="text-xs text-[#B91C1C] font-medium" role="alert">
              {genError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={generating}
              onClick={() => void handleGeneratePack()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] disabled:opacity-60 whitespace-nowrap"
            >
              {generating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{generating ? 'Menyusun soal & pembahasan...' : 'Buat & Mulai Latihan'}</span>
            </button>
            <button
              type="button"
              disabled={generating}
              onClick={() => setShowGenerator(false)}
              className="px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
            >
              Batal
            </button>
          </div>
        </section>
      )}

      {/* Track Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#E2E8F0]/60 rounded-lg overflow-x-auto w-fit max-w-full">
        {(
          [
            { id: 'all', label: 'Semua Tes' },
            { id: 'ielts', label: 'IELTS' },
            { id: 'cpns', label: 'CPNS (SKD)' },
            { id: 'tbs', label: 'TBS LPDP' },
            { id: 'writing', label: 'Writing Studio' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === item.id
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'writing' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Editor Column */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <select
                  value={activePrompt.id}
                  onChange={(e) => {
                    const p = WRITING_PROMPTS.find((x) => x.id === e.target.value);
                    if (p) selectPrompt(p);
                  }}
                  aria-label="Pilih soal menulis"
                  className="px-3 py-2 text-xs font-medium border border-[#CBD5E1] rounded-lg bg-white max-w-full"
                >
                  {WRITING_PROMPTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                    {formatTimer(writeTimerLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setWriteTimerRunning((v) => !v)}
                    aria-label={writeTimerRunning ? 'Jeda timer' : 'Mulai timer'}
                    className="w-8 h-8 rounded-lg bg-[#1E3A5F] text-white flex items-center justify-center hover:bg-[#162C49]"
                  >
                    {writeTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setWriteTimerRunning(false);
                      setWriteTimerLeft(activePrompt.timeMinutes * 60);
                    }}
                    aria-label="Reset timer"
                    className="w-8 h-8 rounded-lg text-[#475569] hover:bg-[#F1F5F9] flex items-center justify-center"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 space-y-2">
                <p className="text-sm text-[#0F172A] leading-relaxed">{activePrompt.instruction}</p>
                {activePrompt.keyData && (
                  <ul className="pt-2 space-y-1 text-xs font-mono text-[#334155] tabular-nums">
                    {activePrompt.keyData.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <textarea
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  maxLength={8000}
                  rows={12}
                  placeholder="Mulai mengetik draf esaimu di sini..."
                  className="w-full p-4 text-sm leading-relaxed border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F] resize-y"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                  <div className="text-xs text-[#64748B] font-mono tabular-nums">
                    {words} / {activePrompt.minWords} kata minimum
                    {words >= activePrompt.minWords && (
                      <span className="text-[#047857] font-sans font-medium ml-2">
                        Target kata tercapai
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {draftNotice && (
                      <span className="text-xs text-[#047857] font-medium">{draftNotice}</span>
                    )}
                    <button
                      type="button"
                      disabled={savingDraft || !draftText.trim()}
                      onClick={() => void handleSaveDraft()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] disabled:opacity-50 whitespace-nowrap"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{savingDraft ? 'Menyimpan...' : draftId ? 'Perbarui Draf' : 'Simpan Draf'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Saved Drafts */}
            {writings.length > 0 && (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
                <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
                  Draf Tersimpan ({writings.length})
                </h3>
                <div className="divide-y divide-[#E2E8F0]">
                  {writings.map((draft) => (
                    <div
                      key={draft.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => loadDraft(draft)}
                        className="text-left min-w-0 flex-1 hover:text-[#1E3A5F]"
                      >
                        <p className="text-sm font-medium text-[#0F172A] truncate">
                          {draft.promptTitle}
                        </p>
                        <p className="text-xs text-[#64748B] font-mono tabular-nums">
                          {draft.wordCount} kata · {draft.rubricChecks} kriteria rubric
                          {draft.kind !== 'lpdp_essay' && ` · Est. Band ${draft.estimatedBand.toFixed(1)}`}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteWriting(draft.id)}
                        aria-label="Hapus draf"
                        className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Rubric & Tips Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Rubrik Cek Mandiri
                </h3>
                {activePrompt.kind !== 'lpdp_essay' && (
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                    Est. Band {estBand.toFixed(1)}
                  </span>
                )}
              </div>
              <div className="space-y-2.5">
                {activePrompt.rubric.map((item, i) => {
                  const checked = checkedRubric.includes(i);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setCheckedRubric((prev) =>
                          prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
                        )
                      }
                      className="w-full text-left flex items-start gap-2.5 text-xs text-[#334155]"
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[#047857] border-[#047857] text-white'
                            : 'border-[#CBD5E1] bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                      <span className={checked ? 'text-[#0F172A]' : 'text-[#475569]'}>{item}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                Estimasi dihitung dari kelengkapan ceklis rubrik & batas kata minimum sebagai latihan mandiri.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
              <h3 className="text-sm font-semibold text-[#0F172A] mb-2.5">Strategi Cepat</h3>
              <ul className="space-y-2 text-xs text-[#475569] leading-relaxed">
                {activePrompt.tips.map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visiblePacks.map((pack) => {
            const trackColor =
              pack.track === 'ielts'
                ? 'text-[#1D4ED8]'
                : pack.track === 'tbs'
                ? 'text-[#B45309]'
                : 'text-[#6D28D9]';
            return (
              <article
                key={pack.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#94A3B8] transition-colors"
              >
                <div>
                  <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-x-2 mb-2">
                    <span className={`font-semibold uppercase ${trackColor}`}>
                      {pack.track}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pack.yearTag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{pack.questions.length} soal</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">~{pack.recommendedMinutes} mnt</span>
                  </div>
                  <h2 className="text-base font-semibold text-[#0F172A] mb-1">{pack.title}</h2>
                  <p className="text-xs text-[#475569] font-medium mb-2">{pack.subLabel}</p>
                  <p className="text-sm text-[#475569] leading-relaxed">{pack.description}</p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-[#64748B]">{pack.passingInfo}</span>
                  <button
                    type="button"
                    onClick={() => startPack(pack)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors whitespace-nowrap"
                  >
                    Mulai Latihan
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
