import { FormEvent, useState } from 'react';
import { Check, Play, Plus, RefreshCw, Trash2 } from 'lucide-react';
import {
  DAY_LABELS,
  getTodayDayOfWeek,
  PracticeLinkType,
  PRIORITY_LABELS,
  PriorityType,
  ScheduleTask,
  StudyModeType,
  TIME_SLOT_LABELS,
  TimeSlotType,
  TRACK_META,
  TrackType,
  UserProfile,
} from '../types/models';
import { ActiveTimerTask } from './FocusTimerBar';

interface ScheduleViewProps {
  profile: UserProfile;
  tasks: ScheduleTask[];
  onSaveProfile: (next: UserProfile) => Promise<void>;
  onRegenerateSchedule: (nextProfile: UserProfile) => Promise<void>;
  onAddTask: (input: {
    title: string;
    track: TrackType;
    dayOfWeek: number;
    timeSlot: TimeSlotType;
    durationMinutes: number;
    priority: PriorityType;
    notes: string;
    practiceTrack: PracticeLinkType;
  }) => Promise<void>;
  onToggleTask: (task: ScheduleTask) => void;
  onDeleteTask: (taskId: string) => void;
  onStartTimer: (task: ActiveTimerTask) => void;
  onOpenPractice: (track: PracticeLinkType) => void;
}

const DAYS = [1, 2, 3, 4, 5, 6, 7];

