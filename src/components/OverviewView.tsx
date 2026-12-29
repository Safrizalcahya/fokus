import { ArrowRight, Check, Play } from 'lucide-react';
import {
  ChecklistItem,
  DAY_LABELS,
  getDaysRemaining,
  getTodayDayOfWeek,
  PracticeLinkType,
  PracticeSession,
  ScheduleTask,
  TIME_SLOT_LABELS,
  TRACK_META,
  UniversityTarget,
  UserProfile,
} from '../types/models';
import { ActiveTimerTask } from './FocusTimerBar';

export type NavSection = 'overview' | 'schedule' | 'loa' | 'practice' | 'history';

interface OverviewViewProps {
  profile: UserProfile;
  tasks: ScheduleTask[];
  universities: UniversityTarget[];
  checklist: ChecklistItem[];
  sessions: PracticeSession[];
  initializing: boolean;
  onInitializeStarter: () => void;
  onToggleTask: (task: ScheduleTask) => void;
  onStartTimer: (task: ActiveTimerTask) => void;
  onNavigate: (section: NavSection, practiceLink?: PracticeLinkType) => void;
}

function CountdownLabel({ days }: { days: number }) {
  if (days < 0) return <span className="text-[#B91C1C]">Lewat {Math.abs(days)} hari</span>;
  if (days === 0) return <span className="text-[#B91C1C]">Hari ini</span>;
  if (days <= 14) return <span className="text-[#B45309]">{days} hari lagi</span>;
  return <span className="text-[#0F172A]">{days} hari lagi</span>;
}

