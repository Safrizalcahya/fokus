import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { PracticeSession, PracticeTrackType } from '../types/models';

interface ProgressHistoryViewProps {
  sessions: PracticeSession[];
  onDeleteSession: (id: string) => void;
  onStartPractice: () => void;
}

function formatDuration(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}m ${String(s).padStart(2, '0')}d`;
}

export function ProgressHistoryView({
  sessions,
  onDeleteSession,
  onStartPractice,
}: ProgressHistoryViewProps) {
  const [filter, setFilter] = useState<'all' | PracticeTrackType>('all');

  const filtered = sessions.filter((s) => (filter === 'all' ? true : s.track === filter));

  // Aggregate by track
  const trackSummary = (['ielts', 'cpns', 'tbs'] as const).map((track) => {
    const items = sessions.filter((s) => s.track === track);
    const totalScore = items.reduce((a, b) => a + b.score, 0);
    const totalMax = items.reduce((a, b) => a + b.maxScore, 0);
    const pct = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : null;
    return {
      track,
      label:
        track === 'ielts' ? 'IELTS' : track === 'cpns' ? 'CPNS (SKD)' : 'TBS LPDP',
      count: items.length,
      pct,
      color:
        track === 'ielts' ? '#1D4ED8' : track === 'cpns' ? '#6D28D9' : '#B45309',
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
          Riwayat & Evaluasi Latihan
        </h1>
        <p className="text-sm text-[#475569] mt-0.5">
          Pantau perkembangan akurasi nyata dari setiap sesi latihan untuk mengetahui bagian mana yang masih perlu diperkuat.
        </p>
      </div>

      {/* Category Summary Bars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {trackSummary.map((row) => (
          <div key={row.track} className="bg-white border border-[#E2E8F0] rounded-xl p-5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-[#0F172A]">{row.label}</span>
              <span className="font-mono text-[#64748B] tabular-nums">{row.count} sesi</span>
            </div>
            <div className="text-2xl font-bold font-mono text-[#0F172A] tabular-nums mb-2">
              {row.pct !== null ? `${row.pct}%` : '—'}
            </div>
            <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{ width: `${row.pct ?? 0}%`, backgroundColor: row.color }}
              />
            </div>
          </div>
        ))}
      </section>

      {/* Passing Grade Reference */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-5">
        <h2 className="text-sm font-semibold text-[#0F172A] mb-2">
          Patokan Skor Referensi (Target Aman)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#475569]">
          <div>
            <span className="font-semibold text-[#1D4ED8] block mb-0.5">IELTS Akademik (LPDP)</span>
            <span>Umumnya minimal Overall 6.5–7.0 (tiap band ≥ 6.0 sesuai syarat kampus tujuan).</span>
          </div>
          <div>
            <span className="font-semibold text-[#6D28D9] block mb-0.5">Ambang Batas SKD CPNS</span>
            <span className="font-mono tabular-nums">TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166</span>
          </div>
          <div>
            <span className="font-semibold text-[#B45309] block mb-0.5">Akurasi Drill Mini</span>
            <span>Targetkan ≥ 75% konsisten sebelum menaikkan kecepatan waktu pengerjaan.</span>
          </div>
        </div>
      </section>

      {/* Filter & History Table */}
      <div className="flex items-center gap-1 p-1 bg-[#E2E8F0]/60 rounded-lg w-fit">
        {(
          [
            { id: 'all', label: 'Semua' },
            { id: 'ielts', label: 'IELTS' },
            { id: 'cpns', label: 'CPNS' },
            { id: 'tbs', label: 'TBS LPDP' },
          ] as const
        ).map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filter === f.id
                ? 'bg-white text-[#0F172A] shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm text-[#475569] mb-3">
              Belum ada riwayat sesi latihan pada filter ini.
            </p>
            <button
              type="button"
              onClick={onStartPractice}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49]"
            >
              Mulai Sesi Pertama
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#64748B]">
                  <th className="py-3 px-4">Materi Latihan</th>
                  <th className="py-3 px-4">Jalur</th>
                  <th className="py-3 px-4 text-right">Skor</th>
                  <th className="py-3 px-4 text-right">Persentase</th>
                  <th className="py-3 px-4 text-right">Waktu</th>
                  <th className="py-3 px-4 text-right">Tanggal</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {filtered.map((s) => {
                  const pct = s.maxScore > 0 ? Math.round((s.score / s.maxScore) * 100) : 0;
                  const dateLabel = s.createdAt
                    ? s.createdAt.toDate().toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })
                    : '—';
                  return (
                    <tr key={s.id} className="hover:bg-[#F8FAFC]">
                      <td className="py-3 px-4 font-medium text-[#0F172A]">{s.category}</td>
                      <td className="py-3 px-4 text-xs font-medium text-[#475569] uppercase">
                        {s.track}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-[#0F172A]">
                        {s.score}/{s.maxScore}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono font-medium tabular-nums ${
                          pct >= 75 ? 'text-[#047857]' : pct >= 55 ? 'text-[#B45309]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {pct}%
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-[#64748B]">
                        {formatDuration(s.durationSeconds)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-[#64748B]">
                        {dateLabel}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteSession(s.id)}
                          aria-label="Hapus riwayat sesi"
                          className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