export function ScheduleView({
  profile,
  tasks,
  onSaveProfile,
  onRegenerateSchedule,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onStartTimer,
  onOpenPractice,
}: ScheduleViewProps) {
  const [selectedDay, setSelectedDay] = useState<number>(getTodayDayOfWeek());
  const [trackFilter, setTrackFilter] = useState<'all' | TrackType>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  // Target & Mode Config Draft
  const [ieltsDate, setIeltsDate] = useState(profile.ieltsTargetDate);
  const [loaDate, setLoaDate] = useState(profile.loaTargetDate);
  const [lpdpDate, setLpdpDate] = useState(profile.lpdpTargetDate);
  const [cpnsDate, setCpnsDate] = useState(profile.cpnsTargetDate);
  const [studyMode, setStudyMode] = useState<StudyModeType>(profile.studyMode);
  const [targetBand, setTargetBand] = useState(String(profile.targetIeltsBand));
  const [savingConfig, setSavingConfig] = useState(false);
  const [configNotice, setConfigNotice] = useState<string | null>(null);

  // New Task Draft
  const [newTitle, setNewTitle] = useState('');
  const [newTrack, setNewTrack] = useState<TrackType>('ielts');
  const [newDay, setNewDay] = useState<number>(selectedDay);
  const [newSlot, setNewSlot] = useState<TimeSlotType>('pagi');
  const [newDuration, setNewDuration] = useState('45');
  const [newPriority, setNewPriority] = useState<PriorityType>('p1');
  const [newNotes, setNewNotes] = useState('');
  const [newPractice, setNewPractice] = useState<PracticeLinkType>('none');
  const [addingTask, setAddingTask] = useState(false);

  const dailyHoursByMode: Record<StudyModeType, number> = {
    santai: 2,
    seimbang: 3.5,
    sprint: 5,
  };

  async function handleSaveTargets(regenerate: boolean) {
    setSavingConfig(true);
    setConfigNotice(null);
    const updated: UserProfile = {
      ...profile,
      ieltsTargetDate: ieltsDate,
      loaTargetDate: loaDate,
      lpdpTargetDate: lpdpDate,
      cpnsTargetDate: cpnsDate,
      studyMode,
      dailyHours: dailyHoursByMode[studyMode],
      targetIeltsBand: Number(targetBand) || 6.5,
    };
    try {
      if (regenerate) {
        await onRegenerateSchedule(updated);
        setConfigNotice('Jadwal mingguan berhasil disusun ulang sesuai mode belajar baru.');
      } else {
        await onSaveProfile(updated);
        setConfigNotice('Tanggal target & preferensi belajar berhasil disimpan.');
      }
    } finally {
      setSavingConfig(false);
    }
  }

  async function handleAddTaskSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setAddingTask(true);
    try {
      await onAddTask({
        title: newTitle.trim(),
        track: newTrack,
        dayOfWeek: newDay,
        timeSlot: newSlot,
        durationMinutes: Math.max(5, Math.min(360, Number(newDuration) || 45)),
        priority: newPriority,
        notes: newNotes.trim(),
        practiceTrack: newPractice,
      });
      setNewTitle('');
      setNewNotes('');
      setSelectedDay(newDay);
      setShowAddForm(false);
    } finally {
      setAddingTask(false);
    }
  }

  const dayTasks = tasks
    .filter((t) => t.dayOfWeek === selectedDay)
    .filter((t) => (trackFilter === 'all' ? true : t.track === trackFilter))
    .sort((a, b) => {
      const slotOrder = { pagi: 0, siang: 1, malam: 2 };
      return slotOrder[a.timeSlot] - slotOrder[b.timeSlot];
    });

  const dayMinutes = dayTasks.reduce((sum, t) => sum + t.durationMinutes, 0);
  const weeklyMinutes = tasks.reduce((sum, t) => sum + t.durationMinutes, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Jadwal Belajar Mingguan
          </h1>
          <p className="text-sm text-[#475569] mt-0.5 tabular-nums">
            Total beban: {Math.round((weeklyMinutes / 60) * 10) / 10} jam/minggu · {tasks.length} blok terencana
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIeltsDate(profile.ieltsTargetDate);
              setLoaDate(profile.loaTargetDate);
              setLpdpDate(profile.lpdpTargetDate);
              setCpnsDate(profile.cpnsTargetDate);
              setStudyMode(profile.studyMode);
              setTargetBand(String(profile.targetIeltsBand));
              setConfigNotice(null);
              setShowConfig((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Target & Mode</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setNewDay(selectedDay);
              setShowAddForm((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Blok</span>
          </button>
        </div>
      </div>

      {/* Config Panel */}
      {showConfig && (
        <section className="bg-white border border-[#CBD5E1] rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Atur Tanggal Target & Beban Belajar
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Pilih intensitas realistis sesuai jadwal kerja/kuliahmu agar tetap konsisten tanpa kelelahan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Target Tes IELTS</span>
              <input
                type="date"
                value={ieltsDate}
                onChange={(e) => setIeltsDate(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Target LoA Unconditional</span>
              <input
                type="date"
                value={loaDate}
                onChange={(e) => setLoaDate(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Tutup LPDP Batch 1</span>
              <input
                type="date"
                value={lpdpDate}
                onChange={(e) => setLpdpDate(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Perkiraan SKD CPNS</span>
              <input
                type="date"
                value={cpnsDate}
                onChange={(e) => setCpnsDate(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <span className="text-xs font-medium text-[#334155] block mb-1.5">
                Mode Intensitas Belajar
              </span>
              <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg">
                {(
                  [
                    { id: 'santai', label: 'Santai (~2j/hari)' },
                    { id: 'seimbang', label: 'Seimbang (~3.5j)' },
                    { id: 'sprint', label: 'Sprint (~5j/hari)' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setStudyMode(mode.id)}
                    className={`flex-1 px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      studyMode === mode.id
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block max-w-[200px]">
              <span className="text-xs font-medium text-[#334155]">Target Band IELTS</span>
              <select
                value={targetBand}
                onChange={(e) => setTargetBand(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F]"
              >
                {['6.0', '6.5', '7.0', '7.5', '8.0'].map((b) => (
                  <option key={b} value={b}>
                    Band {b}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E2E8F0]">
            <button
              type="button"
              disabled={savingConfig}
              onClick={() => void handleSaveTargets(false)}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              Simpan Tanggal Saja
            </button>
            <button
              type="button"
              disabled={savingConfig}
              onClick={() => void handleSaveTargets(true)}
              className="px-4 py-2 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-lg hover:bg-[#DBEAFE] transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              Susun Ulang Jadwal Otomatis
            </button>
            {configNotice && (
              <span className="text-xs text-[#047857] font-medium">{configNotice}</span>
            )}
          </div>
        </section>
      )}

      {/* Add Task Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddTaskSubmit}
          className="bg-white border border-[#CBD5E1] rounded-xl p-6 space-y-4"
        >
          <h2 className="text-base font-semibold text-[#0F172A]">Tambah Blok Belajar Baru</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block sm:col-span-2 lg:col-span-2">
              <span className="text-xs font-medium text-[#334155]">Judul Sesi</span>
              <input
                type="text"
                required
                maxLength={120}
                placeholder="Misal: Review salah IELTS Reading Passage 2"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]/20 focus:border-[#1E3A5F]"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Jalur Fokus</span>
              <select
                value={newTrack}
                onChange={(e) => setNewTrack(e.target.value as TrackType)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              >
                <option value="ielts">IELTS</option>
                <option value="loa">LoA Unconditional</option>
                <option value="lpdp">LPDP Batch 1</option>
                <option value="cpns">CPNS (SKD)</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Hari</span>
              <select
                value={newDay}
                onChange={(e) => setNewDay(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              >
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {DAY_LABELS[d]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Waktu</span>
              <select
                value={newSlot}
                onChange={(e) => setNewSlot(e.target.value as TimeSlotType)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              >
                <option value="pagi">Pagi</option>
                <option value="siang">Siang / Sore</option>
                <option value="malam">Malam</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Durasi (menit)</span>
              <input
                type="number"
                min={5}
                max={360}
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white font-mono tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Prioritas</span>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as PriorityType)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              >
                <option value="p0">Prioritas Utama (P0)</option>
                <option value="p1">Penting (P1)</option>
                <option value="p2">Penjaga Ritme (P2)</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#334155]">Tautan Lab Latihan</span>
              <select
                value={newPractice}
                onChange={(e) => setNewPractice(e.target.value as PracticeLinkType)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              >
                <option value="none">Tanpa tautan latihan</option>
                <option value="ielts">IELTS Reading / Grammar</option>
                <option value="writing">Writing Studio (IELTS / LPDP)</option>
                <option value="tbs">TBS LPDP / Cross-Training TIU</option>
                <option value="cpns">CPNS (TWK / TIU / TKP)</option>
              </select>
            </label>
            <label className="block sm:col-span-2 lg:col-span-3">
              <span className="text-xs font-medium text-[#334155]">Catatan Singkat (Opsional)</span>
              <input
                type="text"
                maxLength={400}
                placeholder="Misal: Fokus selesaikan tanpa membuka kamus dulu"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg bg-white"
              />
            </label>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={addingTask}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A5F] rounded-lg hover:bg-[#162C49] transition-colors disabled:opacity-60"
            >
              {addingTask ? 'Menyimpan...' : 'Simpan Blok'}
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {/* Day Tabs */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-1.5 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {DAYS.map((day) => {
            const count = tasks.filter((t) => t.dayOfWeek === day).length;
            const done = tasks.filter((t) => t.dayOfWeek === day && t.completed).length;
            const active = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`flex-1 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap flex items-center justify-center gap-2 ${
                  active
                    ? 'bg-[#1E3A5F] text-white'
                    : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                }`}
              >
                <span>{DAY_LABELS[day]}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-white/80' : 'text-[#94A3B8]'
                  }`}
                >
                  {done}/{count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#E2E8F0]/60 rounded-lg overflow-x-auto">
          {(
            [
              { id: 'all', label: 'Semua' },
              { id: 'ielts', label: 'IELTS' },
              { id: 'loa', label: 'LoA' },
              { id: 'lpdp', label: 'LPDP' },
              { id: 'cpns', label: 'CPNS' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTrackFilter(f.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                trackFilter === f.id
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-[#64748B] font-mono tabular-nums">
          {DAY_LABELS[selectedDay]} · {dayMinutes} menit total
        </p>
      </div>

      {/* Day Task List */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        {dayTasks.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm text-[#475569] mb-3">
              Belum ada blok belajar untuk filter ini pada hari {DAY_LABELS[selectedDay]}.
            </p>
            <button
              type="button"
              onClick={() => {
                setNewDay(selectedDay);
                setShowAddForm(true);
              }}
              className="px-4 py-2 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-lg hover:bg-[#DBEAFE] transition-colors"
            >
              Tambah Blok di Hari Ini
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E2E8F0]">
            {dayTasks.map((task) => {
              const meta = TRACK_META[task.track];
              return (
                <div
                  key={task.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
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

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] mb-1">
                        <span className={`font-semibold ${meta.colorClass}`}>{meta.label}</span>
                        <span aria-hidden="true">·</span>
                        <span>{TIME_SLOT_LABELS[task.timeSlot]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{task.durationMinutes} mnt</span>
                        <span aria-hidden="true">·</span>
                        <span>{PRIORITY_LABELS[task.priority]}</span>
                      </div>
                      <h3
                        className={`text-sm font-semibold ${
                          task.completed ? 'line-through text-[#94A3B8]' : 'text-[#0F172A]'
                        }`}
                      >
                        {task.title}
                      </h3>
                      {task.notes && (
                        <p className="text-xs text-[#64748B] mt-1 max-w-2xl">{task.notes}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-8 sm:pl-0">
                    <button
                      type="button"
                      onClick={() =>
                        onStartTimer({
                          title: task.title,
                          track: task.track,
                          durationMinutes: task.durationMinutes,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#334155] bg-[#F1F5F9] rounded-md hover:bg-[#E2E8F0] transition-colors whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Timer</span>
                    </button>
                    {task.practiceTrack !== 'none' && (
                      <button
                        type="button"
                        onClick={() => onOpenPractice(task.practiceTrack)}
                        className="px-3 py-1.5 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] rounded-md hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
                      >
                        Latihan
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label="Hapus blok jadwal"
                      className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
