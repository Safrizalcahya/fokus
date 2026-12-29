import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, X } from 'lucide-react';
import { TRACK_META, TrackType } from '../types/models';

export interface ActiveTimerTask {
  title: string;
  track: TrackType;
  durationMinutes: number;
}

interface FocusTimerBarProps {
  task: ActiveTimerTask | null;
  onClose: () => void;
}

export function FocusTimerBar({ task, onClose }: FocusTimerBarProps) {
  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!task) return;
    const secs = Math.max(5, task.durationMinutes) * 60;
    setTotalSeconds(secs);
    setSecondsLeft(secs);
    setRunning(true);
  }, [task]);

  useEffect(() => {
    if (!running || !task) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, task]);

  if (!task) return null;

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const progress = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;
  const meta = TRACK_META[task.track];

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:w-[390px] bg-white border border-[#CBD5E1] rounded-xl shadow-lg z-40 overflow-hidden">
      <div className="h-1 bg-[#E2E8F0] w-full">
        <div
          className="h-full bg-[#1E3A5F] transition-all duration-300"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
      <div className="p-4 flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="text-xs text-[#64748B] flex items-center gap-1.5 mb-0.5">
            <span className={meta.colorClass + ' font-medium'}>{meta.short}</span>
            <span aria-hidden="true">·</span>
            <span>{secondsLeft === 0 ? 'Selesai!' : running ? 'Sedang fokus' : 'Dijeda'}</span>
          </div>
          <p className="text-sm font-medium text-[#0F172A] truncate">{task.title}</p>
        </div>

        <div className="font-mono text-xl font-semibold text-[#0F172A] tabular-nums shrink-0">
          {formatted}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (secondsLeft === 0) {
                setSecondsLeft(totalSeconds);
                setRunning(true);
              } else {
                setRunning((v) => !v);
              }
            }}
            aria-label={running ? 'Jeda timer' : 'Mulai timer'}
            className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#1E3A5F] text-white hover:bg-[#162C49] transition-colors"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(totalSeconds);
            }}
            aria-label="Reset timer"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#F1F5F9] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup timer"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#F1F5F9] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