export function OverviewView({
  profile,
  tasks,
  universities,
  checklist,
  sessions,
  initializing,
  onInitializeStarter,
  onToggleTask,
  onStartTimer,
  onNavigate,
}: OverviewViewProps) {
  const todayDay = getTodayDayOfWeek();
  const todayTasks = tasks
    .filter((t) => t.dayOfWeek === todayDay)
    .sort((a, b) => {
      const slotOrder = { pagi: 0, siang: 1, malam: 2 };
      return slotOrder[a.timeSlot] - slotOrder[b.timeSlot];
    });

  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const completedChecklistCount = checklist.filter((c) => c.completed).length;
  const unconditionalCount = universities.filter((u) => u.status === 'unconditional').length;

  const totalQuestions = sessions.reduce((acc, s) => acc + s.totalCount, 0);
  const totalCorrect = sessions.reduce((acc, s) => acc + s.correctCount, 0);
  const overallAccuracy =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : null;

  const targetCards = [
    {
      label: 'Tes IELTS',
      date: profile.ieltsTargetDate,
      days: getDaysRemaining(profile.ieltsTargetDate),
      detail: `Target Band ${profile.targetIeltsBand.toFixed(1)}`,
      color: 'text-[#1D4ED8]',
      priority: 'P0 · Bottleneck utama',
    },
    {
      label: 'LoA Unconditional',
      date: profile.loaTargetDate,
      days: getDaysRemaining(profile.loaTargetDate),
      detail: `${unconditionalCount} dari ${universities.length} kampus`,
      color: 'text-[#047857]',
      priority: 'P0/P1 · Paralel',
    },
    {
      label: 'LPDP Batch 1',
      date: profile.lpdpTargetDate,
      days: getDaysRemaining(profile.lpdpTargetDate),
      detail: `${completedChecklistCount}/${checklist.length} checklist`,
      color: 'text-[#B45309]',
      priority: 'P1 · Siapkan berkas',
    },
    {
      label: 'SKD CPNS',
      date: profile.cpnsTargetDate,
      days: getDaysRemaining(profile.cpnsTargetDate),
      detail: 'TWK · TIU · TKP',
      color: 'text-[#6D28D9]',
      priority: 'P2 · Jaga ritme',
    },
  ];

  const isEmpty = tasks.length === 0 && checklist.length === 0;

  return (
    <div className="space-y-8">
      {/* Greeting & Calm Focal Anchor */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#64748B] mb-1">
            Ringkasan Persiapan · {DAY_LABELS[todayDay]} · Mode{' '}
            {profile.studyMode === 'santai'
              ? 'Santai'
              : profile.studyMode === 'sprint'
              ? 'Sprint'
              : 'Seimbang'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Fokus satu blok pada satu waktu, {profile.displayName.split(' ')[0]}.
          </h1>
          <p className="text-sm text-[#475569] mt-1.5 max-w-2xl">
            Jangan kejar empat target secara acak. Selesaikan prioritas IELTS dan dokumen paling mendesak hari ini; latihan TBS LPDP sudah terhitung melatih TIU CPNS sekaligus.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('practice', 'ielts')}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>Mulai Latihan Hari Ini</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Onboarding Banner (explicit user click to seed Firestore) */}
      {isEmpty && (
        <section className="bg-white border border-[#CBD5E1] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-base font-semibold text-[#0F172A] mb-1">
              Siap menyusun jadwal anti-kewalahan untukmu?
            </h2>
            <p className="text-sm text-[#475569]">
              Muat 18 blok jadwal mingguan yang sudah diatur berdasarkan prioritas IELTS → LoA → LPDP → CPNS, lengkap dengan template kampus target dan 11 checklist dokumen penting. Kamu bebas mengubah semuanya kapan saja.
            </p>
          </div>
          <button
            type="button"
            onClick={onInitializeStarter}
            disabled={initializing}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {initializing ? 'Menyusun jadwal...' : 'Muat Jadwal Rekomendasi'}
          </button>
        </section>
      )}

      {/* 4-Column Countdown Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {targetCards.map((card) => (
          <div
            key={card.label}
            className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className={`text-xs font-semibold ${card.color}`}>{card.label}</span>
              <span className="text-[11px] font-mono text-[#64748B] tabular-nums">
                {card.date}
              </span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums tracking-tight mb-1">
              <CountdownLabel days={card.days} />
            </div>
            <p className="text-xs text-[#64748B]">
              {card.priority} · {card.detail}
            </p>
          </div>
        ))}
      </section>

      {/* Main Split: Today's Triage + Smart Cross-Training & Real Metrics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Today's Study Blocks */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">
                Rencana Hari Ini ({DAY_LABELS[todayDay]})
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                {todayTasks.filter((t) => t.completed).length} dari {todayTasks.length} blok selesai
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="text-xs font-medium text-[#1E3A5F] hover:underline whitespace-nowrap shrink-0"
            >
              Atur jadwal penuh
            </button>
          </div>

          {todayTasks.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-[#CBD5E1] rounded-lg">
              <p className="text-sm text-[#475569] mb-3">
                Belum ada blok belajar untuk hari {DAY_LABELS[todayDay]}.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('schedule')}
                className="px-4 py-2 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-lg hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
              >
                Tambah atau susun jadwal
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0]">
              {todayTasks.map((task) => {
                const meta = TRACK_META[task.track];
                return (
                  <div
                    key={task.id}
                    className="py-3.5 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => onToggleTask(task)}
                        aria-label={task.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
                        className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          task.completed
                            ? 'bg-[#047857] border-[#047857] text-white'
                            : 'border-[#CBD5E1] hover:border-[#1E3A5F] bg-white'
                        }`}
                      >
                        {task.completed && <Check className="w-3.5 h-3.5" />}
                      </button>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] mb-0.5">
                          <span className={`font-semibold ${meta.colorClass}`}>
                            {meta.short}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{TIME_SLOT_LABELS[task.timeSlot]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{task.durationMinutes} mnt</span>
                          {task.priority === 'p0' && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#B45309] font-medium">Wajib utama</span>
                            </>
                          )}
                        </div>
                        <p
                          className={`text-sm font-medium ${
                            task.completed ? 'line-through text-[#94A3B8]' : 'text-[#0F172A]'
                          }`}
                        >
                          {task.title}
                        </p>
                        {task.notes && (
                          <p className="text-xs text-[#64748B] mt-0.5 line-clamp-2">
                            {task.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onStartTimer({
                            title: task.title,
                            track: task.track,
                            durationMinutes: task.durationMinutes,
                          })
                        }
                        aria-label="Mulai timer fokus"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#334155] bg-[#F1F5F9] rounded-md hover:bg-[#E2E8F0] transition-colors whitespace-nowrap"
                      >
                        <Play className="w-3 h-3" />
                        <span>Timer</span>
                      </button>
                      {task.practiceTrack !== 'none' && (
                        <button
                          type="button"
                          onClick={() => onNavigate('practice', task.practiceTrack)}
                          className="px-2.5 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-md hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
                        >
                          Latihan
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Real Progress & Strategy Note */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
            <h2 className="text-base font-semibold text-[#0F172A] mb-4">
              Progres Nyata Saat Ini
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#475569]">Jadwal mingguan selesai</span>
                  <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                    {completedTasksCount}/{tasks.length}
                  </span>
                </div>
                <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1E3A5F] transition-all duration-300"
                    style={{
                      width: `${
                        tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#475569]">Checklist berkas & kesiapan</span>
                  <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                    {completedChecklistCount}/{checklist.length}
                  </span>
                </div>
                <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#047857] transition-all duration-300"
                    style={{
                      width: `${
                        checklist.length > 0
                          ? Math.round((completedChecklistCount / checklist.length) * 100)
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#64748B]">Sesi latihan selesai</p>
                  <p className="text-xl font-bold font-mono text-[#0F172A] tabular-nums mt-0.5">
                    {sessions.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Akurasi latihan</p>
                  <p className="text-xl font-bold font-mono text-[#0F172A] tabular-nums mt-0.5">
                    {overallAccuracy !== null ? `${overallAccuracy}%` : '—'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
            <h2 className="text-base font-semibold text-[#0F172A] mb-2">
              Aturan hemat energi untuk 4 minggu ke depan
            </h2>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li className="flex items-start gap-2">
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] mt-0.5">01.</span>
                <span>Booking tes CD-IELTS segera agar hasil keluar dalam 3–5 hari kerja sebelum tutup LPDP Batch 1.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono text-xs font-semibold text-[#B45309] mt-0.5">02.</span>
                <span>Pakai sesi latihan silang TBS LPDP & TIU CPNS untuk memangkas beban belajar hingga sepertiga.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono text-xs font-semibold text-[#047857] mt-0.5">03.</span>
                <span>Minggu cukup review ringan 30 menit lalu istirahat penuh agar performa otak tidak drop.</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onNavigate('loa')}
              className="mt-4 text-xs font-semibold text-[#1E3A5F] hover:underline"
            >
              Buka pelacak LoA & Berkas LPDP →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
